import { mainX } from './gauge'
import { heads } from './signals'
import {
  collecting,
  reach,
  ends,
  ENGINE,
  WAGON,
  LINK,
  B17,
  DOCK,
  TANKER,
  CROSSING,
  LIMIT,
  SPOT,
  TOLERANCE,
  STEP,
  ROAD_CLEAR,
  ASSEMBLY,
  clamp,
  J3,
  I1,
  I2,
  HOPPER,
  STORAGE_END,
  SILO,
  GRAIN_END,
  PUMP,
  OIL_LOAD,
  MILL,
  ELECTRIC,
  RECEIVING,
  WORKS_HEAD,
  T3,
  Route,
  track,
  roadZ,
  GATE,
  GATE_CLEAR,
  SHED,
  STAGE,
  STANDING,
  throughOffset,
} from './track'
export * from './track'

export type Job = 'delivery' | 'collection' | 'shed' | 'oil' | 'inbound' | 'outbound' | 'grain'
export type Flag = 'approach' | 'slow' | 'stop'
export type Phase =
  | 'arrival'
  | 'mill'
  | 'fetch'
  | 'stow'
  | 'dispatch'
  | 'departure'
  | 'clearI2'
  | 'hatch'
  | 'filling'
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
    bays: 0,
    s: job === 'grain' ? 140 : incoming ? -49 : cold ? SHED : pickup ? 86.5 : 28,
    car: job === 'grain' ? HOPPER : incoming ? 204 : cold ? STANDING : pickup ? DOCK : B17,
    tail: incoming ? 204 + WAGON : MILL,
    paired: incoming,
    tailBrake: job === 'outbound',
    electric: incoming ? 204 - (WAGON + ELECTRIC) / 2 : -173,
    millTime: 0,
    violations: 0,
    incident: '',
    overrun: null as { direction: number; limit: number; space: number } | null,
    exchangeDone: false,
    electricCoupled: incoming,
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
    flagControl: false,
    flag: 'stop' as Flag,
    phase: (cold ? 'cold' : 'request') as Phase,
    coupled: false,
    joined: false,
    handbrake: !incoming,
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
  if (saved.electricCoupled === undefined && freight(s)) {
    s.exchangeDone = electricMove(s) && s.timer >= 21
    s.electricCoupled =
      s.job === 'inbound'
        ? s.phase === 'request' || (s.phase === 'arrival' && !s.exchangeDone)
        : s.phase === 'done' || s.exchangeDone
    if (electricMove(s) || (s.job === 'inbound' && s.phase === 'request')) s.handbrake = !s.electricCoupled
  }
  if (saved.shedDoors === undefined && servicing(s) && (s.phase !== 'cold' || s.battery)) s.shedDoors = 1
  if (saved.worksGate === undefined && onBranch(s)) {
    const overGate = ends(s).low < GATE + 0.5 && ends(s).high > GATE - 0.5
    if ((s.heldRoad && s.phase !== 'protect') || overGate) s.worksGate = 1
  }
  return s
}
export const oilJob = (s: Sim) => s.job === 'oil'
export const grainJob = (s: Sim) => s.job === 'grain'
export const electricPickup = (s: Sim) => s.job === 'outbound' || grainJob(s)
export const grainLined = (s: Sim) => grainJob(s) && (s.phase === 'hatch' || s.phase === 'filling' || s.bays === 2)
export const clearI2 = (s: Sim) => ends(s).high <= I2 - 4
export const HATCH_OFFSET = 2.75,
  HATCH_TOLERANCE = 0.55,
  BAY_LOAD = 16,
  FILL_TIME = 11
