import { timetableIssue, type Timetable } from './timetable'
import type { Livery } from '../liveries'
import { actions, cargoNames, cargoOf, deliveries, outputOf, serves, type Cargo, type Facility } from './industries'
export { actions, cargoNames, cargoLabel, serves, sites, type Cargo, type Facility } from './industries'
import { lotBox, parked, type TownPiece, type OfficeKind } from './lots'
import { alignmentShape, type Alignment } from './alignment'
import { radius as turnoutRadius, ENGINE, ELECTRIC, WAGON, yardMark } from '../track'
import { gauge } from '../gauge'

// Screen right is world +Z, screen down is -X, as on the order diagram.
export const trackGrid = 3
export const minCentres = 2 * trackGrid
export const coordinateLimit = 25000
export const railLimits = { tracks: 320, switches: 96, diagonals: 32, metres: 100000 } as const
export const maxCentres = Math.floor(coordinateLimit / trackGrid) * trackGrid
// Older paired-arc switches and imported route ladders have fixed dimensions.
// The editor draws 1 in 5 diagonals on the 3 m grid instead.
export const spacing = 9, run = 43
export type Side = 1 | -1
// Heading is the clockwise quarter-turn from the original horizontal grid.
// Chainage is local to the track, independent of travel direction.
export type Rail = {
  // On a straight, wired describes the first section. Power changes
  // only at these switch centres, in increasing local metres.
  wired?: boolean
  wireBreaks?: number[]
  through?: boolean
  // Minimum straight supplied with a switch block. Drawing more rail
  // takes ownership of it so removing the block keeps the new track.
  support?: true
  station?: string
  id: string
  start: number
  end: number
  y: number
  heading?: number
}
// Section limits are local distances between the centres of two rows.
// They survive track renames, station copies and moving the whole ladder.
export type Section = { start: number; end: number; wired?: boolean; through?: boolean }
export type Diagonal = Rail & {
  origin: number
  slope: number
  grid?: true
  automatic?: true
  sections?: Section[]
}
export const diagonal = (r: Rail): r is Diagonal => 'slope' in r
export const heading = (t: Rail) => t.heading ?? 0
export const angle = (t: Rail) => (heading(t) * Math.PI) / 2 + (diagonal(t) ? Math.atan(1 / t.slope) : 0)
export function rotate(h: number, x: number, y: number): Point {
  switch ((h + 4) % 4) {
    case 1:
      return { x: -y, y: x }
    case 2:
      return { x: -x, y: -y }
    case 3:
      return { x: y, y: -x }
    default:
      return { x, y }
  }
}
export function plan(r: Rail, x: number, y = r.y) {
  if (!diagonal(r)) return rotate(heading(r), x, y)
  const a = angle(r),
    p = rotate(heading(r), r.origin, r.y)
  return {
    x: p.x + x * Math.cos(a) - (y - r.y) * Math.sin(a),
    y: p.y + x * Math.sin(a) + (y - r.y) * Math.cos(a),
  }
}
export function local(r: Rail, p: Point) {
  if (!diagonal(r)) return rotate(-heading(r), p.x, p.y)
  const o = plan(r, 0),
    a = angle(r)
  return {
    x: (p.x - o.x) * Math.cos(a) + (p.y - o.y) * Math.sin(a),
    y: r.y + (p.y - o.y) * Math.cos(a) - (p.x - o.x) * Math.sin(a),
  }
}
export const railBox = (r: Rail) => oriented(r, { x: (r.start + r.end) / 2, y: r.y, w: r.end - r.start, h: 0 })
export function oriented(t: Rail, b: Box) {
  return { ...plan(t, b.x, b.y), w: heading(t) % 2 ? b.h : b.w, h: heading(t) % 2 ? b.w : b.h }
}
export function localLine(r: Rail, l: Road) {
  const b = local(r, { x: l.x2, y: l.y2 })
  return { id: l.id, ...local(r, l), x2: b.x, y2: b.y }
}
// The forward end of a vehicle can point toward decreasing metres after
// crossing a line. Driver controls and the order in a cut stay unchanged.
export type Position = { rail: string; x: number; reversed?: true }
export const trackDirection = (p: Position, dir: Side): Side => (p.reversed ? (-dir as Side) : dir)
export type Switch = {
  // Absent on older layouts. Only false requires a crew member at the lever.
  remote?: boolean
  wired?: boolean
  through?: boolean
  span?: number
  // A quarter-circle branch starts at the blades on 'from' and ends
  // at this physical end of the perpendicular track. No connector rail.
  turnEnd?: Side
  id: string
  from: string
  to: string
  at: number
  dir: Side
}
// Both local curves and lines can meet either physical end. A line
// can also return to the opposite end of the same straight.
export type Curve = Pick<Switch, 'id' | 'from' | 'to'> & {
  line?: true
  shunting?: true
  wired?: boolean
  fromEnd?: Side
  toEnd?: Side
  alignment?: Alignment
}
export type Turn = Switch & { turnEnd: Side }
export const isTurn = (p: Curve): p is Turn => 'turnEnd' in p && p.turnEnd !== undefined
export type Station = Point & { id: string; name: string; office?: OfficeKind; numbering?: 'building' }
export type MainSignal = { id: string; rail: string; end: Side }
// A pair of opposing low heads is a single editor item. Set facing for
// a one-way approach. A station boundary always has its own pair.
export type ShuntSignal = Position & { id: string; facing: Side | 0 }
export const crops = { grain: 'Wheat', green: 'Row crops', soil: 'Ploughed soil' }
export type Crop = keyof typeof crops
export type Landscape = Road & {
  kind: 'river' | 'woods' | 'hill' | 'lake' | 'field'
  width?: number
  height?: number
  seed?: number
  crop?: Crop
  rows?: 'x' | 'y'
}
export const boundary = (r: Rail, end: Side) => (end === 1 ? r.end : r.start)
export type Port = Pick<MainSignal, 'rail' | 'end'>
export const fromPort = (c: Curve): Port => ({ rail: c.from, end: c.fromEnd ?? 1 })
export const toPort = (c: Curve): Port => ({ rail: c.to, end: c.toEnd ?? -1 })
export const samePort = (a: Port, b: Port) => a.rail === b.rail && a.end === b.end
export const lineAt = (m: Layout, s: Port) =>
  m.curves?.find((c) => c.line && (samePort(fromPort(c), s) || samePort(toPort(c), s)))
export const stationOf = (m: Layout, rail: string) =>
  m.stations?.find((st) => st.id === runningRails(m).find((t) => t.id === rail)?.station)
export type Road = { station?: string; id: string; x: number; y: number; x2: number; y2: number; remote?: boolean }
export const vehicles = {
  diesel: 'Diesel',
  electric: 'Electric locomotive',
  passenger: 'Passenger train',
  hopper: 'Hopper',
  box: 'Boxcar',
  flat: 'Flatbed',
  tank: 'Tank wagon',
}
export type Vehicle = keyof typeof vehicles
// A shed is a gate attached to an end, with its sign pointing out of the doorway.
export type Gate = Position & { id: string; shed?: Side }
export type Fence = Road
export const gatePost = 3.6,
  shedDepth = 19.9,
  shedFront = 10.725
export const shedAt = (r: Rail, dir: Side) => (dir === 1 ? r.start : r.end) + dir * shedDepth
export const nearEnd = (r: Rail, x: number): Side => (x < (r.start + r.end) / 2 ? 1 : -1)
export function shedBox(m: Layout, g: Gate) {
  const t = get(m.tracks, g.rail)
  return oriented(t, { x: g.x - g.shed! * shedFront, y: t.y, w: 22, h: 7.6 })
}
export type Site = Position & { id: string; kind: Facility; side: Side; berth?: Cargo; plant?: string }
export type Unit = Position & {
  cargo?: Cargo
  livery?: Livery
  timetable?: Timetable
  id: string
  kind: Vehicle
  loaded: boolean
}
export type Work = { site: string; action: 'load' | 'unload' | 'stop' }
export type Goal = { car: string; work: Work[]; rail?: string; x?: number; loaded?: boolean; group?: string }
export type Task = { name: string; stock: Unit[]; goals: Goal[] }
export type Layout = {
  version: 1
  name: string
  stations?: Station[]
  signals?: MainSignal[]
  shunts?: ShuntSignal[]
  terrain?: Landscape[]
  town?: TownPiece[]
  diagonals?: Diagonal[]
  tracks: Rail[]
  switches: Switch[]
  roads: Road[]
  sites: Site[]
  gates?: Gate[]
  curves?: Curve[]
  fences?: Fence[]
  tasks: Task[]
}
export type Point = { x: number; y: number }
export const powered = (u: Pick<Unit, 'kind'>) => ['diesel', 'electric', 'passenger'].includes(u.kind)
export const hasTailLights = (u: Pick<Unit, 'kind'>) => u.kind === 'electric' || u.kind === 'passenger'
export const size = (u: Pick<Unit, 'kind'>) =>
  u.kind === 'diesel' ? ENGINE : u.kind === 'electric' ? ELECTRIC : u.kind === 'passenger' ? 35.2 : WAGON
export function get<T extends { id: string }>(list: T[], id: string) {
  const o = list.find((item) => item.id === id)
  if (!o) throw Error('Unknown reference “' + id + '”.')
  return o
}
export const runningRails = (m: Layout): Rail[] => (m.diagonals?.length ? [...m.tracks, ...m.diagonals] : m.tracks)
export const incline = (m: Layout, p: Curve) => m.diagonals?.find((d) => d.id === p.to)
// A contact wire ends on the common axis of the switch. Pick the
// side explicitly for an approaching route, including at a legacy toe.
export function trackWire(t: Rail, x: number, side: Side = 1): boolean {
  let on = !!t.wired
  for (const cut of t.wireBreaks ?? []) {
    if (x < cut - 1e-6 || (side < 0 && x <= cut + 1e-6)) break
    on = !on
  }
  return on
}

