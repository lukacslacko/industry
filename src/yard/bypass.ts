import { commonTangent, guide, type Alignment, type Guide } from './alignment'
import { lotBox, parked } from './lots'
import {
  diagonal,
  ends,
  footprint,
  geometry,
  joins,
  lineAnchors,
  lineBox,
  plan,
  project,
  railBox,
  runningRails,
  shedBox,
  type Curve,
  type Layout,
  type Point,
} from './layout'

// Extra curves for a line that has to go around a station or another
// line. Try common tangents between circles near existing obstacles.
// All actual track is circular arcs and straights, including at the joins.
const radius = 50
const tau = 2 * Math.PI
const turns = [1, -1] as const
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const contact = (c: Guide, angle: number) => ({
  x: c.x + c.turn * radius * Math.sin(angle),
  y: c.y - c.turn * radius * Math.cos(angle),
})

// A coarse pass keeps the search cheap. Every proposed route is checked
// again against the complete yard with the normal metre-by-metre test.
function survey(m: Layout, except?: Curve) {
  type Obstacle = Point & { w: number; h: number; rr: number }
  const index = new Map<number, Obstacle[]>()
  const centres: Point[] = []
  const cell = (x: number) => Math.floor(x / 24)
  const key = (x: number, y: number) => x * 10000 + y
  function mark(p: Point, margin: number, w = 0, h = 0) {
    const box = { x: p.x, y: p.y, w: margin + w / 2, h: margin + h / 2, rr: w || h ? 0 : margin * margin }
    for (let i = cell(p.x - box.w); i <= cell(p.x + box.w); i++)
      for (let j = cell(p.y - box.h); j <= cell(p.y + box.h); j++) {
        const k = key(i, j)
        if (!index.has(k)) index.set(k, [])
        index.get(k)!.push(box)
      }
  }
  function blocked(x: number, y: number) {
    const group = index.get(key(cell(x), cell(y)))
    if (group)
      for (const t of group) {
        const dx = x - t.x,
          dy = y - t.y
        if (t.rr ? dx * dx + dy * dy < t.rr : Math.abs(dx) < t.w && Math.abs(dy) < t.h) return true
      }
    return false
  }
  for (const t of runningRails(m)) {
    if (diagonal(t)) {
      for (let d = t.start; d < t.end; d += 3) mark(plan(t, d), 6.6)
    } else {
      const box = railBox(t)
      mark(box, 6.3, box.w, box.h)
    }
    centres.push(plan(t, t.start), plan(t, t.end))
  }
  for (const c of joins(m)) {
    if (c === except) continue
    const path = 'at' in c ? undefined : geometry(m, c)
    if (path?.reason) continue
    const length = path?.length ?? ends(m, c)[0].length
    const point = (d: number) => {
      if (!path) return project(m, { rail: c.id, x: d })
      const { x, z } = path.at(d)
      return { x: z, y: -x }
    }
    for (let d = 0; d < length; d += 3) mark(point(d), 6.6)
    for (let d = 28; d < length; d += 70) centres.push(point(d))
  }
  for (const r of m.roads) {
    const box = lineBox(r)
    mark(box, 7, box.w, box.h)
    centres.push(r, { x: r.x2, y: r.y2 })
  }
  for (const f of m.fences ?? []) {
    const n = Math.ceil(Math.hypot(f.x2 - f.x, f.y2 - f.y) / 3)
    for (let i = 0; i < n; i++) mark({ x: f.x + ((f.x2 - f.x) * i) / n, y: f.y + ((f.y2 - f.y) * i) / n }, 3.8)
  }
  for (const s of m.sites) {
    const box = footprint(m, s)
    mark(box, 3.5, box.w, box.h)
  }
  for (const g of m.gates ?? [])
    if (g.shed) {
      const box = shedBox(m, g)
      mark(box, 3.5, box.w, box.h)
    }
  for (const t of m.town ?? []) {
    const box = lotBox(t)
    mark(box, parked(t.building) ? 9.9 : 7.4, box.w, box.h)
  }
  return { centres, blocked }
}

type Step = { i: number; angle: number; length: number; score: number; route: number[] }