export const hatchOffset = (bay: number) => (bay === 0 ? HATCH_OFFSET : -HATCH_OFFSET)
export const atHatch = (s: Sim) => Math.abs(s.car + hatchOffset(s.bays) - SILO) <= HATCH_TOLERANCE
// The fixed head lowers only after the selected lid opens. Keep the
// final two seconds free of flow so the spout can lift before departure.
export function grainState(s: Sim) {
  const t = s.phase === 'filling' ? s.timer : 0
  const part = (a: number, b: number) => clamp(Math.min(t - a, FILL_TIME - a - t) / b, 0, 1)
  return {
    lid: part(0, 1),
    spout: part(1, 1),
    flow: t >= 2 && t < FILL_TIME - 2,
    tonnes: BAY_LOAD * (s.bays + clamp((t - 2) / (FILL_TIME - 4), 0, 1)),
  }
}
export const wagonCode = (s: Sim) => (grainJob(s) ? 'H43' : oilJob(s) ? 'T21' : 'B17')
export const atPump = (s: Sim) => Math.abs(s.car - PUMP) <= TOLERANCE
export const toPump = (s: Sim) => oilJob(s) && ['pump', 'withdraw', 'transfer', 'done'].includes(s.phase)
export const atLocalPoints = (s: Sim) =>
  (grainJob(s) && !onThree(s) && s.s > 115) ||
  (oilJob(s) && ['line', 'throw', 'pump', 'withdraw', 'transfer', 'done'].includes(s.phase))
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
export const route = (s: Sim): Route =>
  grainLined(s) && onBranch(s) ? 'grain' : toPump(s) ? 'oil' : onThree(s) ? 'three' : onBranch(s)
// Once placed, a wagon stays on its own road even when the diesel changes route.
export const carRoute = (s: Sim): Route =>
  electricMove(s) || (s.job === 'inbound' && s.phase === 'request') || (electricPickup(s) && s.phase === 'done')
    ? 'main'
    : route(s)
export const tailRoute = (s: Sim): Route => (s.paired ? carRoute(s) : true)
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
  (s.phase !== 'request' || servicing(s)) &&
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
    'filling',
    'transfer',
    'cold',
    'shutdown',
    'setting',
    'done',
  ].includes(s.phase) &&
  !(s.coupled && (s.handbrake || s.joined || (s.paired && s.tailBrake)))
// Stopping windows are measured at the buffers. Only the hatches, door, crane and pump
// require accurate alignment with a particular piece of equipment.
export const atStage = (s: Sim) => s.car - WAGON / 2 >= 32 && ends(s).high <= roadZ - 5.5
export const atShed = (s: Sim) => ends(s).low >= SHED - 9.17 && ends(s).high <= SHED + 9.9
export const returningRoad = (s: Sim) => collecting(s) && (s.phase === 'draw' || s.phase === 'neck') && s.heldRoad
export const releaseRoad = (s: Sim) =>
  s.heldRoad &&
  (returningRoad(s)
    ? ends(s).high <= CROSSING - 5.5
    : s.phase === 'spot' && ends(s).low >= CROSSING + 5.5 && ends(s).high <= I1 - 1)
