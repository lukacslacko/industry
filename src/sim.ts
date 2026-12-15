// Distance in metres along the route increases towards the works.
// The station routes share a common reversing neck up to J3.
export const ENGINE = 11.6,
  WAGON = 12.4,
  LINK = (ENGINE + WAGON) / 2
export const B17 = 40,
  DOCK = 106,
  TANKER = 50.5,
  CROSSING = 70,
  LIMIT = 15
export const SPOT = DOCK - LINK,
  TOLERANCE = 1.2
export const STEP = 1 / 60
export const ROAD_CLEAR = CROSSING + ENGINE / 2 + 5.5
export const RETURN_CLEAR = CROSSING - LINK - WAGON / 2 - 5.5
export const ASSEMBLY = TANKER - WAGON - LINK
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))
export const radius = (29.5 ** 2 + 9 ** 2) / 18
export const J3 = -22
function bend(start: number, offset: number) {
  const angle = Math.acos(1 - Math.abs(offset) / (2 * radius))
  return { start, offset, arc: angle * radius, length: 2 * radius * Math.sin(angle) }
}
const works = bend(0, -18)
const departure = bend(J3, 5.45)
export const curveEnd = works.arc * 2
// I1 lies beyond the warehouse. Its diverging road repeats the geometry
// of J in a local frame so the two sets of blades and crossings match.
export const I1 = 125,
  PUMP = 208,
  OIL_LOAD = 24
export const MILL = 151,
  ELECTRIC = 14.6,
  RECEIVING = 39,
  T3 = 16.2
export const junctionMid = J3 + departure.arc
export const farToe = J3 + departure.length
const throughOffset = departure.length - 2 * departure.arc
export type Route = boolean | 'three' | 'oil' | 'main'

/** One alignment for railheads, sleepers, axles and clearances. */
export function track(s: number, branch: Route = true, side = 0): { x: number; z: number; yaw: number } {
  if (branch === 'main') return { x: departure.offset + side, z: s + throughOffset, yaw: 0 }
  if (branch === 'oil' && s > I1) {
    const origin = track(I1)
    const p = track(s - I1, true, side)
    return { x: origin.x + p.x, z: origin.z + p.z, yaw: p.yaw }
  }
  let x = 0,
    z = s,
    yaw = 0
  const { start, offset, arc, length } = branch === 'three' ? departure : works
  const d = s - start
  if (branch && d > 0) {
    if (d >= 2 * arc) {
      x = offset
      z = start + length + d - 2 * arc
    } else {
      const second = d > arc
      const angle = (second ? 2 * arc - d : d) / radius
      const lateral = Math.sign(offset) * radius * (1 - Math.cos(angle))
      const along = radius * Math.sin(angle)
      x = second ? offset - lateral : lateral
      z = start + (second ? length - along : along)
      yaw = Math.sign(offset) * angle
    }
  }
  return { x: x + side * Math.cos(yaw), z: z - side * Math.sin(yaw), yaw }
}

export function vehiclePose(s: number, branch: Route, base: number) {
  const a = track(s - base, branch),
    b = track(s + base, branch)
  return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: Math.atan2(b.x - a.x, b.z - a.z) }
}

export const stepZ = 3.35
export const roadZ = track(CROSSING).z
// The works gate is set back from the road. The road may be released
// as soon as the train clears it, even if the gate still straddles the diesel.
export const GATE = CROSSING + 8.3
export const gateZ = track(GATE).z
export const GATE_CLEAR = GATE + 0.5 + ENGINE / 2
export const cabinetX = -14.68
export const cabinetZ = (pickup: boolean) => roadZ + (pickup ? 13.6 : -6.211)

export const SHED = -84,
  STAGE = 36,
  STANDING = 28
export type Job = 'delivery' | 'collection' | 'shed' | 'oil' | 'inbound' | 'outbound'
export type Flag = 'approach' | 'slow' | 'stop'
export type Phase =
  | 'arrival'
  | 'mill'
  | 'fetch'
  | 'stow'
  | 'dispatch'
  | 'departure'
  | 'line'
  | 'throw'
  | 'pump'
  | 'transfer'
  | 'cold'
  | 'stage'
  | 'shutdown'
  | 'request'
  | 'approach'
  | 'returnGate'
  | 'neck'
  | 'draw'
  | 'setting'
  | 'shove'
  | 'protect'
  | 'spot'
  | 'assemble'
  | 'withdraw'
  | 'done'
