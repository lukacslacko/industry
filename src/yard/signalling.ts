import { yardMark } from '../track'
import { beside } from '../sight'
import {
  boundary,
  allParts,
  ends,
  get,
  joins,
  lineAt,
  nextName,
  junctions,
  parkingSections,
  size,
  world,
  type Curve,
  type Layout,
  type MainSignal,
  type Position,
  type Side,
  type Unit,
  type Rail,
  type ShuntSignal,
} from './layout'
import { findDistance, type Network, type Route } from './network'

const eps = 1e-6
export const signalStandOff = 1
const sides = [1, -1] as const
export type LowHead = Position & {
  id: string
  dir: Side
  // Only an automatic head has a junction to protect. A manual head
  // divides its track for every route facing it.
  via?: string
  target?: string
}
export const mainPosition = (m: Layout, s: MainSignal): Position => ({
  rail: s.rail,
  x: boundary(get(m.tracks, s.rail), s.end),
})
export const receivingEnd = (m: Layout, line: Curve, dir: Side) =>
  m.signals?.find((s) => s.end === -dir && s.rail === (dir === 1 ? line.to : line.from))

// Walking and rendering share the right-hand offset, including on
// rotated stations and diagonal approaches to slip switches.
export function signalPost(m: Layout, p: Position, dir: Side) {
  const at = world(m, p)
  return { ...beside(at, -3.4 * dir, 0), yaw: at.yaw + (dir === 1 ? Math.PI : 0) }
}
export function mainHeads(m: Layout) {
  return (m.signals ?? []).flatMap((s) =>
    (lineAt(m, s) ? [false, true] : [false]).map((entry) => {
      const dir = entry ? (-s.end as Side) : s.end
      return { signal: s, entry, ...signalPost(m, mainPosition(m, s), dir) }
    }),
  )
}

export function shuntingSignal(m: Layout, position: Position, facing: ShuntSignal['facing'] = 0) {
  const id = nextName(allParts(m), 'H')
  ;(m.shunts ??= []).push({ ...position, id, facing })
  return id
}

export function lowHeads(m: Layout) {
  const heads: LowHead[] = []
  for (const s of m.shunts ?? [])
    for (const dir of sides) if (!s.facing || s.facing === dir) heads.push({ id: s.id, rail: s.rail, x: s.x, dir })
  if (!m.tracks.some((t) => t.through)) return heads
  const diamonds = junctions(m)
  for (const p of joins(m)) {
    if (p.line) continue
    const pair = ends(m, p)
    for (const [i, entry] of pair.entries()) {
      if (!entry.rail.through) continue
      const { rail: t, x, dir } = pair[1 - i]
      if (t.end === t.start) continue
      const j = diamonds.find((j) => j.arms.some((a) => a.id === p.id))
      const zone = j?.zones.find((z) => z.rail === t)
      // Stay outside the blade tips and the shared timbers of a diamond.
      const limit = zone ? (dir === 1 ? zone.start : zone.end) : x
      const desired = limit - dir * 10
      const room = parkingSections(m, t).filter(([a, b]) => (dir === 1 ? a < limit : b > limit))
      const section = dir === 1 ? room.at(-1) : room[0]
      const [a, b] = section ?? [t.start, t.end]
      const margin = Math.min(1, (b - a) / 2)
      const at = Math.min(b - margin, Math.max(a + margin, desired))
      if (heads.some((a) => a.rail === t.id && a.dir === dir && Math.abs(at - a.x) < 3)) continue
      heads.push({ id: 'H-' + p.id, rail: t.id, x: at, dir, via: p.id, target: entry.rail.id })
    }
  }
  return heads
}

// Distance along a *single* routed span to an occupied interval. A buffer
// may project into the span while its centre is past the section boundary.
function intersects(route: Route, stop: number, rail: string, x: number, y: number) {
  return route.spans.some((span) => {
    if (span.rail !== rail || span.offset >= stop - eps) return false
    const end = span.start + route.dir * Math.min(span.length, stop - span.offset)
    return Math.max(x, y) > Math.min(span.start, end) + eps && Math.min(x, y) < Math.max(span.start, end) - eps
  })
}
function covers(car: Unit, t: Rail, start: number, end: number) {
  return (
    car.rail === t.id &&
    car.x + size(car) / 2 > Math.min(start, end) + eps &&
    car.x - size(car) / 2 < Math.max(start, end) - eps
  )
}

