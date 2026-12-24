import {
  ends,
  geometry,
  get,
  heading,
  incline,
  minCentres,
  plan,
  planEnds,
  project,
  rotate,
  spacing,
  type Layout,
  type Point,
  type Position,
  type Rail,
} from './layout'
import type { Network } from './network'

// Schematic units. One normal row spacing and the run of one ladder step
// both occupy one cell. Preserve the order of every end, toe and crossing.
const cell = 100
type Span = { a: number; b: number; pitch: number }
const round = (n: number) => Math.round(n * 1e5) / 1e5

function axis() {
  const anchors = new Set<number>()
  const rows = new Set<number>()
  const spans: Span[] = []
  function mark(at: number, row = false) {
    anchors.add(round(at))
    if (row) rows.add(round(at))
  }
  function link(a: number, b: number, steps: number) {
    mark(a)
    mark(b)
    if (round(a) !== round(b))
      spans.push({ a: round(Math.min(a, b)), b: round(Math.max(a, b)), pitch: Math.abs(b - a) / steps })
  }
  function build() {
    // A turn through 90° swaps the roles of the two axes. Protect the
    // spacing of the new parallel tracks, even on a mixed-orientation plan.
    const parallels = [...rows].sort((a, b) => a - b)
    for (let i = 1; i < parallels.length; i++) {
      const a = parallels[i - 1],
        b = parallels[i]
      if (b - a <= spacing * 3) link(a, b, Math.max(1, (b - a) / spacing))
    }
    const keys = [...anchors].sort((a, b) => a - b)
    const out = [0]
    for (let i = 1; i < keys.length; i++) {
      const a = keys[i - 1],
        b = keys[i],
        length = b - a
      const fixed = spans.find((s) => s.a <= a && s.b >= b)
      // Empty stretches cost at most a few cells, even on kilometre leads.
      const distance = fixed ? length / fixed.pitch : Math.min(3.4, 1.18 * (length / 45) ** 0.78)
      out.push(out[i - 1] + cell * distance)
    }
    return (at: number) => {
      if (keys.length < 2) return 0
      let i = 1
      while (i < keys.length - 1 && keys[i] < at) i++
      return out[i - 1] + ((at - keys[i - 1]) * (out[i] - out[i - 1])) / (keys[i] - keys[i - 1])
    }
  }
  return { mark, link, build }
}

export type PointTile = {
  id: string
  at: Point
  // Unit vectors toward the positive ends of the two routes.
  straight: Point
  branch: Point
  // Direction from the common approach into the turnout. For a slip
  // both straights run through and a double slip can turn either way.
  turn: number
  slip: boolean
  double: boolean
}
export const offset = (p: Point, v: Point, n: number) => ({ x: p.x + v.x * n, y: p.y + v.y * n })
const between = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
export const vector = (a: Point, b: Point) => {
  const dx = b.x - a.x,
    dy = b.y - a.y
  const length = Math.max(1e-6, Math.abs(dx), Math.abs(dy))
  return { x: dx / length, y: dy / length }
}
export const normal = (v: Point) => ({ x: -v.y, y: v.x })