export function wireRuns(t: Rail) {
  const edges = [t.start, ...(t.wireBreaks ?? []), t.end]
  return edges.slice(1).map((end, i) => ({
    start: edges[i],
    end,
    wired: i % 2 === 0 ? !!t.wired : !t.wired,
  }))
}

export function wired(m: Layout, id: string, at?: number, joints?: Junction[]): boolean {
  const t = runningRails(m).find((t) => t.id === id)
  if (t) {
    if (!diagonal(t)) return at === undefined ? !!t.wired && !t.wireBreaks?.length : trackWire(t, at)
    const pieces = diagonalSections(m, t, joints)
    if (at === undefined) return pieces.length ? pieces.every((s) => s.wired) : !!t.wired
    return pieces.find((s) => at >= s.start && at <= s.end)?.wired ?? !!t.wired
  }
  const p = get(joins(m), id)
  // Look through invisible arc joints to the nearest actual station tracks.
  function supplied(start: string) {
    let r = get(runningRails(m), start)
    let previous = p
    const seen = new Set<string>()
    while (r.start === r.end) {
      if (seen.has(r.id)) return false
      seen.add(r.id)
      const next = joins(m).find((q) => q !== previous && (q.from === r.id || q.to === r.id))
      if (!next) return false
      if (next.wired !== undefined) return next.wired
      if (next.line) return !next.shunting
      previous = next
      r = get(runningRails(m), next.from === r.id ? next.to : next.from)
    }
    if (diagonal(r) && 'at' in previous) {
      const { s, toe } = intersection(get(m.tracks, previous.from), r)
      return wired(m, r.id, s + (previous as Switch).dir * toe, joints)
    }
    if (!r.wireBreaks?.length) return !!r.wired
    const end = ends(m, previous).find((e) => e.rail === r)!
    return trackWire(r, end.x, end.dir === 1 ? -1 : 1)
  }
  return p.wired ?? (p.line ? !p.shunting : supplied(p.from) && supplied(p.to))
}
export const joins = (m: Layout): Curve[] => [...m.switches, ...(m.curves ?? [])]
export function trackMetres(m: Layout) {
  let total = runningRails(m).reduce((sum, t) => sum + t.end - t.start, 0)
  for (const c of [...(m.curves ?? []), ...m.switches.filter(isTurn)]) {
    const path = geometry(m, c)
    if (!path.reason) total += path.length
  }
  return total
}
// A tangent port can have no straight yet. Only accept it at an actual
// connection. Running through a loose zero-length rail would be ambiguous.
export function openTip(m: Layout, t: Rail) {
  if (t.start !== t.end || diagonal(t)) return false
  if (m.curves?.some((c) => !c.line && (t.id === c.from || t.id === c.to))) return true
  return m.switches.some((p) => {
    if (p.from !== t.id && p.to !== t.id) return false
    return ends(m, p).some((e) => e.rail === t && e.stub)
  })
}
// A zero-length tangent is part of the local junction that created it.
// It cannot be the only station track under a signal or line.
export function pruneTips(m: Layout, candidates?: Set<string>) {
  const dropped = new Set(
    m.tracks
      .filter((t) => t.start === t.end && (!candidates || candidates.has(t.id)) && !openTip(m, t))
      .map((t) => t.id),
  )
  if (!dropped.size) return
  m.tracks = m.tracks.filter((t) => !dropped.has(t.id))
  m.signals = m.signals?.filter((s) => !dropped.has(s.rail))
  m.curves = m.curves?.filter((c) => !dropped.has(c.from) && !dropped.has(c.to))
}

