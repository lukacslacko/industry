import { local, world, type Position, type Side, type Unit } from './layout'
import { findDistance, type Network, type Route } from './network'
import { interval, dwell } from './timetable'
import { locksOn, turnoutSpeed } from './signalling'

export type Path = { route: Route; distance: number; points: string[]; changes: string[] }

// Search against a private copy of the levers. A route is usable only if the
// normal running trace (including trailing blades and slips) reaches the stop.
// Try the current alignment and the straight main road in both directions.
export function pathsTo(net: Network, from: Position, to: Position, settings: string[]) {
  const avoid = new Set(net.map.curves?.filter((c) => c.shunting).map((c) => c.id))
  const paths: Path[] = []
  for (const dir of [1, -1] as Side[]) {
    for (const initial of [settings, net.links]) {
      const proposed = new Set(initial)
      const tried = new Set<string>()
      for (;;) {
        const points = [...proposed]
        const path = net.trace(from, dir, points)
        const distance = findDistance(path, to)
        if (Number.isFinite(distance) && !path.spans.some((s) => s.offset < distance && avoid.has(s.rail))) {
          // A search from straight must not reset unrelated levers.
          const required = new Set(locksOn(net, path, distance).map((lock) => lock.id))
          const changes = [...required].filter((id) => settings.includes(id) !== proposed.has(id))
          const actual = settings
            .filter((id) => !changes.includes(id))
            .concat(changes.filter((id) => proposed.has(id)))
          const route = net.trace(from, dir, actual)
          if (
            Math.abs(findDistance(route, to) - distance) < 1e-5 &&
            !paths.some((p) => p.route.dir === dir && p.changes.join() === changes.join())
          )
            paths.push({ route, distance, points: actual, changes })
          break
        }
        const change = net.nextChange(from, to, dir, points, avoid)
        if (!change || tried.has(change.id)) break
        tried.add(change.id)
        if (change.diverging) proposed.add(change.id)
        else proposed.delete(change.id)
      }
      if (settings === net.links || !settings.some((id) => !net.links.includes(id))) break
    }
  }
  return paths.sort((a, b) => a.distance - b.distance || a.changes.length - b.changes.length)
}

// Running times are centre to centre, starting and ending at rest.
export const passengerSpeed = 60 / 3.6
export const acceleration = 0.8,
  deceleration = 0.85
function minimumTime(d: number) {
  const ramp = 1 / acceleration + 1 / deceleration
  const v = Math.min(passengerSpeed, Math.sqrt((2 * d) / ramp))
  return v ? d / v + 0.5 * v * ramp : 0
}

// Estimate the clear run only. A yellow entry restricts speed from the
// station boundary. Count one approach for a ladder, not one per blade.
export function runningTime(net: Network, from: Position, to: Position) {
  const path = pathsTo(net, from, to, net.links)[0]
  if (!path) return
  const { distance, route } = path
  let approach: number | undefined,
    slow = 0
  for (const span of route.spans) {
    if (span.offset >= distance) break
    const end = span.offset + span.length
    if (net.map.curves?.some((l) => l.line && l.id === span.rail)) approach = end
    if (!net.levers.some((l) => l.id === net.leverId(span.rail))) continue
    slow += end - (approach ?? span.offset)
    approach = end
  }
  const extra = slow * (3.6 / turnoutSpeed - 1 / passengerSpeed)
  // Round the estimate up to ten seconds with a little recovery time.
  return Math.max(30, Math.ceil((minimumTime(distance) * 1.1 + extra + (slow ? 15 : 5)) / 10) * 10)
}

// Static advice for the editor. A valid manual service may include a
// run-around or a reversal that an automatic driver cannot plan.
export function serviceWarning(net: Network, u: Unit) {
  const t = u.timetable
  if (!t?.auto) return ''
  const sites = t.calls.map((c) => net.map.sites.find((p) => p.id === c.site)!)
  const first = sites.find((s) => s.rail === u.rail && Math.abs(s.x - u.x) <= 1.25)
  if (!first && !pathsTo(net, u, sites[0], net.links).length)
    return 'No passenger route to the first stop. Use Place at first call or check the connections.'
  let short = ''
  for (const [i, site] of sites.entries()) {
    if (!net.parked({ ...u, rail: site.rail, x: site.x }))
      return 'Move ' + site.id + ' clear of the points and buffers.'
    const next = sites[(i + 1) % sites.length]
    const path = pathsTo(net, site, next, net.links)[0]
    if (!path)
      return 'No passenger route from ' + site.id + ' to ' + next.id + '. Check main lines and turnouts.'
    const minimum = minimumTime(path.distance)
    const gap = interval(t, i) - dwell(t.calls[i])
    if (!short && minimum > gap + 1)
      short =
        site.id + ' to ' + next.id + ' needs at least ' + Math.ceil(minimum) + ' s. Scheduled ' + gap + ' s.'
  }
  return short
}

