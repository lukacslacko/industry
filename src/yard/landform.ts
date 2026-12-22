import { crossingBox, crossingUnits } from './crossings'
import { lotBox } from './lots'
import { clamp } from '../track'
import {
  ends,
  footprint,
  geometry,
  get,
  joins,
  lineBox,
  oriented,
  plan,
  project,
  runningRails,
  shedBox,
  type Box,
  type Crop,
  type Landscape,
  type Layout,
  type Point,
} from './layout'

import { hash, noise, smooth } from '../noise'
export { hash, noise, smooth } from '../noise'
export const waterLevel = -1.32
const seedRange = 0x100000000
export function newSeed(p: Point) {
  return hash(Math.floor(p.x), Math.floor(p.y)) * seedRange
}

// Keep old layouts' river bends until the first edit. Then keep the seed
// with the shape, independent of the location of either end.
export function terrainSeed(a: Landscape) {
  return a.seed ?? (a.kind === 'river' ? newSeed(a) : 0)
}

type Area = Box & Pick<Landscape, 'seed'>
export function areaBox(a: Landscape): Area {
  return { ...lineBox(a), seed: a.seed }
}

export type Field = Box & { crop: Crop; vertical: boolean }
export function farm(a: Landscape): Field {
  const b = lineBox(a)
  return { ...b, crop: a.crop ?? 'grain', vertical: a.rows ? a.rows === 'y' : b.h > b.w }
}

export function nearby<T extends Box>(areas: T[], x: number, y: number, size: number) {
  return areas.filter((b) => Math.abs(x - b.x) <= (b.w + size) / 2 && Math.abs(y - b.y) <= (b.h + size) / 2)
}

export function fieldAt(fields: Field[], x: number, y: number) {
  for (let i = fields.length - 1; i >= 0; i--) {
    const b = fields[i]
    if (Math.abs(x - b.x) < b.w / 2 - 0.6 && Math.abs(y - b.y) < b.h / 2 - 0.6) return b
  }
}

export function hillHeight(a: Landscape) {
  return a.height ?? Math.round(clamp(Math.min(Math.abs(a.x - a.x2), Math.abs(a.y - a.y2)) * 0.23, 2, 160))
}

// A warped ridge with branching spurs and smaller gullies. Window the
// displacement at the boundary, so adjoining hills have no vertical seam.
export function relief(a: Landscape, x: number, y: number) {
  const { w, h, x: cx, y: cy } = lineBox(a)
  if (!w || !h) return 0
  const u = ((x - cx) * 2) / w,
    v = ((y - cy) * 2) / h
  if (Math.abs(u) >= 1 || Math.abs(v) >= 1) return 0
  const scale = Math.min(w, h)
  const phase = (a.seed ?? 0) / seedRange
  const p = (x - cx) / scale + w * 0.0123 + 41 * phase,
    q = (y - cy) / scale + h * 0.0137 - 29 * phase
  const bend = noise(p * 2.7, q * 2.7) - 0.5
  const spur = noise(p * 5 + 4.13, q * 5) - 0.5
  const along = w > h ? u : v
  const cross = (w > h ? v : u) + 0.53 * bend + 0.19 * spur + along * 0.48 * Math.sin(2 * Math.PI * phase)
  // Warp both the crest and the toe. Keep the final few metres smooth
  // where the slope meets the surrounding meadow.
  const extent = Math.hypot(cross * 0.96, along + 0.09 * spur)
  const mask =
    smooth((1 - Math.max(Math.abs(u), Math.abs(v))) * 6) * smooth((1 - extent + 0.13 * bend + 0.08 * spur) * 3.2)
  const ridge = Math.max(0, 1 - Math.hypot(cross, along * 0.48))
  const folds = 1 - Math.abs(2 * noise(p * 6 + 2 * bend, q * 6 + spur) - 1)
  const detail = noise(p * 17, q * 17) - 0.5
  return hillHeight(a) * mask * ridge * (0.8 + 0.36 * bend + 0.19 * spur + 0.31 * folds + 0.085 * detail)
}

// A shared, closed boundary for planting, water and the plan. Evaluate
// radial noise on a circle so neither end of the outline has a seam.
function edge(b: Area, u: number, v: number) {
  const offset = b.w * 0.039 + b.h * 0.017 + ((b.seed ?? 0) / seedRange) * 43
  return (
    0.846 +
    0.22 * (noise(u * 2.7 + offset, v * 2.7) - 0.5) +
    0.095 * (noise(u * 7, v * 7 - offset) - 0.5) +
    0.036 * (noise(u * 18, v * 18) - 0.5)
  )
}
export function outline(b: Area) {
  return Array.from({ length: 128 }, (_, i) => {
    const a = (2 * Math.PI * i) / 128,
      u = Math.cos(a),
      v = Math.sin(a),
      r = edge(b, u, v)
    return { x: b.x + (u * r * b.w) / 2, y: b.y + (v * r * b.h) / 2 }
  })
}
export function edgeDistance(b: Area, x: number, y: number) {
  if (!b.w || !b.h) return Infinity
  const dx = (2 * (x - b.x)) / b.w,
    dy = (2 * (y - b.y)) / b.h
  const r = Math.sqrt(dx * dx + dy * dy)
  if (r < 0.00001) return -0.42 * Math.min(b.w, b.h)
  const u = dx / r,
    v = dy / r
  return ((r - edge(b, u, v)) * 0.5) / Math.sqrt((u / b.w) ** 2 + (v / b.h) ** 2)
}