export type Sim = ReturnType<typeof initial>
export function initial(job: Job = 'delivery') {
  const pickup = job === 'collection' || job === 'outbound',
    incoming = job === 'inbound',
    cold = job === 'shed'
  return {
    job,
    s: incoming ? -49 : cold ? SHED : pickup ? 86.5 : 20,
    car: incoming ? 204 : cold ? STANDING : pickup ? DOCK : B17,
    tail: incoming ? 204 + WAGON : MILL,
    paired: incoming,
    tailBrake: job === 'outbound',
    electric: incoming ? 204 - (WAGON + ELECTRIC) / 2 : -173,
    millTime: 0,
    impacts: 0,
    worst: 0,
    penalty: 0,
    v: 0,
    dir: 1,
    power: 0,
    brake: 1,
    pressure: cold ? 0 : 1,
    battery: !cold,
    running: !cold,
    starter: 0,
    air: cold ? 0 : 1,
    parked: cold,
    signalling: false,
    flag: 'stop' as Flag,
    phase: (cold ? 'cold' : 'request') as Phase,
    coupled: false,
    joined: false,
    handbrake: true,
    elapsed: 0,
    timer: 0,
    heldRoad: false,
    worksGate: 0,
    shedDoors: 0,
    gateMotion: 0 as -1 | 0 | 1,
    door: 0,
    holds: 0,
    traffic: [-58, 28, -103],
  }
}
// Preserve older saves without moving a gate through an occupied train.
// Fresh shifts always start with both mechanisms shut.
export function restoreSim(job: Job, saved: Partial<Sim>): Sim {
  const s = { ...initial(job), ...saved }
  if (saved.shedDoors === undefined && servicing(s) && (s.phase !== 'cold' || s.battery)) s.shedDoors = 1
  if (saved.worksGate === undefined && onBranch(s)) {
    const overGate = ends(s).low < GATE + 0.5 && ends(s).high > GATE - 0.5
    if ((s.heldRoad && s.phase !== 'protect') || overGate) s.worksGate = 1
  }
  return s
}
export const oilJob = (s: Sim) => s.job === 'oil'
export const wagonCode = (s: Sim) => (oilJob(s) ? 'T21' : 'B17')
export const atPump = (s: Sim) => Math.abs(s.car - PUMP) <= TOLERANCE
export const toPump = (s: Sim) => oilJob(s) && ['pump', 'withdraw', 'transfer', 'done'].includes(s.phase)
export const atLocalPoints = (s: Sim) =>
  oilJob(s) && ['line', 'throw', 'pump', 'withdraw', 'transfer', 'done'].includes(s.phase)
// The depot connects, transfers a batch, then stows the hose. The timer
// is part of the saved job. Reloading cannot transfer the same batch twice.
export const TRANSFER_END = 18
export function transferState(s: Sim) {
  const time = !oilJob(s) ? 0 : s.phase === 'done' ? TRANSFER_END : s.phase === 'transfer' ? s.timer : 0
  return {
    time,
    hose: clamp(Math.min((time - 1.5) / 1.5, (16.5 - time) / 1.5), 0, 1),
    tonnes: OIL_LOAD * clamp((time - 3) / 12, 0, 1),
  }
}
export const servicing = (s: Sim) => s.job === 'shed'
export const freight = (s: Sim) => s.job === 'inbound' || s.job === 'outbound'
export const collecting = (s: Sim) => s.job === 'collection' || s.job === 'outbound'
export const electricMove = (s: Sim) => s.phase === 'arrival' || s.phase === 'departure'
export const onThree = (s: Sim) =>
  s.job === 'inbound'
    ? ['approach', 'draw', 'setting'].includes(s.phase)
    : collecting(s) && ['assemble', 'stow', 'withdraw', 'dispatch', 'departure', 'done'].includes(s.phase)
export const inspectJ3 = (s: Sim) => collecting(s) || (s.job === 'inbound' && !onBranch(s))
export const onBranch = (s: Sim) =>
  servicing(s)
    ? false
    : collecting(s)
      ? !onThree(s)
      : ['shove', 'protect', 'spot', 'mill', 'withdraw', 'done'].includes(s.phase) || atLocalPoints(s)
