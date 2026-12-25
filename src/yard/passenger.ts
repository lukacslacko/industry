import { clockText } from '../time'
import { STEP } from '../track'
import { get, lineAt, size, type Position, type Side, type Unit } from './layout'
import type { Route } from './network'
import {
  lineOccupant,
  locksOn,
  mainPosition,
  occupied,
  receivingEnd,
  signalName,
  signalStandOff,
  type Lamp,
} from './signalling'
import {
  acceleration as traction,
  deceleration,
  passengerSpeed,
  overlap,
  pathsTo,
  reserve,
  reserved,
  walkerDistance,
  type Path,
  type Reservation,
} from './serviceRoute'
import { callTimes, depart, doorTime, resync, startCall, timetableIssue, type Calling } from './timetable'
import type { Shift } from './shift'

// One independent desk per running service. Positions, points, block
// occupancy, route locks, crossings and the simulation step are shared.
type Drive = {
  dir: Side
  v: number
  travel: number
  authority?: string
  block?: string
  blockReversed?: true
  power: number
  brake: number
  pressure: number
}
export type Run = Calling & {
  id: string
  auto: boolean
  handover?: boolean
  drive: Drive
  plan?: Reservation
  reason: string
  retry: number
}
function driveState({
  dir,
  v,
  travel,
  authority,
  block,
  blockReversed,
  power,
  brake,
  pressure,
}: Drive): Drive {
  // Include absent permissions explicitly when projecting another desk.
  return { dir, v, travel, authority, block, blockReversed, power, brake, pressure }
}
const parked = (dir: Side): Drive => ({ dir, v: 0, travel: 0, power: 0, brake: 1, pressure: 1 })
const at = (u: Unit, p: Position) => u.rail === p.rail && Math.abs(u.x - p.x) <= 1.25
export const driverHint = 'Automatic driver · Use Timetable to take control.'