export const riverWidth = (a: Landscape) => a.width ?? 14

// Keep both clicked endpoints fixed so reaches can join. Share the same
// centreline with the plan, bridge spans, bank mesh and planting exclusions.
export function riverPath(a: Landscape) {
  const dx = a.x2 - a.x,
    dy = a.y2 - a.y,
    len = Math.hypot(dx, dy)
  const steps = Math.max(1, Math.ceil(len / 7))
  const phase = (terrainSeed(a) / seedRange) * 6.28
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps,
      d = t * len
    const f =
      i === 0 || i === steps
        ? 0
        : Math.min(0.058, 12 / len) *
          Math.sin(Math.PI * t) *
          (Math.sin(d / 46 + phase) + 0.28 * Math.sin(d / 17 + 1.6 * phase))
    return { x: a.x + dx * t - dy * f, y: a.y + dy * t + dx * f }
  })
}

type Distance = ((x: number, y: number) => number) & { road?: boolean }
const cell = 48
const key = (i: number, j: number) => i * 10000 + j
// Store distance functions in a sparse grid. Each query only visits nearby
// spans, even along a line many kilometres long.
class Distances {
  private bins = new Map<number, Distance[]>()
  private large: Distance[] = []
  add(x: number, y: number, w: number, h: number, fn: Distance) {
    // A lake can span a district. Avoid allocating every grid cell in it.
    if (w * h > 1024 * cell * cell) {
      this.large.push(fn)
      return
    }
    for (let i = Math.floor((x - w) / cell); i <= Math.floor((x + w) / cell); i++)
      for (let j = Math.floor((y - h) / cell); j <= Math.floor((y + h) / cell); j++) {
        const k = key(i, j)
        let bin = this.bins.get(k)
        if (!bin) this.bins.set(k, (bin = []))
        bin.push(fn)
      }
  }
  distance(x: number, y: number, ignoreRoads = false) {
    let best = 32
    const bin = this.bins.get(key(Math.floor(x / cell), Math.floor(y / cell)))
    if (bin) for (const fn of bin) if (!ignoreRoads || !fn.road) best = Math.min(best, fn(x, y))
    for (const fn of this.large) if (!ignoreRoads || !fn.road) best = Math.min(best, fn(x, y))
    return best
  }
  // The detailed grid only needs 32 m for clearances and planting. Query
  // more distant spans on the coarse lattice used by tall cuttings.
  nearest(x: number, y: number, limit: number) {
    let best = limit
    for (const f of this.large) best = Math.min(best, f(x, y))
    if (!this.bins.size) return best
    const u = Math.floor(x / cell),
      v = Math.floor(y / cell)
    for (let n = 0; n * cell < best + cell; n++) {
      for (let i = u - n; i <= u + n; i++)
        for (let j = v - n; j <= v + n; j++) {
          if (n && Math.abs(i - u) !== n && Math.abs(j - v) !== n) continue
          const bin = this.bins.get(key(i, j))
          if (bin) for (const f of bin) best = Math.min(best, f(x, y))
        }
    }
    return best
  }
  box(b: Box, extra = 0, road = false) {
    const w = b.w / 2 + extra,
      h = b.h / 2 + extra
    const measure: Distance = (x, y) => Math.max(Math.abs(x - b.x) - w, Math.abs(y - b.y) - h)
    if (road) measure.road = true
    this.add(b.x, b.y, w + 32, h + 32, measure)
  }
  span(a: Point, b: Point, r: number) {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      len2 = dx * dx + dy * dy || 1
    this.add(a.x + dx / 2, a.y + dy / 2, Math.abs(dx) / 2 + r + 32, Math.abs(dy) / 2 + r + 32, (x, y) => {
      const u = x - a.x,
        v = y - a.y,
        t = clamp((u * dx + v * dy) / len2, 0, 1)
      return Math.sqrt((u - t * dx) ** 2 + (v - t * dy) ** 2) - r
    })
  }
}

