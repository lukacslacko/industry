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
export const CLEAR = -25,
  STOP_LINE = 43,
  SPOT = DOCK - LINK,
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
export type Route = boolean | 'three' | 'oil'

/** One alignment for railheads, sleepers, axles and clearances. */
export function track(s: number, branch: Route = true, side = 0): { x: number; z: number; yaw: number } {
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
export const cabinetZ = (pickup: boolean) => roadZ + (pickup ? 13.6 : -6.211)

export const SHED = -84,
  STAGE = 36,
  STANDING = 28
export type Job = 'delivery' | 'collection' | 'shed' | 'oil'
export type Flag = 'approach' | 'slow' | 'stop'
export type Phase =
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
  const pickup = job === 'collection',
    cold = job === 'shed'
  return {
    job,
    s: cold ? SHED : pickup ? 83 : 20,
    car: cold ? STANDING : pickup ? DOCK : B17,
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
    door: 0,
    holds: 0,
    traffic: [-58, 28, -103],
  }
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
export const collecting = (s: Sim) => s.job === 'collection'
export const onThree = (s: Sim) => collecting(s) && ['assemble', 'withdraw', 'done'].includes(s.phase)
export const onBranch = (s: Sim) =>
  servicing(s)
    ? false
    : collecting(s)
      ? !onThree(s)
      : ['shove', 'protect', 'spot', 'withdraw', 'done'].includes(s.phase) || atLocalPoints(s)
export const route = (s: Sim): Route => (toPump(s) ? 'oil' : onThree(s) ? 'three' : onBranch(s))
export const stopped = (s: Sim) => s.v === 0 && (s.brake >= 0.5 || s.parked) && !s.power
export const contact = (s: Sim) => Math.abs(s.s + LINK - s.car) < 0.0001
export const atTanker = (s: Sim) => Math.abs(s.car + WAGON - TANKER) < 0.0001
export const aligned = (s: Sim) => Math.abs(s.car - DOCK) <= TOLERANCE
export const canMove = (s: Sim) =>
  !s.parked &&
  s.running &&
  s.air >= 1 &&
  ![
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
  !(s.coupled && (s.handbrake || s.joined))
export const atStage = (s: Sim) => Math.abs(s.s - STAGE) <= TOLERANCE
export const atShed = (s: Sim) => Math.abs(s.s - SHED) <= 1.6
export const returningRoad = (s: Sim) => collecting(s) && s.phase === 'draw' && s.heldRoad
export const releaseRoad = (s: Sim) =>
  s.heldRoad && (returningRoad(s) ? s.s <= RETURN_CLEAR : s.phase === 'spot' && aligned(s) && s.s > ROAD_CLEAR)
export const endClear = (s: Sim) => s.s <= CLEAR + (collecting(s) ? J3 : 0)
export const atCrossing = (s: Sim) => s.s >= STOP_LINE - 10
const withdrawn = (s: Sim) =>
  oilJob(s) ? s.s <= PUMP - 24 : servicing(s) ? atShed(s) : s.s <= (collecting(s) ? J3 - 10 : 85)

export function target(s: Sim) {
  switch (s.phase) {
    case 'stage':
      return STAGE
    case 'request':
    case 'approach':
      return s.car - LINK
    case 'draw':
    case 'setting':
      if (returningRoad(s)) return RETURN_CLEAR - 2
      return -31 + (collecting(s) ? J3 : 0)
    case 'shove':
    case 'protect':
      return 39
    case 'spot':
      return SPOT
    case 'assemble':
      return ASSEMBLY
    case 'pump':
      return PUMP - LINK
    case 'withdraw':
      return oilJob(s) ? PUMP - 27 : servicing(s) ? SHED : collecting(s) ? J3 - 13 : 83
    default:
      return s.s
  }
}
export function direction(s: Sim) {
  if (
    (s.phase === 'stage' && s.s > STAGE + TOLERANCE) ||
    (servicing(s) && s.phase === 'withdraw' && s.s < SHED - 1.6)
  )
    return s.phase === 'withdraw' ? 1 : -1
  return ['draw', 'withdraw', 'neck', 'returnGate'].includes(s.phase) ||
    (s.phase === 'protect' && collecting(s)) ||
    ((s.phase === 'spot' || s.phase === 'pump') && s.s > target(s) + TOLERANCE)
    ? -1
    : 1
}
export function inZone(s: Sim) {
  return (
    releaseRoad(s) ||
    (s.phase === 'stage' && atStage(s)) ||
    (s.phase === 'draw' && !s.heldRoad && endClear(s)) ||
    (s.phase === 'shove' && atCrossing(s)) ||
    (s.phase === 'spot' && aligned(s)) ||
    (s.phase === 'pump' && atPump(s)) ||
    (s.phase === 'assemble' && atTanker(s)) ||
    (s.phase === 'withdraw' && withdrawn(s))
  )
}
export function radio(s: Sim) {
  if (!stopped(s) || s.parked || !s.running || s.air < 1) return false
  if (s.phase === 'request') s.phase = 'approach'
  else if (s.phase === 'neck') s.phase = 'draw'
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
  if (!stopped(s)) return false
  if (releaseRoad(s)) {
    s.heldRoad = false
    if (oilJob(s)) s.phase = 'line'
    s.timer = 0
  } else if (s.phase === 'line' && oilJob(s) && !s.heldRoad && s.car + WAGON / 2 < I1) {
    s.phase = 'throw'
    s.timer = 0
  } else if (s.phase === 'approach' && contact(s)) {
    if (!s.coupled) s.coupled = true
    else {
      s.handbrake = false
      s.phase = servicing(s) ? 'stage' : collecting(s) ? 'returnGate' : 'draw'
    }
  } else if ((s.phase === 'shove' && atCrossing(s)) || s.phase === 'returnGate') {
    s.phase = 'protect'
    s.timer = 0
    s.heldRoad = true
  } else if (
    (s.phase === 'stage' && atStage(s)) ||
    (s.phase === 'spot' && aligned(s) && !oilJob(s)) ||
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
export function speedLimit(s: Sim) {
  if (s.phase === 'approach') return servicing(s) ? clamp(3 + (target(s) - s.s - 6) * 0.61, 3, LIMIT) : 3
  if (s.phase === 'stage' || (s.phase === 'withdraw' && servicing(s)))
    return clamp(2.5 + (Math.abs(s.s - target(s)) - 4) * 0.55, 2.5, LIMIT)
  if (s.phase === 'withdraw' && !collecting(s)) return 6
  if (s.phase === 'assemble' && s.signalling && s.flag === 'slow') return 2.5
  if (s.phase === 'assemble') return clamp(3 + (ASSEMBLY - s.s - 6) * 0.61, 3, LIMIT)
  if (s.phase === 'spot' || s.phase === 'pump')
    return clamp(2.5 + (Math.abs(s.s - target(s)) - 4) * 0.55, 2.5, LIMIT)
  if (['shove', 'draw', 'withdraw'].includes(s.phase)) return clamp(6 + Math.abs(s.s - target(s)) * 0.5, 6, LIMIT)
  return LIMIT
}

// Local game controls. The parking brake holds independently of air pressure.
export function park(s: Sim) {
  if (!stopped(s) || (s.parked && (!s.running || s.air < 1 || s.phase === 'shutdown')) || s.signalling)
    return false
  setBrake(s)
  s.parked = !s.parked
  if (s.phase === 'cold' && !s.parked) s.phase = 'request'
  return true
}
export function ignition(s: Sim) {
  if (!s.parked || !stopped(s) || !servicing(s)) return false
  if (s.phase === 'cold') {
    if (!s.battery) s.battery = true
    else if (!s.starter && !s.running) s.starter = 1.7
    else return false
  } else if (s.phase === 'shutdown') {
    if (s.running) s.running = false
    else {
      s.battery = false
      s.air = s.pressure = 0
      s.phase = 'done'
      s.timer = 0
    }
  } else return false
  return true
}

export function requestedFlag(s: Sim): Flag {
  const gap = ASSEMBLY - s.s
  return atTanker(s) || (gap <= 0.35 && s.v > 0.15) ? 'stop' : gap <= 11 ? 'slow' : 'approach'
}
export function indication(s: Sim): Flag {
  return s.signalling ? s.flag : requestedFlag(s)
}
export function giveFlag(s: Sim, flag: Flag) {
  if (!s.signalling || s.phase !== 'assemble' || (flag !== 'stop' && (atTanker(s) || !canMove(s)))) return false
  if (flag === 'stop') setBrake(s)
  else {
    if (s.dir < 0 && !reverse(s)) return false
    if (!setPower(s, flag === 'slow' ? 1 : 4)) return false
  }
  s.flag = flag
  return true
}

// Fixed-step, assisted yard driving. The governor eases down for the loading
// mark. The driver still has to brake and stop within the working window.
export function tick(s: Sim) {
  if (s.phase !== 'done' && s.phase !== 'request') s.elapsed += STEP
  s.timer += STEP
  const speeds = [7.2, -8.5, 7.2],
    lengths = [10, 6, 5]
  for (let i = 0; i < 3; i++) {
    const speed = speeds[i],
      x = s.traffic[i]
    const front = (x + 18) * Math.sign(speed) + lengths[i] / 2
    const queued = i !== 1 && s.traffic[i === 0 ? 2 : 0] - x > 0 && s.traffic[i === 0 ? 2 : 0] - x < 10
    if (queued || (s.heldRoad && front < -5.8 && front > -7)) continue
    const next = x + STEP * speed
    s.traffic[i] = next > 96 ? -102 : next < -104 ? 89 : next
  }
  if (s.phase === 'done') return
  const roadClear = s.traffic.every((x, i) => Math.abs(x + 18) > 4.8 + lengths[i] / 2)

  const pickup = collecting(s)
  if (s.phase === 'throw' && s.timer >= 1.6) s.phase = 'pump'
  if (s.phase === 'transfer') {
    if (s.timer >= TRANSFER_END) {
      s.phase = 'done'
      s.timer = 0
    }
    return
  }
  if (s.phase === 'setting' && s.timer >= 2.2) s.phase = pickup ? 'assemble' : 'shove'
  if (s.phase === 'protect' && roadClear && s.timer >= 2.8) s.phase = pickup ? 'neck' : 'spot'
  if (s.starter > 0) {
    s.starter = Math.max(0, s.starter - STEP)
    if (!s.starter) s.running = true
  }
  if (s.running && s.air < 1) s.air = Math.min(1, s.air + STEP / 5)

  if (s.phase === 'withdraw') {
    if (s.job === 'delivery') s.door = Math.min(1, s.door + STEP * 0.46)
    if (withdrawn(s) && stopped(s)) {
      s.phase = oilJob(s) ? 'transfer' : servicing(s) ? 'shutdown' : 'done'
      s.timer = 0
      return
    }
  }
  s.pressure += (s.brake * s.air - s.pressure) * (s.coupled ? 0.095 : 0.14)
  const traction = canMove(s) ? s.power * (s.coupled ? 0.215 : 0.32) : 0
  let speed = Math.abs(s.v)
  const governor = speedLimit(s) / 3.6
  const drag = 0.049 + 0.009 * speed + s.pressure * (s.coupled ? 1.34 : 1.65)
  if (speed > governor) speed = Math.max(governor, speed - STEP * Math.max(0.83, drag))
  else speed = clamp(speed + (traction - drag) * STEP, 0, governor)
  s.v = speed === 0 ? 0 : speed * s.dir
  s.s += s.v * STEP

  // Buffer contact and the physical / authority limits take priority over input.

  let lo = pickup ? -59 : -47,
    hi = pickup ? SPOT : STOP_LINE
  if (s.phase === 'approach') {
    lo = pickup ? ROAD_CLEAR : 9
    hi = s.car - LINK
  }
  if (s.phase === 'draw') hi = pickup ? (s.heldRoad ? SPOT : RETURN_CLEAR) : B17 - LINK
  if (s.phase === 'spot') {
    lo = s.heldRoad ? STOP_LINE - 12 : ROAD_CLEAR
    hi = SPOT + 6
  }
  if (s.phase === 'assemble') hi = ASSEMBLY
  if (s.phase === 'withdraw') {
    if (!pickup) lo = ROAD_CLEAR
    hi = s.car - LINK
  }
  // The crew must stop within walking range of the far cabinet.
  if (returningRoad(s)) lo = RETURN_CLEAR - 6
  if (atLocalPoints(s)) {
    lo = s.phase === 'withdraw' ? PUMP - 32 : ROAD_CLEAR
    hi = s.phase === 'withdraw' ? s.car - LINK : PUMP - LINK + 5
  }
  if (servicing(s)) {
    lo = s.phase === 'stage' ? STANDING - LINK : SHED - 3
    hi = s.phase === 'stage' ? STAGE + 5 : s.car - LINK
  }
  if (s.s < lo || s.s > hi) {
    s.s = clamp(s.s, lo, hi)
    if (!(['approach', 'assemble'].includes(s.phase) && s.dir === 1)) s.holds++
    s.v = 0
    setBrake(s)
  }
  if (s.coupled) s.car = s.s + LINK
  if (s.signalling && atTanker(s)) s.flag = 'stop'
}
