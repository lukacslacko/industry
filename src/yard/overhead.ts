import type { Land } from './landform'
import {
  diagonalSections,
  ends,
  geometry,
  heading,
  incline,
  isTurn,
  junctions,
  plan,
  planEnds,
  project,
  turnoutShape,
  trackWire,
  wireRuns,
  wired,
  type Layout,
  type Point,
  type Rail,
} from './layout'

const eps = 1e-5
const reach = 45
export const wireTolerance = 0.34
export type WireSpan = { rail: string; a: Point; b: Point }
export type Foot = Point & { bridge: boolean }
export type Support = { contacts: Point[]; feet: Foot[]; normal: Point }
type Run = { a: Point; b: Point; rail: string }
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const lerp = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const key = (p: Point) => Math.round(p.x * 1e5) + ',' + Math.round(p.y * 1e5)
const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y

// Approximate the track by taut chords. Test both halves of an S bend,
// whose midpoint can lie exactly on the line joining its ends.
export function chords(length: number, at: (s: number) => Point) {
  const values = [0]
  function add(start: number, end: number) {
    const a = at(start),
      b = at(end)
    const n = Math.max(4, Math.ceil((end - start) / 2))
    for (let i = 1; i < n; i++) {
      const t = i / n
      if (distance(at(start + (end - start) * t), lerp(a, b, t)) > wireTolerance - 0.014 && end - start > 1) {
        const half = (start + end) / 2
        add(start, half)
        add(half, end)
        return
      }
    }
    values.push(end)
  }
  const spans = Number.isFinite(length) ? Math.ceil(length / reach) : 0
  for (let i = 0; i < spans; i++) add((length * i) / spans, (length * (i + 1)) / spans)
  return values
}