export function stationPlan(m: Layout, net: Network, portrait = false) {
  const joints = net.junctions.filter((j) => m.tracks.includes(j.h))
  const x = axis(),
    y = axis()
  // Two ladders in separate parts of the yard can use the same stretch
  // of the horizontal axis. Give them a common pitch so a 6 m step
  // doesn't stretch the end of a 9 m step away from its tile.
  let pitch = spacing
  const across = (a: Point, b: Point) => Math.min(Math.abs(a.x - b.x), Math.abs(a.y - b.y))
  function link(a: Point, b: Point) {
    const steps = Math.max(1, Math.min(4, across(a, b) / pitch))
    x.link(a.x, b.x, steps)
    y.link(a.y, b.y, steps)
  }
  const tracks = m.tracks.map((t) => {
    const { start, end } = planEnds(t, joints)
    const a = plan(t, start),
      b = plan(t, end)
    for (const p of [a, b]) {
      x.mark(p.x, !!(heading(t) % 2))
      y.mark(p.y, !(heading(t) % 2))
    }
    return { t, start, end, a, b }
  })
  const diagonals = (m.diagonals ?? []).map((d) => {
    const { start, end } = planEnds(d, joints)
    const positions = [start, ...joints.filter((j) => j.d === d).map((j) => j.s), end]
      .sort((a, b) => a - b)
      .filter((s, i, xs) => !i || s - xs[i - 1] > 1e-5)
    const points = positions.map((s) => plan(d, s))
    for (let i = 1; i < points.length; i++)
      pitch = Math.min(pitch, Math.max(minCentres, across(points[i - 1], points[i])))
    return { id: d.id, points, positions }
  })
  for (const { points } of diagonals) for (let i = 1; i < points.length; i++) link(points[i - 1], points[i])
  const older = m.switches
    .filter((p) => !incline(m, p))
    .map((p) => {
      const pair = ends(m, p)
      const points = pair.map((n) => plan(n.rail, n.x))
      link(points[0], points[1])
      return { id: p.id, points, pair }
    })
  const roads = net.roads.filter((r) => r.tracks.some((c) => m.tracks.some((t) => t.id === c.rail)))
  for (const r of roads) (r.along ? y : x).mark(r.at)
  const X = x.build(),
    Y = y.build()
  // Fit long yards to the display, keeping lettering upright. All
  // directions, including the neighbour arrows, use the same rotation.
  const corners = tracks.flatMap((t) => [t.a, t.b])
  const width = Math.max(0, ...corners.map((p) => X(p.x)))
  const height = Math.max(0, ...corners.map((p) => Y(p.y)))
  const turn = portrait && width > 1.2 * height ? 1 : !portrait && height > 1.2 * width ? 3 : 0
  const along = (t: Rail, dir = 1, across = 0) => rotate(heading(t) + turn, dir, across)
  const map = (p: Point) => rotate(turn, X(p.x), Y(p.y))
  const scaled = tracks.map(({ t, start, end, a, b }) => ({ t, start, end, a: map(a), b: map(b) }))
  const tiles: PointTile[] = []
  for (const j of joints) {
    const p = j.arms[0]
    if (!p || net.links.includes(p.id)) continue
    const straight = along(j.h),
      branch = along(j.h, 1, j.side)
    // On a ladder the uninterrupted road can itself be the diagonal.
    const main = j.h.start < j.x && j.x < j.h.end
    tiles.push({
      id: p.id,
      at: map(plan(j.h, j.x)),
      straight: main ? straight : branch,
      branch: main ? branch : straight,
      turn: main ? p.dir : -p.dir,
      slip: j.through,
      double: net.isDouble(p.id),
    })
  }
  for (const { id, pair, points } of older) {
    const branch = vector(map(points[0]), map(points[1]))
    for (const [i, n] of pair.entries())
      if (!n.stub)
        tiles.push({
          id,
          at: map(points[i]),
          straight: along(n.rail),
          branch,
          turn: n.dir,
          slip: false,
          double: false,
        })
  }
  const links: { id: string; points: Point[]; positions?: number[] }[] = [
    ...diagonals.map(({ id, points, positions }) => ({ id, points: points.map(map), positions })),
    ...older.map(({ id, points }) => ({ id, points: points.map(map) })),
  ]
  // Fit each bend into its projected endpoint box as a whole. Projecting
  // its interior through unrelated track rows would put kinks in the arc.
  const bends = new Map<string, (x: number) => Point>()
  for (const c of m.curves ?? []) {
    if (c.line) continue
    const shape = geometry(m, c)
    const a = shape.at(0),
      b = shape.at(shape.length)
    const from = { x: X(a.z), y: Y(-a.x) },
      to = { x: X(b.z), y: Y(-b.x) }
    const bend = (x: number) => {
      const p = shape.at(x)
      return rotate(
        turn,
        from.x + ((to.x - from.x) * (p.z - a.z)) / (b.z - a.z),
        from.y + ((to.y - from.y) * (p.x - a.x)) / (b.x - a.x),
      )
    }
    bends.set(c.id, bend)
    links.push({ id: c.id, points: Array.from({ length: 25 }, (_, i) => bend((shape.length * i) / 24)) })
  }
  function onRail(pos: Position) {
    // Interpolate on the drawn diagonal. A road or unrelated track end may
    // have introduced an extra compression boundary between its two ends.
    const d = diagonals.find((d) => d.id === pos.rail)
    if (!d || d.points.length < 2) return map(project(m, pos))
    let i = 1
    while (i < d.positions.length - 1 && d.positions[i] < pos.x) i++
    const f = (pos.x - d.positions[i - 1]) / (d.positions[i] - d.positions[i - 1])
    return between(map(d.points[i - 1]), map(d.points[i]), f)
  }
  function at(pos: Position) {
    const bend = bends.get(pos.rail)
    if (bend) return bend(pos.x)
    const j = joints.find((j) => j.arms.some((p) => p.id === pos.rail))
    if (j) {
      // Keep the train's position and direction as it turns inside a tile.
      const [a, b] = ends(m, get(m.switches, pos.rail))
      const t = pos.x / j.length
      const center = map(plan(j.h, j.x))
      const start = onRail({ rail: a.rail.id, x: a.x })
      const end = onRail({ rail: b.rail.id, x: b.x })
      return between(between(start, center, t), between(center, end, t), t)
    }
    const chord = older.find((o) => o.id === pos.rail)
    if (chord) {
      const [a, b] = chord.points.map(map)
      return between(a, b, pos.x / chord.pair[0].length)
    }
    return onRail(pos)
  }
  return { tracks: scaled, links, tiles, at, roads, map, along, turn }
}
