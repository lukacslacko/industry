import { yardMark } from '../track'
import { beside } from '../sight'
import {
  boundary,
  closeParallel,
  fromPort,
  toPort,
  samePort,
  allParts,
  diagonal,
  diagonalSections,
  ends,
  get,
  geometry,
  joins,
  lineAt,
  nextName,
  junctions,
  parkingSections,
  signalObstacles,
  signalOffset,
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
export const turnoutSpeed = 30
export const shuntSpeed = 10
// A boundary keeps one stable ID in files, reservations and saved games.
// Each actual face gets its own name, including on named legacy boundaries.
const prefix = { Entry: 'B', Exit: 'K', Distant: 'E' }
export function signalName(id: string, kind: keyof typeof prefix | 'Shunt') {
  if (kind === 'Shunt') return id
  return prefix[kind] + (/^S\d+$/.test(id) ? id.slice(1) : '-' + id)
}
export function boundaryName(m: Layout, s: MainSignal) {
  return signalName(s.id, 'Exit') + (lineAt(m, s) ? ' / ' + signalName(s.id, 'Entry') : '')
}
export const aspectName = {
  Red: 'Red',
  Green: 'Green',
  White: 'White',
  Yellow: 'Yellow · 30 km/h',
  RedWhite: 'Red + white · Shunt at 10 km/h',
  ExpectClear: 'White · Expect green',
  ExpectSlow: 'Yellow + white · Expect 30 km/h',
  ExpectStop: 'Yellow · Expect stop',
}
export type Lamp = keyof typeof aspectName
export function distantLamp(entry: Lamp): Lamp {
  return entry === 'Green' ? 'ExpectClear' : entry === 'Yellow' ? 'ExpectSlow' : 'ExpectStop'
}
const sides = [1, -1] as const
export type LowHead = Position & {
  id: string
  dir: Side
  // A manual head has no routes and divides its track for every move.
  // An automatic one guards all through exits of the same approach.
  routes: { approach: string; via: string; target: string; section?: { start: number; end: number } }[]
}
export const mainPosition = (m: Layout, s: MainSignal): Position => ({
  rail: s.rail,
  x: boundary(get(m.tracks, s.rail), s.end),
})
export const receivingEnd = (m: Layout, line: Curve, dir: Side) =>
  m.signals?.find((s) => samePort(s, dir === 1 ? toPort(line) : fromPort(line)))

// Walking and rendering share the right-hand offset, including on
// rotated stations and diagonal approaches to slip switches.
export function signalPost(m: Layout, p: Position, dir: Side) {
  const at = world(m, p)
  const rail = m.tracks.find((t) => t.id === p.rail)
  const compact = !!rail && closeParallel(m, rail, p.x, dir)
  // Stagger opposite main posts along the gap. A low head sits nearer
  // its rail and below a riding flagman's arm.
  const tall = compact && (p.x === rail.start || p.x === rail.end)
  const offset = compact ? (tall ? 3 : 2.68) : signalOffset
  return {
    ...beside(at, -offset * dir, tall ? 0.6 * dir : 0),
    yaw: at.yaw + (dir === 1 ? Math.PI : 0),
    compact,
  }
}
export function mainHeads(m: Layout) {
  return (m.signals ?? []).flatMap((s) =>
    (lineAt(m, s) ? [false, true] : [false]).map((entry) => {
      const dir = entry ? (-s.end as Side) : s.end
      return { signal: s, entry, ...signalPost(m, mainPosition(m, s), dir) }
    }),
  )
}
// Measure back from the actual receiving end along the line. Leave the
// two advance posts on their own halves even on short or reversing links.
export function distantHeads(m: Layout) {
  return (m.curves ?? [])
    .filter((line) => line.line && !line.shunting)
    .flatMap((line) => {
      const length = geometry(m, line).length
      const advance = Math.min(450, length * 0.45)
      return sides.flatMap((dir) => {
        const s = receivingEnd(m, line, dir)
        return s ? [{ rail: line.id, x: dir === 1 ? length - advance : advance, id: s.id, dir, advance }] : []
      })
    })
}
// A train shunting out sees TH on its right, across from the E facing
// arriving trains. The two limits leave at least 10% of the line unused.
export function shuntLimit(h: ReturnType<typeof distantHeads>[number]) {
  return { ...h, dir: -h.dir as Side }
}

export function shuntingSignal(m: Layout, position: Position, facing: ShuntSignal['facing'] = 0) {
  const id = nextName(allParts(m), 'H')
  ;(m.shunts ??= []).push({ ...position, id, facing })
  return id
}

export function lowHeads(m: Layout) {
  const heads: LowHead[] = []
  for (const s of m.shunts ?? [])
    for (const dir of sides)
      if (!s.facing || s.facing === dir) heads.push({ id: s.id, rail: s.rail, x: s.x, dir, routes: [] })
  const protectedLinks = new Set(m.switches.filter((p) => p.through).map((p) => p.id))
  if (
    !protectedLinks.size &&
    !m.tracks.some((t) => t.through) &&
    !m.diagonals?.some((d) => d.through || d.sections?.some((s) => s.through))
  )
    return heads
  const diamonds = junctions(m)
  const protectedPieces = new Map(
    m.diagonals?.map((d) => [d, diagonalSections(m, d, diamonds).filter((s) => s.through)]),
  )
  const paths = joins(m)
    .filter((p) => !p.line)
    .flatMap((p) => {
      const pair = ends(m, p)
      return pair.map((to, i) => ({ from: pair[1 - i], to, id: p.id }))
    })
  const cache = new Map<string, number[][]>()
  function protect(
    { from: { rail: t, x, dir }, id }: (typeof paths)[number],
    via: string,
    target: string,
    section?: { start: number; end: number },
  ) {
    if (t.end === t.start) return
    const j = diamonds.find((j) => j.arms.some((a) => a.id === id))
    const zone = j?.zones.find((z) => z.rail === t)
    // Stay outside the blade tips and the shared timbers of a diamond.
    const limit = zone ? (dir === 1 ? zone.start : zone.end) : x
    const desired = limit - dir * 10
    const key = t.id + ':' + dir
    if (!cache.has(key)) {
      let sections = [[t.start, t.end]]
      for (const { a, b } of signalObstacles(m, t, dir, diamonds))
        sections = sections.flatMap(([l, r]) =>
          [
            [l, Math.min(a, r)],
            [Math.max(b, l), r],
          ].filter(([x, y]) => y > x),
        )
      cache.set(key, sections)
    }
    const room = cache.get(key)!.filter(([a, b]) => (dir === 1 ? a < limit : b > limit))
    const space = dir === 1 ? room.at(-1) : room[0]
    const [a, b] = space ?? [t.start, t.end]
    const margin = Math.min(1, (b - a) / 2)
    const at = Math.min(b - margin, Math.max(a + margin, desired))
    const same = heads.find((a) => a.rail === t.id && a.dir === dir && Math.abs(at - a.x) < 4)
    const route = { approach: id, via, target, ...(section && { section }) }
    if (same) {
      if (same.routes.length) same.routes.push(route)
      return
    }
    heads.push({ id: 'H-' + id, rail: t.id, x: at, dir, routes: [route] })
  }
  for (const path of paths) {
    const { rail, x, dir } = path.from
    const target = path.to.rail
    if (diagonal(target)) {
      // Protect only approaches that can reach a protected piece. A
      // turnout onto a siding before it remains an on-sight movement.
      const pieces = protectedPieces.get(target)!
      const first =
        dir === 1
          ? pieces.find((s) => s.end > path.to.x + eps)
          : pieces
              .slice()
              .reverse()
              .find((s) => s.start < path.to.x - eps)
      if (first) protect(path, path.id, target.id, { start: first.start, end: first.end })
      continue
    }
    if (!target.through && !protectedLinks.has(path.id)) continue
    if (!diagonal(rail)) protect(path, path.id, path.to.rail.id)
    else {
      // The clearance zones of neighbouring slips can overlap. Never
      // stop in the middle of a ladder. Protect every possible entrance
      // before its first set of blades, sharing one head for all exits.
      for (const input of paths)
        if (input.to.rail === rail && input.from.dir === dir && (x - input.to.x) * dir > eps)
          protect(input, path.id, path.to.rail.id)
    }
  }
  return heads
}

// Distance along a *single* routed span to an occupied interval. A buffer
// may project into the span while its centre is past the section boundary.
function intersects(route: Route, stop: number, rail: string, x: number, y: number) {
  return route.spans.some((span) => {
    if (span.rail !== rail || span.offset >= stop - eps) return false
    const end = span.start + span.dir * Math.min(span.length, stop - span.offset)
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

export function lineOccupant(m: Layout, line: Curve, stock: Unit[], net?: Network, points?: string[]) {
  const ports = [fromPort(line), toPort(line)]
  const short =
    net &&
    ports.some((p) => {
      const t = get(m.tracks, p.rail)
      return t.end - t.start < size({ kind: 'passenger' }) / 2
    })
  return stock.find((c) => {
    if (c.rail === line.id) return true
    if (
      ports.some(
        (p) => c.rail === p.rail && (c.x - boundary(get(m.tracks, p.rail), p.end)) * p.end + size(c) / 2 > eps,
      )
    )
      return true
    // A bend can lead straight onto a line, with no intermediate straight.
    return (
      short &&
      sides.some((dir) =>
        net!
          .trace(c, dir, points ?? net!.links, true)
          .spans.some((span) => span.rail === line.id && span.offset < size(c) / 2 - eps),
      )
    )
  })
}

type Lock = { id: string; until: number }
export type Aspect = {
  clear: boolean
  slow?: boolean
  occupiedBy?: string
  reason: string
  track: string
  end?: string
  opposing?: LowHead
  available: number
  extent: number
  blockedPoint?: string
  required: number
  locks: Lock[]
}
export const aspectDetail = (a: Aspect) => a.reason || a.track + (a.end ? ' to ' + a.end : '')
type Train = {
  stock: Unit[]
  train: string[]
  points: string[]
  openGates: string[]
  protectedRoads: string[]
  electricLead?: number
}
export function occupied(net: Network, route: Route, stop: number, train: Train) {
  let nearest: { id: string; distance: number } | undefined
  for (const car of train.stock) {
    if (train.train.includes(car.id)) continue
    const r = size(car) / 2
    // Stock order need not match the approach, especially after a
    // run-around. Name the first buffer face along the selected road.
    if (intersects(route, stop, car.rail, car.x - r, car.x + r)) {
      const distance = findDistance(route, car) - r
      if (!nearest || distance < nearest.distance) nearest = { id: car.id, distance }
      continue
    }
    // A car centred on a bend can occupy a nearby straight and vice versa.
    // The physical trace follows an existing car, ignoring an axle stop.
    const { rail, junctions, points } = net.foulingAt(car.rail)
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
              span.start + span.dir * Math.min(span.length, r - span.offset),
            )
          )
            return car.id
        }
      }
    }
    for (const j of junctions) {
      if (!(j.arms.some((a) => a.id === car.rail) || j.zones.some((z) => covers(car, z.rail, z.start, z.end))))
        continue
      if (
        j.zones.some((z) => intersects(route, stop, z.rail.id, z.start, z.end)) ||
        j.arms.some((a) => intersects(route, stop, a.id, 0, j.length))
      )
        return car.id
    }
    for (const n of points) {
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
  return nearest?.id
}
export function locksOn(net: Network, route: Route, stop: number) {
  const locks = new Map<string, number>()
  for (const n of net.nodes) {
    const id = net.leverId(n.id)
    if (net.links.includes(id) || (n.stub && !n.junction)) continue
    const distance = findDistance(route, { rail: n.rail.id, x: n.x })
    const link = route.spans.find((s) => s.rail === n.id && s.offset <= stop + eps)
    const dir = link?.dir ?? route.spans.find((s) => s.rail === n.rail.id)?.dir ?? route.dir
    const facing = n.dir === dir
    const at = link ? link.offset + (facing ? 0 : link.length) : distance
    if (at > stop + eps || !Number.isFinite(at)) continue
    // Release at the actual clearance bar on a facing route, or at the
    // last blade tip when converging. A plain curve end has no switch.
    const zone = n.junction?.zones.find((z) => z.rail === n.rail)
    const beyond = zone
      ? facing && link
        ? link.length
        : ((dir === 1 ? zone.end : zone.start) - n.x) * dir
      : facing
        ? link
          ? yardMark.curved
          : yardMark.straight
        : 0
    locks.set(id, Math.max(locks.get(id) ?? 0, at + beyond))
  }
  return [...locks].map(([id, until]) => ({ id, until }))
}

// A bypassed branch isn't a section boundary. In particular a pair of
// manual heads still protects the whole stretch of ordinary track between
// them, even if an automatic signal faces a siding in the middle.
function protects(net: Network, route: Route, h: LowHead, limit: number) {
  if (!h.routes.length || net.rails.find((t) => t.id === h.rail)?.through) return true
  return h.routes.some(({ via, approach, section, target }) => {
    const conflict = route.axleStop && route.distance <= limit + eps
    const reaches = (id: string) =>
      route.spans.some((s) => s.rail === id && s.offset < limit) || (conflict && route.stop === net.leverId(id))
    return (
      reaches(approach) &&
      reaches(via) &&
      (!section || intersects(route, limit, target, section.start, section.end) || conflict)
    )
  })
}

// Hold the choice to bypass a protected road. Where an approach fans
// out on a diagonal, hold the intervening points up to the chosen exit.
function bypassLocks(net: Network, route: Route, h: LowHead, limit: number) {
  let stop = 0
  for (const { approach } of h.routes) {
    const n = net.nodes.find((n) => n.id === approach && n.rail.id === h.rail)
    if (!n) continue
    const at = findDistance(route, { rail: h.rail, x: n.x })
    const i = route.spans.findIndex((s) => s.rail === approach)
    const next = i >= 0 && route.spans[i + 1]
    const ladder = next && net.map.diagonals?.some((d) => d.id === next.rail)
    stop = Math.max(stop, next && ladder ? next.offset + next.length : Math.min(at, route.spans[0].length))
  }
  return locksOn(net, route, Math.min(limit, stop))
}

function clearanceBar(n: Network['nodes'][number]) {
  const zone = n.junction?.zones.find((z) => z.rail === n.rail)
  return zone ? (n.dir === 1 ? zone.end : zone.start) : n.x + n.dir * yardMark.straight
}

// Resolve the actual selected road before measuring it. An entry can use
// the line up to the next facing subdivision, even with wagons beyond it.
// Approaches, arcs and the opposite ends of long leads are not extra berths.
export class Signalling {
  readonly heads: LowHead[]
  readonly pairs = new Map<LowHead, LowHead>()
  readonly distants
  private readonly sections = new Map<string, number[][]>()
  constructor(readonly net: Network) {
    this.heads = lowHeads(net.map)
    for (const h of this.heads) {
      if (h.routes.length) continue
      const other = this.heads.find((o) => o.id === h.id && o.dir === -h.dir)
      if (other) this.pairs.set(h, other)
    }
    this.distants = distantHeads(net.map)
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
    const answer: Aspect = {
      clear: true,
      reason: '',
      track: at.rail,
      available: 0,
      required,
      extent: 0,
      locks: [],
    }
    const stop = (reason: string): Aspect => ({ ...answer, clear: false, reason })
    let limit = route.distance,
      end: string | undefined
    const shorten = (position: Position, name: string, facing: Side, opposing?: LowHead) => {
      const d = findDistance(route, position, facing)
      if (d <= eps || d > limit + eps || !Number.isFinite(d)) return
      limit = d
      end = name
      if (shunt && this.pairs.has(shunt)) answer.opposing = opposing
    }
    for (const s of m.signals ?? []) shorten(mainPosition(m, s), signalName(s.id, 'Exit'), s.end)
    for (const h of this.heads) if (!h.routes.length) shorten(h, h.id, h.dir, this.pairs.get(h))
    if (shunt)
      for (const h of this.heads) {
        if (!h.routes.length || h === shunt || findDistance(route, h, h.dir) > limit) continue
        if (protects(net, route, h, limit)) shorten(h, h.id, h.dir)
      }
    if (route.loop && !end) return stop('No end signal on the loop')
    if (shunt?.routes.length) {
      if (!protects(net, route, shunt, limit)) {
        const locks = bypassLocks(net, route, shunt, limit)
        return { ...answer, reason: 'On sight', locks }
      }
    }
    // A receiving road ends before a trailing turnout at its far end.
    // The branch by which this train arrived is behind its first span.
    if (!shunt || shunt.routes.length) {
      for (const [i, span] of route.spans.entries()) {
        if (span.offset >= limit) break
        const dir = span.dir
        // Between two opposed ladders a train arriving off the first
        // diagonal berths on the intervening straight. A slip or a
        // fixed curve at the far end can lead back to the main track.
        // Leave the departure ladder free, whatever its alignment.
        if (!shunt && i && m.tracks.some((t) => t.id === span.rail)) {
          const via = route.spans[i - 1].rail
          const incoming = net.junctions.find((j) => j.h.id === span.rail && j.arms.some((a) => a.id === via))
          if (incoming)
            for (const j of net.junctions) {
              if (j.h !== incoming.h || j.side === incoming.side || !j.arms.length) continue
              const zone = j.zones[0]
              const bar = dir === 1 ? zone.start : zone.end
              const d = (bar - span.start) * dir
              if (d <= eps || d > span.length + eps || span.offset + d >= limit) continue
              if (!j.through && !j.arms.some((p) => p.dir === dir && Math.abs(boundary(j.h, dir) - p.at) < eps))
                continue
              limit = span.offset + d
              end = net.links.includes(j.arms[0].id)
                ? j.d.id + ' clearance'
                : net.leverId(j.arms[0].id) + ' clearance'
            }
        }
        for (const n of net.nodes) {
          if (n.rail.id !== span.rail || n.dir === dir || n.stub || diagonal(n.rail)) continue
          // Both curves of a double slip share the same clearance zone.
          // Its trailing blade is not another, earlier receiving track.
          if (n.junction?.arms.some((a) => a.dir === dir)) continue
          const d = (n.x - span.start) * dir
          const held = route.axleStop && route.stop === net.leverId(n.id) && span === route.spans.at(-1)
          if (d <= eps || (d > span.length + eps && !held)) continue
          const bar = span.offset + (clearanceBar(n) - span.start) * dir
          if (bar < limit) {
            limit = Math.max(span.offset, bar)
            end = n.id + ' clearance'
          }
        }
      }
    }
    answer.end = end
    answer.extent = limit
    // First position at which the whole cut can stand beyond the
    // clearance bar. A wire end short of it can strand an otherwise
    // short enough train across the points.
    let berth = Infinity
    const off = !shunt && train.electricLead !== undefined ? net.wireEnd(route) : undefined
    // An undrawn exit really has zero metres. Do not fall back to the
    // long approach before the last set of points in that case.
    const spans = route.spans.filter((s) => s.offset <= limit + eps)
    const span = spans.reverse().find((s) => m.tracks.some((t) => t.id === s.rail))
    if (span) {
      answer.track = span.rail
      const dir = span.dir
      const t = get(m.tracks, span.rail)
      const room = Math.min(span.length, limit - span.offset)
      // When the wire ends at a switch on the receiving straight,
      // berth on this side of its clearance bar. The wire is not a
      // block signal. Keep the existing occupancy check and locks.
      const cut =
        off && off.rail === t.id && off.offset > span.offset + eps && off.offset < span.offset + room - eps
          ? off.offset - span.offset
          : Infinity
      let enter = 0
      if (!shunt)
        for (const n of net.nodes) {
          if (n.rail !== t || n.stub || n.dir !== dir) continue
          const dx = (n.x - span.start) * dir
          const centre = ((n.junction?.x ?? n.x) - span.start) * dir
          if (centre < cut - eps && dx >= -eps && dx <= room + eps)
            enter = Math.max(enter, (clearanceBar(n) - span.start) * dir)
        }
      const leave = Math.min(
        room,
        cut - 0.2 + (train.electricLead ?? 0),
        limit - span.offset - (end && !end.endsWith(' clearance') ? signalStandOff : 0),
      )
      for (const [a, b] of this.sectionsOn(t)) {
        const start = ((dir === 1 ? a : b) - span.start) * dir
        const finish = ((dir === 1 ? b : a) - span.start) * dir
        const usable = Math.min(leave, finish) - Math.max(enter, start)
        answer.available = Math.max(answer.available, usable)
        if (usable + eps >= required) berth = Math.min(berth, span.offset + Math.max(enter, start) + required)
      }
    }
    if (route.axleStop && !end)
      return { ...stop('Set ' + route.stop + ' for the route'), blockedPoint: route.stop }
    if (!shunt && !span) return stop('No receiving track')
    const blocker = occupied(net, route, limit, train)
    if (blocker) return { ...stop(answer.track + ' occupied or fouled by ' + blocker), occupiedBy: blocker }
    if (!shunt && answer.available + eps < required) return stop(answer.track + ' too short')
    if (!shunt) {
      // Pushed wagons can run past a wire end. The V43 itself needs
      // the same margin as the traction limit used by the driver.
      if (off && train.electricLead !== undefined && off.offset - 0.2 + train.electricLead + eps < berth)
        return stop('Wire ends · ' + off.label)
      // Roads and gates can be worked on the station lead once the
      // train is clear of the line, before reaching the final berth.
      for (const road of net.crossings)
        if (!train.protectedRoads.includes(road.id) && findDistance(route, road) - 4.7 < Math.min(required, limit))
          return stop('Hold road ' + road.id)
      for (const gate of m.gates ?? [])
        if (!train.openGates.includes(gate.id) && findDistance(route, gate) - 1 < Math.min(required, limit))
          return stop('Open gate ' + gate.id)
    }
    answer.locks = locksOn(net, route, limit)
    if (!shunt && net.divergence(route, limit)) answer.slow = true
    return answer
  }
}