export const route = (s: Sim): Route => (toPump(s) ? 'oil' : onThree(s) ? 'three' : onBranch(s))
// Once placed, a wagon stays on its own road even when the diesel changes route.
export const carRoute = (s: Sim): Route =>
  electricMove(s) || (s.job === 'inbound' && s.phase === 'request') || (s.job === 'outbound' && s.phase === 'done')
    ? 'main'
    : route(s)
export const tailRoute = (s: Sim): Route => (s.paired ? carRoute(s) : true)
export const reach = (s: Sim) => (s.coupled ? LINK + WAGON / 2 + (s.paired ? WAGON : 0) : ENGINE / 2)
export const ends = (s: Sim) => ({ low: s.s - ENGINE / 2, high: s.s + reach(s) })
export const assembling = (s: Sim) => s.phase === 'assemble' || (s.phase === 'fetch' && !s.paired)
export const atMate = (s: Sim) => (s.phase === 'fetch' ? Math.abs(s.car + WAGON - s.tail) < 0.0001 : atTanker(s))
export const atMill = (s: Sim) => Math.abs(s.tail - MILL) <= 2.4
export const millWork = (s: Sim) => s.phase === 'mill' && atMill(s)
// Leave enough room for the longer electric to couple behind T3.
export const atStow = (s: Sim) =>
  ends(s).low - (ELECTRIC - ENGINE) >= T3 && ends(s).high <= roadZ - 5.5 - throughOffset
export const stopped = (s: Sim) => s.v === 0 && (s.brake >= 0.5 || s.parked) && !s.power
export const contact = (s: Sim) => Math.abs(s.s + LINK - s.car) < 0.0001
export const atTanker = (s: Sim) => Math.abs(s.car + WAGON - TANKER) < 0.0001
export const aligned = (s: Sim) => Math.abs(s.car - DOCK) <= TOLERANCE
export const canMove = (s: Sim) =>
  !s.gateMotion &&
  (!servicing(s) || s.shedDoors === 1) &&
  !s.parked &&
  s.running &&
  s.air >= 1 &&
  ![
    'arrival',
    'dispatch',
    'departure',
    'line',
    'throw',
    'transfer',
    'cold',
    'shutdown',
    'request',
    'returnGate',
    'neck',
    'setting',
    'protect',
    'done',
  ].includes(s.phase) &&
  !(s.coupled && (s.handbrake || s.joined || (s.paired && s.tailBrake)))
// Stopping windows are measured at the buffers. Only the door, crane and pump
// require accurate alignment with a particular piece of equipment.
export const atStage = (s: Sim) => s.car - WAGON / 2 >= 32 && ends(s).high <= roadZ - 5.5
export const atShed = (s: Sim) => ends(s).low >= SHED - 9.17 && ends(s).high <= SHED + 9.9
export const returningRoad = (s: Sim) => collecting(s) && s.phase === 'draw' && s.heldRoad
export const releaseRoad = (s: Sim) =>
  s.heldRoad &&
  (returningRoad(s)
    ? ends(s).high <= CROSSING - 5.5
    : s.phase === 'spot' && ends(s).low >= CROSSING + 5.5 && ends(s).high <= I1 - 1)
export const gateClear = (s: Sim) => ends(s).low >= GATE + 0.5
export const insideWorks = (s: Sim) => s.phase === 'spot' && !s.heldRoad && s.worksGate > 0
export type GateTask = 'openWorks' | 'closeWorks' | 'openShed' | 'closeShed'
export function gateTask(s: Sim): GateTask | null {
  if (s.gateMotion) return null
  if (servicing(s)) {
    if (s.phase === 'cold' && s.shedDoors === 0) return 'openShed'
    if (s.phase === 'shutdown' && s.parked && !s.battery && !s.running && atShed(s) && s.shedDoors === 1)
      return 'closeShed'
    return null
  }
  if (s.phase === 'protect' && railGreen(s) && s.worksGate === 0) return 'openWorks'
  if (s.worksGate === 1 && (returningRoad(s) ? releaseRoad(s) : insideWorks(s) && gateClear(s)))
    return 'closeWorks'
  return null
}
// Each stroke starts at the actual gate. The crossing cabinet and the
// diesel controls have no connection to either mechanism.
function moveGate(s: Sim) {
  const shed = servicing(s)
  const key = shed ? 'shedDoors' : 'worksGate'
  const motion = s.gateMotion
  s[key] = clamp(s[key] + (motion * STEP) / (shed ? 2.6 : 2.25), 0, 1)
  if (s[key] > 0 && s[key] < 1) return
  s.gateMotion = 0
  if (motion > 0) return
  if (shed) {
    s.phase = 'done'
    s.timer = 0
  } else if (oilJob(s)) s.phase = 'line'
  else if (s.job === 'inbound') s.phase = 'mill'
}
export const neckPoint = (s: Sim) => (collecting(s) || s.job === 'inbound' ? J3 : 0)
export const endClear = (s: Sim) => ends(s).high <= neckPoint(s) - 4 && ends(s).low >= -67
export const atCrossing = (s: Sim) => ends(s).low >= 0 && ends(s).high <= CROSSING - 5.5
const withdrawn = (s: Sim) =>
  oilJob(s)
    ? ends(s).high <= s.car - WAGON / 2 - 10
    : servicing(s)
      ? atShed(s)
      : collecting(s)
        ? endClear(s)
        : ends(s).high <= s.car - WAGON / 2 - 3