export const gateClear = (s: Sim) => ends(s).low >= GATE + 0.5
export const insideWorks = (s: Sim) => s.phase === 'spot' && !s.heldRoad && s.worksGate > 0
export type GateTask = 'openWorks' | 'closeWorks' | 'openShed' | 'closeShed'
export function gateTask(s: Sim, atWheel = false): GateTask | null {
  if (s.gateMotion) return null
  if (servicing(s)) {
    if (s.phase === 'cold' && s.shedDoors === 0) return 'openShed'
    if (s.phase === 'shutdown' && s.parked && !s.battery && !s.running && atShed(s) && s.shedDoors === 1)
      return 'closeShed'
    return null
  }
  // Leaving the works, the near handwheel is accessible without
  // crossing the road. Either fitting can be worked first.
  if (atWheel && s.phase === 'returnGate' && gateClear(s) && s.worksGate === 0) return 'openWorks'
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
    case 'clearI2':
      return I2 - 7 - reach(s)
    case 'hatch':
    case 'filling':
      return SILO - hatchOffset(s.bays) - LINK
    case 'stage':
      return STAGE
    case 'stow':
      return RECEIVING - LINK
    case 'request':
    case 'approach':
      return s.car - LINK
    case 'returnGate':
      return GATE_CLEAR + 3
    case 'neck':
    case 'draw':
    case 'setting':
      if (returningRoad(s)) {
        // A two-wagon cut has only 2.1 m between clearing the road
        // and reaching W. Keep the suggested stop inside that window.
        const clear = CROSSING - 8 - reach(s)
        return s.phase === 'neck' ? Math.max(clear, WORKS_HEAD + ENGINE / 2 + 1) : clear
      }
      return Math.max(-59, neckPoint(s) - 10 - reach(s))
    case 'protect':
      if (collecting(s)) return GATE_CLEAR + 3
      return CROSSING - 13 - reach(s)
    case 'shove':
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
  if (s.phase === 'clearI2') return -1
  if (s.phase === 'hatch') return s.s > target(s) + HATCH_TOLERANCE ? -1 : 1
  if (servicing(s) && s.phase === 'withdraw') return s.s < SHED ? 1 : -1
  if (['stage', 'stow', 'pump', 'spot', 'mill'].includes(s.phase)) return s.s > target(s) + TOLERANCE ? -1 : 1
  return ['draw', 'withdraw', 'neck', 'returnGate'].includes(s.phase) || (s.phase === 'protect' && collecting(s))
    ? -1
    : 1
}
export function inZone(s: Sim) {
  return (
    (s.phase === 'clearI2' && clearI2(s)) ||
    (s.phase === 'hatch' && atHatch(s)) ||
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
  if (s.overrun) return false
  if (s.phase === 'hatch' && atHatch(s)) {
    s.phase = 'filling'
    s.timer = 0
    setBrake(s)
  } else if ((s.phase === 'request' && s.job === 'inbound') || s.phase === 'dispatch') {
    s.phase = s.phase === 'dispatch' ? 'departure' : 'arrival'
    s.timer = 0
  } else if (s.phase === 'request') s.phase = 'approach'
  else if (
    s.phase === 'neck' &&
    ((railGreen(s) && s.worksGate === 1) || (!s.heldRoad && !s.worksGate && ends(s).high <= CROSSING - 5.5))
  )
    s.phase = 'draw'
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
  if (!canMove(s) || (value > 0 && s.overrun?.direction === s.dir)) return false
  s.power = clamp(Math.round(value), 0, 5)
  if (s.power) s.brake = 0
  return true
}
export function setBrake(s: Sim, value = 1) {
  s.brake = s.overrun?.direction === s.dir ? 1 : clamp(value, 0, 1)
  if (s.brake) s.power = 0
}

export function groundAction(s: Sim, atWheel = false) {
  if (!stopped(s) || s.gateMotion || s.overrun) return false
  const task = gateTask(s, atWheel)
  const exchangeTask = handover(s)
  if (exchangeTask) {
    if (exchangeTask === 'secure') s.handbrake = true
    if (exchangeTask === 'split') s.electricCoupled = false
    if (exchangeTask === 'couple') s.electricCoupled = true
    if (exchangeTask === 'release') s.handbrake = false
    if (exchangeTask === 'release' || exchangeTask === 'split') {
      s.exchangeDone = true
      s.timer = 21
    }
  } else if (task) {
    s.gateMotion = task === 'openShed' || task === 'openWorks' ? 1 : -1
  } else if (releaseRoad(s)) {
    s.heldRoad = false
    s.timer = 0
  } else if (
    (s.phase === 'clearI2' && clearI2(s)) ||
    (s.phase === 'line' && oilJob(s) && !s.heldRoad && s.car + WAGON / 2 < I1)
  ) {
    s.phase = 'throw'
    s.timer = 0
  } else if (s.phase === 'approach' && contact(s)) {
    if (!s.coupled) s.coupled = true
    else {
      s.handbrake = false
      s.phase = grainJob(s)
        ? 'clearI2'
        : servicing(s)
          ? 'stage'
          : s.job === 'outbound'
            ? 'fetch'
            : collecting(s)
              ? 'returnGate'
              : 'draw'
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
  return (
    v * (s.coupled ? 0.19 : 0.12) +
    (v * v) / ((s.paired || s.bays > 0) && s.coupled ? 2.08 : s.coupled ? 2.74 : 3.36)
  )
}

// Local game controls. The parking brake holds independently of air pressure.
export function park(s: Sim) {
  if (
    s.gateMotion ||
    (servicing(s) && !s.shedDoors) ||
    !stopped(s) ||
    (s.parked && (!s.running || s.air < 1 || s.phase === 'shutdown'))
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

// The far step is the reference for clearance. At a loading point the
// signaller watches the working part of that particular wagon instead.
export function sighting(s: Sim) {
  if (s.overrun || (s.joined && s.coupled)) return null
  if (s.phase === 'approach' && !s.coupled) return { name: wagonCode(s), gap: target(s) - s.s }
  if (s.phase === 'withdraw' && !s.coupled)
    return {
      name: servicing(s) ? 'Shed' : collecting(s) ? 'J3' : oilJob(s) ? 'L' : 'W',
      gap: withdrawn(s) ? 0 : Math.abs(target(s) - s.s),
    }
  if (!s.coupled) return null
  const rear = ends(s).high
  if (assembling(s)) return { name: s.phase === 'fetch' ? 'G32' : 'T21', gap: target(s) - s.s }
  if (s.phase === 'clearI2') return { name: 'I2', gap: Math.max(0, rear - I2 + 4) }
  if (s.phase === 'hatch')
    return { name: 'M · ' + (s.bays + 1), gap: Math.max(0, Math.abs(s.s - target(s)) - HATCH_TOLERANCE) }
  if (s.phase === 'mill') return { name: 'G32 · F', gap: Math.max(0, Math.abs(s.tail - MILL) - 2.4) }
  if (s.phase === 'pump') return { name: 'T21 · L', gap: Math.max(0, Math.abs(s.car - PUMP) - TOLERANCE) }
  if (returningRoad(s)) return { name: 'Road', gap: Math.max(0, rear - CROSSING + 5.5) }
  if (s.phase === 'draw')
    return { name: neckPoint(s) === J3 ? 'J3' : 'J', gap: Math.max(0, rear - neckPoint(s) + 4) }
  if (s.phase === 'shove') return { name: 'Road', gap: Math.max(0, target(s) - s.s) }
  if (s.phase === 'spot') {
    if (s.paired || oilJob(s)) return { name: 'Gate', gap: Math.max(0, GATE_CLEAR - s.s) }
    return { name: 'B17 · W', gap: Math.max(0, Math.abs(s.car - DOCK) - TOLERANCE) }
  }
  if (s.phase === 'stow') return { name: 'Track 3', gap: atStow(s) ? 0 : Math.abs(target(s) - s.s) }
  if (s.phase === 'stage') return { name: 'Track 2', gap: atStage(s) ? 0 : Math.abs(target(s) - s.s) }
  return null
}
export function requestedFlag(s: Sim): Flag {
  if (!assembling(s)) {
    const mark = sighting(s)
    if (!mark || mark.gap <= 1e-6) return 'stop'
    return mark.gap <= 11 + brakingDistance(s) ? 'slow' : 'approach'
  }
  const gap = target(s) - s.s
  return atMate(s) || (gap <= 0.35 && s.v > 0.15) ? 'stop' : gap <= 11 ? 'slow' : 'approach'
}
export function indication(s: Sim): Flag {
  return s.signalling ? s.flag : requestedFlag(s)
}
export function giveFlag(s: Sim, flag: Flag) {
  if (
    !s.signalling ||
    (flag !== 'stop' &&
      (!canMove(s) || (assembling(s) && atMate(s)) || (s.phase === 'approach' && contact(s)) || !!s.overrun))
  )
    return false
  if (flag === 'stop') setBrake(s)
  else {
    if (assembling(s) && s.dir < 0 && !reverse(s)) return false
    if (!setPower(s, flag === 'slow' ? 1 : 4)) return false
  }
  s.flagControl = true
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
  return s.traffic.every((x, i) => Math.abs(x - (main ? mainX : -18)) > 4.8 + vehicleLength[i] / 2)
}
const freightGap = (WAGON + ELECTRIC) / 2
export const freightLinked = (s: Sim) => s.electricCoupled
// Once the buffers meet the shunt waits indefinitely. Only the two
// work actions at the near end can release the electric locomotive.
export function handover(s: Sim) {
  if (!electricMove(s) || s.timer < 19 || s.exchangeDone) return null
  if (s.phase === 'arrival') return s.handbrake ? 'split' : 'secure'
  return s.electricCoupled ? 'release' : 'couple'
}
function exchange(s: Sim) {
  const inbound = s.phase === 'arrival'
  const stop = (inbound ? RECEIVING : s.car) - freightGap
  if (handover(s)) s.timer = 19
  if (s.timer < 19) {
    const from = inbound ? 204 - freightGap : -173
    const t = s.timer / 19
    s.electric = stop + (from - stop) * (1 - t) ** 2
  } else if (s.timer <= 23) s.electric = stop
  else s.electric -= Math.min(16, (s.timer - 23) * 1.6) * STEP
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
  const neck = -68 + behind
  const road = CROSSING - 5.5 - reach(s) + 1
  const stationRoad = roadZ - 5.5 + 1 - reach(s) - (onThree(s) ? throughOffset : 0)
  const shedEnd = SHED - 9.17 + behind
  const inside = s.worksGate === 1 || s.gateMotion ? ROAD_CLEAR - 1 : GATE_CLEAR
  const millEnd = (grainLined(s) ? GRAIN_END : STORAGE_END) - 0.4 - reach(s)
  const gap = s.car - LINK
  switch (s.phase) {
    case 'request':
      return servicing(s) ? [shedEnd, gap] : [s.s, s.s]
    case 'returnGate':
      return [inside, millEnd]
    case 'neck':
      return [neck, millEnd]
    case 'protect':
      return collecting(s) ? [inside, millEnd] : [neck, GATE - 0.5 - reach(s)]
    case 'approach':
      return [servicing(s) ? shedEnd : collecting(s) ? inside : neck, gap]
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
    case 'stow':
      return [neck, stationRoad]
    case 'clearI2':
    case 'hatch':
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

// Check the buffer that actually crosses a limit against the aspect visible
// *before* the move. A cleared head returns to red behind the leading end.
// The emergency application follows the offence. Reverse clear to reset it.
function infringement(s: Sim, next: number) {
  const sign = s.dir
  const prev = sign > 0 ? ends(s).high : ends(s).low
  const crosses = (at: number) => sign * (at - prev) >= -1e-8 && sign * (next - s.s + prev - at) > 1e-8
  const branch = onBranch(s) ? true : route(s)
  for (const h of heads) {
    if (h.direction !== sign || !crosses(h.at)) continue
    // All routes share the neck. Only track 2 and the works share J.
    if (h.at > 0 && branch !== h.route) continue
    if (h.code === 'J' && branch === 'three') continue
    if (!h.clear(s)) return { at: h.at, reason: 'Passed ' + h.code + ' at red', points: 30, space: 3.5 }
  }
  const industrial = onBranch(s)
  const crossing = industrial ? CROSSING : roadZ - (onThree(s) ? throughOffset : 0)
  const limit = crossing - sign * 5.5
  if (crosses(limit) && (!industrial || !railGreen(s)))
    return { at: limit, reason: 'Entered an unprotected crossing', points: 40, space: 1 }
  const gate = GATE - sign * 0.5
  if (industrial && s.worksGate < 1 && crosses(gate))
    return { at: gate, reason: 'Hit the closed works gate', points: 50, space: 0 }
  return null
}

export function tick(s: Sim) {
  if (s.phase !== 'done' && (s.phase !== 'request' || servicing(s))) s.elapsed += STEP
  s.timer += STEP
  const speeds = [7.2, -8.5, 7.2]
  for (let i = 0; i < 3; i++) {
    const speed = speeds[i],
      x = s.traffic[i]
    const front = (x - (mainHeld(s) ? mainX : -18)) * Math.sign(speed) + vehicleLength[i] / 2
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
  if (s.phase === 'throw' && s.timer >= 1.6) s.phase = grainJob(s) ? 'hatch' : 'pump'
  if (s.phase === 'filling') {
    if (s.timer >= FILL_TIME) {
      s.bays++
      s.phase = s.bays === 2 ? 'returnGate' : 'hatch'
      s.timer = 0
    }
    return
  }
  if (s.phase === 'transfer') {
    if (s.timer >= TRANSFER_END) {
      s.phase = 'done'
      s.timer = 0
    }
    return
  }
  if (s.phase === 'setting' && s.timer >= 2.2) s.phase = electricPickup(s) ? 'stow' : pickup ? 'assemble' : 'shove'
  if (s.phase === 'protect' && railGreen(s) && s.worksGate === 1) s.phase = pickup ? 'neck' : 'spot'
  if (s.starter > 0) {
    s.starter = Math.max(0, s.starter - STEP)
    if (!s.starter) s.running = true
  }
  if (s.running && s.air < 1) s.air = Math.min(1, s.air + STEP / 5)

  if (s.phase === 'withdraw') {
    if (s.job === 'delivery' || s.job === 'inbound') s.door = Math.min(1, s.door + STEP * 0.46)
    if (!s.overrun && withdrawn(s) && stopped(s)) {
      s.phase = oilJob(s) ? 'transfer' : servicing(s) ? 'shutdown' : electricPickup(s) ? 'dispatch' : 'done'
      s.timer = 0
      return
    }
  }
  // In flagman mode only, the other driver works the throttle and brake.
  if (s.signalling && s.flagControl && s.flag !== 'stop' && canMove(s) && !s.overrun) {
    const want = s.flag === 'slow' ? 2.35 : 12
    if (Math.abs(s.v) * 3.6 > want + 0.13) setBrake(s, s.flag === 'slow' ? 0.78 : 0.25)
    else if (Math.abs(s.v) * 3.6 < want - 0.09) setPower(s, s.flag === 'slow' ? 1 : 4)
    else {
      s.power = 0
      setBrake(s, 0)
    }
  }
  s.pressure += (s.brake * s.air - s.pressure) * (s.coupled ? 0.095 : 0.14)
  const loaded = s.coupled && (s.paired || s.bays > 0)
  const speed = Math.abs(s.v)
  // Notch one is a low-speed gear. Higher notches add tractive effort
  // against rolling and quadratic resistance, independent of route and HUD.
  const effort = s.power === 1 ? 0.165 / (1 + speed * 2.1) : 0.31 * (s.power - 1)
  const traction = canMove(s) && s.power ? effort * (s.power === 1 ? 1 : loaded ? 0.53 : s.coupled ? 0.71 : 1) : 0
  const drag =
    0.049 + 0.009 * speed + 0.008 * speed * speed + s.pressure * (loaded ? 1.02 : s.coupled ? 1.34 : 1.65)
  const next = Math.max(0, speed + (traction - drag) * STEP)
  s.v = next === 0 ? 0 : next * s.dir
  const [lo, hi] = bounds(s)
  const nextS = s.s + s.v * STEP
  const violation = s.v && !s.overrun ? infringement(s, nextS) : null
  s.s = nextS
  if (violation) {
    const limit = violation.at - (s.dir > 0 ? reach(s) : -ENGINE / 2)
    s.overrun = { direction: s.dir, limit, space: violation.space }
    s.incident = violation.reason
    s.violations++
    s.penalty += violation.points
    impact(s, s.v, false)
    setBrake(s)
  }
  // Let the emergency application take effect over distance. Stop at
  // the first solid obstacle, before live road traffic or switch blades.
  // Count the offence once, at the speed of the leading buffer.
  if (s.overrun && s.overrun.direction === s.dir) {
    const end = clamp(s.overrun.limit + s.dir * s.overrun.space, lo, hi)
    if ((s.s - end) * s.dir >= 0) {
      s.s = end
      s.v = 0
    }
  } else if (s.s < lo - 1e-8 || s.s > hi + 1e-8) {
    const coupling = s.dir === 1 && (s.phase === 'approach' || assembling(s) || s.phase === 'withdraw')
    impact(s, s.v, coupling)
    s.s = clamp(s.s, lo, hi)
    s.v = 0
    setBrake(s)
  }
  if (s.overrun && (s.s - s.overrun.limit) * s.overrun.direction < -1e-7) s.overrun = null
  if (s.coupled) s.car = s.s + LINK
  if (s.paired) s.tail = s.car + WAGON
  if (s.signalling && (s.overrun || (s.v === 0 && s.brake === 1) || (assembling(s) && atMate(s)))) s.flag = 'stop'
}
