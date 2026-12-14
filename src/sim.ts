// Distances are measured along the selected route, increasing towards the works.
// The two routes share all track south of the turnout at zero.
export const ENGINE = 11.6,
  WAGON = 12.4,
  LINK = (ENGINE + WAGON) / 2
export const B17 = 40,
  DOCK = 106,
  CROSSING = 70,
  LIMIT = 15
export const CLEAR = -25,
  STOP_LINE = 43,
  SPOT = DOCK - LINK,
  TOLERANCE = 1.2
export const STEP = 1 / 60
export const ROAD_CLEAR = CROSSING + ENGINE / 2 + 5.5
const theta = 2 * Math.atan(9 / 29.5)
const radius = 9 / (1 - Math.cos(theta))
const halfArc = theta * radius
export const curveEnd = halfArc * 2
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

/** A single source of geometry for the railheads, sleepers, axles and clearances. */
export function track(s: number, branch = true, side = 0) {
  let x = 0,
    z = s,
    yaw = 0
  if (branch && s > 0) {
    if (s >= curveEnd) {
      x = -18
      z = 59 + s - curveEnd
    } else {
      const second = s > halfArc
      const angle = (second ? curveEnd - s : s) / radius
      const offset = radius * (1 - Math.cos(angle)),
        along = radius * Math.sin(angle)
      x = second ? -18 + offset : -offset
      z = second ? 59 - along : along
      yaw = -angle
    }
  }
  return { x: x + side * Math.cos(yaw), z: z - side * Math.sin(yaw), yaw }
}

export type Phase =
  | 'request'
  | 'approach'
  | 'draw'
  | 'setting'
  | 'shove'
  | 'protect'
  | 'spot'
  | 'withdraw'
  | 'done'
export type Sim = ReturnType<typeof initial>
export function initial() {
  return {
    s: 20,
    car: B17,
    v: 0,
    dir: 1,
    power: 0,
    brake: 1,
    pressure: 1,
    phase: 'request' as Phase,
    coupled: false,
    handbrake: true,
    elapsed: 0,
    timer: 0,
    heldRoad: false,
    door: 0,
    holds: 0,
    traffic: [-58, 28, -103],
  }
}
export const onBranch = (s: Sim) => ['shove', 'protect', 'spot', 'withdraw', 'done'].includes(s.phase)
export const stopped = (s: Sim) => s.v === 0 && s.brake >= 0.5 && !s.power
export const contact = (s: Sim) => Math.abs(s.s + LINK - s.car) < 0.0001
export const aligned = (s: Sim) => Math.abs(s.car - DOCK) <= TOLERANCE
export const canMove = (s: Sim) =>
  !['request', 'setting', 'protect', 'done'].includes(s.phase) && !(s.coupled && s.handbrake)
export const endClear = (s: Sim) => s.s <= CLEAR
export const atCrossing = (s: Sim) => s.s >= STOP_LINE - 10

export function target(s: Sim) {
  switch (s.phase) {
    case 'request':
    case 'approach':
      return s.car - LINK
    case 'draw':
    case 'setting':
      return -31
    case 'shove':
    case 'protect':
      return 39
    case 'spot':
      return SPOT
    case 'withdraw':
      return 83
    default:
      return s.s
  }
}
export function direction(s: Sim) {
  return s.phase === 'draw' || s.phase === 'withdraw' || (s.phase === 'spot' && s.s > SPOT + TOLERANCE) ? -1 : 1
}
export function inZone(s: Sim) {
  return (
    (s.phase === 'draw' && endClear(s)) ||
    (s.phase === 'shove' && atCrossing(s)) ||
    (s.phase === 'spot' && aligned(s)) ||
    (s.phase === 'withdraw' && s.s <= 85)
  )
}
export function radio(s: Sim) {
  if (!stopped(s)) return false
  if (s.phase === 'request') s.phase = 'approach'
  else if (s.phase === 'draw' && endClear(s)) {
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
  if (s.phase === 'approach' && contact(s)) {
    if (!s.coupled) s.coupled = true
    else {
      s.handbrake = false
      s.phase = 'draw'
    }
  } else if (s.phase === 'shove' && atCrossing(s)) {
    s.phase = 'protect'
    s.timer = 0
    s.heldRoad = true
  } else if (s.phase === 'spot' && aligned(s)) {
    if (!s.handbrake) s.handbrake = true
    else {
      s.coupled = false
      s.phase = 'withdraw'
    }
  } else return false
  return true
}
export function speedLimit(s: Sim) {
  if (s.phase === 'approach') return 3
  if (s.phase === 'withdraw') return 6
  if (s.phase === 'spot') return clamp(2.5 + (Math.abs(s.s - SPOT) - 4) * 0.55, 2.5, LIMIT)
  if (s.phase === 'shove' || s.phase === 'draw') return clamp(6 + Math.abs(s.s - target(s)) * 0.5, 6, LIMIT)
  return LIMIT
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
  if (s.phase === 'setting' && s.timer >= 2.2) s.phase = 'shove'
  if (s.phase === 'protect' && roadClear && s.timer >= 2.8) s.phase = 'spot'
  if (s.heldRoad && s.s > ROAD_CLEAR) s.heldRoad = false
  if (s.phase === 'withdraw') {
    s.door = Math.min(1, s.door + STEP * 0.46)
    if (s.s <= 85 && stopped(s)) {
      s.phase = 'done'
      s.timer = 0
      return
    }
  }
  s.pressure += (s.brake - s.pressure) * (s.coupled ? 0.095 : 0.14)
  const traction = canMove(s) ? s.power * (s.coupled ? 0.215 : 0.32) : 0
  let speed = Math.abs(s.v)
  const governor = speedLimit(s) / 3.6
  const drag = 0.049 + 0.009 * speed + s.pressure * (s.coupled ? 1.34 : 1.65)
  if (speed > governor) speed = Math.max(governor, speed - STEP * Math.max(0.83, drag))
  else speed = clamp(speed + (traction - drag) * STEP, 0, governor)
  s.v = speed * s.dir
  s.s += s.v * STEP

  // Buffer contact and the physical / authority limits take priority over input.
  let lo = -47,
    hi = STOP_LINE
  if (s.phase === 'approach') {
    lo = 9
    hi = s.car - LINK
  }
  if (s.phase === 'draw') hi = B17 - LINK
  if (s.phase === 'spot') {
    lo = s.heldRoad ? STOP_LINE - 12 : ROAD_CLEAR
    hi = SPOT + 6
  }
  if (s.phase === 'withdraw') {
    lo = ROAD_CLEAR
    hi = s.car - LINK
  }
  if (s.s < lo || s.s > hi) {
    s.s = clamp(s.s, lo, hi)
    if (!(s.phase === 'approach' && s.dir === 1)) s.holds++
    s.v = 0
    setBrake(s)
  }
  if (s.coupled) s.car = s.s + LINK
}