export function target(s: Sim) {
  switch (s.phase) {
    case 'stage':
      return STAGE
    case 'stow':
      return RECEIVING - LINK
    case 'request':
    case 'approach':
      return s.car - LINK
    case 'draw':
    case 'setting':
      if (returningRoad(s)) return CROSSING - 8 - reach(s)
      return Math.max(-59, neckPoint(s) - 10 - reach(s))
    case 'shove':
    case 'protect':
      return CROSSING - 13 - reach(s)
    case 'spot':
      return (s.heldRoad || s.worksGate > 0) && (oilJob(s) || s.paired) ? GATE_CLEAR + 4 : SPOT
    case 'assemble':
      return ASSEMBLY
    case 'fetch':
      return s.tail - WAGON - LINK
    case 'mill':
      return MILL - WAGON - LINK
    case 'pump':
      return PUMP - LINK
    case 'withdraw':
      return oilJob(s) ? PUMP - 27 : servicing(s) ? SHED : collecting(s) ? J3 - 13 : 87
    default:
      return s.s
  }
}
export function direction(s: Sim) {
  if (servicing(s) && s.phase === 'withdraw') return s.s < SHED ? 1 : -1
  if (['stage', 'stow', 'pump', 'spot', 'mill'].includes(s.phase)) return s.s > target(s) + TOLERANCE ? -1 : 1
  return ['draw', 'withdraw', 'neck', 'returnGate'].includes(s.phase) || (s.phase === 'protect' && collecting(s))
    ? -1
    : 1
}
export function inZone(s: Sim) {
  return (
    releaseRoad(s) ||
    (insideWorks(s) && gateClear(s)) ||
    (s.phase === 'stage' && atStage(s)) ||
    (s.phase === 'stow' && atStow(s)) ||
    (s.phase === 'draw' && !s.heldRoad && endClear(s)) ||
    (s.phase === 'shove' && atCrossing(s)) ||
    (s.phase === 'spot' && !s.heldRoad && aligned(s)) ||
    (s.phase === 'pump' && atPump(s)) ||
    millWork(s) ||
    (assembling(s) && atMate(s)) ||
    (s.phase === 'withdraw' && withdrawn(s))
  )
}
export function radio(s: Sim) {
  if (!stopped(s) || s.parked || !s.running || s.air < 1 || s.gateMotion || (servicing(s) && s.shedDoors < 1))
    return false
  if ((s.phase === 'request' && s.job === 'inbound') || s.phase === 'dispatch') {
    s.phase = s.phase === 'dispatch' ? 'departure' : 'arrival'
    s.timer = 0
  } else if (s.phase === 'request') s.phase = 'approach'
  else if (s.phase === 'neck' && railGreen(s) && s.worksGate === 1) s.phase = 'draw'
  else if (s.phase === 'draw' && !s.heldRoad && endClear(s)) {
    s.phase = 'setting'
    s.timer = 0
  } else return false
  return true
}
export function reverse(s: Sim) {
  if (!stopped(s) || !canMove(s)) return false
  s.dir *= -1
  return true
}
export function setPower(s: Sim, value: number) {
  if (!canMove(s)) return false
  s.power = clamp(Math.round(value), 0, 5)
  if (s.power) s.brake = 0
  return true
}
export function setBrake(s: Sim, value = 1) {
  s.brake = clamp(value, 0, 1)
  if (s.brake) s.power = 0
}