export class PassengerTraffic {
  readonly runs: Run[] = []
  constructor(
    private readonly g: Shift,
    now: number,
  ) {
    const { s, map } = g
    for (const u of s.stock) {
      const t = u.timetable
      if (!t || timetableIssue(map, t)) continue
      const saved = s.runs?.find((r) => r.id === u.id)
      if (saved) {
        this.runs.push(saved)
        continue
      }
      const run: Run = {
        ...startCall(u, map, now),
        id: u.id,
        auto: t.auto,
        drive: parked(1),
        reason: '',
        retry: 0,
      }
      if (run.auto) s.handbrakes = s.handbrakes.filter((id) => id !== u.id)
      this.runs.push(run)
    }
    if (this.runs.length) s.runs = this.runs
  }
  run(id = this.g.s.activeEngine) {
    return this.runs.find((r) => r.id === id)
  }
  // Background drivers use the very same authorities, signal readings,
  // braking limits and movement code. Keep the player's controls untouched.
  private cab(r: Run): Shift {
    const g = this.g
    if (r.id === g.s.activeEngine) return g
    const s: Shift['s'] = {
      ...g.s,
      ...driveState(r.drive),
      activeEngine: r.id,
      cabEnd: r.drive.dir,
      crew: { active: 'driver' },
      buffer: null,
      service: undefined,
      shunt: undefined,
    }
    return Object.assign(Object.create(g), { s })
  }
  board() {
    const r = this.run()
    if (r?.auto) Object.assign(this.g.s, driveState(r.drive), { cabEnd: r.drive.dir })
  }
  toggle(id: string) {
    const r = this.run(id)
    if (!r) return 'No timetable for ' + id + '.'
    const g = this.g,
      s = g.s,
      selected = id === s.activeEngine
    if (r.auto) {
      // A person in this cab can take control at a red signal. Keep
      // the actual block and route locks until the train clears them.
      if (selected && r.plan && g.stopped && r.reason) {
        delete r.plan
        this.park(r)
        return id + ' · Manual · Check crossings and signals before moving.'
      }
      if (r.plan || r.phase === 'boarding') {
        r.handover = !r.handover
        return r.handover ? id + ' · Manual after the next stop.' : id + ' · Staying automatic.'
      }
      this.park(r)
      return id + ' · Manual'
    }
    if (selected) {
      if (g.free) return g.free
      if (s.crew.driver) return 'Board the cab before handing over.'
      if (s.block || s.authority || s.shunt || g.lineShunt)
        return 'Finish the movement or cancel the authority first.'
      r.drive = driveState(s)
    } else {
      if (s.lineShunts?.some((p) => p.engine === id)) return 'Finish the shunt before handing over.'
      r.drive = parked(s.drivers[id]?.dir ?? 1)
    }
    if (s.boards.some((b) => b.car === id)) return 'Remove the optional tail board before automatic running.'
    s.handbrakes = s.handbrakes.filter((k) => k !== id)
    r.auto = true
    r.reason = ''
    r.retry = 0
    return id + ' · Automatic'
  }
  private park(r: Run) {
    const s = this.g.s
    r.auto = false
    r.retry = 0
    delete r.handover
    r.reason = ''
    s.drivers[r.id] = { dir: r.drive.dir, cabEnd: r.drive.dir, side: -1 }
    if (r.id !== s.activeEngine && !s.handbrakes.includes(r.id)) s.handbrakes.push(r.id)
  }
  owner(key: Parameters<typeof reserved>[1], id: string, except?: string) {
    return this.runs.find((r) => r.id !== except && r.plan && reserved(r.plan, key, id))?.id
  }
  crossingOwner(id: string) {
    return this.runs.find((r) => {
      const plan = r.plan
      return (
        plan &&
        plan.roads.some(
          (p) =>
            p.id === id && p.until >= plan.moved - plan.half && p.approach - plan.moved - plan.half < 240,
        )
      )
    })?.id
  }
  exit(id: string) {
    return this.runs.find((r) => r.auto && r.drive.authority === id)?.id
  }
  entries() {
    const result = new Map<string, Lamp>()
    for (const r of this.runs) {
      if (!r.auto || r.id === this.g.s.activeEngine || (!r.drive.block && !r.drive.authority)) continue
      for (const a of this.cab(r).indications()) {
        if (!a.clear) break
        if (a.kind === 'Entry') result.set(a.id, a.slow ? 'Yellow' : 'Green')
      }
    }
    return result
  }
  conflict(route: Route, engine: string) {
    let distance = Infinity,
      id = ''
    for (const r of this.runs) {
      if (!r.plan || engine === r.id) continue
      const next = overlap(this.g.net, route, r.plan)
      if (next < distance) {
        distance = next
        id = r.id
      }
    }
    return { distance, id }
  }
  get booked() {
    return this.runs.some((r) => r.plan)
  }
  // A passenger service must wait outside a route already granted to the
  // player, even before the player's leading buffer reaches the first point.
  private playerConflict(plan: Reservation) {
    const g = this.g,
      { s } = g
    if (this.run()?.auto) return ''
    const { lead, distance } = g.net.limit(s.stock, g.train, s.points, g.protectedRoads, s.dir, s.openGates)
    const route = g.net.trace(lead, s.dir, s.points)
    const a = g.nextSignal()
    const extent =
      Math.min(
        distance,
        s.authority || s.block || s.shunt || g.lineShunt
          ? s.authority && a
            ? a.distance
            : (g.nextSignal(s.dir, true)?.distance ?? Infinity)
          : Math.abs(s.v) * 3 + s.v * s.v + (s.power ? 12 : 0),
      ) +
      size(lead) / 2
    if (overlap(g.net, route, plan) <= extent) return 'Route in use by ' + s.activeEngine
    const conflict = locksOn(g.net, route, extent).find((p) => reserved(plan, 'points', p.id))
    return conflict ? conflict.id + ' in use by ' + s.activeEngine : ''
  }
  private check(r: Run, path: Path, plan: Reservation) {
    const g = this.g,
      { s, net, map } = g
    const { points, changes, route, distance } = path
    const extent = distance + plan.half
    const blocker = this.conflict(route, r.id)
    if (blocker.distance <= extent + 1) return 'Route reserved for ' + blocker.id
    for (const p of plan.points) {
      const lock = g.routeLock(p.id)
      if (lock) return p.id + ' locked by ' + lock
    }
    for (const id of changes) {
      const reason = g.pointIssue(id)
      if (reason) return reason
    }
    const player = this.playerConflict(plan)
    if (player) return player
    const protectedRoads = net.roads.filter((k) => k.remote || g.roadClear(k.id)).map((k) => k.id)
    const train = { stock: s.stock, train: [r.id], points, openGates: s.openGates, protectedRoads }
    const busy = occupied(net, route, extent, train)
    if (busy) return 'Route occupied by ' + busy
    for (const l of plan.lines) {
      const line = get(map.curves!, l.id)
      const playerExit = s.authority && map.signals?.find((a) => a.id === s.authority)
      if (s.block === l.id || (playerExit && lineAt(map, playerExit) === line))
        return l.id + ' reserved for ' + s.activeEngine
      const by =
        g.shuntingOn(line)?.engine ??
        this.owner('lines', l.id, r.id) ??
        lineOccupant(map, line, s.stock, net, points)?.id
      if (by) return l.id + ' in use by ' + by
      const entry = receivingEnd(map, line, route.spans.find((p) => p.rail === line.id)!.dir)
      if (!entry || line.shunting) return 'No passenger entry on ' + line.id
      if (s.entryHolds?.includes(entry.id)) return signalName(entry.id, 'Entry') + ' held by station master'
      const light = g.signalling.read(mainPosition(map, entry), -entry.end as Side, train)
      if (!light.clear) return signalName(entry.id, 'Entry') + ' · ' + light.reason
    }
    for (const p of plan.roads) if (!protectedRoads.includes(p.id)) return 'Hold local crossing ' + p.id
    for (const p of plan.gates) if (!s.openGates.includes(p.id)) return 'Open gate ' + p.id
    const limit = net.limit(s.stock, [r.id], points, protectedRoads, route.dir, s.openGates)
    if (limit.distance + 1e-5 < distance) return limit.stop + ' before platform'
    return ''
  }
  private book(r: Run) {
    const g = this.g,
      u = g.unit(r.id),
      { s, net, map } = g
    const next = callTimes(u.timetable!, r, +(r.phase === 'ready'))
    const target = get(map.sites, next.site)
    if (!net.parked({ ...u, rail: target.rail, x: target.x }))
      return next.site + ' needs more room clear of the points'
    let issue = ''
    for (const path of pathsTo(net, u, target, s.points)) {
      const plan = reserve(net, path.route, path.distance, size(u) / 2)
      const blocked = this.check(r, path, plan)
      if (blocked) {
        issue ||= blocked
        continue
      }
      // Commit only after the entire route has passed all checks.
      const error = g.throwPoints(path.changes)
      if (error) return error
      r.plan = plan
      r.drive.dir = path.route.dir
      if (r.id === s.activeEngine) {
        s.dir = r.drive.dir
        if (s.cabEnd !== r.drive.dir) {
          s.cabEnd = r.drive.dir
          delete s.crew.views
          delete s.crew.window
        }
      }
      return ''
    }
    return issue || 'No passenger route to ' + next.site + ' on ' + target.rail
  }
  private crossings(plan: Reservation) {
    const g = this.g,
      { s } = g
    for (const road of plan.roads) {
      if (plan.moved - plan.half > road.until) {
        if (road.held) {
          const shared = this.runs.find(
            (r) => r.plan && r.plan !== plan && reserved(r.plan, 'roads', road.id),
          )
          if (shared) shared.plan!.roads.find((p) => p.id === road.id)!.held = true
          else if (!s.shunt?.roads.includes(road.id)) g.road(road.id)
          delete road.held
        }
      } else if (road.approach - plan.moved - plan.half < 240 && !s.closed.includes(road.id)) {
        g.road(road.id)
        road.held = s.closed.includes(road.id)
      }
    }
  }
  open(r: Run, now: number) {
    if (this.g.net.parked(this.g.unit(r.id)))
      this.g.s.locks = this.g.s.locks.filter((l) => l.engine !== r.id || l.shunt)
    r.phase = 'boarding'
    r.doors = 0
    r.reason = ''
    r.last = { site: this.g.unit(r.id).timetable!.calls[r.index].site, arrived: now }
  }
  close(r: Run) {
    r.phase = 'ready'
    r.stops++
    const g = this.g,
      goal = g.task.goals.find((a) => a.car === r.id)
    const site = g.unit(r.id).timetable!.calls[r.index].site
    // Keep recurring shifts bounded. The one-off task log needs only
    // calls which advance a finite order.
    if (goal?.work[g.progress(goal).count]?.site === site)
      g.s.history.push({ car: r.id, action: 'stop', site })
    if (r.handover) {
      this.park(r)
      if (r.id === g.s.activeEngine) g.message = r.id + ' · Manual control'
    }
  }
  wait(r: Run, now: number) {
    const u = this.g.unit(r.id)
    const c = callTimes(u.timetable!, r)
    if (r.phase === 'boarding') return 'Wait for the doors to close.'
    if (r.phase === 'approach' && at(u, get(this.g.map.sites, c.site)))
      return 'Press R for passengers at ' + c.site + '.'
    if (r.phase === 'ready' && now < c.depart) return 'Departure at ' + clockText(c.depart) + '.'
    return ''
  }
  tick(now: number) {
    for (const r of this.runs) {
      const u = this.g.unit(r.id),
        t = u.timetable!
      resync(t, r, now)
      if (!r.auto) continue
      if (r.phase === 'boarding') {
        r.doors += STEP
        if (r.doors >= doorTime) this.close(r)
        continue
      }
      if (!r.plan) {
        const c = callTimes(t, r)
        if (r.phase === 'approach' && at(u, get(this.g.map.sites, c.site))) {
          if (now >= c.arrive) this.open(r, now)
          continue
        }
        if (r.phase === 'ready' && now < c.depart) continue
        if (this.g.s.elapsed < r.retry) continue
        r.retry = this.g.s.elapsed + 0.5
        r.reason = this.book(r)
        if (!r.plan) continue
      }
      this.drive(r, now)
    }
  }
  private drive(r: Run, now: number) {
    const plan = r.plan!,
      g = this.cab(r),
      { s } = g
    this.crossings(plan)
    const remaining = plan.distance - plan.moved
    let refusal = ''
    if (!s.block && !s.authority && plan.lines.length) {
      const a = g.nextSignal()
      if (a?.line && a.distance < remaining && plan.lines.some((l) => l.id === a.line!.id)) {
        const message = g.request(true)
        if (!s.authority) refusal = message
      }
    }
    const readings = g.indications()
    const limit = g.limit(s.dir, readings)
    const crew = this.g.s.crew
    const crewStop = Math.min(
      crew.driver ? walkerDistance(g.net, plan, crew.driver) : Infinity,
      crew.flagman ? walkerDistance(g.net, plan, crew.flagman) : Infinity,
    )
    const target = Math.min(limit.distance, remaining, crewStop)
    const signal = readings.find((a) => !a.clear && a.distance - signalStandOff <= target + 0.01)
    const stop =
      target === crewStop
        ? 'Crew on track'
        : target < remaining
          ? signal?.reason || refusal || limit.stop
          : ''
    const slow = g.speedLimit(readings, target)
    const scheduled = callTimes(g.engine.timetable!, r, +(r.phase === 'ready'))
    const v = Math.abs(s.v)
    const seconds = scheduled.arrive - now
    let max = approachSpeed(remaining, seconds)
    // An amber entry can govern the whole throat. Budget the extra running
    // time before we reach its braking curve, not on the final approach.
    if (slow && slow.distance > 0) {
      const cap = slow.kmh / 3.6
      const end = Math.min(
        ...plan.points
          .filter((p) => p.until >= plan.moved + slow.distance && g.net.isDiverging(s.points, p.id))
          .map((p) => p.until + plan.half),
      )
      if (Number.isFinite(end)) {
        const length = Math.max(0, Math.min(end, plan.distance) - plan.moved - slow.distance)
        for (let i = 0; i < 3 && max > cap; i++) {
          const extra = length * (1 / cap - 1 / max) + (max - cap) ** 2 / (traction * max)
          max = approachSpeed(remaining, seconds - extra)
        }
      }
    }
    const cap = slow
      ? Math.sqrt((slow.kmh / 3.6) ** 2 + 2 * deceleration * Math.max(0, slow.distance - v * STEP))
      : Infinity
    const speed = Math.min(
      v + traction * STEP,
      Math.max(v - deceleration * STEP, max),
      cap,
      Math.sqrt(2 * deceleration * target),
    )
    const d = Math.min(speed * STEP, target)
    const arrived = remaining - d < 1e-6
    r.reason = stop && speed < 0.1 ? stop : ''
    if (stop === 'Crew on track' && crewStop < 15 && !r.reason) r.reason = stop
    if (d > 0) {
      if (r.phase === 'ready') depart(g.engine.timetable!, r, now)
      g.advanceTrain(s.dir * d, readings)
      plan.moved += d
    }
    s.v = arrived || target <= d ? 0 : s.dir * speed
    const acceleration = (speed - v) / STEP
    s.power = !s.v || acceleration < -0.02 ? 0 : acceleration > 0.2 ? 5 : 2
    s.brake = s.pressure = !s.v ? 1 : acceleration < -0.02 ? 0.52 : 0
    r.drive = driveState(s)
    this.g.s.locks = s.locks
    if (arrived) {
      this.crossings(plan)
      delete r.plan
      this.open(r, now)
    }
  }
}

// Choose a cruise speed for the remaining slot, allowing time to brake.
// A late service still respects the same line, turnout and stop limits.
function approachSpeed(distance: number, seconds: number) {
  const max = passengerSpeed
  const room = seconds * seconds - (2 * distance) / deceleration
  if (seconds <= 0 || room <= 0) return max
  return Math.min(max, Math.max(2, (2 * distance) / (seconds + Math.sqrt(room))))
}