// A tangent pair of opposite circular arcs. Distance is measured on the
// centreline, so going backwards uses the same sleeper and wheel positions.
export function bend(x: number, y: number, x2: number, y2: number) {
  const dx = x2 - x,
    dy = Math.abs(y2 - y),
    sign = Math.sign(y - y2)
  const radius = (dx * dx + dy * dy) / (4 * (dy || 1))
  const turn = 2 * Math.atan2(dy, Math.max(0, dx))
  const length = 2 * turn * radius
  const reason =
    dy < 6
      ? 'Choose another row.'
      : dx < dy || radius < 50
        ? 'Allow at least ' +
          Math.ceil(Math.max(dy, Math.sqrt(Math.max(0, 200 * dy - dy * dy)))) +
          ' m along the track for this curve.'
        : ''
  const at = (d: number, offset = 0) => {
    if (!length || dx <= 0 || !dy) return { x: -y + offset, z: x, yaw: 0 }
    const after = d > length / 2
    const a = Math.min(d, length - d) / radius
    const yaw = sign * a
    return {
      x: -(after ? y2 : y) + (after ? -sign : sign) * radius * (1 - Math.cos(a)) + offset * Math.cos(yaw),
      z: (after ? x2 : x) + (after ? -1 : 1) * radius * Math.sin(a) - offset * Math.sin(yaw),
      yaw,
    }
  }
  return { radius, length, reason, at }
}
export function joinShape(l: Rail, r: Rail, line = false) {
  const b = local(l, plan(r, r.start)),
    diff = (heading(r) - heading(l) + 4) % 4
  const dx = b.x - l.end,
    dy = b.y - l.y,
    sign = diff === 1 ? 1 : -1
  const quarter = diff !== 0
  const offset = bend(l.end, l.y, b.x, b.y)
  const straight = line && !quarter && !dy
  const radius = quarter ? (line ? Math.max(0, Math.min(dx, Math.abs(dy), 180)) : Math.abs(dy)) : offset.radius
  const before = quarter && line ? dx - radius : 0,
    after = quarter && line ? Math.abs(dy) - radius : 0
  const length = quarter ? before + (radius * Math.PI) / 2 + after : straight ? Math.max(dx, 0) : offset.length
  const reason =
    line && (dx < 20 || (quarter && sign * dy <= 0))
      ? 'Place facing station ends at least 20 m apart.'
      : quarter
        ? diff === 2 || (!line && Math.abs(dx - sign * dy) > 0.001) || dx < 0
          ? 'A 90° turn needs equal distances on both axes.'
          : radius < 50
            ? 'A 90° turn needs at least 50 m radius.'
            : ''
        : straight || (line && Math.abs(dy) < 6 && radius >= 50)
          ? ''
          : offset.reason
  const at = (d: number, side = 0) => {
    if (reason) {
      const t = d / (length || 1)
      const p = plan(l, l.end + dx * t, l.y + dy * t)
      return { x: -p.y, z: p.x, yaw: -angle(l) }
    }
    if (straight || d < before || d > length - after) {
      const last = quarter && d > length - after
      const p = last ? plan(r, r.start + d - length, r.y - side) : plan(l, l.end + d, l.y - side)
      return { x: -p.y, z: p.x, yaw: -angle(last ? r : l) }
    }
    const a = quarter ? (d - before) / radius : 0
    const u = quarter
      ? {
          z: l.end + before + radius * Math.sin(a) - side * Math.sin(-sign * a),
          x: -l.y - sign * radius * (1 - Math.cos(a)) + side * Math.cos(a),
          yaw: -sign * a,
        }
      : offset.at(d, side)
    const p = plan(l, u.z, -u.x)
    return { x: -p.y, z: p.x, yaw: u.yaw - angle(l) }
  }
  return { radius, length, reason, at, quarter }
}
function orientedEnd(t: Rail, flip: boolean) {
  return flip ? { ...t, heading: (heading(t) + 2) % 4, start: -t.end, end: -t.start, y: -t.y } : t
}
export function lineAnchors(m: Layout, p: Curve) {
  let l = orientedEnd(get(m.tracks, p.from), p.fromEnd === -1)
  let r = orientedEnd(get(m.tracks, p.to), p.toEnd === 1)
  if (isTurn(p)) {
    // Measure the curve in the direction of increasing chainage on the
    // through track. This keeps the same axle and lock rules in both senses.
    l = { ...l, [p.dir === 1 ? 'end' : 'start']: p.at }
    r = orientedEnd(r, p.dir === p.turnEnd)
    if (p.dir === -1) [l, r] = [r, l]
  }
  return { l, r, a: { ...plan(l, l.end), angle: angle(l) }, b: { ...plan(r, r.start), angle: angle(r) } }
}
export type Geometry = ReturnType<typeof joinShape> & { samples?: () => Point[] }
export function geometry(m: Layout, p: Curve): Geometry {
  const { l, r, a, b } = lineAnchors(m, p)
  if (!p.line) return joinShape(l, r)
  if (p.alignment) {
    const path = alignmentShape(a, b, p.alignment)
    if (path) return path
    return {
      ...joinShape(l, r, true),
      reason: 'Choose another route or move the station to leave room for the line.',
    }
  }
  return joinShape(l, r, true)
}
export function centreline(shape: Geometry) {
  if (shape.samples) return shape.samples()
  const n = Math.max(2, Math.min(25000, Math.ceil(shape.length / 5)))
  return Array.from({ length: n + 1 }, (_, i) => {
    const q = shape.at((i * shape.length) / n)
    return { x: q.z, y: -q.x }
  })
}
// All turnout toes use the same circular radius as the blades and cast
// crossing. Shorter rows need a shorter arc, not a rescaled frog.
// Distances on the diagonal increase in the same direction as on the
// parallel tracks. Each slip is ONE tangent arc between two physical rails.
export const slipSlope = 5
export const tangent = (slope: number, r = turnoutRadius) => r * Math.tan(Math.atan(1 / Math.abs(slope)) / 2)
export const slipToe = (d: Pick<Diagonal, 'slope' | 'grid'>) => d.grid ? 2 * trackGrid : tangent(d.slope)
export function intersection(t: Rail, d: Diagonal) {
  const x = d.origin + (t.y - d.y) * d.slope
  const s = (x - d.origin) / Math.cos(Math.atan(1 / d.slope))
  const through = t.start < x && x < t.end && d.start < s && s < d.end
  // Early maps used a steeper 1:3 diagonal. Keep the existing rail ends
  // and fit the shorter inside slip between its two common crossings.
  const radius = d.grid ? slipToe(d) / Math.tan(Math.atan(1 / Math.abs(d.slope)) / 2)
    : through && Math.abs(d.slope) === 3 ? 20.7 : turnoutRadius
  const toe = d.grid ? slipToe(d) : tangent(d.slope, radius),
    theta = Math.atan(1 / Math.abs(d.slope))
  const length = radius * theta,
    side = Math.sign(d.slope)
  // End a diamond's long timbers before the next row starts.
  const cut = Math.min(15, (spacing * Math.hypot(d.slope, 1)) / 2 - 0.18)
  return { x, s, h: t, d, through, radius, toe, theta, length, side, cut }
}
export function arcPoint(q: ReturnType<typeof intersection>, dir: Side, s: number) {
  const a = (dir > 0 ? s : q.length - s) / q.radius
  const x = q.x + dir * (q.radius * Math.sin(a) - q.toe)
  const y = q.h.y + dir * q.side * q.radius * (1 - Math.cos(a))
  return { ...plan(q.h, x, y), yaw: -angle(q.h) - q.side * a }
}
export function turnoutShape(m: Layout, p: Switch) {
  const dy = rowGap(get(m.tracks, p.to), get(m.tracks, p.from))
  const dx = p.span ?? switchSpan(dy, false)
  const middle = Math.sqrt(Math.max(0, dx * dx + dy * dy - 4 * turnoutRadius * dy))
  const theta = 2 * Math.atan2(dy, dx + middle)
  const arc = theta * turnoutRadius,
    length = arc * 2 + middle
  function at(s: number) {
    const back = s > length / 2
    const d = back ? length - s : s
    const a = Math.min(d, arc) / turnoutRadius
    const extra = Math.max(0, d - arc)
    const x = turnoutRadius * Math.sin(a) + extra * Math.cos(a)
    const y = turnoutRadius * (1 - Math.cos(a)) + extra * Math.sin(a)
    return { z: back ? dx - x : x, x: back ? y - dy : -y, yaw: -a }
  }
  return { dx, dy, arc, middle, length, theta, at }
}
// Intersection of the two outer loading envelopes at a circular turnout.
// The signed drawing coordinates here match a right-facing local switch.
export function turnMarker(radius: number) {
  const r = Math.max(50, radius)
  const z = 2 * Math.sqrt(r * gauge.step)
  const theta = Math.asin(z / (r + gauge.step))
  return { x: -gauge.step, z, yaw: -theta / 2, straight: z, curved: r * theta }
}
export function turnSide(m: Layout, p: Turn): Side {
  const t = get(m.tracks, p.from)
  const out = get(m.tracks, p.to)
  return local(t, plan(out, boundary(out, p.turnEnd))).y > t.y ? 1 : -1
}
export function pointMark(m: Layout, p: Curve) {
  return isTurn(p) ? turnMarker(geometry(m, p).radius) : yardMark
}
export function pointLead(m: Layout, p: Curve) {
  return isTurn(p) ? Math.ceil(pointMark(m, p).straight) : 19
}
export function ends(m: Layout, p: Switch | Curve) {
  const a = get(m.tracks, p.from),
    b = get(runningRails(m), p.to)
  if (isTurn(p)) {
    const { length } = geometry(m, p)
    const host = { rail: a, x: p.at, dir: p.dir, stub: false, length }
    const exit = { rail: b, x: boundary(b, p.turnEnd), dir: p.turnEnd, stub: true, length }
    return p.dir === 1 ? [host, exit] : [exit, host]
  }
  if (!('at' in p)) {
    const length = geometry(m, p).length
    const left = fromPort(p).end,
      right = toPort(p).end
    return [
      { rail: a, x: boundary(a, left), dir: left, stub: true, length },
      { rail: b, x: boundary(b, right), dir: right, stub: true, length },
    ]
  }
  if (diagonal(b)) {
    const { x, s, length, toe } = intersection(a, b)
    return [
      { rail: a, x: x - p.dir * toe, dir: p.dir },
      { rail: b, x: s + p.dir * toe, dir: -p.dir as Side },
    ]
      .sort((a, b) => b.dir - a.dir)
      .map((e) => ({ ...e, length, stub: Math.abs(boundary(e.rail, e.dir) - e.x) < 1e-6 }))
  }
  const low = p.dir === 1
  const { dx: run, length } = turnoutShape(m, p)
  return [
    { rail: low ? a : b, x: low ? p.at : p.at - run, dir: 1 as Side },
    { rail: low ? b : a, x: low ? p.at + run : p.at, dir: -1 as Side },
  ].map((e) => {
    const x = e.dir === 1 ? e.rail.end : e.rail.start,
      stub = Math.abs(e.x - x) < 1e-6
    return { ...e, x: stub ? x : e.x, length, stub }
  })
}
export function project(m: Layout, pos: Position) {
  const p = projectRail(m, pos)
  if (pos.reversed) p.yaw += Math.PI
  return p
}
function projectRail(m: Layout, pos: Position) {
  const t = runningRails(m).find((t) => t.id === pos.rail)
  if (t) return { ...plan(t, pos.x), yaw: angle(t) ? -angle(t) : 0 }
  const curve = m.curves?.find((c) => c.id === pos.rail)
  if (curve) {
    const p = geometry(m, curve).at(pos.x)
    return { x: p.z, y: -p.x, yaw: p.yaw }
  }
  const sw = get(m.switches, pos.rail),
    d = incline(m, sw)
  if (isTurn(sw)) {
    const p = geometry(m, sw).at(pos.x)
    return { x: p.z, y: -p.x, yaw: p.yaw }
  }
  if (d) return arcPoint(intersection(get(m.tracks, sw.from), d), sw.dir, pos.x)
  const [left, right] = ends(m, sw)
  const a = Math.sign(right.rail.y - left.rail.y),
    p = turnoutShape(m, get(m.switches, pos.rail)).at(pos.x)
  return { ...plan(left.rail, left.x + p.z, left.rail.y - a * p.x), yaw: a * p.yaw - angle(left.rail) }
}
export const world = (m: Layout, u: Position) => {
  const p = project(m, u)
  return { x: -p.y, z: p.x, yaw: p.yaw }
}
export function directionArrow(m: Layout, p: Position, delta: number) {
  const sector = Math.round((-project(m, p).yaw * 4) / Math.PI) + (delta < 0 ? 4 : 0)
  return '→↘↓↙←↖↑↗'[((sector % 8) + 8) % 8]
}
export function intersections(m: Layout) {
  return m.roads.flatMap((road) =>
    m.tracks.flatMap((t) => {
      const r = localLine(t, road)
      return r.x === r.x2 &&
        t.start < r.x &&
        r.x < t.end &&
        t.y >= Math.min(r.y, r.y2) &&
        t.y <= Math.max(r.y, r.y2)
        ? [{ rail: t.id, x: r.x, id: r.id }]
        : []
    }),
  )
}
export function nextName(items: { id: string }[], prefix: string) {
  let i = 1
  while (items.some((t) => t.id === prefix + i)) i++
  return prefix + i
}
export const allParts = (
  m: Layout,
): (Rail | Switch | Curve | Site | Gate | Road | ShuntSignal | MainSignal | Station | Landscape | TownPiece)[] => [
  ...(m.stations ?? []),
  ...(m.signals ?? []),
  ...(m.shunts ?? []),
  ...(m.terrain ?? []),
  ...(m.town ?? []),
  ...runningRails(m),
  ...joins(m),
  ...(m.fences ?? []),
  ...m.sites,
  ...m.roads,
  ...(m.gates ?? []),
]
export function blank(): Layout {
  return {
    version: 1,
    name: 'New yard',
    tracks: [],
    switches: [],
    roads: [],
    sites: [],
    tasks: [{ name: 'Open shift', stock: [], goals: [] }],
  }
}
// Coordinates from free placement or an imported station can differ by
// a few floating-point units even when the rows are exactly 9 m apart.
export function rowGap(a: Rail, b: Rail) {
  const gap = Math.abs(a.y - b.y)
  return [spacing, 18].find((x) => Math.abs(gap - x) < 1e-6) ?? gap
}
export const switchSpan = (gap: number, grid: boolean) =>
  Math.abs(gap - 18) < 1e-6 ? (grid ? 60 : 59) : grid ? 45 : run
export const outwardGrid = (x: number, dir: Side) => dir * Math.ceil((dir * x - 1e-7) / trackGrid) * trackGrid

// Extend an approach without moving equipment already attached to its end.
export function extendApproach(m: Layout, t: Rail, end: Side, x: number) {
  const old = boundary(t, end)
  if ((x - old) * end <= 1e-7) return
  const attached =
    m.signals?.find((s) => s.rail === t.id && s.end === end) ??
    m.gates?.find((g) => g.rail === t.id && g.shed === -end) ??
    joins(m).find((p) => ends(m, p).some((e) => e.rail === t && e.dir === end && e.stub))
  if (attached) throw Error(attached.id + ' uses the end of ' + t.id + '.')
  if (end === 1) t.end = x
  else t.start = x
}