export function groundAction(s: Sim) {
  if (!stopped(s) || s.gateMotion) return false
  const task = gateTask(s)
  if (task) {
    s.gateMotion = task === 'openShed' || task === 'openWorks' ? 1 : -1
  } else if (releaseRoad(s)) {
    s.heldRoad = false
    s.timer = 0
  } else if (s.phase === 'line' && oilJob(s) && !s.heldRoad && s.car + WAGON / 2 < I1) {
    s.phase = 'throw'
    s.timer = 0
  } else if (s.phase === 'approach' && contact(s)) {
    if (!s.coupled) s.coupled = true
    else {
      s.handbrake = false
      s.phase = servicing(s) ? 'stage' : s.job === 'outbound' ? 'fetch' : collecting(s) ? 'returnGate' : 'draw'
    }
  } else if (millWork(s)) {
    if (!s.tailBrake) s.tailBrake = true
    else {
      s.paired = false
      s.phase = 'spot'
    }
  } else if (s.phase === 'fetch' && atMate(s)) {
    if (!s.paired) s.paired = true
    else {
      s.tailBrake = false
      s.phase = 'returnGate'
    }
  } else if ((s.phase === 'shove' && atCrossing(s)) || s.phase === 'returnGate') {
    s.phase = 'protect'
    s.timer = 0
    s.heldRoad = true
  } else if (
    (s.phase === 'stage' && atStage(s)) ||
    (s.phase === 'stow' && atStow(s)) ||
    (s.phase === 'spot' && aligned(s) && !oilJob(s) && !s.heldRoad && !s.worksGate) ||
    (s.phase === 'pump' && atPump(s)) ||
    (s.phase === 'assemble' && atTanker(s))
  ) {
    if (s.phase === 'assemble' && !s.joined) s.joined = true
    else if (!s.handbrake) s.handbrake = true
    else {
      s.coupled = false
      s.phase = 'withdraw'
    }
  } else return false
  return true
}
// Advisory only. The driver's throttle never reads the approach curve.
export function speedLimit(s: Sim) {
  const d = Math.abs(s.s - target(s))
  if (assembling(s) || s.phase === 'approach')
    return s.signalling && s.flag === 'slow' ? 2.5 : clamp(3 + (d - 6) * 0.61, 3, LIMIT)
  if (!canMove(s)) return 0
  if (s.phase === 'withdraw' && !collecting(s) && !servicing(s)) return 6
  return clamp(2.5 + (d - 4) * 0.55, 2.5, LIMIT)
}
export function brakingDistance(s: Sim) {
  const v = Math.abs(s.v)
  return v * (s.coupled ? 0.19 : 0.12) + (v * v) / (s.paired && s.coupled ? 2.08 : s.coupled ? 2.74 : 3.36)
}

// Local game controls. The parking brake holds independently of air pressure.
export function park(s: Sim) {
  if (
    s.gateMotion ||
    (servicing(s) && !s.shedDoors) ||
    !stopped(s) ||
    (s.parked && (!s.running || s.air < 1 || s.phase === 'shutdown')) ||
    s.signalling
  )
    return false
  setBrake(s)
  s.parked = !s.parked
  if (s.phase === 'cold' && !s.parked) s.phase = 'request'
  return true
}
export function ignition(s: Sim) {
  if (!s.parked || !stopped(s) || !servicing(s) || s.shedDoors !== 1 || s.gateMotion) return false
  if (s.phase === 'cold') {
    if (!s.battery) s.battery = true
    else if (!s.starter && !s.running) s.starter = 1.7
    else return false
  } else if (s.phase === 'shutdown' && s.battery) {
    if (s.running) s.running = false
    else {
      s.battery = false
      s.air = s.pressure = 0
    }
  } else return false
  return true
}

export function requestedFlag(s: Sim): Flag {
  const gap = target(s) - s.s
  return atMate(s) || (gap <= 0.35 && s.v > 0.15) ? 'stop' : gap <= 11 ? 'slow' : 'approach'
}
export function indication(s: Sim): Flag {
  return s.signalling ? s.flag : requestedFlag(s)
}
export function giveFlag(s: Sim, flag: Flag) {
  if (!s.signalling || !assembling(s) || (flag !== 'stop' && (atMate(s) || !canMove(s)))) return false
  if (flag === 'stop') setBrake(s)
  else {
    if (s.dir < 0 && !reverse(s)) return false
    if (!setPower(s, flag === 'slow' ? 1 : 4)) return false
  }
  s.flag = flag
  return true
}

