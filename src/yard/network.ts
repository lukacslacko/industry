import { crossingLanes, crossingUnits } from './crossings'
import { dieselAxle, wagonAxle, yardMark } from '../track'
import { switchEnd, gauge, guardLength } from '../points'
import { doubleSlip } from './ladder'
import {
  ends,
  junctions,
  runningRails,
  type Junction,
  joins,
  get,
  size,
  type Layout,
  type Position,
  type Side,
  type Unit,
  type Switch,
} from './layout'

type Span = { rail: string; start: number; offset: number; length: number }
type Change = { id: string; diverging: boolean; distance: number }
export type Route = {
  spans: Span[]
  distance: number
  stop: string
  dir: Side
  axleStop?: boolean
  loop?: { start: number; length: number }
}
const eps = 1e-7
const trailingStop = yardMark.straight + 0.2
const branchStop = yardMark.curved + 0.2
// The crossing nose lies at the intersection of the two gauge lines.
export const noseAt = (j: Junction) => gauge / Math.tan(j.theta / 2)
type Node = Network['nodes'][number]
const diamondRoom = (j: Junction) => noseAt(j) + guardLength / 2
const straightRoom = (n: Node) =>
  !n.junction
    ? switchEnd(false)
    : n.junction.through
      ? diamondRoom(n.junction) + n.junction.toe
      : Math.max(switchEnd(false), 2 * n.junction.toe) + 0.5
const stubRoom = (n: Node) =>
  n.junction?.through
    ? diamondRoom(n.junction) - n.junction.toe
    : Math.max(0, switchEnd(true) + 0.5 - n.length)
const axleOffset = (u: Unit) =>
  u.kind === 'diesel' ? dieselAxle : u.kind === 'electric' ? 5.65 : u.kind === 'passenger' ? 15.5 : wagonAxle
