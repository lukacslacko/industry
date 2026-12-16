import { curveEnd } from '../track'
import {
  ends,
  get,
  intersections,
  size,
  type Layout,
  type Position,
  type Side,
  type Unit,
  type Switch,
} from './layout'

type Span = { rail: string; start: number; offset: number; length: number }
type Change = { id: string; diverging: boolean; distance: number }
export type Route = { spans: Span[]; distance: number; stop: string; dir: Side }
const eps = 1e-7
export const findDistance = (route: Route, point: Position) => {
  for (const s of route.spans) {
    const dx = (point.x - s.start) * route.dir
    if (point.rail === s.rail && dx >= -eps && dx <= s.length + eps) return s.offset + dx
  }
  return Infinity
}
export function follow(route: Route, travel: number): Position {
  const s = route.spans.find((s) => s.offset + s.length > travel + eps) ?? route.spans.at(-1)!
  return { rail: s.rail, x: s.start + route.dir * (Math.min(travel, route.distance) - s.offset) }
}
export class Network {
  readonly crossings
  readonly nodes
  readonly links
  constructor(readonly map: Layout) {
    this.nodes = map.switches.flatMap((p) => ends(map, p).map((e) => ({ ...e, id: p.id })))
    this.crossings = intersections(map)
    this.links = map.switches.filter((p) => ends(map, p).every((e) => e.stub)).map((p) => p.id)
  }
  // No reversing inside a trace. A trailing movement may only take the
  // aligned path. An endpoint attached directly to a curve has no extra blades.
  trace(pos: Position, dir: Side, points: string[]): Route {
    const spans: Span[] = []
    let { rail, x } = pos,
      distance = 0
    const span = (length: number) => {
      spans.push({ rail, start: x, offset: distance, length })
      distance += length
    }
    for (let i = 0; i <= 2 * this.nodes.length + 1; i++) {
      const t = this.map.tracks.find((t) => t.id === rail)
      if (!t) {
        const exit = this.nodes.find((n) => n.id === rail && n.dir === -dir)!
        span(dir === 1 ? curveEnd - x : x)
        rail = exit.rail.id
        x = exit.x
        continue
      }
      let d = dir === 1 ? t.end - x : x - t.start
      let next,
        stop = 'Buffers · ' + t.id
      for (const n of this.nodes) {
        if (n.rail !== t) continue
        const dx = dir * (n.x - x)
        if (dx < -eps || dx > d + eps || (dx <= eps && n.dir !== dir)) continue
        const lined = points.includes(n.id)
        if (dir === n.dir && (lined || n.stub)) {
          d = Math.max(0, dx)
          next = lined ? n.id : undefined
          stop = n.id
        } else if (dir !== n.dir && lined && !n.stub && dx - 22 < d) {
          // Stop clear of the convergence, leaving space to change the points.
          d = Math.max(0, dx - 22.2)
          next = undefined
          stop = n.id
        }
      }
      span(Math.max(0, d))
      if (!next) return { spans, distance, dir, stop }
      rail = next
      x = dir === 1 ? 0 : curveEnd
    }
    throw Error('Unbounded route.')
  }
  offset(u: Position, delta: number, points: string[]) {
    return follow(this.trace(u, delta < 0 ? -1 : 1, points), Math.abs(delta))
  }
  occupied(p: Switch, stock: Unit[]) {
    return stock.find(
      (c) =>
        c.rail === p.id ||
        this.nodes.some((n) => {
          if (n.id !== p.id || n.rail.id !== c.rail) return false
          const gap = (c.x - n.x) * n.dir
          return gap > -size(c) / 2 + 0.001 && gap < 22 + size(c) / 2
        }),
    )
  }
  parked(u: Unit) {
    const rail = this.map.tracks.find((r) => r.id === u.rail)
    return (
      !!rail &&
      u.x >= rail.start + size(u) / 2 - eps &&
      u.x <= rail.end - size(u) / 2 + eps &&
      !this.map.switches.some((p) => this.occupied(p, [u]))
    )
  }
  // Find the trailing buffer's clearance point along the selected path.
  // A crossover remains locked until the whole cut is off the connecting curve.
  clearance(tail: Unit, id: string, dir: Side, points: string[]) {
    let best = Infinity
    for (const n of this.nodes) {
      if (n.id !== id || (points.includes(id) ? dir === n.dir : n.stub)) continue
      const x = n.x + dir * ((n.dir === dir ? 22 : 0) + size(tail) / 2 + 0.8)
      const d = this.pathDistance(tail, { rail: n.rail.id, x }, points)
      if (Number.isFinite(d) && Math.abs(d) < Math.abs(best)) best = d
    }
    return Number.isFinite(best) ? dir * Math.max(0, best * dir) : Infinity
  }
  pathDistance(a: Position, b: Position, points: string[]) {
    for (const dir of [1, -1] as const) {
      const d = findDistance(this.trace(a, dir, points), b)
      if (isFinite(d)) return d * dir
    }
    return Infinity
  }
  // Search only moves in the requested direction. At each facing turnout
  // prefer the current setting if its continuation can still reach the goal.
  // Distances count from the leading buffers, irrespective of the car being spotted.
  nextChange(lead: Unit, target: Position, dir: Side, points: string[]) {
    type Node = (typeof this.nodes)[number]
    // null = reachable without changes, undefined = no path in this direction.
    type Result = Change | null | undefined
    const visited = new Map<Node, Result>()
    const advance = (result: Result, d: number) =>
      result ? { ...result, distance: result.distance + d } : result
    const other = (id: string) => this.nodes.find((n) => n.id === id && n.dir !== dir)!
    const visit = (rail: string, x: number, after?: Node): Result => {
      let next: Node | undefined
      let distance = Infinity
      for (const n of this.nodes) {
        if (n === after || n.rail.id !== rail) continue
        const d = (n.x - x) * dir
        if (d < -eps || (d <= eps && n.dir !== dir) || d >= distance) continue
        next = n
        distance = d
      }
      const goal = (target.x - x) * dir
      if (rail === target.rail && goal >= -eps && goal <= distance + eps) {
        // A wrong trailing setting blocks the straight well before the toe.
        if (next && next.dir !== dir && !next.stub && points.includes(next.id) && goal > distance - 22.2)
          return { id: next.id, diverging: false, distance: distance - 22.2 }
        return null
      }
      if (!next) return
      if (visited.has(next)) return advance(visited.get(next), distance)
      const lined = points.includes(next.id)
      let result: Result
      for (const diverging of [lined, !lined]) {
        if (diverging ? next.dir !== dir : next.stub) continue
        const exit = diverging ? other(next.id) : next
        const rest = visit(exit.rail.id, exit.x, exit)
        if (rest === undefined) continue
        result =
          diverging === lined
            ? advance(rest, diverging ? curveEnd : 0)
            : { id: next.id, diverging, distance: next.dir === dir ? -0.8 : -22.2 }
        break
      }
      visited.set(next, result)
      return advance(result, distance)
    }
    const exit = this.nodes.find((n) => n.id === lead.rail && n.dir !== dir)
    const result = exit
      ? advance(visit(exit.rail.id, exit.x, exit), dir === 1 ? curveEnd - lead.x : lead.x)
      : visit(lead.rail, lead.x)
    if (result) return { ...result, distance: Math.max(0, result.distance - size(lead) / 2) }
  }
  // Determine the first obstruction by distance along the selected track,
  // not by projected distance or a mission waypoint.
  limit(stock: Unit[], train: string[], points: string[], closed: string[], dir: Side, openGates: string[] = []) {
    const lead = get(stock, dir === 1 ? train.at(-1)! : train[0])
    const route = this.trace(lead, dir, points)
    let distance = route.distance,
      stop = route.stop,
      contact = ''
    for (const car of stock)
      if (!train.includes(car.id)) {
        const gap = findDistance(route, car) - size(car) / 2
        if (gap < distance) {
          distance = gap
          stop = contact = car.id
        }
      }
    for (const r of this.crossings)
      if (!closed.includes(r.id)) {
        const gap = findDistance(route, r) - 4.7
        if (gap < distance) {
          stop = 'Road ' + r.id
          distance = gap
          contact = ''
        }
      }
    for (const gate of this.map.gates ?? []) {
      if (openGates.includes(gate.id)) continue
      const gap = findDistance(route, gate) - 1
      if (gap < distance) {
        stop = 'Gate ' + gate.id
        distance = gap
        contact = ''
      }
    }
    return { distance: Math.max(0, distance - size(lead) / 2), stop, contact, lead }
  }
}