export function lineOccupant(m: Layout, line: Curve, stock: Unit[]) {
  const a = get(m.tracks, line.from),
    b = get(m.tracks, line.to)
  return stock.find(
    (c) =>
      c.rail === line.id ||
      (c.rail === a.id && c.x + size(c) / 2 > a.end + eps) ||
      (c.rail === b.id && c.x - size(c) / 2 < b.start - eps),
  )
}

type Lock = { id: string; until: number }
export type Aspect = {
  clear: boolean
  reason: string
  track: string
  end?: string
  available: number
  required: number
  locks: Lock[]
}
type Train = { stock: Unit[]; train: string[]; points: string[]; openGates: string[]; protectedRoads: string[] }
function occupied(net: Network, route: Route, stop: number, train: Train) {
  for (const car of train.stock) {
    if (train.train.includes(car.id)) continue
    const r = size(car) / 2
    if (intersects(route, stop, car.rail, car.x - r, car.x + r)) return car.id
    // A car centred on a bend can occupy a nearby straight and vice versa.
    // The physical trace follows an existing car, ignoring an axle stop.
    const rail = net.rails.find((t) => t.id === car.rail)
    if (!rail || car.x - r < rail.start || car.x + r > rail.end) {
      for (const dir of sides) {
        const path = net.trace(car, dir, train.points, true)
        for (const span of path.spans.slice(1)) {
          if (span.offset >= r) break
          if (
            intersects(
              route,
              stop,
              span.rail,
              span.start,
              span.start + dir * Math.min(span.length, r - span.offset),
            )
          )
            return car.id
        }
      }
    }
    for (const j of net.junctions) {
      if (!(j.arms.some((a) => a.id === car.rail) || j.zones.some((z) => covers(car, z.rail, z.start, z.end))))
        continue
      if (
        j.zones.some((z) => intersects(route, stop, z.rail.id, z.start, z.end)) ||
        j.arms.some((a) => intersects(route, stop, a.id, 0, j.length))
      )
        return car.id
    }
    for (const n of net.nodes) {
      if (n.stub || n.junction) continue
      const bar = n.x + n.dir * yardMark.straight
      const toe = n.dir === 1 ? 0 : n.length
      const curveBar = toe + n.dir * yardMark.curved
      const onCurve =
        car.rail === n.id && car.x + r > Math.min(toe, curveBar) + eps && car.x - r < Math.max(toe, curveBar) - eps
      if (!onCurve && !covers(car, n.rail, n.x, bar)) continue
      if (intersects(route, stop, n.rail.id, n.x, bar) || intersects(route, stop, n.id, toe, curveBar))
        return car.id
    }
  }
}
function locksOn(net: Network, route: Route, stop: number) {
  const locks = new Map<string, number>()
  for (const n of net.nodes) {
    const id = net.leverId(n.id)
    if (net.links.includes(id) || (n.stub && !n.junction)) continue
    const distance = findDistance(route, { rail: n.rail.id, x: n.x })
    const link = route.spans.find((s) => s.rail === n.id)
    const facing = n.dir === route.dir
    const at = link ? link.offset + (facing ? 0 : link.length) : distance
    if (at > stop + eps || !Number.isFinite(at)) continue
    // Release at the actual clearance bar on a facing route, or at the
    // last blade tip when converging. A plain curve end has no switch.
    const zone = n.junction?.zones.find((z) => z.rail === n.rail)
    const beyond = zone
      ? facing && link
        ? link.length
        : ((route.dir === 1 ? zone.end : zone.start) - n.x) * route.dir
      : facing
        ? link
          ? yardMark.curved
          : yardMark.straight
        : 0
    locks.set(id, Math.max(locks.get(id) ?? 0, at + beyond))
  }
  return [...locks].map(([id, until]) => ({ id, until }))
}