export function* bypass(m: Layout, c: Curve, except?: Curve): Generator<Alignment> {
  const { a, b } = lineAnchors(m, c)
  const { centres, blocked } = survey(m, except)
  const points: Point[] = []
  const priority = (p: Point) => distance(a, p) + distance(p, b)
  for (const p of centres.sort((l, r) => priority(l) - priority(r))) {
    if (points.length >= 72) break
    if (!points.some((q) => distance(p, q) < 20)) points.push(p)
  }
  // Indices 0 and 1 are the two directions of curvature at departure,
  // 2 and 3 at arrival. Intermediate circles are saved only if used.
  const circles = [
    ...turns.map((t) => guide(a, t, radius)),
    ...turns.map((t) => guide(b, t, radius)),
    ...points.flatMap(({ x, y }) => turns.map((turn) => ({ x, y, turn }))),
  ]
  // A change of curvature shortly after leaving a station (or before
  // arrival) lets a train clear a nearby line before the main bend.
  for (const p of [a, b])
    for (const turn of turns) {
      const sign = p === a ? 1 : -1
      const base = guide(p, turn, radius)
      for (const k of [0.6, 1.5, 2.5])
        circles.push({
          ...base,
          x: base.x + sign * k * radius * Math.cos(p.angle),
          y: base.y + sign * k * radius * Math.sin(p.angle),
        })
      for (const k of [1 / 6, 1 / 3, 1 / 2, 2 / 3, 5 / 6]) {
        const angle = p.angle + k * Math.PI * turn * sign
        circles.push(guide({ ...contact(base, angle), angle }, -turn as -1 | 1, radius))
      }
    }
  // A tangent running close beside an approach can enter on either
  // side of a neighbouring end. Include space for the parallel rail.
  const nearbyEnds = m.tracks.flatMap((t) =>
    [t.start, t.end].map((x) => {
      const p = plan(t, x)
      return { t, x, near: Math.min(distance(a, p), distance(b, p)) }
    }),
  )
  for (const { t, x } of nearbyEnds
    .filter((e) => e.near <= radius * 3)
    .sort((l, r) => l.near - r.near)
    .slice(0, 6))
    for (const turn of turns)
      for (const gap of [-11, 14]) circles.push({ ...plan(t, x, t.y + turn * (radius + gap)), turn })
  // About 2.45 metres between tests. A prefix sum around each circle
  // lets every arriving and departing tangent share the same samples.
  const rings: Uint16Array[] = []
  const n = 128
  function bend(i: number, from: number, to: number, travelled: number) {
    const q = circles[i]
    const turn = ((((to - from) * q.turn) % tau) + tau) % tau
    if (turn > tau - 1e-7) return 0
    const len = turn * radius
    const lo = Math.max(0, 8 - travelled),
      hi = len - (i === 2 || i === 3 ? 8 : 0)
    if (lo > hi) return len
    if (!rings[i]) {
      const ring = (rings[i] = new Uint16Array(2 * n + 1))
      for (let j = 0; j < n; j++) {
        const p = contact(q, (q.turn * tau * j) / n)
        ring[j + 1] = ring[j] + Number(blocked(p.x, p.y))
      }
      for (let j = 1; j <= n; j++) ring[n + j] = ring[n] + ring[j]
    }
    const start = (((((from * q.turn) % tau) + tau) % tau) * n) / tau
    const j = Math.ceil(start + (lo * n) / (radius * tau)),
      k = Math.floor(start + (hi * n) / (radius * tau))
    return rings[i][j] === rings[i][k + 1] ? len : undefined
  }
  const lines = new Map<number, { angle: number; length: number; clear?: boolean } | undefined>()
  // A* over incoming tangents. Use the distance remaining in a straight
  // line as a lower bound. Keep a shortest arrival per 15 degree sector
  // so distant or obstructed ends have a bounded search during a drag.
  const open: Step[] = [0, 1].map((i) => ({ i, angle: a.angle, length: 0, score: 0, route: [i] }))
  const best = new Map<number, number>()
  const key = (s: Step) => s.i * 32 + (Math.round(((((s.angle % tau) + tau) % tau) * 24) / tau) % 24)
  let checked = 0
  for (let z = 0; z < 450 && open.length; z++) {
    const s = open.pop()!
    if (s.i === 2 || s.i === 3) {
      if (++checked > 12) return
      yield {
        radius,
        first: circles[s.route[0]].turn,
        last: circles[s.i].turn,
        via: s.route.slice(1, -1).map((i) => circles[i]),
      }
      continue
    }
    if (s.length > (best.get(key(s)) ?? Infinity)) continue
    for (let i = 2; i < circles.length; i++) {
      const final = i === 2 || i === 3
      if (final ? s.route.length === 1 : s.route.length >= 13 || s.route.includes(i)) continue
      const code = s.i * circles.length + i
      if (!lines.has(code)) lines.set(code, commonTangent(circles[s.i], circles[i], radius))
      const t = lines.get(code)
      if (!t || t.clear === false) continue
      const d = bend(s.i, s.angle, t.angle, s.length)
      if (d === undefined) continue
      const before = s.length + d,
        entry = before + t.length
      const last = final ? bend(i, t.angle, b.angle, entry) : 0
      if (last === undefined) continue
      const length = entry + last
      const step = {
        i,
        angle: t.angle,
        length,
        score: length + (final ? 0 : distance(contact(circles[i], t.angle), b)),
        route: [...s.route, i],
      }
      if (!final && length >= (best.get(key(step)) ?? Infinity)) continue
      if (!t.clear) {
        const from = contact(circles[s.i], t.angle)
        const dx = Math.cos(t.angle),
          dy = Math.sin(t.angle)
        let clear = true
        for (let x = 0; x < t.length; x += 3) {
          if (before + x <= 8 || (final && length - before - x <= 8)) continue
          if (blocked(from.x + x * dx, from.y + x * dy)) {
            clear = false
            break
          }
        }
        if (s.i < 2 || before > 8) t.clear = clear
        if (!clear) continue
      }
      if (!final) best.set(key(step), length)
      let lo = 0,
        hi = open.length
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (open[mid].score > step.score) lo = mid + 1
        else hi = mid
      }
      open.splice(lo, 0, step)
    }
  }
}
