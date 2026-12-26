import { trackSections } from './trackWires'
import { crossingLanes, crossingUnits } from './crossings'
import { dieselAxle, wagonAxle } from '../track'
import { switchEnd, gauge, guardLength, tangentCrossing } from '../points'
import { doubleSlip } from './ladder'
import {
  ends,
  pointMark,
  isTurn,
  geometry,
  diagonal,
  trackWire,
  diagonalSections,
  wired,
  junctions,
  runningRails,
  type Junction,
  joins,
  get,
  size,
  trackDirection,
  type Layout,
  type Position,
  type Rail,
  type Side,
  type Unit,
  type Switch,
} from './layout'

type Span = { rail: string; start: number; offset: number; length: number; dir: Side }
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
// The crossing nose lies at the intersection of the two gauge lines.
export const noseAt = (j: Junction) => gauge / Math.tan(j.theta / 2)
type Node = Network['nodes'][number]
// At shallow angles the nose is beyond the arc, on the same tangent as
// a diamond. Measure from the blade tips on the straight and from the
// end of the arc on the branch. Keep the older, steeper turnouts clear too.
const tangentRoom = (j: Junction) => noseAt(j) + guardLength / 2
function straightRoom({ junction: j, straightStop }: Node) {
  if (!j) return straightStop
  const end = tangentRoom(j) + j.toe
  return j.through ? end : Math.max(end, Math.max(switchEnd(false), 2 * j.toe) + 0.5)
}
function stubRoom({ junction: j, length }: Node) {
  const end = j ? tangentRoom(j) - j.toe : 0
  return j?.through ? end : Math.max(end, 0, switchEnd(true) + 0.5 - length)
}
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
  const mark = c.rail === n.id ? n.mark.curved : n.mark.straight
  return gap > -size(c) / 2 + eps && gap < mark + size(c) / 2 - eps
}
export function spanAt(route: Route, point: Position, dir?: Side) {
  return route.spans.find((s) => {
    if (point.rail !== s.rail || (dir && s.dir !== dir)) return false
    const dx = (point.x - s.start) * s.dir
    return dx >= -eps && dx <= s.length + eps
  })
}
export function findDistance(route: Route, point: Position, dir?: Side) {
  const s = spanAt(route, point, dir)
  return s ? s.offset + (point.x - s.start) * s.dir : Infinity
}
export function follow(route: Route, travel: number): Position {
  const lap = route.loop
  if (lap && travel >= lap.start) travel = lap.start + ((travel - lap.start) % lap.length)
  const s = route.spans.find((s) => s.offset + s.length > travel + eps) ?? route.spans.at(-1)!
  const x = s.start + s.dir * (Math.min(travel, route.distance) - s.offset)
  return s.dir === route.dir ? { rail: s.rail, x } : { rail: s.rail, x, reversed: true }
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
  readonly localPoints = new Set<string>()
  private readonly turnoutArcs: Set<string>
  private readonly doubles = new Map<string, Junction>()
  private readonly conflicts = new Map<string, { rail?: Rail; junctions: Junction[]; points: Node[] }>()
  constructor(readonly map: Layout) {
    this.junctions = junctions(map)
    for (const j of this.junctions) if (doubleSlip(j)) for (const arm of j.arms) this.doubles.set(arm.id, j)
    this.rails = runningRails(map)
    this.nodes = joins(map).flatMap((p) => {
      const mark = pointMark(map, p)
      const nose = isTurn(p) ? tangentCrossing({ theta: Math.PI / 2, radius: geometry(map, p).radius }) : undefined
      return ends(map, p).map((e, i) => ({
        ...e,
        mark,
        straightStop: nose ? nose.at(false) + guardLength / 2 : switchEnd(false),
        curvedStop: nose ? nose.at(true) + guardLength / 2 : switchEnd(true),
        // Along the link from this end. Independent of the numbering
        // direction on the station track the link attaches to.
        along: (i === 0 ? 1 : -1) as Side,
        id: p.id,
        junction: this.junctions.find((j) => j.arms.some((r) => r.id === p.id)),
      }))
    })
    this.roads = crossingUnits(map)
    this.crossings = this.roads.flatMap((r) => r.tracks)
    this.lanes = crossingLanes(map, this.roads)
    this.links = joins(map)
      .filter((p) => ends(map, p).every((e) => e.stub))
      .map((p) => p.id)
    this.levers = map.switches.filter((p) => !this.links.includes(p.id) && this.leverId(p.id) === p.id)
    for (const p of map.switches) if (p.remote === false) this.localPoints.add(this.leverId(p.id))
    // Both arms of a double slip turn. A plain bend between two track
    // ends has no blades, even when drawn with the diagonal tool.
    this.turnoutArcs = new Set(map.switches.filter((p) => !this.links.includes(p.id)).map((p) => p.id))
  }
  divergence(route: Route, until = Infinity) {
    return route.spans.find((s) => s.offset < until - eps && this.turnoutArcs.has(s.rail))
  }
  // Every signal checks the same stock. Only switchwork touching the
  // vehicle's rail can be fouled by it. Cache geometry, never occupancy.
  foulingAt(id: string) {
    let area = this.conflicts.get(id)
    if (!area) {
      area = {
        rail: this.rails.find((t) => t.id === id),
        junctions: this.junctions.filter(
          (j) => j.arms.some((a) => a.id === id) || j.zones.some((z) => z.rail.id === id),
        ),
        points: this.nodes.filter((n) => !n.stub && !n.junction && (n.rail.id === id || n.id === id)),
      }
      this.conflicts.set(id, area)
    }
    return area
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
  trace(pos: Position, command: Side, points: string[], physical = false): Route {
    const spans: Span[] = []
    let { rail, x } = pos,
      dir = trackDirection(pos, command),
      distance = 0
    const span = (length: number) => {
      spans.push({ rail, start: x, offset: distance, length, dir })
      distance += length
    }
    for (let i = 0; i <= 2 * this.nodes.length + 1; i++) {
      // A chain of quarter turns can form a circuit. One complete lap
      // exposes every obstacle and gives a path for either direction.
      const repeated = spans.find((s) => s.rail === rail && s.start === x && s.dir === dir)
      if (repeated)
        return {
          spans,
          distance: Infinity,
          dir: command,
          stop: '',
          loop: { start: repeated.offset, length: distance - repeated.offset },
        }
      const t = this.rails.find((t) => t.id === rail)
      if (!t) {
        const exit = this.nodes.find((n) => n.id === rail && n.along === -dir)!
        const remaining = dir === 1 ? exit.length - x : x
        if (!physical && !exit.stub && !this.isDiverging(points, rail)) {
          span(Math.max(0, remaining - exit.curvedStop))
          return { spans, distance, dir: command, stop: this.leverId(rail), axleStop: true }
        }
        span(remaining)
        rail = exit.rail.id
        x = exit.x
        dir = -exit.dir as Side
        continue
      }
      let d = dir === 1 ? t.end - x : x - t.start
      let next: Node | undefined,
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
          next = axleStop ? undefined : n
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
      if (!next) return { spans, distance, dir: command, stop, axleStop }
      rail = next.id
      dir = next.along
      x = dir === 1 ? 0 : next.length
    }
    throw Error('Unbounded route.')
  }
  offset(u: Position, delta: number, points: string[]) {
    // The limit governs new movement. It must never pull an existing
    // wheel up to the switch limit when a switch changes behind the car.
    return follow(this.trace(u, delta < 0 ? -1 : 1, points, true), Math.abs(delta))
  }
  // A trace can pass several wire changes in a single span. Check only
  // the portion actually travelled, in the order the collector reaches it.
  wireEnd(route: Route) {
    for (const span of route.spans) {
      if (span.length <= eps) continue
      const t = this.rails.find((r) => r.id === span.rail)
      if (t && (diagonal(t) || t.wireBreaks?.length)) {
        const pieces = diagonal(t)
          ? diagonalSections(this.map, t, this.junctions)
          : trackSections(this.map, t, this.junctions)
        if (pieces.length) {
          pieces[0].start = t.start
          pieces.at(-1)!.end = t.end
          if (span.dir === -1) pieces.reverse()
          for (const piece of pieces) {
            if (piece.wired) continue
            const start = span.dir === 1 ? piece.start - span.start : span.start - piece.end
            const end = start + piece.end - piece.start
            if (end > eps && start < span.length - eps)
              return {
                rail: t.id,
                label: t.id + ' · ' + ('label' in piece ? piece.label : piece.from.id + '–' + piece.to.id),
                offset: span.offset + Math.max(0, start),
              }
          }
          continue
        }
      }
      if (!wired(this.map, span.rail, undefined, this.junctions)) {
        // On new ladders the short tangent curve has no editor control.
        // Identify the bare track or diagonal section that supplies it.
        const j = this.junctions.find((j) => j.d.grid && j.arms.some((p) => p.id === span.rail))
        if (j) {
          const dir = j.arms.find((p) => p.id === span.rail)!.dir
          const x = j.x - dir * j.toe
          if (!trackWire(j.h, x)) {
            const s = trackSections(this.map, j.h, this.junctions).find((s) => x >= s.start && x <= s.end)
            const label = j.h.id + (s && j.h.wireBreaks?.length ? ' · ' + s.label : '')
            return { rail: j.h.id, label, offset: span.offset }
          }
          const at = j.s + dir * j.toe
          const piece = diagonalSections(this.map, j.d, this.junctions).find((p) => p.start <= at && p.end >= at)
          if (piece && !piece.wired)
            return { rail: j.d.id, label: j.d.id + ' · ' + piece.from.id + '–' + piece.to.id, offset: span.offset }
        }
        return { rail: span.rail, label: span.rail, offset: span.offset }
      }
    }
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
          if (j.through) return Math.abs(c.x - zone.mid) < tangentRoom(j) + axle - eps
          if (zone.rail !== n.rail) return false
          if (n.stub) return (n.x - c.x) * n.dir < stubRoom(n) + axle - eps
          const dx = (c.x - n.x) * n.dir
          return dx >= -axle - eps && dx < straightRoom(n) + axle - eps
        }
        const gap = gapAt(n, c)
        return gap >= -axle - eps && gap < (c.rail === n.id ? n.curvedStop : n.straightStop) + axle - eps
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
  clearance(tail: Unit, id: string, command: Side, points: string[]) {
    const forward = this.trace(tail, command, points)
    const back = this.trace(tail, -command as Side, points)
    let best = Infinity
    for (const n of this.nodes) {
      if (this.leverId(n.id) !== this.leverId(id)) continue
      // After an early throw the tail is committed to its original road.
      // Keep guiding it beyond that road's bar, even on a plain exit.
      const dir =
        forward.spans.find((s) => s.rail === n.rail.id)?.dir ??
        (-(back.spans.find((s) => s.rail === n.rail.id)?.dir ?? -trackDirection(tail, command)) as Side)
      const past = tail.rail === n.rail.id && (tail.x - n.x) * dir > 0
      const crossing = tail.rail === n.id || this.isDiverging(points, n.id)
      if (!past && (crossing ? dir === n.dir : n.stub)) continue
      const zone = n.junction?.zones.find((z) => z.rail === n.rail)
      const limit = zone
        ? dir === 1
          ? zone.end
          : zone.start
        : n.x + dir * (n.dir === dir ? n.mark.straight : 0)
      const x = limit + dir * (size(tail) / 2 + 0.8)
      const d = this.pathDistance(tail, { rail: n.rail.id, x }, points)
      if (Number.isFinite(d) && Math.abs(d) < Math.abs(best)) best = d
    }
    return Number.isFinite(best) ? command * Math.max(0, best * command) : Infinity
  }
  pathDistance(a: Position, b: Position, points: string[], travel?: Side) {
    const forward = this.trace(a, 1, points)
    const reverse = this.trace(a, -1, points)
    const ahead = findDistance(forward, b)
    const back = findDistance(reverse, b)
    // On a circuit the driver picks a line by facing it. A shorter line
    // behind the train must not turn the flag back halfway to the next call.
    // Keep local spotting and physical clearances on the shortest path.
    if (travel && Number.isFinite(ahead) && Number.isFinite(back)) {
      const other = travel === 1 ? reverse : forward
      const d = travel === 1 ? back : ahead
      if (other.spans.some((s) => s.offset < d && this.map.curves?.some((c) => c.line && c.id === s.rail)))
        return travel === 1 ? ahead : -back
    }
    return ahead <= back ? ahead : -back
  }
  // Search only moves in the requested direction. At each facing turnout
  // prefer the current setting if its continuation can still reach the goal.
  // Distances count from the leading buffers, irrespective of the car being spotted.
  nextChange(lead: Unit | Position, target: Position, command: Side, points: string[], avoid?: ReadonlySet<string>) {
    const travel = trackDirection(lead, command)
    // The station master starts at the boundary, with no vehicle offset.
    const axle = 'kind' in lead ? axleOffset(lead) : 0
    const front = 'kind' in lead ? size(lead) / 2 : 0
    // null = reachable without changes, undefined = no path in this direction.
    type Result = Change | null | undefined
    const searched = { 1: new Map<Node, Result>(), '-1': new Map<Node, Result>() }
    const advance = (result: Result, d: number) => (result ? { ...result, distance: result.distance + d } : result)
    const visit = (rail: string, x: number, dir: Side, after?: Node): Result => {
      const visited = searched[dir]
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
        if (path && avoid?.has(path.id)) continue
        const exit = path ? this.nodes.find((n) => n.id === path.id && n !== path)! : next
        const rest = visit(exit.rail.id, exit.x, path ? (-exit.dir as Side) : dir, exit)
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
    const route = this.trace(lead, command, points)
    const exit = this.nodes.find((n) => n.id === lead.rail && n.along !== travel)
    if (exit && !exit.stub && !this.isDiverging(points, exit.id)) {
      return {
        id: this.leverId(exit.id),
        diverging: true,
        distance: Math.max(0, route.distance - axle),
      }
    }
    const result = exit
      ? advance(visit(exit.rail.id, exit.x, -exit.dir as Side, exit), travel === 1 ? exit.length - lead.x : lead.x)
      : visit(lead.rail, lead.x, travel)
    if (result) {
      const distance = route.axleStop && route.stop === result.id ? route.distance - axle : result.distance - front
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
            const at =
              Math.min(
                findDistance(route, { rail: z.rail.id, x: z.start }, 1),
                findDistance(route, { rail: z.rail.id, x: z.end }, -1),
              ) - buffer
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
          const p = { rail: n.rail.id, x: n.x }
          const fork = findDistance(route, p)
          if (!Number.isFinite(fork)) continue
          const facing = spanAt(route, p)?.dir === n.dir
          const room = (facing ? fork : fork - (points.includes(n.id) ? n.mark.curved : n.mark.straight) - 0.2) - buffer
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