export function siding(m: Layout, from: Rail, at: number, dir: Side, side: Side, length: number, gap = spacing, grid = false) {
  const span = switchSpan(gap, grid)
  const y = from.y + side * gap
  const aligned = at + dir * span
  const legacySpan = switchSpan(gap, false)
  const incoming = -dir as Side
  const rows = m.tracks.filter(
    (r) => r.station === from.station && heading(r) === heading(from) && Math.abs(r.y - y) < 1e-6,
  )
  const existing = m.switches.find(
    (p) => p.from === from.id && p.dir === dir && Math.abs(p.at - at) <= (grid ? trackGrid / 2 : 0) &&
      rows.some((r) => r.id === p.to),
  )
  if (existing) return existing.id
  // Refit a deleted legacy switch at its surviving branch end.
  const legacy = grid && !rows.some((r) => boundary(r, incoming) === aligned)
    ? rows.find((r) => Math.abs(boundary(r, incoming) - (at + dir * legacySpan)) <= trackGrid / 2)
    : undefined
  const x = legacy ? boundary(legacy, incoming) : aligned
  if (legacy) at = x - dir * legacySpan
  let to = legacy
  to ??= rows.find((r) => x >= r.start && x <= r.end)
  if (!to && grid) {
    to = rows.find((r) => {
      const gap = (boundary(r, incoming) - x) * dir
      return gap > 0 && gap <= 2 * trackGrid
    })
    if (to) extendApproach(m, to, incoming, x)
  }
  if (!to) {
    const far = grid ? outwardGrid(x + dir * length, dir) : x + dir * length
    to = {
      id: nextName(allParts(m), 'T'),
      start: Math.min(x, far),
      end: Math.max(x, far),
      y,
      heading: from.heading,
      station: from.station,
    }
    m.tracks.push(to)
  }
  const sw: Switch = { id: nextName(allParts(m), 'P'), from: from.id, to: to.id, at, dir }
  if (!legacy && grid) sw.span = span
  m.switches.push(sw)
  return sw.id
}
// Use the very same endpoints and geometry for the ghost and the saved curve.
export function designCurve(
  m: Layout,
  from: Rail,
  dir: Side,
  p: Point,
  extension: number,
  quarter = false,
  snap = false,
  atPoint?: number,
) {
  const x = atPoint ?? boundary(from, dir)
  const aim = local(from, p)
  const side = aim.y >= from.y ? 1 : -1
  const step = snap ? trackGrid : 1
  const radius =
    step *
    Math.max(Math.ceil(50 / step), Math.round((Math.abs(aim.x - x) + Math.abs(aim.y - from.y)) / (2 * step)))
  const end = quarter ? plan(from, x + dir * radius, from.y + side * radius) : p
  // A click at either free end is an exact attachment. When snapping a
  // quarter turn, also recognise an end at the projected tangent point.
  const used = (t: Rail, end: Side) =>
    m.gates?.some((g) => g.rail === t.id && g.shed === -end) ||
    joins(m).some(
      (j) => (j.from === t.id || j.to === t.id) && ends(m, j).some((e) => e.rail === t && e.stub && e.dir === end),
    )
  const at = (p: Point) =>
    m.tracks.find((t) => {
      if (t === from || t.station !== from.station) return false
      const a = local(t, p)
      return Math.abs(a.y - t.y) < 0.01 && Math.min(Math.abs(t.start - a.x), Math.abs(t.end - a.x)) < 0.01
    })
  const hit = at(p)
  const existing = hit ?? (quarter ? at(end) : undefined)
  let targetEnd = -dir as Side
  if (existing) {
    const x = local(existing, hit ? p : end).x
    if (existing.start === existing.end ? used(existing, targetEnd) : Math.abs(x - boundary(existing, dir)) < 0.01)
      targetEnd = dir
  }
  const h = (heading(from) + (quarter ? side * dir : 0) + 4) % 4
  const z = rotate(-h, end.x, end.y)
  const to = existing ?? {
    id: nextName(allParts(m), 'T'),
    heading: h,
    station: from.station,
    y: z.y,
    start: z.x + (dir === 1 ? 0 : -extension),
    end: z.x + (dir === 1 ? extension : 0),
  }
  const tangent = orientedEnd(to, targetEnd === dir)
  const lead = atPoint === undefined ? from : { ...from, [dir === 1 ? 'end' : 'start']: x }
  const l = dir === 1 ? lead : tangent,
    r = dir === 1 ? tangent : lead
  const shape = joinShape(l, r)
  const error =
    atPoint !== undefined && (!quarter || x <= from.start || x >= from.end)
      ? 'Start the branch inside a straight track.'
      : (atPoint === undefined && used(from, dir)) || (existing && used(existing, targetEnd))
        ? 'Choose a free track end.'
        : shape.quarter !== quarter
          ? 'Choose a matching track end.'
          : shape.reason
  return { to, l, r, shape, error, existing, targetEnd }
}
export function connectCurve(
  m: Layout,
  from: Rail,
  dir: Side,
  end: Point,
  extension: number,
  quarter = false,
  snap = false,
  atPoint?: number,
) {
  const { to, error, existing, targetEnd } = designCurve(m, from, dir, end, extension, quarter, snap, atPoint)
  if (error) throw Error(error)
  if (atPoint !== undefined) {
    if (existing) {
      if (lineAt(m, { rail: to.id, end: targetEnd })) throw Error('Choose a free track end.')
      m.signals = m.signals?.filter((s) => !(s.rail === to.id && s.end === targetEnd))
    } else m.tracks.push(to)
    const id = nextName(allParts(m), 'P')
    m.switches.push({ id, from: from.id, to: to.id, at: atPoint, dir, turnEnd: targetEnd })
    return id
  }
  // A free boundary travels with its track end. Joining two existing
  // ends instead makes both of them internal to the station.
  if (existing && m.signals)
    m.signals = m.signals.filter(
      (s) => !(s.rail === from.id && s.end === dir) && !(s.rail === to.id && s.end === targetEnd),
    )
  else {
    const signal = m.signals?.find((s) => s.rail === from.id && s.end === dir)
    if (signal) signal.rail = to.id
  }
  if (!existing) m.tracks.push(to)
  const id = nextName(allParts(m), 'C')
  const curve: Curve = { id, from: dir === 1 ? from.id : to.id, to: dir === 1 ? to.id : from.id }
  if (targetEnd === dir) {
    if (dir === 1) curve.toEnd = 1
    else curve.fromEnd = -1
  }
  ;(m.curves ??= []).push(curve)
  return id
}

// Continue the arc in the same physical turning direction. At the
// first end of the curve the player is travelling along it in reverse.
export function nextQuarter(m: Layout, c: Curve) {
  const shape = geometry(m, c)
  if (c.line || !shape.quarter || shape.reason) return
  const { l, r } = lineAnchors(m, c)
  if (isTurn(c)) {
    const track = get(m.tracks, c.to)
    if (track.start !== track.end || joins(m).some((j) => j !== c && (j.from === track.id || j.to === track.id)))
      return
    const dir = -c.turnEnd as Side
    const host = get(m.tracks, c.from)
    return { track, dir, end: plan(host, c.at, host.y + 2 * turnSide(m, c) * shape.radius) }
  }
  const turn = (heading(r) - heading(l) + 4) % 4 === 1 ? 1 : -1
  for (const [port, sense] of [
    [toPort(c), turn],
    [fromPort(c), -turn],
  ] as const) {
    const track = get(m.tracks, port.rail)
    if (track.start !== track.end || joins(m).some((j) => j !== c && (j.from === track.id || j.to === track.id)))
      continue
    const dir = -port.end as Side
    const change = dir * shape.radius
    return { track, dir, end: plan(track, track.end + change, track.y + sense * change) }
  }
}

export const siteLength = (s: Site) => (s.kind === 'platform' ? 34 : 20)
export function footprint(m: Layout, s: Site) {
  const y = get(m.tracks, s.rail).y
  const deep = s.kind === 'platform' ? 6 : 13
  return oriented(get(m.tracks, s.rail), {
    x: s.x,
    y: y + s.side * (3 + deep / 2),
    w: siteLength(s),
    h: deep,
  })
}
// Sections between fouling bars, crossing approaches and gate leaves.
// Distances here refer to the outside of the buffers.
// The crossing lies at the intersection of two centre lines. At a
// clearance bar the perpendicular distance to *each* line is half the
// protected width. Include the short section beyond a slip on a stub.
export const junctionReach = (slope: number) => Math.abs(yardMark.x) * (Math.abs(slope) + Math.hypot(1, slope))
export function junctionZone(rail: Rail, mid: number, before: number, after: number) {
  return { rail, mid, start: Math.max(rail.start, mid - before), end: Math.min(rail.end, mid + after) }
}
export function junctions(m: Layout) {
  return (m.diagonals ?? []).flatMap((d) =>
    m.tracks
      .filter((t) => heading(t) === heading(d) && t.station === d.station)
      .flatMap((t) => {
        const q = intersection(t, d),
          { x, s, toe } = q
        const arms = m.switches.filter((p) => p.from === t.id && p.to === d.id)
        if (
          !arms.length &&
          !q.through &&
          !(
            x >= t.start - toe - 0.00001 &&
            x <= t.end + toe + 0.00001 &&
            s >= d.start - toe - 0.00001 &&
            s <= d.end + toe + 0.00001
          )
        )
          return []
        const reach = junctionReach(d.slope)
        const marks = ([-1, 1] as Side[]).flatMap((i) => {
          if ((boundary(t, i) - x) * i < 0 || (boundary(d, i) - s) * i < 0) return []
          const p = plan(t, x + i * reach, t.y + i * q.side * Math.abs(yardMark.x))
          return [{ ...p, yaw: -angle(t) - (q.side * q.theta) / 2, dir: i }]
        })
        const before = marks.some((b) => b.dir < 0) ? reach : toe
        const after = marks.some((b) => b.dir > 0) ? reach : toe
        return [{ ...q, arms, marks, reach, zones: [junctionZone(t, x, before, after), junctionZone(d, s, before, after)] }]
      }),
  )
}
export type Junction = ReturnType<typeof junctions>[number]

// Draw a station plan up to the intersection of the two axes. The train
// and the 3D rails still use the tangent points on either side of it.
export function planEnds(t: Rail, joints: Junction[]) {
  let { start, end } = t
  for (const j of joints) {
    if (j.d !== t && j.h !== t) continue
    const x = j.d === t ? j.s : j.x
    start = Math.min(start, x)
    end = Math.max(end, x)
  }
  return { start, end }
}