// A through locomotive exchanges the entire local block. Positions on the
// straight main and crossover use the same chainage beyond the far toe.
export const mainHeld = (s: Sim) => s.phase === 'arrival' && track(s.tail + WAGON / 2, 'main').z > roadZ - 5.5
const vehicleLength = [10, 6, 5]
// Rail-facing lamps report the road only. Show red throughout the warning
// interval and until even the rear of the last vehicle is off the rails.
export function railGreen(s: Sim, main = false) {
  if (!(main ? mainHeld(s) : s.heldRoad) || s.timer < 2.8) return false
  return s.traffic.every((x, i) => Math.abs(x - (main ? 5.45 : -18)) > 4.8 + vehicleLength[i] / 2)
}
const freightGap = (WAGON + ELECTRIC) / 2
export function freightLinked(s: Sim) {
  return (
    (s.job === 'inbound' && (s.phase === 'request' || (s.phase === 'arrival' && s.timer < 21))) ||
    (s.phase === 'departure' && s.timer >= 21) ||
    (s.job === 'outbound' && s.phase === 'done')
  )
}
function exchange(s: Sim) {
  const inbound = s.phase === 'arrival'
  const stop = (inbound ? RECEIVING : s.car) - freightGap
  // Smooth brake-in, coupling dwell, then accelerate out of the scene.
  if (s.timer < 19) {
    const from = inbound ? 204 - freightGap : -173
    const t = s.timer / 19
    s.electric = stop + (from - stop) * (1 - t) ** 2
  } else if (s.timer <= 23) s.electric = stop
  else s.electric -= Math.min(16, (s.timer - 23) * 1.6) * STEP
  if (!inbound && s.timer >= 22) s.handbrake = false
  if (inbound ? s.timer <= 23 : s.timer > 23) {
    s.car = s.electric + freightGap
    s.tail = s.car + WAGON
  }
  if (s.timer > 23 && s.electric < -200) {
    s.phase = inbound ? 'approach' : 'done'
    s.timer = 0
  }
}

function bounds(s: Sim) {
  const behind = ENGINE / 2
  const neck = -67 + behind
  const road = CROSSING - 5.5 - reach(s)
  const stationRoad = roadZ - 5.5 - reach(s) - (onThree(s) ? throughOffset : 0)
  const shedEnd = SHED - 9.17 + behind
  const inside = s.worksGate === 1 || s.gateMotion ? ROAD_CLEAR : GATE_CLEAR
  const millEnd = I1 + 42 - 0.4 - reach(s)
  const gap = s.car - LINK
  switch (s.phase) {
    case 'approach':
      return [servicing(s) ? shedEnd : collecting(s) ? inside : onThree(s) ? neck : 8.32 + behind, gap]
    case 'draw':
      return [
        neck,
        collecting(s) ? (s.heldRoad && s.worksGate === 1 && !s.gateMotion ? millEnd : road) : stationRoad,
      ]
    case 'shove':
      return [neck, road]
    case 'spot':
      return [
        s.heldRoad ? neck : inside,
        s.job === 'inbound' && !s.paired ? s.tail - WAGON - LINK : I1 - 1 - reach(s),
      ]
    case 'stage':
      return [8.32 + behind, stationRoad]
    case 'stow':
      return [neck, stationRoad]
    case 'mill':
      return [inside, millEnd]
    case 'assemble':
      return [neck, ASSEMBLY]
    case 'fetch':
      return [inside, target(s)]
    case 'pump':
      return [inside, PUMP + 14.6 - reach(s)]
    case 'withdraw':
      return [servicing(s) ? shedEnd : collecting(s) ? neck : oilJob(s) ? I1 + behind : inside, gap]
    default:
      return [s.s, s.s]
  }
}

function impact(s: Sim, speed: number, contact: boolean) {
  const kmh = Math.abs(speed) * 3.6
  if (!contact) s.holds++
  if (kmh <= 3) return
  s.impacts++
  s.worst = Math.max(s.worst, kmh)
  s.penalty += Math.ceil((kmh - 3) * 2)
}