// Local distance from a set of blades towards the fork, in metres along
// the vehicle's own rail. A plain continuation has no mechanism to lock.
function gapAt(n: Node, c: Unit) {
  if (n.stub) return Infinity
  if (c.rail === n.id) return n.dir === 1 ? c.x : n.length - c.x
  return n.rail.id === c.rail ? (c.x - n.x) * n.dir : Infinity
}
function fouls(n: Node, c: Unit) {
  const gap = gapAt(n, c)
  const mark = c.rail === n.id ? yardMark.curved : yardMark.straight
  return gap > -size(c) / 2 + eps && gap < mark + size(c) / 2 - eps
}
export const findDistance = (route: Route, point: Position) => {
  for (const s of route.spans) {
    const dx = (point.x - s.start) * route.dir
    if (point.rail === s.rail && dx >= -eps && dx <= s.length + eps) return s.offset + dx
  }
  return Infinity
}
export function follow(route: Route, travel: number): Position {
  const lap = route.loop
  if (lap && travel >= lap.start) travel = lap.start + ((travel - lap.start) % lap.length)
  const s = route.spans.find((s) => s.offset + s.length > travel + eps) ?? route.spans.at(-1)!
  return { rail: s.rail, x: s.start + route.dir * (Math.min(travel, route.distance) - s.offset) }
}
export class Network {
  readonly crossings
  readonly roads
  readonly lanes
  readonly junctions
  readonly rails
  readonly nodes
  readonly links
  readonly levers
  private readonly doubles = new Map<string, Junction>()
  constructor(readonly map: Layout) {
    this.junctions = junctions(map)
    for (const j of this.junctions) if (doubleSlip(j)) for (const arm of j.arms) this.doubles.set(arm.id, j)
    this.rails = runningRails(map)
    this.nodes = joins(map).flatMap((p) =>
      ends(map, p).map((e) => ({
        ...e,
        id: p.id,
        junction: this.junctions.find((j) => j.arms.some((r) => r.id === p.id)),
      })),
    )
    this.roads = crossingUnits(map)
    this.crossings = this.roads.flatMap((r) => r.tracks)
    this.lanes = crossingLanes(map, this.roads)
    this.links = joins(map)
      .filter((p) => ends(map, p).every((e) => e.stub))
      .map((p) => p.id)
    this.levers = map.switches.filter((p) => !this.links.includes(p.id) && this.leverId(p.id) === p.id)
  }
  leverId(id: string) {
    return this.doubles.get(id)?.arms[0].id ?? id
  }
  isDouble(id: string) {
    return this.doubles.has(id)
  }
  // Routes still pass over the actual individual arc. Either old arc ID
  // selects both sides of the crossing, including for a mid-curve restore.
  isDiverging(points: string[], id: string) {
    const j = this.doubles.get(id)
    return j ? j.arms.some((a) => points.includes(a.id)) : points.includes(id)
  }
  // No reversing inside a trace. A trailing movement may only take the
  // aligned path. An endpoint attached directly to a curve has no extra blades.
  trace(pos: Position, dir: Side, points: string[], physical = false): Route {
    const spans: Span[] = []
    let { rail, x } = pos,
      distance = 0
    const span = (length: number) => {
      spans.push({ rail, start: x, offset: distance, length })
      distance += length
    }
    for (let i = 0; i <= 2 * this.nodes.length + 1; i++) {
      // A chain of quarter turns can form a circuit. One complete lap
      // exposes every obstacle and gives a path for either direction.
      const repeated = spans.find((s) => s.rail === rail && s.start === x)
      if (repeated)
        return {
          spans,
          distance: Infinity,
          dir,
          stop: '',
          loop: { start: repeated.offset, length: distance - repeated.offset },
        }
      const t = this.rails.find((t) => t.id === rail)
      if (!t) {
        const exit = this.nodes.find((n) => n.id === rail && n.dir === -dir)!
        const remaining = dir === 1 ? exit.length - x : x
        if (!physical && !exit.stub && !this.isDiverging(points, rail)) {
          span(Math.max(0, remaining - switchEnd(true)))
          return { spans, distance, dir, stop: this.leverId(rail), axleStop: true }
        }
        span(remaining)
        rail = exit.rail.id
        x = exit.x
        continue
      }
      let d = dir === 1 ? t.end - x : x - t.start
      let next: string | undefined,
        hold = 0,
        axleStop = false,
        stop = 'Buffers · ' + t.id
      for (const n of this.nodes) {
        if (n.rail !== t) continue
        const dx = dir * (n.x - x)
        if (dx < -eps || dx > d + eps || (dx <= eps && n.dir !== dir)) continue
        const lined = this.isDiverging(points, n.id) || this.links.includes(n.id)
        if (dir === n.dir && (lined || n.stub)) {
          d = Math.max(0, dx)
          // A plain stub leads into the fixed part of the curve. The live
          // switch at the other end governs entry into its switchwork.
          axleStop = !physical && !lined && !!n.junction
          hold = axleStop ? stubRoom(n) : 0
          next = axleStop ? undefined : n.id
          stop = this.leverId(n.id)
        } else if (!physical && dir !== n.dir && lined && !n.stub) {
          d = Math.max(0, dx)
          hold = straightRoom(n)
          axleStop = true
          next = undefined
          stop = this.leverId(n.id)
        }
      }
      // Find the first set of blades before reserving stopping room. A
      // facing slip can bypass a trailing blade on the same diamond.
      span(Math.max(0, d - hold))
      if (!next) return { spans, distance, dir, stop, axleStop }
      rail = next
      x = dir === 1 ? 0 : this.nodes.find((n) => n.id === rail)!.length
    }
    throw Error('Unbounded route.')
  }
  offset(u: Position, delta: number, points: string[]) {
    // The limit governs new movement. It must never pull an existing
    // wheel up to the switch limit when a switch changes behind the car.
    return follow(this.trace(u, delta < 0 ? -1 : 1, points, true), Math.abs(delta))
  }
  occupied(p: Switch, stock: Unit[]) {
    // Protect the complete wheelbase, including the space between axles.
    // A linked crossover has two protected zones, one at each live end.
    return stock.find((c) => {
      const axle = axleOffset(c)
      return this.nodes.some((n) => {
        if (n.id !== p.id) return false
        const j = n.junction
        if (j) {
          if (j.arms.some((a) => a.id === c.rail)) return true
          const zone = j.zones.find((z) => z.rail.id === c.rail)
          if (!zone) return false
          if (j.through) return Math.abs(c.x - zone.mid) < diamondRoom(j) + axle - eps
          if (zone.rail !== n.rail) return false
          if (n.stub) return (n.x - c.x) * n.dir < stubRoom(n) + axle - eps
          const dx = (c.x - n.x) * n.dir
          return dx >= -axle - eps && dx < straightRoom(n) + axle - eps
        }
        const gap = gapAt(n, c)
        return gap >= -axle - eps && gap < switchEnd(c.rail === n.id) + axle - eps
      })
    })
  }
  parked(u: Unit) {
    const rail = this.rails.find((r) => r.id === u.rail)
    return (
      !!rail &&
      u.x >= rail.start + size(u) / 2 - eps &&
      u.x <= rail.end - size(u) / 2 + eps &&
      !this.junctions.some((j) =>
        j.zones.some(
          (z) => z.rail === rail && u.x + size(u) / 2 > z.start + eps && u.x - size(u) / 2 < z.end - eps,
        ),
      ) &&
      !this.nodes.some((n) => !n.junction && fouls(n, u))
    )
  }
  // Find the trailing buffer's clearance point along the selected path.
  // Clear asks for room to park the cut, beyond the axle release point.
  clearance(tail: Unit, id: string, dir: Side, points: string[]) {
    let best = Infinity
    for (const n of this.nodes) {
      if (this.leverId(n.id) !== this.leverId(id)) continue
      // After an early throw the tail is committed to its original road.
      // Keep guiding it beyond that road's bar, even on a plain exit.
      const past = tail.rail === n.rail.id && (tail.x - n.x) * dir > 0
      const crossing = tail.rail === n.id || this.isDiverging(points, n.id)
      if (!past && (crossing ? dir === n.dir : n.stub)) continue
      const zone = n.junction?.zones.find((z) => z.rail === n.rail)
      const limit = zone
        ? dir === 1
          ? zone.end
          : zone.start
        : n.x + dir * (n.dir === dir ? yardMark.straight : 0)
      const x = limit + dir * (size(tail) / 2 + 0.8)
      const d = this.pathDistance(tail, { rail: n.rail.id, x }, points)
      if (Number.isFinite(d) && Math.abs(d) < Math.abs(best)) best = d
    }
    return Number.isFinite(best) ? dir * Math.max(0, best * dir) : Infinity
  }
  pathDistance(a: Position, b: Position, points: string[]) {
    const ahead = findDistance(this.trace(a, 1, points), b)
    const back = findDistance(this.trace(a, -1, points), b)
    return ahead <= back ? ahead : -back
  }
  // Search only moves in the requested direction. At each facing turnout
  // prefer the current setting if its continuation can still reach the goal.
  // Distances count from the leading buffers, irrespective of the car being spotted.
  nextChange(lead: Unit, target: Position, dir: Side, points: string[]) {
    // null = reachable without changes, undefined = no path in this direction.
    type Result = Change | null | undefined
    const visited = new Map<Node, Result>()
    const advance = (result: Result, d: number) => (result ? { ...result, distance: result.distance + d } : result)
    const other = (id: string) => this.nodes.find((n) => n.id === id && n.dir !== dir)!
    const visit = (rail: string, x: number, after?: Node): Result => {
      let next: Node | undefined
      let distance = Infinity
      for (const n of this.nodes) {
        if (n === after || n.rail.id !== rail) continue
        const d = (n.x - x) * dir
        if (
          d < -eps ||
          (d <= eps && n.dir !== dir) ||
          d > distance + eps ||
          (Math.abs(d - distance) < eps && !this.isDiverging(points, n.id))
        )
          continue
        next = n
        distance = d
      }
      const goal = (target.x - x) * dir
      if (rail === target.rail && goal >= -eps && goal <= distance + eps) {
        // A wrong trailing setting blocks the straight well before the toe.
        if (
          next &&
          next.dir !== dir &&
          !next.stub &&
          this.isDiverging(points, next.id) &&
          goal > distance - straightRoom(next)
        )
          return { id: this.leverId(next.id), diverging: false, distance: distance - straightRoom(next) }
        return null
      }
      if (!next) return
      if (visited.has(next)) return advance(visited.get(next), distance)
      visited.set(next, undefined)
      const lined = this.isDiverging(points, next.id) || this.links.includes(next.id)
      let result: Result
      const paths: (Node | undefined)[] = next.dir === dir ? [next] : []
      if (!next.stub) paths.push(undefined)
      // Try the selected route first. A horizontal through road has no route ID.
      paths.sort(
        (a, b) =>
          Number(b ? this.isDiverging(points, b.id) || this.links.includes(b.id) : !lined) -
          Number(a ? this.isDiverging(points, a.id) || this.links.includes(a.id) : !lined),
      )
      for (const path of paths) {
        const exit = path ? other(path.id) : next
        const rest = visit(exit.rail.id, exit.x, exit)
        if (rest === undefined) continue
        const selected = path ? this.isDiverging(points, path.id) || this.links.includes(path.id) : !lined
        result = selected
          ? advance(rest, path ? path.length : 0)
          : {
              id: this.leverId((path ?? next).id),
              diverging: !!path,
              distance: next.dir === dir ? -(next.stub ? stubRoom(next) : 0.8) : -straightRoom(next),
            }
        break
      }
      visited.set(next, result)
      return advance(result, distance)
    }
    const route = this.trace(lead, dir, points)
    const exit = this.nodes.find((n) => n.id === lead.rail && n.dir !== dir)
    if (exit && !exit.stub && !this.isDiverging(points, exit.id)) {
      return {
        id: this.leverId(exit.id),
        diverging: true,
        distance: Math.max(0, route.distance - axleOffset(lead)),
      }
    }
    const result = exit
      ? advance(visit(exit.rail.id, exit.x, exit), dir === 1 ? exit.length - lead.x : lead.x)
      : visit(lead.rail, lead.x)
    if (result) {
      const distance =
        route.axleStop && route.stop === result.id
          ? route.distance - axleOffset(lead)
          : result.distance - size(lead) / 2
      return { ...result, distance: Math.max(0, distance) }
    }
  }
  // Determine the first obstruction by distance along the selected track,
  // not by projected distance or a mission waypoint.
  limit(stock: Unit[], train: string[], points: string[], closed: string[], dir: Side, openGates: string[] = []) {
    const lead = get(stock, dir === 1 ? train.at(-1)! : train[0])
    const route = this.trace(lead, dir, points)
    const buffer = size(lead) / 2
    let axleStop = !!route.axleStop,
      distance = route.distance - (axleStop ? axleOffset(lead) : buffer),
      stop = route.stop,
      contact = ''
    for (const car of stock)
      if (!train.includes(car.id)) {
        const gap = findDistance(route, car) - size(car) / 2 - buffer
        if (gap < distance) {
          distance = gap
          stop = contact = car.id
          axleStop = false
        }
        // A wheel-clear car left inside the bar can still foul the other
        // route. Keep its buffers out of the other train's path.
        for (const j of this.junctions) {
          // A parked vehicle on the crossing can obstruct the other road
          // even with both connecting curves set straight.
          if (
            !j.zones.some(
              (z) => z.rail.id === car.rail && car.x + size(car) / 2 > z.start && car.x - size(car) / 2 < z.end,
            ) &&
            !j.arms.some((p) => p.id === car.rail)
          )
            continue
          if (Number.isFinite(gap)) continue
          for (const z of j.zones) {
            if (car.rail === z.rail.id) continue
            const entry = dir > 0 ? z.start : z.end
            const at = findDistance(route, { rail: z.rail.id, x: entry }) - buffer
            if (at < distance) {
              distance = at
              stop = car.id + ' fouls ' + j.h.id + ' / ' + j.d.id
              contact = ''
              axleStop = false
            }
          }
        }
        for (const n of this.nodes) {
          if (n.junction || !fouls(n, car) || gapAt(n, car) < 0 || (car.rail === n.id) === points.includes(n.id))
            continue
          const fork = findDistance(route, { rail: n.rail.id, x: n.x })
          if (!Number.isFinite(fork)) continue
          const room = (dir === n.dir ? fork : fork - (points.includes(n.id) ? branchStop : trailingStop)) - buffer
          if (room < distance) {
            distance = room
            stop = car.id + ' fouls ' + n.id
            contact = ''
            axleStop = false
          }
        }
      }
    for (const r of this.crossings)
      if (!closed.includes(r.id)) {
        const gap = findDistance(route, r) - 4.7 - buffer
        if (gap < distance) {
          stop = 'Road ' + r.id
          distance = gap
          contact = ''
          axleStop = false
        }
      }
    for (const gate of this.map.gates ?? []) {
      if (openGates.includes(gate.id)) continue
      const gap = findDistance(route, gate) - 1 - buffer
      if (gap < distance) {
        stop = 'Gate ' + gate.id
        distance = gap
        contact = ''
        axleStop = false
      }
    }
    return { distance: Math.max(0, distance), stop, contact, lead, axleStop }
  }
}
