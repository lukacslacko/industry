import { localTime } from '../time'
import { driverHint, PassengerTraffic, type Run } from './passenger'
import { callTimes, depart, doorTime } from './timetable'
import { Production, outputOf, type Stores } from './industries'
import { stationOffices, type Office } from './offices'
import { applyShunt, shuntRoute, type LineShunt, type ShuntPermission } from './shunting'
import {
  Signalling,
  shuntSpeed,
  turnoutSpeed,
  distantLamp,
  type Lamp,
  mainPosition,
  receivingEnd,
  shuntLimit,
  signalName,
  signalStandOff,
  lineOccupant,
  type Aspect,
  type LowHead,
} from './signalling'
import { advanceRoad, roadOccupied, type Motorist } from './crossings'
import { clamp, STEP, effort, rollingResistance } from '../track'
import { bufferStroke, settleBuffers, type BufferStroke } from '../buffers'
import { stoppingDistance, hatchOffset, HATCH_TOLERANCE, type Flag } from '../sim'
import { flagDirection, flagFor, flagTarget, signals, towardFlag } from '../flags'
import { bodyPose, crewInPath, driverSight, driverWindow, flagPosition, type CrewState, type Role } from './ground'
import { Network, findDistance, spanAt } from './network'
import {
  get,
  serves,
  powered,
  hasTailLights,
  lineAt,
  wired,
  samePort,
  fromPort,
  directionArrow,
  trackDirection,
  stationOf,
  type MainSignal,
  type Curve,
  size,
  project,
  local,
  type Layout,
  type Unit,
  type Side,
  type Goal,
  type Task,
  type Work,
  type Position,
} from './layout'
export const tolerance = 1.25
export type Instruction = {
  car: string
  target: 'site' | 'track' | 'couple' | 'clear'
  id: string
  x?: number
}
export type Service = Work & { car: string; hatch?: number }
export const transferTime = doorTime
export type Indication = Aspect & {
  kind: 'Entry' | 'Shunt'
  id: string
  distance: number
  head?: LowHead
  advance?: number
  callOn?: string
  returning?: boolean
}
export const permits = (a: Indication) => a.clear || !!a.callOn
type RouteLock = {
  id: string
  by: string
  dir: Side
  progress: number
  release: number
  shunt: boolean
  slow?: boolean
  engine: string
}
type State = {
  stock: Unit[]
  runs?: Run[]
  cuts: string[][]
  points: string[]
  closed: string[]
  traffic: Motorist[]
  openGates: string[]
  handbrakes: string[]
  activeEngine: string
  drivers: Record<string, { dir: Side; side: Side; cabEnd: Side }>
  boards: { car: string; end: Side; engine?: string }[]
  boardCarriers: Partial<Record<string, Role>>
  crew: CrewState
  elapsed: number
  power: number
  brake: number
  pressure: number
  dir: Side
  // Vehicle end faced by the occupied desk, independent of travel.
  cabEnd: Side
  v: number
  buffer: (BufferStroke & { other: string; otherEnd: Side; at: Position[]; travel: number }) | null
  penalty: number
  travel: number
  history: Service[]
  locks: RouteLock[]
  authority?: string
  shunt?: ShuntPermission
  lineShunts?: LineShunt[]
  entryHolds?: string[]
  block?: string
  blockReversed?: true
  inventory: Stores
  halfSource: Record<string, string>
  // A full or empty car is still represented by the layout's loaded bit.
  // Only a partially loaded hopper needs a saved hatch number.
  half: Record<string, number>
  service?: Service & { time: number }
  command: Instruction
  side: Side
  finished: boolean
}
function initial(t: Task): State {
  const stock = structuredClone(t.stock).sort((a, b) => a.rail.localeCompare(b.rail) || a.x - b.x)
  const cuts: string[][] = []
  let previous: Unit | undefined
  for (const c of stock) {
    if (
      previous &&
      previous.rail === c.rail &&
      Math.abs(c.x - previous.x - (size(c) + size(previous)) / 2) < 0.001
    )
      cuts.at(-1)!.push(c.id)
    else cuts.push([c.id])
    previous = c
  }
  // The editor previews the initial scene before a driver is placed.
  // Play still requires a powered vehicle in the task checks.
  const first = t.stock.find(u => powered(u) && !u.timetable?.auto) ?? t.stock.find(powered)
  const engine = first?.id ?? ''
  const train = cuts.find((c) => c.includes(engine)) ?? []
  const next = t.goals.find((g) => g.work.length && train.includes(g.car))
  return {
    stock,
    cuts,
    points: [],
    closed: [],
    traffic: [],
    openGates: [],
    activeEngine: engine,
    drivers: Object.create(null),
    boards: [],
    locks: [],
    boardCarriers: Object.create(null),
    handbrakes: cuts.filter((c) => c !== train).map((c) => c.find((id) => powered(get(stock, id))) ?? c[0]),
    crew: { active: 'driver' },
    elapsed: 0,
    power: 0,
    brake: 1,
    pressure: 1,
    dir: 1,
    cabEnd: first?.kind === 'diesel' ? -1 : 1,
    v: 0,
    buffer: null,
    penalty: 0,
    travel: 0,
    history: [],
    inventory: Object.create(null),
    halfSource: Object.create(null),
    half: Object.create(null) as Record<string, number>,
    side: -1,
    finished: false,
    command: next
      ? { car: next.car, target: 'site', id: next.work[0].site }
      : { car: engine, target: 'couple', id: '' },
  }
}
export class Shift {
  readonly net: Network
  readonly signalling: Signalling
  readonly s: State
  readonly production: Production
  readonly passengers: PassengerTraffic
  now: number
  private buildings?: Office[]
  get offices() {
    return (this.buildings ??= stationOffices(this.map))
  }
  message = ''
  constructor(
    readonly map: Layout,
    readonly task: Task,
    saved?: string,
    now = localTime(),
  ) {
    this.now = now
    this.net = new Network(map)
    this.signalling = new Signalling(this.net)
    this.s = saved ? JSON.parse(saved) : initial(task)
    const state = this.s
    this.production = new Production(map, state)
    state.buffer ??= null
    state.locks ??= []
    if (state.entryHolds)
      state.entryHolds = [
        ...new Set(state.entryHolds.filter((id) => map.signals?.some((s) => s.id === id && lineAt(map, s)))),
      ]
    state.closed = [...new Set(state.closed.map((id) => this.roadId(id) ?? id))]
    state.traffic = this.net.lanes.map((lane, i) => {
      const old = state.traffic?.[i]
      return old &&
        Number.isFinite(old.at) &&
        Number.isFinite(old.speed) &&
        (old.at - lane.start) * lane.dir >= 0 &&
        (lane.finish - old.at) * lane.dir >= 0 &&
        old.speed >= 0 &&
        old.speed <= lane.speed
        ? old
        : { at: lane.start, speed: lane.speed }
    })
    if (!saved) this.s.points = [...this.net.links]
    if (saved) {
      this.s.activeEngine ??= task.stock.find(powered)!.id
      for (const lock of state.locks) {
        lock.engine ??= state.activeEngine
        lock.shunt ??= lock.by.startsWith('Shunt ')
      }
      this.s.drivers = Object.assign(Object.create(null), this.s.drivers)
      this.s.boards ??= []
      const legacyBoards = !this.s.boardCarriers
      this.s.boardCarriers = Object.assign(Object.create(null), this.s.boardCarriers)
      if (!powered(this.engine)) throw Error('Missing engine.')
      // Earlier shifts always put the driver at the leading end.
      state.cabEnd = this.solo ? (state.cabEnd ?? state.dir) : -1
      if (this.s.authority && !this.marked) delete this.s.authority
      if (
        this.s.stock.length !== task.stock.length ||
        this.s.cuts.flat().length !== task.stock.length ||
        new Set(this.s.cuts.flat()).size !== task.stock.length
      )
        throw Error('Invalid save.')
      for (const u of task.stock) {
        project(map, this.unit(u.id))
        this.cut(u.id)
      }
      if (legacyBoards) {
        // Old saves only recorded where each board was mounted.
        for (const cut of this.s.cuts) {
          const engine = cut.find((id) => powered(this.unit(id)))
          const board = this.s.boards.find((b) => cut.includes(b.car))
          if (engine && board) board.engine = engine
        }
        const loose = this.s.boards.find((b) => !b.engine)
        if (loose && !this.fittedBoard) loose.engine = this.engine.id
      }
      // Earlier saves represented each detached cut as implicitly secured.
      this.s.crew ??= { active: 'driver' }
      // Old double slips could have either curve or both selected. Keep
      // the route under the wheels, and redirect any outstanding orders.
      this.s.points = [...new Set(this.s.points.map((id) => this.net.leverId(id)))]
      const { command, crew } = this.s
      if (command.target === 'clear') command.id = this.net.leverId(command.id)
      for (const w of [crew.driver, crew.flagman]) {
        if (w?.aim?.kind === 'point') w.aim.id = this.net.leverId(w.aim.id)
        if (w?.aim?.kind === 'road') w.aim.id = this.roadId(w.aim.id) ?? w.aim.id
      }
      this.s.halfSource = Object.assign(Object.create(null), this.s.halfSource)
      this.s.half = Object.assign(Object.create(null), this.s.half)
      this.s.inventory = Object.assign(Object.create(null), this.s.inventory)
      this.s.openGates ??= []
      this.s.handbrakes ??= this.s.cuts.filter((c) => c !== this.train).map((c) => c[0])
      if (this.s.crew.perch) this.unit(this.s.crew.perch.id)
    }
    this.passengers = new PassengerTraffic(this, now)
    if (saved) this.guidance()
  }
  get automatic() {
    return !!this.passengers.run(this.s.activeEngine)?.auto
  }
  unit(id: string) {
    return get(this.s.stock, id)
  }
  cut(id: string) {
    const cut = this.s.cuts.find((c) => c.includes(id))
    if (!cut) throw Error('No consist for ' + id)
    return cut
  }
  get engine() {
    return this.unit(this.s.activeEngine)
  }
  get train() {
    return this.cut(this.engine.id)
  }
  get solo() {
    return this.engine.kind !== 'diesel'
  }
  get handoverBlock() {
    const s = this.s
    if (this.automatic) return ''
    if (this.free) return this.free
    if (s.block && !this.lineShunt?.entered) return 'Clear the line before changing engines.'
    if (s.crew.driver || s.crew.flagman || s.crew.active !== 'driver')
      return 'Return both crew to the train and select the driver first.'
    return ''
  }
  // Hand over between crews only after the driver has secured the current cut.
  // The other engine's brake must be released deliberately after taking charge.
  takeOver(id: string) {
    const s = this.s,
      u = this.unit(id)
    if (!powered(u) || id === this.engine.id) return 'Select a different engine.'
    if (this.handoverBlock) return this.handoverBlock
    const previous = s.activeEngine
    if (!this.automatic && !s.handbrakes.includes(this.engine.id)) return 'Set the engine handbrake with P first.'
    s.drivers[this.engine.id] = { dir: s.dir, side: s.side, cabEnd: s.cabEnd }
    s.activeEngine = id
    // A secured engine can wait inside its TH while the opposite yard
    // works. Restore the new driver's block with its original orientation.
    delete s.block
    delete s.blockReversed
    const permit = this.lineShunt
    if (permit?.entered) this.enterLine(permit.signal, permit.dir)
    // A handover does not move the train that passed a white signal.
    // Its approach remains reserved until that train clears it.
    s.locks = s.locks.filter((l) => l.shunt || l.engine !== previous || this.passengers.run(previous)?.auto)
    s.v = s.power = 0
    s.dir = s.drivers[id]?.dir ?? 1
    s.cabEnd = this.solo ? (s.drivers[id]?.cabEnd ?? s.dir) : -1
    s.side = s.drivers[id]?.side ?? -1
    s.crew = { active: 'driver' }
    s.pressure = s.brake = 1
    delete s.authority
    delete s.shunt
    this.passengers.board()
    const next = this.task.goals.find(
      (a) => this.train.includes(a.car) && this.progress(a).count < a.work.length,
    )
    s.command = next
      ? { car: next.car, target: 'site', id: next.work[this.progress(next).count].site }
      : { car: id, target: 'couple', id: '' }
    return ''
  }
  get tail() {
    return this.trainEnd(-this.s.dir as Side)
  }
  get head() {
    return this.trainEnd(this.s.dir)
  }
  private trainEnd(end: Side) {
    return { car: end === 1 ? this.train.at(-1)! : this.train[0], end }
  }
  boardAt({ car, end }: { car: string; end: Side }) {
    return this.s.boards.find((b) => b.car === car && b.end === end)
  }
  // Only the exposed last vehicle can mark the train. An electric pushing
  // wagons shows red, but the same engine pulling them cannot mark their rear.
  get redTailLights() {
    return hasTailLights(this.unit(this.tail.car))
  }
  get marked() {
    return !this.boardAt(this.head) && (this.redTailLights || !!this.boardAt(this.tail))
  }
  get fittedBoard() {
    return this.s.boards.find((b) => b.engine === this.engine.id)
  }
  get boardCarrier() {
    return this.s.boardCarriers[this.engine.id]
  }
  workTailBoard(car: string, end: Side) {
    if (this.passengers.run(car)?.auto) return driverHint
    const s = this.s
    if (this.free) return this.free
    if (s.block) return 'Clear the line before changing the tail board.'
    const role = s.crew.active
    if (!s.crew[role]) return 'Climb down to handle the tail board.'
    const board = this.boardAt({ car, end })
    const fitted = this.fittedBoard
    const carrier = this.boardCarrier
    if (fitted && board !== fitted) return 'Pick up the tail board on ' + fitted.car + ' first.'
    if (carrier && carrier !== role)
      return (carrier === 'driver' ? 'The driver' : 'The flagman') + ' is carrying the tail board.'
    if (board && carrier) return 'Fit the board you are carrying first.'
    // Fit to a physical socket, even on wagons waiting for their engine.
    // The reverser determines which end must be marked only at departure.
    if (!board) {
      const cut = this.cut(car)
      if (car !== (end === 1 ? cut.at(-1) : cut[0])) return 'Choose a free buffer beam.'
      const other = s.boards.find((b) => cut.includes(b.car))
      if (other) return 'Pick up the tail board on ' + other.car + ' first.'
    }
    delete s.authority
    if (board) {
      s.boards.splice(s.boards.indexOf(board), 1)
      s.boardCarriers[this.engine.id] = role
      return car + ' · Tail board picked up'
    }
    delete s.boardCarriers[this.engine.id]
    s.boards.push({ car, end, engine: this.engine.id })
    const head = this.head
    return car + ' · Tail board fitted' + (head.car === car && head.end === end ? ' · X to reverse' : '')
  }
  // A station-gap authority covers the entire line in one direction. Once
  // entered, both departures stay red until the last buffer leaves the line.
  nextSignal(dir = this.s.dir, onlyRed = false, points = this.s.points) {
    const lead = this.unit(dir === 1 ? this.train.at(-1)! : this.train[0])
    const route = this.net.trace(lead, dir, points)
    let best: { signal: MainSignal; distance: number; line?: Curve; destination?: string } | undefined
    for (const signal of this.map.signals ?? []) {
      const along = findDistance(route, mainPosition(this.map, signal), signal.end)
      if (!Number.isFinite(along)) continue
      const line = lineAt(this.map, signal)
      let distance = along - size(lead) / 2
      // An authority covers just one passage of the exit. On a loop,
      // the same signal can also be the next red signal after arrival.
      if (distance < -1e-6 || (onlyRed && (this.clearSignal(signal) || this.mayShuntOut(signal, dir)))) {
        if (!route.loop || along + route.loop.length < route.loop.start - 1e-6) continue
        distance += route.loop.length
      }
      if (best && best.distance <= distance) continue
      best = {
        signal,
        distance,
        line,
        destination:
          line && stationOf(this.map, samePort(signal, fromPort(line)) ? line.to : line.from)?.name,
      }
    }
    return best
  }
  clearSignal(signal: MainSignal) {
    if (this.s.authority !== signal.id || this.s.block || !this.marked) return false
    const line = lineAt(this.map, signal)
    return (
      !!line && !line.shunting && !this.shuntingOn(line) && !lineOccupant(this.map, line, this.s.stock, this.net, this.s.points)
    )
  }
  get lineShunt() {
    return this.s.lineShunts?.find((p) => p.engine === this.s.activeEngine)
  }
  get fullLineShunt() {
    const permit = this.lineShunt
    return !!permit && !!this.map.curves?.find(line => line.id === permit.line)?.shunting
  }
  shuntingOn(line: Curve) {
    return this.s.lineShunts?.find((p) => p.line === line.id)
  }
  exitLamp(signal: MainSignal): Lamp {
    if (this.s.lineShunts?.some((p) => p.signal === signal.id && !p.entered)) return 'RedWhite'
    return this.clearSignal(signal) || this.passengers.exit(signal.id) ? 'Green' : 'Red'
  }
  private mayShuntOut(signal: MainSignal, dir: Side) {
    const p = this.lineShunt
    return p && !p.entered && p.signal === signal.id && p.dir === dir
  }
  distanceToTH(dir = this.s.dir, points = this.s.points) {
    const p = this.lineShunt
    if (!p || p.dir !== dir || this.fullLineShunt) return Infinity
    const lead = this.unit(this.trainEnd(dir).car)
    const h = shuntLimit(this.signalling.distants.find((h) => h.id === p.signal)!)
    const d = findDistance(this.net.trace(lead, dir, points), h, h.dir) - size(lead) / 2
    return Math.max(0, d)
  }
  private releaseLineShunt(engine = this.s.activeEngine) {
    this.s.lineShunts = this.s.lineShunts?.filter((p) => p.engine !== engine)
    if (!this.s.lineShunts?.length) delete this.s.lineShunts
  }
  private cancelUnusedShunt() {
    if (this.lineShunt && !this.lineShunt.entered) this.releaseLineShunt()
  }
  private context(dir = this.s.dir, points = this.s.points) {
    const { stock, openGates } = this.s
    const train = this.train,
      index = train.indexOf(this.engine.id)
    const electricLead =
      this.engine.kind === 'electric'
        ? (dir === 1 ? train.slice(index + 1) : train.slice(0, index)).reduce(
            (d, id) => d + size(this.unit(id)),
            0,
          )
        : undefined
    return { stock, points, openGates, train, protectedRoads: this.protectedRoads, electricLead }
  }
  private checkLock(reading: Aspect, engine: string | undefined) {
    if (!reading.clear) return reading
    for (const k of reading.locks) {
      const by = this.passengers.owner('points', k.id, engine)
      if (by) return { ...reading, clear: false, reason: k.id + ' reserved for ' + by }
    }
    const held = this.s.locks.find((l) => l.engine !== engine && reading.locks.some((k) => k.id === l.id))
    return held ? { ...reading, clear: false, reason: held.id + ' reserved for ' + held.engine } : reading
  }
  // Look back along the lined track to the first buffer. A pushed cut
  // counts as an approach too, even with its engine at the far end.
  private approach(head: LowHead, points: string[]) {
    const route = this.net.trace(head, -head.dir as Side, points)
    let distance = Infinity
    let car: Unit | undefined
    for (const c of this.s.stock) {
      const d = findDistance(route, c) - size(c) / 2
      if (d < distance) {
        distance = d
        car = c
      }
    }
    if (!car || distance < -1e-6) return
    // At a two-way post only the adjoining approach selects a side.
    // A train beyond another subdivision or out on the line cannot do so.
    if (this.signalling.pairs.has(head)) {
      for (const h of this.signalling.heads)
        if (h.id !== head.id && !h.routes.length && findDistance(route, h, h.dir) < distance) return
      for (const s of this.map.signals ?? [])
        if (findDistance(route, mainPosition(this.map, s), s.end) < distance) return
    }
    // Once the leading buffer passes, the next wagon is part of the
    // same movement, not a second approach to the reserved points.
    const cut = this.cut(car.id)
    const away = trackDirection(car, spanAt(route, car)!.dir)
    if (car.id !== (away === 1 ? cut[0] : cut.at(-1))) return
    const engine = cut.find((id) => powered(this.unit(id)))
    if (engine) return { engine, distance }
  }
  // A low head protects the track beyond the post. Count every vehicle
  // there, including the selected engine once its buffers pass the post.
  private shuntReading(head: LowHead, points: string[]): Aspect {
    const { stock, locks } = this.s
    const reading = this.signalling.read(
      head,
      head.dir,
      { stock, points, train: [], openGates: [], protectedRoads: [] },
      head,
    )
    if (!reading.clear) return reading
    const paired = this.signalling.pairs.has(head)
    if (!paired && !locks.length && !this.passengers.booked) return reading
    const train = this.approach(head, points)
    if (paired) {
      if (!train) return { ...reading, clear: false, reason: 'No train on approach' }
      // Both ends of an empty subdivision can have trains waiting.
      // Give one end priority without consulting either cab's reverser.
      const other = reading.opposing
      const waiting = other && this.approach(other, points)
      if (
        other &&
        waiting &&
        (waiting.distance < train.distance || (waiting.distance === train.distance && other.id < head.id))
      )
        return { ...reading, clear: false, reason: 'Waiting for ' + other.id }
    }
    return this.checkLock(reading, train?.engine)
  }
  // The desk can test a proposed alignment without moving a point or
  // lighting a head. The train still needs a line authority to approach.
  reception(entry: MainSignal, points = this.s.points, dir = this.s.dir) {
    return this.checkLock(
      this.signalling.read(mainPosition(this.map, entry), -entry.end as Side, this.context(dir, points)),
      this.s.activeEngine,
    )
  }
  holdEntry(id: string) {
    const signal = this.map.signals?.find((s) => s.id === id)
    if (!signal || !lineAt(this.map, signal)) return 'No entry signal here.'
    const holds = (this.s.entryHolds ??= [])
    if (holds.includes(id)) {
      this.s.entryHolds = holds.filter((k) => k !== id)
      return signalName(id, 'Entry') + ' · Automatic entry'
    }
    holds.push(id)
    if (this.s.shunt?.signals.some((a) => a.kind === 'Entry' && a.id === id) && !this.s.shunt.used)
      delete this.s.shunt
    return signalName(id, 'Entry') + ' · Entry held at red'
  }
  requestShunt(changes: string[] = []) {
    const route = shuntRoute(this, changes)
    if (typeof route === 'string') return route
    const issue = this.throwPoints(changes)
    if (issue) return issue
    if ('line' in route) {
      ;(this.s.lineShunts ??= []).push(route)
      if (this.fullLineShunt)
        return signalName(route.signal, 'Exit') + ' · Red + white · Shunt over ' + route.line +
          ' at ' + shuntSpeed + ' km/h · Observe the entry signal.'
      const advance = this.signalling.distants.find((h) => h.id === route.signal)!.advance
      return (
        signalName(route.signal, 'Exit') +
        ' · Red + white · Shunt up to TH, ' +
        +advance.toFixed(1) +
        ' m beyond the exit · ' +
        shuntSpeed +
        ' km/h'
      )
    }
    this.s.shunt = route
    return 'Shunt permitted to ' + route.target + ' · ' + shuntSpeed + ' km/h · Couple at up to 3 km/h'
  }
  cancelShunt() {
    if (!this.s.shunt && !this.lineShunt) return 'No shunt to cancel.'
    if (!this.stopped) return 'Stop and brake before cancelling the shunt.'
    if (!this.s.shunt) {
      if (this.lineShunt?.entered) return this.fullLineShunt ? 'Clear the whole train into either station to release the line.' : 'Return the whole train to the station to release the line.'
      this.releaseLineShunt()
      return 'Line shunt cancelled'
    }
    if (this.s.shunt.used) return 'Finish the shunt or reverse.'
    delete this.s.shunt
    return 'Shunt cancelled'
  }
  cancelDeparture() {
    if (this.automatic) return driverHint
    if (!this.s.authority) return 'No departure to cancel.'
    if (!this.stopped) return 'Stop and brake before cancelling departure.'
    const signal = this.s.authority
    delete this.s.authority
    return signalName(signal, 'Exit') + ' · Departure cancelled'
  }
  // The receiving end is read from the line the train actually holds.
  // This also covers a reversal back into the departure station.
  indications(dir = this.s.dir, points = this.s.points): Indication[] {
    const s = this.s
    const heads = this.signalling.heads
    if (!s.activeEngine || (!s.block && !s.authority && !heads.length && !this.fullLineShunt)) return []
    const lead = this.unit(dir === 1 ? this.train.at(-1)! : this.train[0])
    const route = this.net.trace(lead, dir, points)
    const result: Indication[] = []
    const required = this.train.reduce((n, id) => n + size(this.unit(id)), 0)
    const permit = this.lineShunt
    const grant = s.authority ?? (permit && this.fullLineShunt && dir === permit.dir ? permit.signal : undefined)
    const departure = dir === s.dir && grant && this.map.signals?.find((a) => a.id === grant)
    const line = s.block ? get(this.map.curves!, s.block) : departure && lineAt(this.map, departure)
    const along: Side = s.block
      ? s.blockReversed
        ? (-dir as Side)
        : dir
      : line && departure && samePort(departure, fromPort(line))
        ? 1
        : -1
    const entry = line && (!permit || line.shunting || dir !== permit.dir) && receivingEnd(this.map, line, along)
    const exit = Math.min(
      this.nextSignal(dir, true, points)?.distance ?? Infinity,
      this.distanceToTH(dir, points),
    )
    if (entry) {
      const at = mainPosition(this.map, entry),
        facing = -entry.end as Side
      const distance = findDistance(route, at, facing) - size(lead) / 2
      if (Number.isFinite(distance) && distance >= -1e-6 && distance <= exit) {
        const reading = this.reception(entry, points, dir)
        if (s.entryHolds?.includes(entry.id)) {
          reading.clear = false
          delete reading.occupiedBy
          reading.reason = 'Held by station master'
        }
        const advance = this.signalling.distants.find((h) => h.id === entry.id)?.advance
        result.push({ ...reading, id: entry.id, kind: 'Entry', distance, advance, returning: !!permit })
      }
    }
    for (const head of heads) {
      const distance = findDistance(route, head, head.dir) - size(lead) / 2
      if (!Number.isFinite(distance) || distance < -1e-6 || distance > exit) continue
      result.push({
        ...this.shuntReading(head, points),
        required,
        id: head.id,
        kind: 'Shunt',
        head,
        distance,
      })
    }
    result.sort((a, b) => a.distance - b.distance)
    return s.shunt && dir === s.dir ? applyShunt(this, result, s.shunt) : result
  }
  // The driver sees only signals ahead. The station also needs the
  // ordinary aspect of every other low head, even beyond a red signal.
  lights(indications = this.indications()) {
    const shunts = new Set<LowHead>()
    const restricted = new Set<LowHead>()
    const readings = new Map<LowHead, Aspect>()
    for (const a of indications) if (a.head) readings.set(a.head, a)
    for (const h of this.signalling.heads) {
      if (!readings.has(h)) readings.set(h, this.shuntReading(h, this.s.points))
      if (readings.get(h)!.clear) shunts.add(h)
    }
    let entry: string | undefined
    let active: Indication | undefined
    for (const a of indications) {
      if (!permits(a)) break
      if (a.head) {
        if (a.callOn) restricted.add(a.head)
      } else {
        active = a
        if (a.clear && !a.returning) entry = a.id
      }
    }
    const others = this.passengers.booked ? this.passengers.entries() : undefined
    const main = (id: string): Lamp =>
      active?.id !== id
        ? others?.get(id) ?? 'Red'
        : active.callOn || active.returning
          ? 'RedWhite'
          : active.slow
            ? 'Yellow'
            : 'Green'
    const low = (h: LowHead): Lamp => (restricted.has(h) ? 'RedWhite' : shunts.has(h) ? 'White' : 'Red')
    const reading = (h: LowHead) => readings.get(h)!
    return { entry, shunts, main, low, reading, distant: (id: string) => distantLamp(main(id)) }
  }
  routeLock(id: string) {
    const lever = this.net.leverId(id)
    const driver = this.passengers.owner('points', lever)
    if (driver) return driver + ' · Passenger route'
    if (this.s.shunt?.points.includes(lever)) return 'shunt to ' + this.s.shunt.target
    const pending = this.s.lineShunts?.find((p) => !p.entered && p.points.includes(lever))
    if (pending) return pending.engine + ' shunting to ' + signalName(pending.signal, 'Exit')
    // A fully berthed arrival can change its onward route. Stopping in
    // the few metres between a white head and its points must not let a
    // shunt turn onto a different, possibly occupied, through track.
    const shunt = this.s.locks.find((l) => l.id === lever && l.shunt)
    if (shunt) return shunt.engine === this.s.activeEngine ? shunt.by : shunt.engine + ' at ' + shunt.by
    const entry = this.s.locks.find((l) => l.id === lever)
    if (entry && entry.engine === this.s.activeEngine && this.stopped && !this.s.block && this.train.every((id) => this.net.parked(this.unit(id))))
      return
    return entry?.by
  }
  private updateLocks(d: number, change: Side | 0 = 0, engine = this.s.activeEngine) {
    const s = this.s
    for (const lock of s.locks) {
      if (lock.engine !== engine) continue
      // Progress follows the leading buffer and release follows the
      // trailing one, even when a cut is made or picked up at a stop.
      if (change) {
        if (change === lock.dir) lock.progress += d
        lock.release += d
      } else lock.progress += d * lock.dir
    }
    s.locks = s.locks.filter((lock) => lock.progress >= -1e-6 && lock.progress < lock.release)
  }
  private moveLocks(d: number, readings: Indication[]) {
    const s = this.s
    this.updateLocks(d)
    for (const aspect of readings) {
      if (!permits(aspect) || aspect.distance >= Math.abs(d)) continue
      if (aspect.callOn && s.shunt) s.shunt.used = true
      for (const { id, until } of aspect.locks) {
        s.locks.push({
          id,
          engine: s.activeEngine,
          by: aspect.kind + ' ' + signalName(aspect.id, aspect.kind),
          shunt: aspect.kind === 'Shunt' || !!aspect.callOn || !!aspect.returning,
          slow: aspect.slow && this.net.isDiverging(s.points, id),
          dir: s.dir,
          progress: Math.abs(d) - aspect.distance,
          release: until + aspect.required,
        })
      }
    }
  }
  // Measure from the trailing buffer. Its centre may already be in the
  // receiving station, or still at the departure station when we reverse.
  distanceToClear() {
    const { block, dir, points } = this.s
    if (!block) return 0
    const tail = this.unit(dir === 1 ? this.train[0] : this.train.at(-1)!)
    const overhang = size(tail) / 2
    const along = this.s.blockReversed ? -dir : dir
    // Once the last centre has passed the signal, measure back to the
    // line, even on a circuit where going forward visits the line again.
    if (tail.rail !== block) {
      const behind = this.net
        .trace(tail, -dir as Side, points, true)
        .spans.find((s) => s.rail === block && s.dir === -along)
      if (behind && behind.offset < overhang) return overhang - behind.offset
    }
    const link = this.net
      .trace(tail, dir, points, true)
      .spans.find((s) => s.rail === block && s.dir === along)
    return link ? link.offset + link.length + overhang : 0
  }
  private missingExit() {
    const { dir, points } = this.s
    const route = this.net.trace(this.unit(this.head.car), dir, points)
    if (route.axleStop) {
      const id = route.stop
      const setting = this.net.isDiverging(points, id) ? 'straight' : 'diverging'
      return this.pointIssue(id) || 'Set ' + id + ' ' + setting + ' at the station desk (Y).'
    }
    const behind = this.nextSignal(-dir as Side)
    if (behind?.line)
      return signalName(behind.signal.id, 'Exit') + ' is behind you. Stop and press X to reverse.'
    return 'Check the direction (X) and switch settings (Y).'
  }
  request(automatic = false) {
    if (!automatic && this.automatic) return driverHint
    if (!automatic) {
      const run = this.passengers.run()
      const reason = run && this.passengers.wait(run, this.now)
      if (reason) return reason
    }
    if (this.s.shunt || this.lineShunt) return 'Finish or cancel the shunt before requesting departure.'
    const a = this.nextSignal()
    if (this.s.crew.driver) return 'Board the cab to request departure.'
    if (this.s.block) return 'Clear the whole train from ' + this.s.block + ' first.'
    const front = this.boardAt(this.head)
    if (!a?.line) {
      const reason = a ? 'No line beyond ' + signalName(a.signal.id, 'Exit') + '.' : 'No main signal ahead.'
      if (front) return reason + ' Tail board at the front. X to reverse.'
      return a ? reason : reason + ' ' + this.missingExit()
    }
    if (a.line.shunting) {
      const stop = this.indications().find(h => !permits(h))
      if (stop) return signalName(stop.id, stop.kind) + ' · ' + stop.reason
      return this.requestShunt()
    }
    const owner = this.passengers.owner('lines', a.line.id, this.s.activeEngine)
    if (owner) return a.line.id + ' reserved for ' + owner + '.'
    if (this.passengers.booked) {
      const lead = this.unit(this.head.car)
      const route = this.net.trace(lead,this.s.dir,this.s.points)
      const conflict = this.passengers.conflict(route,this.s.activeEngine)
      if (conflict.distance <= a.distance + size(lead)/2) return 'Route reserved for ' + conflict.id + '.'
    }
    const reserved = this.shuntingOn(a.line)
    if (reserved)
      return (
        a.line.id +
        ' occupied by ' +
        reserved.engine +
        ' shunting at ' +
        signalName(reserved.signal, 'Exit') +
        '.'
      )
    if (front) {
      if (this.redTailLights)
        return 'Remove the front tail board on ' + front.car + '. Red lights already mark the rear.'
      if (this.boardAt(this.tail)) return 'Remove the front tail board on ' + front.car + ' before departure.'
      return (
        'The tail board on ' +
        front.car +
        ' is at the front. Press X to reverse or move the board to the rear.'
      )
    }
    if (!this.marked) {
      const { car, end } = this.tail
      const rear = car + ' (' + directionArrow(this.map, this.unit(car), end) + ')'
      const fitted = this.fittedBoard
      if (fitted) return 'Move the tail board from ' + fitted.car + ' to the rear of ' + rear + '.'
      const need = 'Fit a tail board to the rear of ' + rear + '. '
      const walk = this.s.crew[this.s.crew.active] ? '' : 'Climb down (G). '
      return need + (this.free || walk + 'Choose Find rear and press E at the socket.')
    }
    const busy = lineOccupant(this.map, a.line, this.s.stock, this.net, this.s.points)
    if (busy) return a.line.id + ' occupied by ' + busy.id + '.'
    if (this.engine.kind === 'electric') {
      const path = this.net.trace(this.engine, this.s.dir, this.s.points)
      const off = this.net.wireEnd(path)
      const line = path.spans.find((s) => s.rail === a.line!.id)
      if (off && line && off.offset < line.offset + line.length - 1e-6) return 'Wire ends · ' + off.label
    }
    this.s.authority = a.signal.id
    const to = a.destination ? ' to ' + a.destination : ''
    return 'Clear' + to + ' on ' + a.line.id + '. The exit returns to red as you enter the line.'
  }
  private occupies(line: Curve) {
    return !!lineOccupant(
      this.map,
      line,
      this.train.map((id) => this.unit(id)),
      this.net,
      this.s.points,
    )
  }
  get stopped() {
    return !this.s.buffer && !this.s.v && !this.s.power && this.s.pressure >= 0.49 && this.s.brake >= 0.5
  }
  get free() {
    if (this.automatic) return driverHint
    if (this.s.buffer) return 'Wait for the buffers to settle.'
    if (!this.stopped) return 'Stop with power off and at least 50% brake.'
    return this.s.service ? 'Wait for the crew to finish.' : ''
  }
  limit(dir = this.s.dir, readings = this.indications(dir), points = this.s.points) {
    const s = this.s
    let limit = this.net.limit(s.stock, this.train, points, this.protectedRoads, dir, s.openGates)
    if (this.passengers.booked) {
      const path = this.net.trace(limit.lead,dir,points)
      const reservation = this.passengers.conflict(path,s.activeEngine)
      const distance = Math.max(0, reservation.distance-size(limit.lead)/2-signalStandOff)
      if (distance < limit.distance) limit = { ...limit, stop:'Reserved for '+reservation.id, distance, contact:'', axleStop:false }
    }
    // Traction ends at the engine itself. A diesel can push wagons under
    // the wires and an electric can leave wagons beyond the wire end.
    if (this.engine.kind === 'electric') {
      const route = this.net.trace(this.engine, dir, points)
      const off = this.net.wireEnd(route)
      if (off) {
        const distance = Math.max(0, off.offset - size(this.engine) / 2 - 0.2)
        if (distance < limit.distance)
          limit = { ...limit, stop: 'Wire ends · ' + off.rail, distance, contact: '', axleStop: false }
      }
    }
    const a = this.map.signals?.length ? this.nextSignal(dir, true, points) : undefined
    const wireEnd =
      this.engine.kind === 'electric' && a?.line && !wired(this.map, a.line.id) ? ' · Wire ends · ' + a.line.id : ''
    const stop = readings.find((h) => !permits(h))
    const first =
      a && (!stop || a.distance <= stop.distance)
        ? { distance: a.distance, name: 'Signal ' + signalName(a.signal.id, 'Exit') + wireEnd }
        : stop && { distance: stop.distance, name: stop.kind + ' ' + signalName(stop.id, stop.kind) }
    const th = this.distanceToTH(dir, points)
    if (th - signalStandOff < limit.distance && (!first || th <= first.distance))
      return {
        ...limit,
        stop: 'TH · Shunting limit',
        contact: '',
        distance: Math.max(0, th - signalStandOff),
        axleStop: false,
      }
    if (first && first.distance - signalStandOff < limit.distance)
      return {
        ...limit,
        stop: first.name,
        contact: '',
        distance: Math.max(0, first.distance - signalStandOff),
        axleStop: false,
      }
    return limit
  }
  // Measure from the leading buffer and also look back over the full
  // consist. A short arc can lie entirely between two vehicle centres.
  speedLimit(readings = this.indications(), stop = this.limit(this.s.dir, readings).distance) {
    const { s, net } = this
    if (s.shunt) return { kmh: shuntSpeed, distance: 0, at: 'Shunt to ' + s.shunt.target }
    if (this.lineShunt)
      return {
        kmh: shuntSpeed,
        distance: 0,
        at: this.fullLineShunt ? 'Shunting line' : s.dir === this.lineShunt.dir ? 'Shunt to TH' : 'Return shunt',
      }
    if (!net.levers.length) return
    const slow = s.locks.find((l) => l.engine === s.activeEngine && l.slow)
    if (slow) return { kmh: turnoutSpeed, distance: 0, at: slow.id }
    const lead = this.unit(this.head.car)
    const buffer = size(lead) / 2
    const behind = this.train.reduce((sum, id) => sum + size(this.unit(id)), -buffer)
    const under = net.divergence(net.trace(lead, -s.dir as Side, s.points, true), behind)
    if (under) return { kmh: turnoutSpeed, distance: 0, at: net.leverId(under.rail) }
    const next = net.divergence(net.trace(lead, s.dir, s.points), stop + buffer)
    const distance = next ? Math.max(0, next.offset - buffer) : Infinity
    const entry = readings.find((a) => a.slow && a.clear && a.distance < stop && a.distance <= distance)
    if (entry)
      return { kmh: turnoutSpeed, distance: Math.max(0, entry.distance), at: signalName(entry.id, 'Entry') }
    if (next) return { kmh: turnoutSpeed, distance, at: net.leverId(next.rail) }
  }
  pointIssue(id: string, control: 'remote' | 'local' = 'remote') {
    id = this.net.leverId(id)
    if (this.net.links.includes(id)) return id + ' joins two track ends. No switch to throw.'
    if (control === 'remote' && this.net.localPoints.has(id))
      return id + ' · Local only. Walk to the lever and press E.'
    const s = this.s,
      p = get(this.map.switches, id)
    const by = this.routeLock(id)
    if (by)
      return (
        id +
        ' locked by ' +
        by +
        '.' +
        (by.startsWith('Shunt ') && this.stopped ? ' Clear the points or reverse behind the signal.' : '')
      )
    const locked = this.net.occupied(p, s.stock)
    if (locked) return locked.id + ' axles must clear ' + id + '.'
    return ''
  }
  // Check every lever before moving any. A locked blade must leave the
  // entire requested route unchanged, including a paired slip.
  throwPoints(ids: string[], control: 'remote' | 'local' = 'remote') {
    const s = this.s
    const change = new Set(ids.map((id) => this.net.leverId(id)))
    for (const id of change) {
      const issue = this.pointIssue(id, control)
      if (issue) return issue
    }
    if (!change.size) return ''
    s.locks = s.locks.filter((l) => !change.has(l.id))
    s.points = [
      ...s.points.filter((id) => !change.has(id)),
      ...[...change].filter((id) => !s.points.includes(id)),
    ]
    if (s.authority && this.nextSignal()?.signal.id !== s.authority) delete s.authority
    return ''
  }
  points(id: string, control: 'remote' | 'local' = 'remote') {
    id = this.net.leverId(id)
    return (
      this.throwPoints([id], control) || id + ' · ' + (this.s.points.includes(id) ? 'Diverging' : 'Straight')
    )
  }
  // A buffer may still cover a control when its vehicle centre is
  // already on a neighbouring arc.
  private straddles(p: Position, margin: number) {
    return this.s.stock.some(
      (u) => Math.abs(this.net.pathDistance(u, p, this.s.points)) < size(u) / 2 + margin,
    )
  }
  roadId(id: string) {
    return this.net.roads.find((r) => r.roads.includes(id))?.id
  }
  roadClear(id: string) {
    return this.s.closed.includes(id) && !roadOccupied(this.net.lanes, this.s.traffic, id)
  }
  get protectedRoads() {
    return this.s.closed.filter((id) => this.roadClear(id))
  }
  road(key: string, control: 'remote' | 'local' = 'remote') {
    const unit = this.net.roads.find((r) => r.roads.includes(key))
    if (!unit) return 'Unknown crossing.'
    const { id } = unit
    if (control === 'remote' && !unit.remote)
      return id + ' · Local only. Walk to either outside cabinet and press E.'
    const s = this.s
    if (s.closed.includes(id)) {
      const owner = this.passengers.crossingOwner(id)
      if (owner) return id + ' reserved for ' + owner
      if (s.shunt?.roads.includes(id)) return id + ' reserved for shunt to ' + s.shunt.target
      const busy = this.net.crossings.some((p) => p.id === id && this.straddles(p, 4.7))
      if (busy) return 'Clear the whole crossing first.'
      s.closed = s.closed.filter((a) => a !== id)
      return id + ' · Road open'
    }
    s.closed.push(id)
    return id + (this.roadClear(id) ? ' · Road held' : ' · Road held · Wait for traffic to clear')
  }
  gate(id: string) {
    if (this.free) return this.free
    const s = this.s,
      gate = get(this.map.gates ?? [], id)
    if (s.openGates.includes(id)) {
      const owner = this.passengers.owner('gates',id)
      if (owner) return id + ' reserved for ' + owner
      if (s.shunt?.gates.includes(id)) return id + ' reserved for shunt to ' + s.shunt.target
      if (this.straddles(gate, 0.95)) return 'Clear the gate first.'
      const t = get(this.map.tracks, gate.rail)
      if (
        [s.crew.flagman, s.crew.driver].some((w) => {
          if (!w) return false
          const p = local(t, { x: w.z, y: -w.x })
          return Math.abs(p.y - t.y) < 3.25 && Math.abs(p.x - gate.x) < 0.45
        })
      )
        return 'Step clear of the gate.'
      s.openGates = s.openGates.filter((g) => g !== id)
      return id + (gate.shed ? ' · Shed doors closed' : ' · Gate closed')
    }
    s.openGates.push(id)
    return id + (gate.shed ? ' · Shed doors open' : ' · Gate open')
  }
  held(cut: string[]) {
    return cut.find((id) => this.s.handbrakes.includes(id))
  }
  handbrake(id: string) {
    if (this.passengers.run(id)?.auto) return driverHint
    if (this.free) return this.free
    const cut = this.cut(id)
    if (this.s.handbrakes.includes(id)) {
      if (cut !== this.train && !this.held(cut.filter((a) => a !== id)))
        return 'Keep a handbrake on until coupled to the engine.'
      this.s.handbrakes = this.s.handbrakes.filter((h) => h !== id)
      return id + ' · Handbrake released'
    }
    this.s.handbrakes.push(id)
    return id + ' · Handbrake applied'
  }
  // Couplers never operate a handbrake. Check both resulting cuts, even
  // when the crew are splitting two parked groups away from the diesel.
  split(index: number, train = this.train) {
    if (this.free) return this.free
    if (
      (this.s.block && train === this.train) ||
      this.s.lineShunts?.some((p) => p.entered && train.includes(p.engine))
    )
      return 'Clear the line before uncoupling.'
    if (index <= 0 || index >= train.length) return 'Select a joint.'
    const a = train[index - 1],
      b = train[index]
    for (const part of [train.slice(0, index), train.slice(index)]) {
      if (part.includes(this.engine.id) || this.held(part)) continue
      const id = part.includes(b) ? b : a
      return 'Apply a handbrake on ' + id + ' first.'
    }
    delete this.s.authority
    delete this.s.shunt
    const engine = train.find((id) => powered(this.unit(id)))
    if (engine) {
      this.releaseLineShunt(engine)
      const rear = train.indexOf(engine) >= index
      const detached = rear ? train.slice(0, index) : train.slice(index)
      this.updateLocks(-detached.reduce((n, id) => n + size(this.unit(id)), 0), rear ? -1 : 1, engine)
    }
    this.s.cuts.push(train.splice(index))
    if (!this.train.includes(this.s.command.car))
      this.s.command = { car: this.engine.id, target: 'couple', id: '' }
    return 'Uncoupled ' + a + ' / ' + b
  }
  join(dir = this.s.dir, train = this.train): string {
    if (this.free) return this.free
    const s = this.s
    const { contact, distance, lead } = this.net.limit(
      s.stock,
      train,
      s.points,
      this.protectedRoads,
      dir,
      s.openGates,
    )
    if (!contact || distance > 0.02) return 'Bring the buffers into contact.'
    const other = this.cut(contact)
    const engines = [...train, ...other].filter((id) => powered(this.unit(id)))
    if (engines.some((id) => this.unit(id).kind === 'passenger'))
      return 'Keep passenger sets separate from other vehicles.'
    if (engines.length > 1) return 'Keep the two engines in separate consists.'
    if (s.lineShunts?.some((p) => p.entered && engines.includes(p.engine)))
      return 'Clear the line before coupling.'
    const near = dir === 1 ? train.at(-1)! : train[0]
    const far = this.facingEnd(lead, dir, contact)
    if (other.some((id) => powered(this.unit(id)))) return this.join(far, other)
    if (s.boards.some((b) => (b.car === near && b.end === dir) || (b.car === contact && b.end === far)))
      return 'Remove the tail board at this joint first.'
    delete s.authority
    delete s.shunt
    if (engines.length) this.releaseLineShunt(engines[0])
    if (distance > 0 && train === this.train) this.advanceTrain(dir * distance)
    // Keep the locomotive as the reference for forward. A detached cut
    // may have arrived via the other side of a return loop.
    if (far === dir) {
      other.reverse()
      for (const id of other) {
        const car = this.unit(id)
        if (car.reversed) delete car.reversed
        else car.reversed = true
        for (const b of s.boards) if (b.car === id) b.end = -b.end as Side
        if (s.half[id] !== undefined) s.half[id] = 1 - s.half[id]
        if (s.crew.perch?.id === id) {
          s.crew.perch.end = -s.crew.perch.end as Side
          s.side = -s.side as Side
        }
      }
    }
    if (engines.length) {
      const attached = train.includes(engines[0]) ? other : train
      this.updateLocks(
        attached.reduce((n, id) => n + size(this.unit(id)), 0),
        attached === other ? dir : (-dir as Side),
        engines[0],
      )
    }
    s.cuts = s.cuts.filter((c) => c !== other)
    if (dir === 1) train.push(...other)
    else train.unshift(...other)
    const held = this.held(train)
    return 'Coupled ' + contact + (held ? ' · Handbrake on ' + held : ' · Handbrake off')
  }
  fillLevel(car: Unit, hatch: number) {
    if (car.loaded && this.s.service?.car === car.id && this.s.service.action === 'unload')
      return 1 - clamp(this.s.service.time / transferTime, 0, 1)
    if (car.loaded || this.s.half[car.id] === hatch) return 1
    const a = this.s.service
    if (a?.car !== car.id || (a.hatch !== undefined && a.hatch !== hatch)) return 0
    return clamp((a.time - 1.5) / (transferTime - 3), 0, 1)
  }
  // Use the same target for the flag, the HUD and R. Either hatch may
  // come first. Once filled it cannot be selected again.
  private spot(c: Unit, distance: number) {
    if (c.kind !== 'hopper' || c.loaded) return { delta: distance, tolerance, hatch: undefined }
    const half = this.s.half[c.id]
    const hatch = half !== undefined ? 1 - half : distance > 0 ? 0 : distance < 0 ? 1 : this.s.dir > 0 ? 1 : 0
    return { delta: distance - hatchOffset(hatch), tolerance: HATCH_TOLERANCE, hatch }
  }
  inputs(site: string) {
    return this.production.inputs(site)
  }
  nextCall() {
    const r = this.passengers.run(this.engine.id)
    if (r) return callTimes(this.engine.timetable!,r, +(r.phase === 'ready')).site
    const goal = this.task.goals.find((g) => g.car === this.engine.id)
    return goal?.work[this.progress(goal).count]?.site
  }
  transfers() {
    const result = []
    const train = this.train
    const engine = this.engine
    const local = stationOf(this.map, engine.rail)
    for (const c of this.s.stock) {
      // A detached wagon can still be worked by the local crew. Never send
      // R to another station, another driver's cut or a remote platform.
      if (!train.includes(c.id) && (engine.kind === 'passenger' ||
          stationOf(this.map, c.rail) !== local || this.cut(c.id).some(id => powered(this.unit(id))))) continue
      for (const site of this.map.sites) {
        if (c.rail !== site.rail || Math.abs(c.x - site.x) > 10 || !serves(site, c.kind)) continue
        const action: Work['action'] = site.kind === 'platform' ? 'stop' : c.loaded ? 'unload' : 'load'
        const { delta, tolerance, hatch } = this.spot(c, (site.x - c.x) * trackDirection(c, 1))
        const op: Service = { car: c.id, site: site.id, action }
        if (hatch !== undefined) op.hatch = hatch
        let reason = ''
        if (site.kind === 'platform') {
          const next = this.nextCall()
          if (next && next !== site.id) reason = 'Next call · ' + next
        } else if (this.s.half[c.id] !== undefined && !this.s.halfSource[c.id] && site.kind !== 'grain')
          reason = 'Finish loading at the grain elevator.'
        else reason = this.production.reason(site, c, this.s.halfSource[c.id])
        const can = !reason
        result.push({ op, delta, can, reason, aligned: can && Math.abs(delta) <= tolerance })
      }
    }
    const a = this.s.command
    const priority = (op: Service) => 2 * +(a.target === 'site' && a.car === op.car && a.id === op.site) + +train.includes(op.car)
    return result.sort(
      (a, b) =>
        +b.aligned - +a.aligned ||
        +b.can - +a.can ||
        priority(b.op) - priority(a.op) ||
        Math.abs(a.delta) - Math.abs(b.delta),
    )
  }
  available() {
    return this.transfers()
      .filter((a) => a.aligned)
      .map((a) => a.op)
  }
  start(op?: Service) {
    if (this.free) return this.free
    const valid = this.available().find(
      (a) =>
        !op || (op.site === a.site && op.car === a.car && op.action === a.action && op.hatch === a.hatch),
    )
    if (!valid) {
      const near = this.transfers()[0]
      if (!near) return 'Align a compatible wagon with the loading marks.'
      if (!near.can) return near.op.car + ' · ' + near.reason
      if (near.op.action === 'stop') return 'Align the train centre within 1.25 m of the platform centre.'
      return near.op.hatch === undefined
        ? 'Align the wagon centre within 1.25 m.'
        : near.op.car + ' · Align hatch ' + (near.op.hatch + 1) + ' within ' + HATCH_TOLERANCE + ' m.'
    }
    const run = this.passengers.run(valid.car)
    if (run && valid.action === 'stop') this.passengers.open(run,this.now)
    this.s.service = { ...valid, time: 0 }
    return valid.car + ' · ' + valid.action + ' at ' + valid.site
  }
  progress(g: Goal) {
    let count = 0
    for (const op of this.s.history) {
      const want = g.work[count]
      if (want && op.car === g.car && op.action === want.action && op.site === want.site) count++
    }
    const c = this.unit(g.car),
      cut = this.cut(c.id)
    const grouped =
      !g.group ||
      (this.task.goals.filter((goal) => goal.group === g.group).every((goal) => cut.includes(goal.car)) &&
        cut.every((car) => this.task.goals.some((goal) => goal.group === g.group && goal.car === car)))
    const load = g.loaded === undefined || (g.loaded === c.loaded && this.s.half[c.id] === undefined)
    const detached = powered(c) || !cut.some((id) => powered(this.unit(id)))
    const place =
      (!g.rail || (g.rail === c.rail && this.net.parked(c))) &&
      (g.x === undefined || Math.abs(g.x - c.x) <= tolerance)
    return {
      count,
      grouped,
      detached,
      load,
      place,
      done: place && detached && load && grouped && count === g.work.length,
    }
  }
  get complete() {
    return (
      !!this.task.goals.length &&
      !this.free &&
      !this.s.block &&
      !this.s.lineShunts?.length &&
      !this.s.closed.length &&
      this.task.goals.every((g) => this.progress(g).done)
    )
  }
  // Driver intent is advisory. It has no effect on the physical route,
  // which cuts may be moved, the service history or the final checks.
  toward() {
    return towardFlag(bodyPose(this, this.engine), flagPosition(this))
  }
  guidance() {
    const current = this.advice(this.s.dir)
    // Keep the actual leading-end limit for the driver's route controls.
    // A stationary train can receive a move in the other direction.
    if (!this.s.v && !this.s.power && current.checkOpposite) {
      const other = this.advice(this.s.dir === 1 ? -1 : 1)
      if (!other.checkOpposite && (this.s.command.target !== 'couple' || other.ahead.contact))
        return { ...other, ahead: current.ahead, reason: other.reason || 'Reverse' }
    }
    return current
  }
  private advice(dir: Side) {
    const s = this.s,
      a = s.command,
      u = this.unit(a.car)
    const ahead = this.limit(dir)
    let checkOpposite = false
    let point: string | undefined
    let limit = ahead.distance,
      reason = ahead.stop
    let margin = tolerance,
      delta = Infinity,
      label = a.id
    if (a.target === 'couple') {
      delta = ahead.contact ? ahead.distance * dir : Infinity
      label = ahead.contact ? 'Couple · ' + ahead.contact : 'Buffer contact'
      if (!ahead.contact && (!ahead.stop || ahead.stop.startsWith('Buffers · '))) {
        checkOpposite = true
        reason = 'No wagon ahead'
        limit = 0
      }
    } else if (a.target === 'clear') {
      const tail = this.unit(dir === 1 ? this.train[0] : this.train.at(-1)!)
      delta = this.net.clearance(tail, a.id, dir, s.points)
      label = 'Clear ' + a.id
      if (!Number.isFinite(delta)) {
        reason = 'Check route'
        limit = 0
      }
    } else {
      const target: Position = a.target === 'site' ? get(this.map.sites, a.id) : { rail: a.id, x: a.x! }
      delta = this.net.pathDistance(u, target, s.points, dir)
      label = u.id + ' → ' + a.id + (a.target === 'track' ? ' · ' + a.x + ' m' : '')
      if (a.target === 'site' && u.kind === 'hopper' && outputOf(get(this.map.sites, a.id), u.kind)) {
        if (u.loaded)
          return {
            label: u.id + ' · Full',
            flag: 'stop' as const,
            delta: 0,
            distance: 0,
            blocked: false,
            point,
            checkOpposite: false,
            reason: 'Choose the next move',
            ahead,
          }
        const spot = this.spot(u, delta)
        margin = spot.tolerance
        delta = spot.delta
        label = u.id + ' · Hatch ' + (spot.hatch! + 1) + ' → ' + a.id
      }
      if (!Number.isFinite(delta)) {
        const change = this.net.nextChange(ahead.lead, target, dir, s.points)
        if (!change) {
          checkOpposite = true
          reason = 'Check route'
          limit = 0
        } else if (change.distance <= limit + 0.001) {
          point = change.id
          reason = 'Set ' + change.id + (change.diverging ? ' diverging' : ' straight')
          limit = Math.min(limit, change.distance)
        }
      }
    }
    const gap = Number.isFinite(delta) ? delta * dir : Infinity
    const blocked = gap > limit + 0.04
    const d = blocked ? limit : gap
    const speed = Math.abs(s.v)
    const n = this.train.length - 1
    const stop =
      (a.target === 'couple' && !blocked ? 0.015 : 0.36) +
      speed * 0.24 +
      stoppingDistance(speed, 1.65 / (1 + 0.28 * n), s.pressure, 1.35 + 0.43 * n)
    const slow = stop + 6 + speed * 1.3
    const spotted =
      !blocked && !speed && (a.target === 'site' || a.target === 'track') && Math.abs(d) <= margin
    const pace =
      spotted || d <= stop || s.service ? 'stop' : d <= slow ? 'slow' : d > stop + 48 ? 'fast' : 'normal'
    const flag = flagFor(pace, dir, this.toward())
    return {
      label,
      flag,
      delta,
      blocked,
      distance: d,
      point,
      checkOpposite: checkOpposite || gap < -margin,
      reason: blocked ? reason : gap < -margin ? 'Reverse' : '',
      ahead,
    }
  }
  throttle(by: number) {
    if (this.automatic) return driverHint
    if (by > 0) {
      const run = this.passengers.run()
      const reason = run && this.passengers.wait(run,this.now)
      if (reason) return reason
    }
    if (this.s.buffer) return 'Wait for the buffers to settle.'
    if (this.s.service) return 'Wait for the crew to finish.'
    if (by > 0) {
      if (this.s.crew.driver) return 'Board at the cab ladder first.'
      const held = this.held(this.train)
      if (held) return 'Release the handbrake on ' + held + '.'
      if (crewInPath(this)) return 'Move the flagman clear of the train.'
      this.s.brake = 0
    }
    this.s.power = clamp(this.s.power + by, 0, 5)
    return ''
  }
  brake(n = 1) {
    if (this.automatic) return
    this.s.brake = this.s.buffer ? 1 : clamp(n, 0, 1)
    this.s.power = 0
    if (this.s.crew.signal) this.s.crew.signal = 'stop'
    delete this.s.crew.signalDir
  }
  private lostSight(reason: string) {
    this.brake()
    this.s.crew.signal = 'stop'
    return 'Driver braking · ' + reason + '. Move into view or press U, then signal again.'
  }
  otherWindow() {
    if (this.s.crew.driver) return 'Board the diesel before changing windows.'
    const side = (this.s.crew.window = driverWindow(this) === 1 ? -1 : 1)
    const blocked = driverSight(this)
    if (blocked && (this.s.power || this.s.v)) return this.lostSight(blocked)
    return 'Driver at ' + (side === 1 ? 'upper' : 'lower') + ' side of plan · ' + (blocked || 'In sight')
  }
  signal(flag: Flag) {
    const s = this.s
    if (s.crew.active !== 'flagman') return 'Take the flag with T.'
    if (s.crew.driver) return 'Board at the cab ladder first.'
    const blocked = driverSight(this)
    if (blocked) return this.lostSight(blocked)
    if (flag === 'stop') this.brake()
    else {
      const direction = flagDirection(flag, this.toward())
      const reason = this.throttle(1)
      if (reason) return reason
      // Hold the command through the stop. Never flip a moving consist.
      if (direction !== s.dir) {
        delete s.authority
        delete s.shunt
        this.cancelUnusedShunt()
      }
      if (direction !== s.dir && s.v) this.brake()
      else s.dir = direction
      s.crew.signalDir = direction
    }
    s.crew.signal = flag
    return ''
  }
  private followFlag() {
    const s = this.s
    if (s.crew.active !== 'flagman' || s.crew.signal === 'stop' || !(s.v || s.power || s.crew.signal)) return
    const blocked = driverSight(this)
    if (blocked) {
      this.message = this.lostSight(blocked)
      return
    }
    // Use the ordinary controller and air brake. Slow is a walking
    // creep for spotting a hatch, with coasting between power pulses.
    if (!s.crew.signal) return
    const pace = signals[s.crew.signal].speed
    if (s.crew.signalDir) s.crew.signal = flagFor(pace, s.crew.signalDir, this.toward())
    if (s.crew.signalDir && s.crew.signalDir !== s.dir) {
      s.power = 0
      s.brake = 1
      if (!this.stopped) return
      delete s.shunt
      this.cancelUnusedShunt()
      s.dir = s.crew.signalDir
    }
    const slow = pace === 'slow',
      speed = Math.abs(s.v)
    const target = flagTarget[pace]
    s.brake = speed > target + 0.15 ? Math.min(1, (speed - target) * 0.72) : 0
    if (speed >= target) s.power = 0
    else if (speed < target - 0.045) s.power = slow ? 1 : target - speed < 0.2 ? 2 : 3
  }
  reverse() {
    if (this.free) return this.free
    delete this.s.authority
    delete this.s.shunt
    this.cancelUnusedShunt()
    this.s.dir = this.s.dir === 1 ? -1 : 1
    return ''
  }
  private facingEnd(lead: Unit, dir: Side, contact: string) {
    const touched = this.unit(contact)
    const approach = spanAt(this.net.trace(lead, dir, this.s.points), touched)!
    return -trackDirection(touched, approach.dir) as Side
  }
  private roll(d: number, at?: Position[]) {
    const s = this.s
    for (const [i, id] of this.train.entries()) {
      const car = this.unit(id)
      const start = at?.[i] ?? car
      const next = d ? this.net.offset(start, d, s.points) : start
      if (!next.reversed) delete car.reversed
      Object.assign(car, next)
    }
  }
  private compress(dt: number) {
    const { at, travel } = this.s.buffer!
    this.s.v = settleBuffers(this.s, dt)
    const offset = this.s.buffer?.offset ?? 0
    this.roll(offset, at)
    this.s.travel = travel + offset
  }
  private enterLine(id: string, dir: Side) {
    const end = get(this.map.signals!, id)
    const line = lineAt(this.map, end)!
    this.s.block = line.id
    if (samePort(end, fromPort(line)) !== (dir === 1)) this.s.blockReversed = true
    else delete this.s.blockReversed
  }
  advanceTrain(d: number, readings = this.indications()) {
    const s = this.s
    this.moveLocks(d, readings)
    this.roll(d)
    s.travel += d
    const permit = this.lineShunt
    if (s.block) {
      if (!this.occupies(get(this.map.curves!, s.block))) {
        if (permit) this.releaseLineShunt()
        delete s.block
        delete s.blockReversed
      }
    } else {
      const id = s.authority ?? permit?.signal
      if (id && this.occupies(lineAt(this.map, get(this.map.signals!, id))!)) {
        this.enterLine(id, s.dir)
        if (permit) permit.entered = true
        delete s.authority
      }
    }
  }
  tick(now = localTime()) {
    this.now = now
    const s = this.s
    if (s.finished) return
    s.elapsed += STEP
    for (const [i, lane] of this.net.lanes.entries())
      advanceRoad(lane, s.traffic[i], s.closed.includes(lane.unit.id), STEP)
    this.passengers.tick(now)
    if (this.automatic) return
    this.followFlag()
    const n = this.train.length - 1
    const rate = STEP / (s.pressure < s.brake ? 1.35 + 0.43 * n : 1.9 + 0.58 * n)
    s.pressure += clamp(s.brake - s.pressure, -rate, rate)
    if (s.buffer) {
      // Take up the stroke without advancing the leading buffer past
      // the standing cut or releasing its route locks.
      this.compress(STEP)
      return
    }
    if (s.service) {
      s.service.time += STEP
      if (s.service.time >= transferTime) {
        const { car, action, site, hatch } = s.service
        const c = this.unit(car), dock = get(this.map.sites, site)
        if (action !== 'stop' && s.half[car] === undefined) this.production.transfer(dock, c)
        if (hatch !== undefined && this.s.half[car] === undefined) {
          this.s.halfSource[car] = site
          this.s.half[car] = hatch
          this.message = car + ' · Hatch ' + (hatch + 1) + ' full · Align hatch ' + (2 - hatch)
        } else {
          // Pre-hatch saves in mid-transfer finish their original whole-car operation.
          delete this.s.half[car]
          delete this.s.halfSource[car]
          if (action === 'load') c.cargo = outputOf(dock, c.kind)
          if (action === 'unload') delete c.cargo
          c.loaded = action === 'load'
          const run = this.passengers.run(car)
          if (action === 'stop' && run) this.passengers.close(run)
          else s.history.push({ car, action, site })
          this.message =
            action === 'stop'
              ? 'Doors closed · ' + site
              : car + ' · ' + (action === 'load' ? 'Loaded' : 'Unloaded') + ' at ' + site
        }
        if (this.solo) {
          const goal = this.task.goals.find(
            (a) => this.train.includes(a.car) && this.progress(a).count < a.work.length,
          )
          s.command = goal
            ? { car: goal.car, target: 'site', id: goal.work[this.progress(goal).count].site }
            : { car: this.engine.id, target: 'couple', id: '' }
        }
        delete s.service
      }
      return
    }
    if (!s.v && !s.power) return
    const v = Math.abs(s.v)
    const traction =
      (this.solo && s.power >= 3 ? (s.power - 1) * 0.27 * Math.max(0, 1 - v / 22) : effort(s.power, v)) /
      (s.power === 1 ? 1 : 1 + 0.36 * n)
    const drag = rollingResistance(v) + (s.pressure * 1.65) / (1 + 0.28 * n)
    let speed = Math.max(0, v + (traction - drag) * STEP)
    const readings = this.indications()
    const limit = this.limit(s.dir, readings)
    const restriction = this.speedLimit(readings, limit.distance)
    if (restriction) {
      // Supervise the approach as well as the turnout. Follow a braking
      // curve to the permitted speed by the time the front buffer arrives.
      const remaining = Math.max(0, restriction.distance - speed * STEP)
      const cap = restriction.kmh / 3.6
      // If the station master changes the route inside the normal
      // braking distance, spread the extra braking over the remaining
      // approach instead of jumping to the new speed in a single tick.
      const late = restriction.distance > 0 ? (v * v - cap * cap) / (2 * restriction.distance) : 0
      const decel = Math.max(0.9 / (1 + 0.28 * n), late)
      speed = Math.min(speed, Math.sqrt(cap * cap + 2 * decel * remaining))
    }
    const travel = speed * STEP
    const d = Math.min(travel, limit.distance)
    if (d && crewInPath(this, d * s.dir)) {
      this.brake()
      s.v = 0
      this.message = 'Move the flagman clear of the train.'
      return
    }
    if (d) {
      const run = this.passengers.run()
      if (run?.phase === 'ready') depart(this.engine.timetable!,run,now)
      this.advanceTrain(d * s.dir, readings)
    }
    s.v = speed * s.dir
    if (speed && (limit.axleStop ? travel > limit.distance : travel >= limit.distance)) {
      const points = limit.contact
        ? Math.ceil(Math.max(0, speed * 3.6 - 3)) * 2
        : limit.stop.startsWith('Road ')
          ? 40
          : 30
      s.penalty += points
      this.message = limit.stop + (points ? ' · −' + points + ' points' : ' · Buffers together')
      if (limit.contact) {
        delete s.shunt
        s.buffer = {
          ...bufferStroke(s.v, 1 + 0.36 * n),
          other: limit.contact,
          otherEnd: this.facingEnd(limit.lead, s.dir, limit.contact),
          at: this.train.map((id) => {
            const { rail, x, reversed } = this.unit(id)
            return reversed ? { rail, x, reversed } : { rail, x }
          }),
          travel: s.travel,
        }
        this.compress((travel - d) / speed)
      } else s.v = 0
      this.brake()
    }
  }
}