// Keep the physical, continuous diagonal for bogies and route locking.
// A switch's short tangent arcs belong to the adjacent piece, so there
// is no separate electrical or traffic setting to make at a blade tip.
export function diagonalSections(m: Layout, d: Diagonal, joints = junctions(m)) {
  const rows = joints.filter((j) => j.d === d).sort((a, b) => a.s - b.s)
  return rows.slice(1).map((right, i) => {
    const left = rows[i]
    const start = left.s,
      end = right.s
    const overlap = d.sections?.filter((s) => s.start < end - 1e-5 && s.end > start + 1e-5) ?? []
    // Inserting a row subdivides a piece. Removing one never bridges an
    // unwired gap or loses the protection of a previously marked route.
    const wire = overlap.filter((s) => s.wired !== undefined)
    const use = overlap.filter((s) => s.through !== undefined)
    const covers = (a: Section[]) =>
      a.reduce((n, s) => n + Math.min(end, s.end) - Math.max(start, s.start), 0) >= end - start - 1e-5
    const override =
      wire.length && (covers(wire) || wire.some((s) => !s.wired)) ? wire.every((s) => s.wired) : d.wired
    const through = use.some((s) => s.through) || (!covers(use) && !!d.through)
    // The approach on the left turns onto this piece and the other
    // turnout delivers it to the right, even on a reversed ladder.
    const autoWired = trackWire(left.h, left.x, -1) && trackWire(right.h, right.x, 1)
    return {
      start,
      end,
      from: left.h,
      to: right.h,
      through,
      autoWired,
      wired: override ?? !!(d.automatic && autoWired),
      auto: override === undefined && !!d.automatic,
    }
  })
}
export function parkingSections(m: Layout, t: Rail) {
  let clear = [[t.start, t.end]]
  function exclude(a: number, b: number) {
    clear = clear.flatMap(([l, r]) =>
      [
        [l, Math.min(a, r)],
        [Math.max(b, l), r],
      ].filter(([x, y]) => y > x),
    )
  }
  for (const z of junctions(m).flatMap((j) => j.zones)) if (z.rail === t) exclude(z.start, z.end)
  for (const sw of m.switches)
    if (!incline(m, sw))
      for (const e of ends(m, sw))
        if (e.rail === t && !e.stub) {
          const x = e.x + e.dir * pointMark(m, sw).straight
          exclude(Math.min(e.x, x), Math.max(e.x, x))
        }
  for (const r of intersections(m)) if (r.rail === t.id) exclude(r.x - 4.7, r.x + 4.7)
  for (const g of m.gates ?? []) if (g.rail === t.id) exclude(g.x - 1, g.x + 1)
  return clear
}

// Keep low heads clear of posts and structures on their own side of
// the track. A platform on the left need not rule out a right-hand head.
export const signalOffset = 3.4
// Plan in local coordinates so a reversed or quarter-turned neighbour
// narrows the same side of the road. Keep normal equipment on open sides.
export function closeParallel(m: Layout, t: Rail, x: number, side: number) {
  if (diagonal(t)) return false
  return m.tracks.some((r) => {
    if (r === t || heading(r) % 2 !== heading(t) % 2) return false
    const a = local(t, plan(r, r.start))
    const gap = (a.y - t.y) * side
    if (gap <= 0 || gap >= 7.5) return false
    const b = local(t, plan(r, r.end))
    return x >= Math.min(a.x, b.x) - 3 && x <= Math.max(a.x, b.x) + 3
  })
}
export function signalObstacles(m: Layout, t: Rail, facing: ShuntSignal['facing'], junctionList = junctions(m)) {
  const spans: { a: number; b: number; id: string }[] = []
  const exclude = (id: string, a: number, b: number) => spans.push({ id, a: Math.min(a, b), b: Math.max(a, b) })
  for (const join of joins(m)) {
    if ((join.from !== t.id && join.to !== t.id) || incline(m, join)) continue
    for (const n of ends(m, join))
      if (n.rail === t && !n.stub) exclude(join.id, n.x - n.dir * 3.5, n.x + n.dir * (pointMark(m, join).straight + 1.5))
  }
  for (const j of junctionList)
    for (const z of j.zones) if (z.rail === t) exclude(j.d.id, z.start - 1.5, z.end + 1.5)
  for (const road of m.roads) {
    const r = localLine(t, road)
    if (r.x === r.x2 && t.y >= Math.min(r.y, r.y2) && t.y <= Math.max(r.y, r.y2)) exclude(r.id, r.x - 8, r.x + 8)
  }
  for (const g of m.gates ?? [])
    if (g.rail === t.id) exclude(g.id, g.shed === 1 ? t.start : g.x - 5, g.shed === -1 ? t.end : g.x + 5)
  for (const s of m.sites) {
    const f = footprint(m, s),
      q = local(t, f)
    const w = heading(t) % 2 ? f.h : f.w,
      h = heading(t) % 2 ? f.w : f.h
    const side = (dir: Side) => Math.abs(q.y - t.y - signalOffset * dir) < h / 2 + 0.65
    if (facing ? side(facing) : side(1) || side(-1)) exclude(s.id, q.x - w / 2 - 1, q.x + w / 2 + 1)
  }
  return spans
}

export function shuntIssue(m: Layout, s: ShuntSignal, junctionList = junctions(m)) {
  const t = get(m.tracks, s.rail)
  const label = s.id || 'Shunting signal'
  if (s.x < t.start + 4 || s.x > t.end - 4)
    return label + ' needs clear track at least 4 m from the end of ' + s.rail + '.'
  const obstruction =
    m.shunts?.find((h) => h.id !== s.id && h.rail === t.id && Math.abs(h.x - s.x) < 4) ||
    signalObstacles(m, t, s.facing, junctionList).find((o) => s.x > o.a + 1e-6 && s.x < o.b - 1e-6)
  if (obstruction) return label + ' needs clear track away from ' + obstruction.id + '.'
}

export function diagonalLine(d: Diagonal) {
  const b = plan(d, d.end)
  return { id: d.id, ...plan(d, d.start), x2: b.x, y2: b.y }
}
export function hitsDiagonal(line: Road, other: Diagonal) {
  const bed = { x: (other.start + other.end) / 2, y: other.y, w: other.end - other.start, h: 0 }
  return cutsBox(localLine(other, line), bed, 5.9)
}

// The same physical corridor is used when testing an individual switch
// on the plan and when validating the whole yard.
export function checkDiagonal(
  m: Layout,
  d: Diagonal,
  attached: (t: Rail) => boolean,
  reject: (problem: string) => void,
  boxes?: Box[],
) {
  const line = diagonalLine(d)
  for (const other of m.diagonals ?? []) {
    if (other === d) continue
    if (hitsDiagonal(line, other)) reject(d.id + ' fouls ' + other.id + '.')
  }
  for (let i = 0; i < m.tracks.length; i++) {
    const t = m.tracks[i]
    if (!attached(t) && cutsBox(line, boxes?.[i] ?? railBox(t), 3.2)) reject(d.id + ' fouls ' + t.id + '.')
  }
  for (const f of [...(m.fences ?? []), ...m.roads])
    if (cutsBox(line, lineBox(f), 3.2)) reject(f.id + ' crosses ' + d.id + '.')
  for (const s of m.sites) if (cutsBox(line, footprint(m, s), 3.1)) reject(s.id + ' fouls ' + d.id + '.')
}