// Resolve the actual selected road before measuring it. An entry can use
// the line up to the next facing subdivision, even with wagons beyond it.
// Approaches, arcs and the opposite ends of long leads are not extra berths.
export class Signalling {
  readonly heads: LowHead[]
  private readonly sections = new Map<string, number[][]>()
  constructor(readonly net: Network) {
    this.heads = lowHeads(net.map)
  }
  private sectionsOn(t: Rail) {
    if (!this.sections.has(t.id)) this.sections.set(t.id, parkingSections(this.net.map, t))
    return this.sections.get(t.id)!
  }
  read(at: Position, dir: Side, train: Train, shunt?: LowHead): Aspect {
    const net = this.net,
      m = net.map
    const route = net.trace(at, dir, train.points)
    const required = train.train.reduce((n, id) => n + size(get(train.stock, id)), 0)
    const answer: Aspect = { clear: true, reason: '', track: at.rail, available: 0, required, locks: [] }
    const stop = (reason: string): Aspect => ({ ...answer, clear: false, reason })
    let limit = route.distance,
      end: string | undefined
    const shorten = (position: Position, name: string) => {
      const d = findDistance(route, position)
      if (d <= eps || d > limit + eps || !Number.isFinite(d)) return
      limit = d
      end = name
    }
    for (const s of m.signals ?? []) if (s.end === dir) shorten(mainPosition(m, s), s.id)
    for (const h of this.heads) if (h.dir === dir && (!h.via || shunt)) shorten(h, h.id)
    if (route.loop && !end) return stop('No end signal on the loop')
    if (shunt?.via) {
      const linked = route.spans.some((span) => span.rail === shunt.via && span.offset < limit)
      if (!linked && route.axleStop && route.stop === net.leverId(shunt.via))
        return stop('Set ' + route.stop + ' for ' + shunt.target)
      if (!linked && !net.rails.find((t) => t.id === shunt.rail)?.through) {
        // A straight movement past the branch may proceed on sight. Hold
        // the facing points so it cannot be diverted after passing white.
        const locks = locksOn(net, route, limit).filter((l) => l.id === net.leverId(shunt.via!))
        return { ...answer, reason: 'On sight', locks }
      }
    }
    // A receiving road ends before a trailing turnout at its far end.
    // The branch by which this train arrived is behind its first span.
    if (!shunt || shunt.via) {
      for (const span of route.spans) {
        if (span.offset >= limit) break
        for (const n of net.nodes) {
          if (n.rail.id !== span.rail || n.dir === dir || n.stub || n.junction) continue
          const d = (n.x - span.start) * dir
          const held = route.axleStop && route.stop === net.leverId(n.id) && span === route.spans.at(-1)
          if (d <= eps || (d > span.length + eps && !held)) continue
          const bar = span.offset + d - yardMark.straight
          if (bar < limit) {
            limit = Math.max(span.offset, bar)
            end = n.id + ' clearance'
          }
        }
      }
    }
    answer.end = end
    const spans = route.spans.filter((s) => s.offset < limit - eps)
    const span = spans.reverse().find((s) => m.tracks.some((t) => t.id === s.rail) && s.length > eps)
    if (span) {
      answer.track = span.rail
      const t = get(m.tracks, span.rail)
      const room = Math.min(span.length, limit - span.offset)
      let enter = 0
      if (!shunt)
        for (const n of net.nodes) {
          if (n.rail !== t || n.stub || n.junction || n.dir !== dir) continue
          const dx = (n.x - span.start) * dir
          if (dx >= -eps && dx <= room + eps) enter = Math.max(enter, dx + yardMark.straight)
        }
      const leave = Math.min(room, limit - span.offset - (end && !end.endsWith(' clearance') ? signalStandOff : 0))
      for (const [a, b] of this.sectionsOn(t)) {
        const start = ((dir === 1 ? a : b) - span.start) * dir
        const finish = ((dir === 1 ? b : a) - span.start) * dir
        answer.available = Math.max(answer.available, Math.min(leave, finish) - Math.max(enter, start))
      }
    }
    if (route.axleStop && !end) return stop('Set ' + route.stop + ' for the route')
    if (!shunt && !span) return stop('No receiving track')
    const blocker = occupied(net, route, limit, train)
    if (blocker) return stop(answer.track + ' occupied or fouled by ' + blocker)
    if (!shunt && answer.available + eps < required) return stop(answer.track + ' too short')
    if (!shunt) {
      // A crossing beyond the berth is still worked separately in the yard.
      // Do not admit a train which would be stopped with its tail on the line.
      for (const road of net.crossings)
        if (!train.protectedRoads.includes(road.id) && findDistance(route, road) - 4.7 < Math.min(required, limit))
          return stop('Hold road ' + road.id)
      for (const gate of m.gates ?? [])
        if (!train.openGates.includes(gate.id) && findDistance(route, gate) - 1 < Math.min(required, limit))
          return stop('Open gate ' + gate.id)
    }
    answer.locks = locksOn(net, route, limit)
    return answer
  }
}