// All distances in plan metres. The railway remains level through cuttings.
export class Land {
  readonly crossings: Box[]
  readonly rail = new Distances()
  readonly hard = new Distances()
  readonly masts = new Distances()
  readonly banks = new Distances()
  readonly hills: Landscape[] = []
  readonly woods: Area[] = []
  readonly fields: Field[] = []
  private grades = new Map<number, number>()
  private horizon = 32
  constructor(m: Layout) {
    this.crossings = crossingUnits(m).map(crossingBox)
    for (const a of m.terrain ?? []) {
      if (a.kind === 'hill') {
        this.hills.push(a)
        this.horizon = Math.max(this.horizon, hillHeight(a) * 2.3 + 24)
      }
      if (a.kind === 'woods') this.woods.push(areaBox(a))
      if (a.kind === 'field') this.fields.push(farm(a))
      if (a.kind === 'lake') {
        const b = areaBox(a)
        this.banks.add(b.x, b.y, b.w / 2 + 32, b.h / 2 + 32, (x, y) => edgeDistance(b, x, y))
      }
      if (a.kind === 'river') {
        const points = riverPath(a)
        for (let i = 1; i < points.length; i++) this.banks.span(points[i - 1], points[i], riverWidth(a) / 2)
      }
    }
    for (const t of runningRails(m)) {
      for (let d = t.start; d < t.end; d += 80) this.rail.span(plan(t, d), plan(t, Math.min(d + 80, t.end)), 5)
    }
    for (const c of joins(m)) {
      const curve = 'at' in c ? undefined : geometry(m, c)
      if (curve?.reason) continue
      const length = curve?.length ?? ends(m, c)[0].length
      const point = (d: number) => {
        if (!curve) return project(m, { rail: c.id, x: d })
        const p = curve.at(d)
        return { x: p.z, y: -p.x }
      }
      let prev = point(0)
      for (let d = 0; d < length; d += 10) {
        const next = point(Math.min(length, d + 10))
        this.rail.span(prev, next, 5.3)
        prev = next
      }
    }
    for (const p of m.town ?? []) this.hard.box(lotBox(p))
    for (const r of m.roads) if (r.x === r.x2 || r.y === r.y2) this.hard.box(lineBox(r), 4, true)
    for (const f of m.fences ?? []) this.hard.span(f, { x: f.x2, y: f.y2 }, 0.35)
    for (const a of m.sites) {
      this.hard.box(footprint(m, a))
      const t = get(m.tracks, a.rail)
      this.hard.box(oriented(t, { x: a.x, y: t.y, w: 6, h: 10 }))
    }
    for (const g of m.gates ?? []) if (g.shed) this.hard.box(shedBox(m, g))
  }
  space(x: number, y: number, r: number) {
    return this.rail.distance(x, y) > r && this.hard.distance(x, y) > r && this.banks.distance(x, y) > r + 1
  }
  // Keep the edge of a field consistent at every mesh resolution. Measure
  // the grade over four metres, as for the detailed ground normals.
  arable(x: number, y: number, height: number) {
    if (height < 1.6 || !this.hills.length) return true
    const dx = this.height(x + 2, y) - this.height(x - 2, y)
    const dy = this.height(x, y + 2) - this.height(x, y - 2)
    return dx * dx + dy * dy < (4 * 0.36) ** 2
  }
  private clearance(x: number, y: number, near: number) {
    if (near <= 18) return near
    const step = 16,
      i = Math.floor(x / step),
      j = Math.floor(y / step)
    const at = (a: number, b: number) => {
      const k = key(a, b)
      const cached = this.grades.get(k)
      if (cached !== undefined) return cached
      const u = a * step,
        v = b * step
      let d = this.rail.nearest(u, v, this.horizon)
      d = this.hard.nearest(u, v, d)
      d = this.banks.nearest(u, v, d)
      if (this.grades.size >= 30000) this.grades.clear()
      this.grades.set(k, d)
      return d
    }
    const u = x / step - i,
      v = y / step - j
    const far =
      (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v
    return near + (far - near) * smooth((near - 18) / 14)
  }
  height(
    x: number,
    y: number,
    rail = this.rail.distance(x, y),
    hard = this.hard.distance(x, y),
    bank = this.banks.distance(x, y),
  ) {
    const gap = Math.min(rail, hard)
    let hill = 0
    for (const a of this.hills) {
      if (x < Math.min(a.x, a.x2) || x > Math.max(a.x, a.x2) || y < Math.min(a.y, a.y2) || y > Math.max(a.y, a.y2))
        continue
      hill = Math.max(hill, relief(a, x, y))
    }
    const roll = 2.6 * (noise(x / 80 + 43, y / 80) - 0.4) + 0.48 * (noise(x / 13, y / 13) - 0.5)
    // Taper slopes into the right of way. A wet channel is always below
    // the valley floor, with space beneath the deck at a bridge.
    const nearby = Math.min(gap, bank)
    if (hill > 0) {
      const d = hill > 10 && nearby > 18 ? this.clearance(x, y, nearby) : nearby
      hill = Math.min(hill, Math.max(0, d - 2) * 0.66)
    }
    const rise = (hill + Math.max(-0.18, roll)) * smooth((gap - 2) / 11) * smooth(bank / 8)
    // Let the two banks erode independently within the planting margin.
    // The deeper bed leaves room for girders and a cap on each pier.
    const shore =
      Math.abs(bank) < 5 ? bank + 1.53 * (noise(x / 14, y / 14) - 0.5) + 0.65 * (noise(x / 4, y / 4) - 0.5) : bank
    const channel = 2 * (waterLevel + 0.18) * smooth((3.45 - shore) / 6.9)
    return -0.18 - 0.081 * smooth((-rail - 1.6) / 1.4) + rise + channel
  }
}