export function problems(m: Layout, task: Task, fixed?: ReturnType<typeof fixedGeometry>) {
  const errors: string[] = []
  const reject = (message: string) => {
    if (!errors.includes(message)) errors.push(message)
  }
  const cuts = joins(m).flatMap((sw) => ends(m, sw).map((e) => ({ ...e, sw })))
  if (!m.tracks.length) reject('Draw a track to begin.')
  // During a placement trial only pairs involving a changed straight can
  // introduce an overlap. Keep the ordinary full pass for editor validation.
  const moved = fixed && m.tracks.filter(fixed.changed)
  for (const t of m.tracks) {
    if (t.end - t.start < 14 && !openTip(m, t))
      reject(t.id + ' needs at least 14 m of straight track.')
    for (const b of moved && !fixed.changed(t) ? moved : m.tracks)
      if (t !== b && overlapsRail(t, b)) reject(t.id + ' overlaps ' + b.id + '. Keep track centres at least ' + minCentres + ' m apart.')
  }
  for (const sw of m.switches) {
    if (incline(m, sw) || isTurn(sw)) continue
    const [l, r] = ends(m, sw)
    if (heading(l.rail) !== heading(r.rail) || ![spacing, 18].includes(rowGap(l.rail, r.rail)))
      reject(sw.id + ' connects adjacent rows only.')
    for (const b of m.tracks)
      if (
        heading(b) === heading(l.rail) &&
        b.y > Math.min(l.rail.y, r.rail.y) &&
        b.y < Math.max(l.rail.y, r.rail.y) &&
        b.end >= l.x &&
        b.start <= r.x
      )
        reject(b.id + ' fouls ' + sw.id + '.')
    for (const other of m.switches) {
      if (sw === other || incline(m, other) || isTurn(other)) continue
      const [a, b] = ends(m, other)
      if (
        heading(a.rail) === heading(l.rail) &&
        Math.min(a.rail.y, b.rail.y) === Math.min(l.rail.y, r.rail.y) &&
        a.x < r.x &&
        b.x > l.x
      )
        reject(sw.id + ' overlaps ' + other.id + '.')
    }
  }
  for (const c of cuts) {
    if (incline(m, c.sw)) continue
    const t = c.rail
    const ahead = c.stub ? 0 : pointLead(m, c.sw)
    if (
      c.x < t.start ||
      c.x > t.end ||
      (!c.stub && (c.dir === 1 ? c.x - t.start : t.end - c.x) < 6 - 1e-6) ||
      (!c.stub && (c.dir === 1 ? t.end - c.x : c.x - t.start) < ahead - 1e-6)
    )
      reject(c.sw.id + ' needs 6 m behind the points and ' + ahead + ' m ahead on ' + t.id + '.')
    for (const d of cuts)
      if (
        c !== d &&
        !incline(m, d.sw) &&
        t === d.rail &&
        !(c.stub && d.stub && c.dir !== d.dir) &&
        Math.abs(c.x - d.x) < (c.dir * (d.x - c.x) > 0 && d.dir !== c.dir
          ? pointLead(m, c.sw) + pointLead(m, d.sw)
          : Math.max(22, c.dir * (d.x - c.x) > 0 ? ahead : pointLead(m, d.sw)))
      )
        reject(c.sw.id + ' is too close to ' + d.sw.id + '.')
  }
  const crossingsAt = junctions(m)
  const zones = crossingsAt.flatMap((j) => j.zones)
  for (const j of crossingsAt) {
    if (j.d.automatic && j.arms.length !== (j.through ? 2 : 1))
      reject('Reconnect ' + j.h.id + ' at ' + j.d.id + ' with Switch.')
    for (const z of j.zones) {
      for (const i of [-1, 1] as Side[]) {
        const l = (boundary(z.rail, i) - z.mid) * i
        const clearance = j.through ? j.cut : j.toe + 6
        const joinedEnd = l >= 0 && l < clearance && z.rail === j.d && crossingsAt.some(
          (k) => k !== j && k.d === j.d &&
            k.arms.some((p) => Math.abs(boundary(j.d, i) - (k.s + p.dir * k.toe)) < 1e-6),
        )
        const tip = z.rail === j.h && j.h.start === j.h.end &&
          j.arms.some((a) => ends(m, a).every((e) => e.stub))
        if (
          l < 0
            ? Math.abs(l + j.toe) > 1e-5 || !j.arms.some((p) => p.dir === (z.rail === j.h ? i : -i))
            : l < clearance - 1e-6 && !joinedEnd && !tip
        )
          reject('Check the ends of ' + z.rail.id + ' at ' + j.d.id + '.')
      }
      if (
        z.rail === j.h &&
        (zones.some((k) => k !== z && k.rail === z.rail && k.end > z.start && k.start < z.end) ||
          cuts.some((c) => c.rail === z.rail && !incline(m, c.sw) &&
            c.x > z.start - (c.dir === 1 ? pointLead(m, c.sw) : 19) &&
            c.x < z.end + (c.dir === -1 ? pointLead(m, c.sw) : 19)))
      )
        reject('Leave more room around ' + j.h.id + ' at ' + j.d.id + '.')
    }
    for (const p of j.arms)
      if (Math.abs(p.at - j.x + p.dir * j.toe) > 1e-6) reject(p.id + ' must meet ' + p.to + ' on the tangent.')
  }
  for (const d of m.diagonals ?? [])
    checkDiagonal(m, d, (t) => crossingsAt.some((j) => j.d === d && j.h === t), reject)
  const band = (p: Position, r = 0, ahead = 22) =>
    zones.some((z) => z.rail.id === p.rail && p.x + r > z.start && p.x - r < z.end) ||
    cuts.some(
      (c) =>
        !incline(m, c.sw) &&
        c.rail.id === p.rail &&
        !c.stub &&
        (p.x - c.x) * c.dir >= -r - 2 &&
        (p.x - c.x) * c.dir <= r + (isTurn(c.sw) ? pointMark(m, c.sw).straight : ahead),
    )
  const crossings = intersections(m)
  for (const r of m.roads) {
    if ((r.x !== r.x2 && r.y !== r.y2) || Math.hypot(r.x - r.x2, r.y - r.y2) < 4)
      reject(r.id + ' needs a straight road of at least 4 m.')
    if (m.tracks.some((t) => runsAlong(t, r))) reject(r.id + ' runs along a track.')
    for (const sw of m.switches) {
      if (incline(m, sw) || isTurn(sw)) continue
      const [a, b] = ends(m, sw)
      if (
        cutsBox(
          localLine(a.rail, r),
          {
            x: (a.x + b.x) / 2,
            y: (a.rail.y + b.rail.y) / 2,
            w: b.x - a.x,
            h: Math.abs(b.rail.y - a.rail.y) + 2,
          },
          4,
        )
      )
        reject(r.id + ' crosses the curve at ' + sw.id + '.')
    }
  }
  for (const s of m.sites) {
    const t = get(m.tracks, s.rail),
      f = footprint(m, s)
    const w = siteLength(s)
    for (const a of m.tracks)
      if (a !== t && (heading(a) % 2 !== heading(t) % 2 || Math.abs(local(t, plan(a, a.start)).y - t.y) < 18)) {
        const end = plan(a, a.end)
        if (cutsBox({ id: a.id, ...plan(a, a.start), x2: end.x, y2: end.y }, f, 2.95))
          reject(s.id + ' fouls ' + a.id + '. Flip its side.')
      }
    if (s.x - w / 2 < t.start || s.x + w / 2 > t.end || band(s, w / 2))
      reject(s.id + ' needs ' + w + ' m of clear straight track.')
    for (const a of m.sites)
      if (s !== a) {
        const g = footprint(m, a)
        if (Math.abs(f.x - g.x) < (f.w + g.w) / 2 + 1 && Math.abs(f.y - g.y) < (f.h + g.h) / 2 + 1)
          reject(s.id + ' overlaps ' + a.id + '.')
      }
    for (const sw of m.switches) {
      if (incline(m, sw) || isTurn(sw)) continue
      const [a, b] = ends(m, sw)
      const q = local(a.rail, f)
      const width = heading(a.rail) % 2 ? f.h : f.w
      if (
        q.y > Math.min(a.rail.y, b.rail.y) &&
        q.y < Math.max(a.rail.y, b.rail.y) &&
        q.x + width / 2 > a.x - 2 &&
        q.x - width / 2 < b.x + 2
      )
        reject(s.id + ' sits inside ' + sw.id + '. Flip its side.')
    }
    for (const r of m.roads)
      if (
        Math.max(r.x, r.x2) > f.x - f.w / 2 - 3 &&
        Math.min(r.x, r.x2) < f.x + f.w / 2 + 3 &&
        Math.min(r.y, r.y2) < f.y + f.h / 2 + 3 &&
        Math.max(r.y, r.y2) > f.y - f.h / 2 - 3
      )
        reject(s.id + ' overlaps road ' + r.id + '.')
  }
  for (const gate of m.gates ?? []) {
    const t = get(m.tracks, gate.rail)
    const close = (p: Position, d: number) => p.rail === gate.rail && Math.abs(p.x - gate.x) < d
    if (gate.shed) {
      const f = shedBox(m, gate),
        dir = gate.shed
      if (
        Math.abs(gate.x - shedAt(t, gate.shed)) > 0.001 ||
        t.end - t.start < shedDepth + 5 ||
        cuts.some((c) => c.rail === t && (c.x - gate.x) * dir < (c.stub ? 4 : c.dir === gate.shed ? 6 : 23)) ||
        crossings.some((c) => c.rail === t.id && (c.x - gate.x) * dir < 10) ||
        m.sites.some((s) => s.rail === t.id && (s.x - gate.x) * dir < siteLength(s) / 2 + 5) ||
        m.gates!.some((a) => a !== gate && a.rail === t.id && (a.x - gate.x) * dir < 8) ||
        m.roads.some((r) => cutsBox(r, f, 3.8))
      )
        reject(gate.id + ' needs 25 m of clear track at a free end.')
    }
    if (
      gate.x < t.start + 4 ||
      gate.x > t.end - 4 ||
      band(gate, 4) ||
      crossings.some((c) => close(c, 8)) ||
      m.sites.some((s) => close(s, siteLength(s) / 2 + 4)) ||
      m.gates!.some((a) => a !== gate && close(a, 8))
    )
      reject(gate.id + ' needs clear straight track away from points, roads, gates and sites.')
    for (const c of task.stock)
      if (close(c, size(c) / 2 + 1)) reject('Move ' + c.id + ' clear of gate ' + gate.id + '.')
  }
  for (const s of m.shunts ?? []) {
    const issue = shuntIssue(m, s, crossingsAt)
    if (issue) reject(issue)
  }
  for (const s of m.signals ?? []) {
    const t = get(m.tracks, s.rail)
    if (
      !t.station ||
      m.signals!.some((b) => s !== b && s.rail === b.rail && s.end === b.end) ||
      cuts.some(
        (c) => c.rail === t && !c.sw.line && (c.stub ? c.dir === s.end :
          Math.abs(c.x - boundary(t, s.end)) < (c.dir === s.end ? Math.max(22, pointLead(m, c.sw)) : 22)),
      ) ||
      m.gates?.some((g) => g.rail === t.id && g.shed === -s.end)
    )
      reject(s.id + ' needs a free station track end.')
  }
  for (const c of joins(m)) {
    const same = get(m.tracks, c.from).station === get(runningRails(m), c.to).station
    if (c.line) {
      if (
        samePort(fromPort(c), toPort(c)) ||
        ![fromPort(c), toPort(c)].every((end) => m.signals?.some((s) => samePort(end, s) && lineAt(m, s) === c))
      )
        reject(c.id + ' needs a free main signal at each end.')
    } else if (!same) reject('Use a line between stations instead of ' + c.id + '.')
  }
  validateEdges(m, reject, fixed)
  const engines = task.stock.filter(powered)
  if (!engines.length) reject('Place a diesel, electric locomotive or passenger train for this task.')
  for (const u of engines) {
    if (u.timetable) {
      const problem = timetableIssue(m, u.timetable)
      if (problem) reject(u.id + ' · ' + problem)
    }
    if (u.kind !== 'electric') continue
    const t = get(m.tracks, u.rail)
    const half = size(u) / 2
    if (wireRuns(t).some((s) => !s.wired && s.start < u.x + half && s.end > u.x - half))
      reject('Electrify ' + u.rail + ' for ' + u.id + '. Select the track in Layout.')
  }
  for (const rail of m.tracks) {
    const row = task.stock.filter((c) => c.rail === rail.id).sort((a, b) => a.x - b.x)
    let engine = false
    for (const [i, c] of row.entries()) {
      if (i && c.x - row[i - 1].x > (size(c) + size(row[i - 1])) / 2 + 0.001) engine = false
      else if (i && (c.kind === 'passenger' || row[i - 1].kind === 'passenger'))
        reject('Keep passenger sets separate from other vehicles.')
      if (powered(c)) {
        if (engine) reject('Place each engine in a separate consist.')
        engine = true
      }
    }
  }
  const reachable = new Set(engines.map((u) => u.rail))
  const links = joins(m)
  for (let i = 0; i < links.length; i++)
    for (const p of links)
      if (reachable.has(p.from) || reachable.has(p.to)) {
        reachable.add(p.from)
        reachable.add(p.to)
      }
  for (const c of task.stock) {
    const t = get(m.tracks, c.rail)
    if (!reachable.has(t.id) && engines.length) reject('Connect ' + c.rail + ' to the engine.')
    if (
      c.x - size(c) / 2 < t.start ||
      c.x + size(c) / 2 > t.end ||
      band(c, size(c) / 2, yardMark.straight - 1e-7) ||
      crossings.some((p) => c.rail === p.rail && Math.abs(c.x - p.x) < size(c) / 2 + 4)
    )
      reject('Move ' + c.id + ' clear of track ends, crossings and points.')
    for (const u of task.stock)
      if (u !== c && u.rail === c.rail && Math.abs(u.x - c.x) < (size(c) + size(u)) / 2 - 0.001)
        reject(c.id + ' overlaps ' + u.id + '.')
  }
  const cableLoads = task.goals.reduce(
    (n, g) => n + g.work.filter((a) => a.action === 'load' && get(m.sites, a.site).kind === 'cable').length,
    0,
  )
  for (const kind of ['plastic', 'iron'] as const)
    if (task.stock.filter((c) => c.cargo === kind).length < cableLoads &&
        !m.sites.some(s => reachable.has(s.rail) && outputOf(s) === kind))
      reject('Supply ' + cableLoads + ' load(s) of ' + cargoNames[kind].toLowerCase() + ' for the cable work.')
  for (const g of task.goals) {
    const c = get(task.stock, g.car)
    let full = c.loaded
    let cargo = cargoOf(c)
    // A load goal can deliberately leave the choice of industry to the driver.
    const canChange = (loaded: boolean) =>
      m.sites.some(
        (s) =>
          reachable.has(s.rail) && serves(s, c.kind) && actions(s, c.kind).includes(loaded ? 'load' : 'unload'),
      )
    for (const op of g.work) {
      const s = get(m.sites, op.site)
      if (!serves(s, c.kind) || !actions(s, c.kind).includes(op.action))
        reject(c.id + ' cannot ' + op.action + ' at ' + s.id + '.')
      if (!reachable.has(s.rail)) reject('Connect ' + s.id + ' to the engine.')
      if (op.action === 'stop') {
        const t = get(m.tracks, s.rail)
        if (s.x - t.start < size(c) / 2 || t.end - s.x < size(c) / 2)
          reject('Allow room for the full train at ' + s.id + '.')
        continue
      }
      if (op.action === 'unload') {
        if (cargo && !deliveries(s).includes(cargo)) reject(c.id + ' has the wrong cargo for ' + s.id + '.')
        cargo = undefined
      } else cargo = outputOf(s, c.kind)
      if (full === (op.action === 'load') && !canChange(!full))
        reject(c.id + ' is already ' + (full ? 'loaded' : 'empty') + ' before ' + s.id + '.')
      full = op.action === 'load'
    }
    if (g.rail && !reachable.has(g.rail)) reject('Connect destination ' + g.rail + ' to the engine.')
    if (g.rail) {
      const r = get(m.tracks, g.rail)
      const required = task.goals
        .filter((goal) => goal.rail === r.id)
        .reduce((len, a) => len + size(get(task.stock, a.car)), 0)
      if (required > r.end - r.start + 0.001)
        reject('Final vehicles need ' + Math.round(required * 10) / 10 + ' m on ' + r.id + '.')
    }
    if (g.rail && g.x !== undefined) {
      const t = get(m.tracks, g.rail)
      if (
        g.x < t.start + size(c) / 2 ||
        g.x > t.end - size(c) / 2 ||
        zones.some((z) => z.rail === t && g.x! + size(c) / 2 > z.start && g.x! - size(c) / 2 < z.end)
      )
        reject(c.id + ' cannot fit at its final position.')
    }
    if (g.loaded !== undefined && g.loaded !== full && !canChange(g.loaded))
      reject('Check the final load for ' + c.id + '.')
    if (powered(c) && g.group) reject('Only wagons can form a parked group.')
    if (g.group && task.goals.some((a) => a.group === g.group && a.rail && g.rail && a.rail !== g.rail))
      reject('Set the same track for group ' + g.group + '.')
  }
  return errors
}