// Contact runs meet on the axes of a ladder, never on a separate short
// curve at each toe. Use common transverse planes for all the roads in a
// station. A shared node carries the messenger, contact and every branch.
export function wirePlan(m: Layout) {
  const joints = junctions(m)
  const groups = new Map<string, { vertical: boolean; runs: Run[] }>()
  const spans: WireSpan[] = []
  const nodes = new Map<string, Point>()
  const supports: { contacts: Point[]; normal: Point }[] = []
  const fixed = new Set<Point>()
  const seen = new Set<string>()
  const node = (p: Point) => {
    const id = key(p)
    if (!nodes.has(id)) nodes.set(id, { x: p.x, y: p.y })
    return nodes.get(id)!
  }
  function connect(rail: string, a: Point, b: Point) {
    if (distance(a, b) < eps) return
    const id = [key(a), key(b)].sort().join('/')
    if (seen.has(id)) return
    seen.add(id)
    spans.push({ rail, a, b })
  }
  function support(contacts: Point[], normal: Point) {
    const fresh = [...new Set(contacts)].filter((p) => !fixed.has(p))
    if (!fresh.length) return
    supports.push({ contacts: fresh, normal })
    for (const p of fresh) fixed.add(p)
  }
  function straight(t: Rail, a: Point, b: Point, rail = t.id) {
    const vertical = heading(t) % 2 !== 0
    const length = Math.abs(vertical ? a.y - b.y : a.x - b.x)
    if (!Number.isFinite(length) || length < eps) return
    const id = (t.station ?? '') + ':' + Number(vertical)
    if (!groups.has(id)) groups.set(id, { vertical, runs: [] })
    const reverse = vertical ? a.y > b.y : a.x > b.x
    groups.get(id)!.runs.push(reverse ? { rail, a: b, b: a } : { rail, a, b })
  }
  const curved: { rail: string; length: number; at: (s: number) => Point & { yaw: number } }[] = []
  const limits = new Map(m.tracks.map((t) => [t, planEnds(t, joints)]))
  // Legacy paired-arc crossovers have no separate diagonal record.
  // Intersect the common tangent with the two parallel wires.
  for (const p of m.switches) {
    const d = incline(m, p)
    if (!wired(m, p.id, undefined, joints)) continue
    const [a, b] = ends(m, p)
    if (isTurn(p)) {
      curved.push({ rail: p.id, length: a.length, at: (s) => project(m, { rail: p.id, x: s }) })
      continue
    }
    if (d) {
      const q = joints.find((j) => j.arms.includes(p))!
      // Only a steep legacy turnout or isolated old arc override can
      // need its own wire to remain within reach of the collector.
      if (
        q.radius * (1 - Math.cos(q.theta / 2)) > 0.65 ||
        (p.wired && (!trackWire(q.h, p.at) || !wired(m, d.id, q.s + p.dir * q.toe, joints)))
      )
        curved.push({ rail: p.id, length: q.length, at: (s) => project(m, { rail: p.id, x: s }) })
      continue
    }
    const { arc, theta } = turnoutShape(m, p)
    const radius = arc / theta
    if (radius * (1 - Math.cos(theta / 2)) > wireTolerance) {
      curved.push({ rail: p.id, length: a.length, at: (s) => project(m, { rail: p.id, x: s }) })
      continue
    }
    const toe = radius * Math.tan(theta / 2)
    const first = a.x + toe,
      last = b.x - toe
    if (a.stub) limits.get(a.rail)!.end = first
    if (b.stub) limits.get(b.rail)!.start = last
    straight(a.rail, plan(a.rail, first), plan(b.rail, last), p.id)
    if (!trackWire(a.rail, a.x, 1)) straight(a.rail, plan(a.rail, a.x), plan(a.rail, first), p.id)
    if (!trackWire(b.rail, b.x, -1)) straight(b.rail, plan(b.rail, last), plan(b.rail, b.x), p.id)
  }
  for (const [t, { start, end }] of limits) {
    for (const s of wireRuns({ ...t, start, end })) if (s.wired) straight(t, plan(t, s.start), plan(t, s.end))
  }
  for (const d of m.diagonals ?? []) {
    const pieces = diagonalSections(m, d, joints)
    const { start, end } = planEnds(d, joints)
    if (!pieces.length && d.wired) straight(d, plan(d, start), plan(d, end))
    for (const [i, piece] of pieces.entries())
      if (piece.wired)
        straight(d, plan(d, i ? piece.start : start), plan(d, i === pieces.length - 1 ? end : piece.end))
  }
  for (const c of m.curves ?? []) {
    if (!wired(m, c.id, undefined, joints)) continue
    const path = geometry(m, c)
    if (!path.reason && path.length > eps)
      curved.push({
        rail: c.id,
        length: path.length,
        at: (s) => {
          const p = path.at(s)
          return { x: p.z, y: -p.x, yaw: p.yaw }
        },
      })
  }
  for (const { vertical, runs } of groups.values()) {
    const along = (p: Point) => (vertical ? p.y : p.x)
    const normal = vertical ? { x: 1, y: 0 } : { x: 0, y: 1 }
    const across = (p: Point) => dot(p, normal)
    const anchors = runs
      .flatMap(({ a, b }) => [along(a), along(b)])
      .sort((a, b) => a - b)
      .filter((u, i, list) => !i || u - list[i - 1] > eps)
    const planes = [anchors[0]]
    for (let i = 1; i < anchors.length; i++) {
      const a = anchors[i - 1],
        b = anchors[i]
      const count = Math.ceil((b - a - eps) / reach)
      for (let j = 1; j <= count; j++) planes.push(a + ((b - a) * j) / count)
    }
    const prior = new Map<Run, Point>()
    for (const u of planes) {
      const contacts = new Set<Point>()
      for (const run of runs) {
        const { a, b, rail } = run
        const l = along(a),
          r = along(b)
        if (u < l - eps || u > r + eps) continue
        const p = node(lerp(a, b, Math.max(0, Math.min(1, (u - l) / (r - l)))))
        const last = prior.get(run)
        if (last) connect(rail, last, p)
        prior.set(run, p)
        contacts.add(p)
      }
      let batch: Point[] = []
      for (const p of [...contacts].sort((a, b) => across(a) - across(b))) {
        if (batch.length && (across(p) - across(batch.at(-1)!) > 21 || across(p) - across(batch[0]) > 34)) {
          support(batch, normal)
          batch = []
        }
        batch.push(p)
      }
      support(batch, normal)
    }
  }
  for (const { rail, length, at } of curved) {
    let previous: Point | undefined
    for (const s of chords(length, at)) {
      const point = at(s)
      const p = node(point)
      if (previous) connect(rail, previous, p)
      support([p], { x: Math.sin(point.yaw), y: Math.cos(point.yaw) })
      previous = p
    }
  }
  return { spans, supports }
}