type Interval = { id: string; until: number }
export type Reservation = {
  distance: number
  moved: number
  half: number
  spans: Route['spans']
  points: Interval[]
  lines: Interval[]
  gates: Interval[]
  roads: (Interval & { approach: number; held?: boolean })[]
}

// Distances start at the train centre at departure. The rear releases
// resources progressively so independent moves can follow it into a station.
export function reserve(net: Network, route: Route, distance: number, half: number): Reservation {
  const extent = distance + half
  const spans = route.spans
    .filter((s) => s.offset <= extent)
    .map((s) => ({
      ...s,
      length: Math.min(s.length, extent - s.offset),
    }))
  const lines = spans
    .filter((s) => net.map.curves?.some((l) => l.line && l.id === s.rail))
    .map((s) => ({ id: s.rail, until: s.offset + s.length }))
  const gates = (net.map.gates ?? [])
    .map((g) => ({ id: g.id, until: findDistance(route, g) + 1 }))
    .filter((g) => g.until - 1 <= extent)
  const roads: Reservation['roads'] = []
  for (const crossing of net.roads) {
    const at = crossing.tracks.map((p) => findDistance(route, p)).filter((d) => d <= extent + 4.7)
    if (at.length)
      roads.push({ id: crossing.id, approach: Math.min(...at) - 4.7, until: Math.max(...at) + 4.7 })
  }
  return { distance, moved: 0, half, spans, lines, gates, roads, points: locksOn(net, route, extent) }
}
export function reserved(r: Reservation, key: 'points' | 'lines' | 'roads' | 'gates', id: string) {
  return r[key].some((item) => item.id === id && item.until >= r.moved - r.half)
}

// First point at which the approaching centreline enters an unreleased
// interval. Rail IDs alone would lock an entire subdivided station track.
export function overlap(net: Network, route: Route, r: Reservation) {
  let nearest = Infinity
  for (const s of r.spans) {
    const cleared = Math.max(0, r.moved - r.half - s.offset)
    if (cleared > s.length) continue
    const a = s.start + cleared * s.dir,
      b = s.start + s.dir * s.length
    for (const p of route.spans) {
      if (p.rail !== s.rail) continue
      const start = (a - p.start) * p.dir,
        end = (b - p.start) * p.dir
      if (Math.max(start, end) < 0 || Math.min(start, end) > p.length) continue
      nearest = Math.min(nearest, p.offset + Math.max(0, Math.min(start, end)))
    }
  }
  // The straight and diagonal of a slip have different rail IDs. Stop a
  // conflicting approach at the clearance bar even when no rails coincide.
  for (const n of net.nodes) {
    if (!n.junction || !reserved(r, 'points', net.leverId(n.id))) continue
    for (const z of n.junction.zones) {
      nearest = Math.min(
        nearest,
        findDistance(route, { rail: z.rail.id, x: z.start }, 1),
        findDistance(route, { rail: z.rail.id, x: z.end }, -1),
      )
    }
  }
  return nearest
}

// Crew on foot are not rolling stock. Check the actual lined centreline
// for both crew members, including someone crossing a bend on foot.
export function walkerDistance(net: Network, plan: Reservation, walker: { x: number; z: number }) {
  const front = plan.moved + plan.half
  const stop = 3
  const horizon = 200
  for (const s of plan.spans) {
    const start = s.offset - front
    if (start > horizon) break
    if (start + s.length < -1) continue
    const rail = net.rails.find((r) => r.id === s.rail)
    if (rail) {
      const p = local(rail, { x: walker.z, y: -walker.x })
      const d = (p.x - s.start) * s.dir
      if (Math.abs(p.y - rail.y) < 2 && d >= 0 && d <= s.length && start + d >= -1)
        return Math.max(0, start + d - stop)
    } else {
      for (let d = Math.max(0, -start - 1); d <= s.length && d + start <= horizon; d += 1.5) {
        const p = world(net.map, { rail: s.rail, x: s.start + d * s.dir })
        if (Math.hypot(walker.x - p.x, walker.z - p.z) < 2.1) return Math.max(0, start + d - stop)
      }
    }
  }
  return Infinity
}