export function runsAlong(t: Rail, road: Road) {
  const a = localLine(t, road)
  return a.y === a.y2 && Math.abs(t.y - a.y) < 6 && Math.max(a.x, a.x2) > t.start && Math.min(a.x, a.x2) < t.end
}

export function overlapsRail(t: Rail, b: Rail) {
  const u = local(t, plan(b, b.start)),
    v = local(t, plan(b, b.end))
  if (u.y !== v.y)
    return u.x > t.start - 6 && u.x < t.end + 6 && t.y > Math.min(u.y, v.y) - 6 && t.y < Math.max(u.y, v.y) + 6
  return (
    Math.abs(t.y - u.y) < minCentres - 1e-6 && t.end >= Math.min(u.x, v.x) - 2 && Math.max(u.x, v.x) >= t.start - 2
  )
}
export type Box = { x: number; y: number; w: number; h: number }
// Clip the finite segment to both axes of an expanded rectangle.
export function cutsBox(s: Road, b: Box, extra: number) {
  if (
    Math.max(s.x, s.x2) < b.x - b.w / 2 - extra ||
    Math.min(s.x, s.x2) > b.x + b.w / 2 + extra ||
    Math.max(s.y, s.y2) < b.y - b.h / 2 - extra ||
    Math.min(s.y, s.y2) > b.y + b.h / 2 + extra
  ) return false
  let lo = 0,
    hi = 1
  for (const [a, d, h] of [
    [s.x - b.x, s.x2 - s.x, b.w / 2 + extra],
    [s.y - b.y, s.y2 - s.y, b.h / 2 + extra],
  ]) {
    if (!d) {
      if (Math.abs(a) >= h) return false
      continue
    }
    const u = (-h - a) / d,
      v = (h - a) / d
    lo = Math.max(lo, Math.min(u, v))
    hi = Math.min(hi, Math.max(u, v))
    if (hi < lo) return false
  }
  return true
}
export function lineBox(s: Road) {
  return { x: (s.x + s.x2) / 2, y: (s.y + s.y2) / 2, w: Math.abs(s.x2 - s.x), h: Math.abs(s.y2 - s.y) }
}
export function gateRadius(m: Layout, g: Gate) {
  const t = get(m.tracks, g.rail)
  return closeParallel(m, t, g.x, 1) || closeParallel(m, t, g.x, -1) ? 3 : gatePost
}
// Leave the fence at the edge of the opening. Set each hinge inside
// the gate so two neighbouring leaves can swing past one another.
export function gateHinge(m: Layout, g: Gate) {
  return gateRadius(m, g) < gatePost ? 2.7 : gatePost
}
export function postsFor(m: Layout, g: Gate) {
  const t = get(m.tracks, g.rail)
  const span = gateRadius(m, g)
  return [-1, 1].map((side) => plan(t, g.x, t.y + side * span))
}
export function fencePosts(m: Layout) {
  return (m.gates ?? []).flatMap((g) => (g.shed ? [] : postsFor(m, g)))
}
// Drawing a boundary across a gate leaves a clear opening between its posts.
export function addFence(m: Layout, a: Point, b: Point, station?: string) {
  const vertical = a.x === b.x,
    horizontal = a.y === b.y
  const openings = (m.gates ?? [])
    .filter((g) => !g.shed && (!station || get(m.tracks, g.rail).station === station))
    .map((g) => postsFor(m, g))
    .filter(([p, q]) => (vertical ? p.x === a.x && q.x === a.x : horizontal && p.y === a.y && q.y === a.y))
  const order = (p: Point) => Math.hypot(p.x - a.x, p.y - a.y)
  const posts = openings
    .flat()
    .filter(
      (p) => order(p) > 0.001 && order(p) < order(b) && (p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y) > 0,
    )
    .sort((p, q) => order(p) - order(q))
  const chain = [a, ...posts, b]
  let count = 0
  for (let i = 1; i < chain.length; i++) {
    const u = chain[i - 1],
      v = chain[i]
    if (openings.some(([p, q]) => Math.hypot(u.x + v.x - p.x - q.x, u.y + v.y - p.y - q.y) < 2 * gatePost))
      continue
    if (Math.hypot(u.x - v.x, u.y - v.y) < 0.5) continue
    const id = nextName(allParts(m), 'F')
    ;(m.fences ??= []).push({ id, x: u.x, y: u.y, x2: v.x, y2: v.y, ...(station ? { station } : {}) })
    count++
  }
  if (!count) throw Error('Extend the fence beyond the gate posts.')
}
function trackside(m: Layout) {
  return [
    ...m.sites.map((s) => ({ ...footprint(m, s), id: s.id })),
    ...(m.gates ?? []).filter((g) => g.shed).map((g) => ({ ...shedBox(m, g), id: g.id })),
  ]
}
function validateEdges(m: Layout, reject: (s: string) => void, fixed?: ReturnType<typeof fixedGeometry>) {
  const lots = trackside(m)
  for (const f of m.fences ?? []) {
    if (Math.hypot(f.x2 - f.x, f.y2 - f.y) < 0.5) reject(f.id + ' needs two distinct ends.')
    for (const r of m.tracks)
      if (cutsBox(f, railBox(r), 2.96)) reject(f.id + ' fouls ' + r.id + '. Snap to a gate post.')
    for (const r of m.roads) if (cutsBox(f, lineBox(r), 3.6)) reject(f.id + ' crosses road ' + r.id + '.')
    for (const l of lots) if (cutsBox(f, l, -0.02)) reject(f.id + ' crosses ' + l.id + '.')
    for (const g of m.gates ?? [])
      if (!g.shed) {
        const r = get(m.tracks, g.rail),
          y = r.y
        if (cutsBox(localLine(r, f), { x: g.x + 1.83, y, w: 3.37, h: 7.4 }, 0.02))
          reject(f.id + ' blocks the swing of ' + g.id + '.')
      }
  }
  if (fixed?.check(m, reject)) return
  // Sample the common centreline once per metre. Check the actual curve,
  // allowing objects in the unused corners of its bounding rectangle.
  // Group metre samples into 24 m spans. Broad-phase rejection avoids
  // comparing every metre of one long main line to every metre of another.
  const previous: Edge[] = []
  for (const p of joins(m)) {
    if (incline(m, p)) continue
    if (!('at' in p) || isTurn(p)) {
      const { reason, quarter } = geometry(m, p)
      if (isTurn(p) && !quarter) {
        reject(p.id + ' needs a perpendicular track.')
        continue
      }
      if (reason) {
        reject(p.id + ' · ' + reason)
        continue
      }
    } else if (!m.curves?.length && !m.fences?.length && !m.diagonals?.length && !m.tracks.some((t) => t.heading))
      continue
    const edge = sampleEdge(m, p)
    checkEdge(m, p, edge, previous, lots, reject)
    previous.push(edge)
  }
}