// Plan footings before streaming so neighbouring spans use the same
// mast. Keep the vehicle envelope, platforms, roads and lever stands free.
export function supportPlan(plan: ReturnType<typeof wirePlan>, land: Land, obstacles: Point[] = []): Support[] {
  const used = new Map<string, Point[]>()
  function bin(p: Point) {
    return Math.floor(p.x / 10) + ',' + Math.floor(p.y / 10)
  }
  function remember(p: Point) {
    const id = bin(p)
    if (!used.has(id)) used.set(id, [])
    used.get(id)!.push(p)
  }
  for (const p of obstacles) remember(p)
  function blocked(p: Point) {
    for (const x of [-2, 0, 2])
      for (const y of [-2, 0, 2]) {
        const binKey = bin({ x: p.x + x, y: p.y + y })
        if (used.get(binKey)?.some((q) => distance(p, q) < 1.9)) return true
      }
    return false
  }
  const frames: Support[] = []
  for (const { contacts, normal: n } of plan.supports) {
    const a = contacts[0],
      b = contacts.at(-1)!
    function site(p: Point, side: number) {
      const bridge = land.banks.distance(p.x, p.y) < 3.5
      let best: (Foot & { score: number }) | undefined
      for (const shift of [0, 2, -2, 4, -4, 7, -7, 11, -11])
        for (const offset of bridge
          ? [3.65, 4.2, 4.8, 6, 9, 13.5]
          : [4.5, 5.25, 6, 7.5, 9, 10.5, 12, 13.5, 15, 18, 22.5, 27, 31.5]) {
          const score = offset + Math.abs(shift) * 1.8
          if (best && score >= best.score) break
          const x = p.x + n.x * side * offset - n.y * shift,
            y = p.y + n.y * side * offset + n.x * shift
          if (land.rail.distance(x, y) < -1.69 || land.hard.distance(x, y) < 0.7 || blocked({ x, y })) continue
          if (!bridge && land.banks.distance(x, y) < 0.5) continue
          best = { x, y, bridge, score }
          break
        }
      return best
    }
    const left = site(a, -1),
      right = site(b, 1)
    const options = [left, right].filter((f): f is NonNullable<typeof f> => !!f)
    if (!options.length) {
      // A dense fan or a large crossing can occupy a whole transverse
      // plane. Try a skew portal, staying off roads and clear of stock.
      for (let radius = 15; !options.length && radius < 100000; radius *= 1.5) {
        for (const shift of [0, radius, -radius]) {
          for (const side of [-1, 1]) {
            const p = side < 0 ? a : b
            for (const d of shift ? [4.5, 9, radius] : [radius]) {
              const x = p.x + n.x * side * d - n.y * shift,
                y = p.y + n.y * side * d + n.x * shift
              if (land.rail.distance(x, y) < -1.69 || land.hard.distance(x, y) < 0.7 || blocked({ x, y })) continue
              const bridge = land.banks.distance(x, y) < 0.5
              if (bridge && d > 5) continue
              options.push({ x, y, score: d + Math.abs(shift), bridge })
              break
            }
          }
          if (options.length) break
        }
      }
    }
    const feet =
      options.length === 2 && a === b && Math.min(...options.map((f) => f.score)) <= 8
        ? [options[0].score <= options[1].score ? options[0] : options[1]]
        : options
    for (const p of feet) remember(p)
    frames.push({ contacts, feet, normal: n })
  }
  return frames
}