export function tick(s: Sim) {
  if (s.phase !== 'done' && s.phase !== 'request') s.elapsed += STEP
  s.timer += STEP
  const speeds = [7.2, -8.5, 7.2]
  for (let i = 0; i < 3; i++) {
    const speed = speeds[i],
      x = s.traffic[i]
    const front = (x - (mainHeld(s) ? 5.45 : -18)) * Math.sign(speed) + vehicleLength[i] / 2
    const queued = i !== 1 && s.traffic[i === 0 ? 2 : 0] - x > 0 && s.traffic[i === 0 ? 2 : 0] - x < 10
    if (queued || ((s.heldRoad || mainHeld(s)) && front < -5.8 && front > -7)) continue
    const next = x + STEP * speed
    s.traffic[i] = next > 96 ? -102 : next < -104 ? 89 : next
  }
  if (s.phase === 'done') return
  if (electricMove(s)) {
    exchange(s)
    return
  }
  if (s.job === 'inbound' && !s.paired && !s.heldRoad) s.millTime = Math.min(15, s.millTime + STEP)
  if (s.gateMotion) moveGate(s)

  const pickup = collecting(s)
  if (s.phase === 'throw' && s.timer >= 1.6) s.phase = 'pump'
  if (s.phase === 'transfer') {
    if (s.timer >= TRANSFER_END) {
      s.phase = 'done'
      s.timer = 0
    }
    return
  }
  if (s.phase === 'setting' && s.timer >= 2.2)
    s.phase = s.job === 'outbound' ? 'stow' : pickup ? 'assemble' : 'shove'
  if (s.phase === 'protect' && railGreen(s) && s.worksGate === 1) s.phase = pickup ? 'neck' : 'spot'
  if (s.starter > 0) {
    s.starter = Math.max(0, s.starter - STEP)
    if (!s.starter) s.running = true
  }
  if (s.running && s.air < 1) s.air = Math.min(1, s.air + STEP / 5)

  if (s.phase === 'withdraw') {
    if (s.job === 'delivery' || s.job === 'inbound') s.door = Math.min(1, s.door + STEP * 0.46)
    if (withdrawn(s) && stopped(s)) {
      s.phase = oilJob(s) ? 'transfer' : servicing(s) ? 'shutdown' : s.job === 'outbound' ? 'dispatch' : 'done'
      s.timer = 0
      return
    }
  }
  // In flagman mode only, the other driver works the throttle and brake.
  if (s.signalling && s.flag !== 'stop' && assembling(s)) {
    const want = s.flag === 'slow' ? 2.35 : 12
    if (s.v * 3.6 > want + 0.13) setBrake(s, s.flag === 'slow' ? 0.78 : 0.25)
    else if (s.v * 3.6 < want - 0.09) setPower(s, s.flag === 'slow' ? 1 : 4)
    else {
      s.power = 0
      setBrake(s, 0)
    }
  }
  s.pressure += (s.brake * s.air - s.pressure) * (s.coupled ? 0.095 : 0.14)
  const loaded = s.coupled && s.paired
  const speed = Math.abs(s.v)
  // Notch one is a low-speed gear. Higher notches add tractive effort
  // against rolling and quadratic resistance, independent of route and HUD.
  const effort = s.power === 1 ? 0.165 / (1 + speed * 2.1) : 0.31 * (s.power - 1)
  const traction = canMove(s) && s.power ? effort * (s.power === 1 ? 1 : loaded ? 0.53 : s.coupled ? 0.71 : 1) : 0
  const drag =
    0.049 + 0.009 * speed + 0.008 * speed * speed + s.pressure * (loaded ? 1.02 : s.coupled ? 1.34 : 1.65)
  const next = Math.max(0, speed + (traction - drag) * STEP)
  s.v = next === 0 ? 0 : next * s.dir
  s.s += s.v * STEP

  const [lo, hi] = bounds(s)
  if (s.s < lo - 1e-8 || s.s > hi + 1e-8) {
    const coupling = s.dir === 1 && (s.phase === 'approach' || assembling(s) || s.phase === 'withdraw')
    impact(s, s.v, coupling)
    s.s = clamp(s.s, lo, hi)
    s.v = 0
    setBrake(s)
  }
  if (s.coupled) s.car = s.s + LINK
  if (s.paired) s.tail = s.car + WAGON
  if (s.signalling && atMate(s)) s.flag = 'stop'
}