type Edge = ReturnType<typeof sampleEdge>
function sampleEdge(m: Layout, p: Curve) {
  const plain = !('at' in p) || isTurn(p)
  const curve = plain ? geometry(m, p) : undefined
  const length = curve?.length ?? ends(m, p)[0].length
  const steps = Math.ceil(length)
  const pts: Point[] = [],
    chunks: Point[][] = []
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity
  for (let i = 0; i <= steps; i++) {
    const d = (i * length) / (steps || 1)
    const pose = curve?.at(d)
    const q = pose ? { x: pose.z, y: -pose.x } : project(m, { rail: p.id, x: d })
    pts.push(q)
    left = Math.min(left, q.x)
    top = Math.min(top, q.y)
    right = Math.max(right, q.x)
    bottom = Math.max(bottom, q.y)
  }
  for (let i = 0; i < pts.length; i += 24) chunks.push(pts.slice(i, i + 24))
  const bounds = { x: (right + left) / 2, y: (bottom + top) / 2, w: right - left, h: bottom - top }
  return { id: p.id, plain, pts, chunks, bounds, index: new Map<number, number[]>() }
}

function near(a: Box, b: Box, d: number) {
  return Math.abs(a.x - b.x) < (a.w + b.w) / 2 + d && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + d
}
// A 24 m chunk and any chunk within 6 m can start at most 54 m
// apart. Indexing the starts keeps long return lines linear to check.
function conflict(edge: Edge, other: Edge, skipStart = false, skipEnd = false) {
  const key = (x: number, y: number) => x * 10000 + y
  if (!other.index.size) {
    other.chunks.forEach(([p], i) => {
      const k = key(Math.floor(p.x / 54), Math.floor(p.y / 54))
      if (!other.index.has(k)) other.index.set(k, [])
      other.index.get(k)!.push(i)
    })
  }
  for (const [i, u] of edge.chunks.entries()) {
    const x = Math.floor(u[0].x / 54),
      y = Math.floor(u[0].y / 54)
    for (let a = x - 1; a <= x + 1; a++)
      for (let b = y - 1; b <= y + 1; b++) {
        const hits = other.index.get(key(a, b))
        if (!hits) continue
        for (const j of hits) {
          // A line has at least 50 m radius. A span shorter than a
          // semicircle cannot double back on itself. Five neighbouring
          // chunks cover at most 143 m, short of pi * 50.
          if (edge === other && j >= i - 5) continue
          const w = other.chunks[j]
          if (Math.abs(u[0].x - w[0].x) > 54 || Math.abs(u[0].y - w[0].y) > 54) continue
          // Ignore consecutive metres on the same line and the shared
          // tangent when two curves meet without a straight between.
          if (
            u.some((q, k) => {
              const n = 24 * i + k
              if ((skipStart && n <= 7) || (skipEnd && n >= edge.pts.length - 8)) return false
              return w.some((p) => (p.x - q.x) ** 2 + (p.y - q.y) ** 2 < 36)
            })
          )
            return true
        }
      }
  }
  return false
}

function edgeHitsRail(edge: Edge, t: Rail, skipStart = false, skipEnd = false) {
  if (!diagonal(t) && !near(railBox(t), edge.bounds, 6)) return false
  return edge.pts.some((q, i) => {
    if ((skipStart && i <= 7) || (skipEnd && i >= edge.pts.length - 8)) return false
    const k = local(t, q)
    return Math.abs(k.y - t.y) < 6 && k.x > t.start - 6 && k.x < t.end + 6
  })
}

// Project unchanged curves and lines once for a whole set of possible new
// rails. Cull distant spans before transforming individual metre samples.
export function fixedGeometry(m: Layout) {
  const edges = joins(m)
    .filter((p) => !incline(m, p))
    .map((p) => ({ p, edge: sampleEdge(m, p) }))
  const original = new Map(runningRails(m).map((t) => [t.id, t]))
  function changed(t: Rail) {
    const old = original.get(t.id)
    return (
      !old ||
      old.start !== t.start ||
      old.end !== t.end ||
      heading(old) !== heading(t) ||
      old.y !== t.y ||
      (diagonal(t) && (!diagonal(old) || t.origin !== old.origin || t.slope !== old.slope))
    )
  }
  const hits = (t: Rail, reject?: (s: string) => void) => {
    if (!edges.length) return false
    const a = plan(t, t.start),
      b = plan(t, t.end)
    const box = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) }
    return edges.some(({ p, edge }) => {
      if (!near(edge.bounds, box, 9)) return false
      const from = p.from === t.id,
        to = p.to === t.id
      if (!p.line && (from || to)) return false
      if (!edgeHitsRail(edge, t, from, to)) return false
      reject?.(p.id + ' fouls ' + t.id + '.')
      return true
    })
  }
  // Fitting diagonals cannot move an attached curve or line. Only test
  // changed rails. Fall back to the full pass if a join replaced a bend.
  function check(probe: Layout, reject: (s: string) => void) {
    const next = joins(probe).filter((p) => !incline(probe, p))
    if (
      next.length !== edges.length ||
      next.some((p, i) => {
        const was = edges[i].p
        return p.id !== was.id || p.from !== was.from || p.to !== was.to
      })
    )
      return false
    for (const t of runningRails(probe)) if (changed(t)) hits(t, reject)
    return true
  }
  return { hits, check, changed }
}

function checkEdge(
  m: Layout,
  p: Curve,
  edge: Edge,
  previous: Edge[],
  lots: (Box & { id: string })[],
  reject: (s: string) => void,
) {
  const { pts, bounds, plain } = edge
  const a = get(m.tracks, p.from),
    b = get(m.tracks, p.to)
  if (p.alignment && conflict(edge, edge)) reject(p.id + ' crosses itself.')
  for (const f of m.fences ?? [])
    if (cutsBox(f, bounds, 3.3) && pts.some((q) => cutsBox(f, { ...q, w: 0, h: 0 }, 3.1)))
      reject(f.id + ' fouls ' + p.id + '.')
  for (const t of runningRails(m)) {
    if (!p.line && (t === a || t === b)) continue
    if (edgeHitsRail(edge, t, t === a, t === b)) reject(p.id + ' fouls ' + t.id + '.')
  }
  if (plain) {
    for (const l of lots)
      if (
        near(l, bounds, 3.1) &&
        pts.some((q) => Math.abs(q.x - l.x) < l.w / 2 + 3.1 && Math.abs(q.y - l.y) < l.h / 2 + 3.1)
      )
        reject(p.id + ' fouls ' + l.id + '.')
    for (const r of m.roads)
      if (cutsBox(r, bounds, 6.6) && pts.some((q) => cutsBox(r, { ...q, w: 0, h: 0 }, 6.6)))
        reject(r.id + ' crosses ' + p.id + '. Cross a straight instead.')
  }
  for (const v of previous) {
    if (!(plain || v.plain) || !near(bounds, v.bounds, 6)) continue
    const other = joins(m).find((c) => c.id === v.id)
    const linked = (t: Rail) => t.start === t.end && other && (t.id === other.from || t.id === other.to)
    const reverse = isTurn(p) && p.dir < 0
    if (conflict(edge, v, !!linked(reverse ? b : a), !!linked(reverse ? a : b))) reject(p.id + ' fouls ' + v.id + '.')
  }
}

// Use the same clearances for the live preview, choosing a route and loading
// a finished map. Only the candidate changes while testing alternatives.
export function lineCheck(m: Layout, except?: Curve) {
  const previous = joins(m)
    .filter((p) => p !== except && !incline(m, p) && ('at' in p || !geometry(m, p).reason))
    .map((p) => sampleEdge(m, p))
  const lots = trackside(m)
  const town = (m.town ?? []).map((t) => ({ ...lotBox(t), id: t.id, clearance: parked(t.building) ? 9.5 : 7 }))
  return (c: Curve) => {
    let error = ''
    const p = { ...c, id: c.id || 'Line' }
    const edge = sampleEdge(m, p)
    checkEdge(m, p, edge, previous, lots, (s) => {
      error ||= s
    })
    if (!error)
      for (const l of town)
        if (
          near(l, edge.bounds, l.clearance) &&
          edge.pts.some(
            (q) => Math.abs(q.x - l.x) < l.w / 2 + l.clearance && Math.abs(q.y - l.y) < l.h / 2 + l.clearance,
          )
        )
          return p.id + ' fouls ' + l.id + '.'
    return error
  }
}
