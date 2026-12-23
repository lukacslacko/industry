import { windowZ } from './sight'

// The same single-flag vocabulary drives both yards, the crew and the controls.
// Preserve the original 'slow' and 'approach' values for saved shifts.
export const signals = {
  slow: { key: '1', away: false, speed: 'slow' },
  approach: { key: '2', away: false, speed: 'normal' },
  fast: { key: '3', away: false, speed: 'fast' },
  awaySlow: { key: '4', away: true, speed: 'slow' },
  away: { key: '5', away: true, speed: 'normal' },
  awayFast: { key: '6', away: true, speed: 'fast' },
  stop: { key: 'Space', away: false, speed: 'stop' },
} as const
export type Flag = keyof typeof signals
export const flags = Object.keys(signals) as Flag[]
export const flagCode = (flag: Flag) => (flag === 'stop' ? 'Space' : 'Digit' + signals[flag].key)
export const flagKey = (code: string) => flags.find((f) => flagCode(f) === code)
export function flagLabel(flag: Flag) {
  const { away, speed } = signals[flag]
  return flag === 'stop' ? 'Stop' : (away ? 'Away' : 'Toward') + ' · ' + speed
}
export function flagFor(speed: (typeof signals)[Flag]['speed'], direction: number, toward: number): Flag {
  if (speed === 'stop') return 'stop'
  const away = direction !== toward
  if (speed === 'slow') return away ? 'awaySlow' : 'slow'
  if (speed === 'fast') return away ? 'awayFast' : 'fast'
  return away ? 'away' : 'approach'
}
export function flagDirection(flag: Flag, toward: 1 | -1) {
  if (!signals[flag].away) return toward
  return toward === 1 ? -1 : 1
}
// Measure from the driver's window. The move keeps the direction chosen
// at the command, but the gesture follows the driver's position.
export function towardFlag(engine: { x: number; z: number; yaw: number }, flag: { x: number; z: number }) {
  const along = (flag.x - engine.x) * Math.sin(engine.yaw) + (flag.z - engine.z) * Math.cos(engine.yaw)
  return along >= windowZ ? 1 : -1
}
export const flagTarget = { slow: 0.32, normal: 1.65, fast: 4.12, stop: 0 } // m/s
export function flagPose(flag: Flag, seconds: number) {
  if (flag === 'stop') return { x: 0.147, y: 0.614, tilt: 0 }
  const { speed, away } = signals[flag]
  const high = speed === 'fast',
    low = speed === 'slow'
  const centre = low ? -0.318 : high ? 0.276 : 0
  const t = seconds * (low ? 2.75 : high ? 5.3 : 3.95)
  // The hand sweeps sideways with the staff tipped inward for "away".
  // Circles for "toward" keep the staff upright, even on the opposite side.
  if (away) return { x: 0.3 + 0.218 * Math.sin(t), y: centre, tilt: 0.46 }
  const r = high || low ? 0.168 : 0.238
  return { x: 0.38 + r * Math.cos(t), y: centre + r * Math.sin(t), tilt: 0 }
}

// Blend the wrist and staff before solving the two rigid sleeves. Start
// each change at the last drawn pose, even midway through another change.
// Only the figure uses this timing. The driver acts on the command at once.
export function flagMotion() {
  const lowered = { x: 0.15, y: -0.625, tilt: 0, forward: 0.14 }
  let last: Flag | undefined,
    from = lowered,
    pose = lowered,
    start = 0,
    time = -1
  return (sign: Flag | undefined, elapsed: number) => {
    const goal = sign ? { ...flagPose(sign, elapsed), forward: 0.37 } : lowered
    if (time < 0 || elapsed < time) start = elapsed - 1
    else if (sign !== last) {
      from = pose
      start = elapsed
    }
    last = sign
    time = elapsed
    const t = (elapsed - start) / (sign === 'stop' ? 0.26 : 0.38)
    if (t >= 1) pose = goal
    else {
      const ease = t * t * (3 - 2 * t)
      const mix = (key: keyof typeof pose) => from[key] + (goal[key] - from[key]) * ease
      pose = { x: mix('x'), y: mix('y'), tilt: mix('tilt'), forward: mix('forward') }
    }
    return pose
  }
}

// Both driving modes use the same two rows, including the keyboard hints.
export function flagButtons(mode: 'yard' | 'order') {
  return flags
    .map((f) => {
      const { key, speed } = signals[f]
      const binding = mode === 'yard' ? 'data-act="signal:' + f + '"' : 'data-key="' + flagCode(f) + '"'
      const label = flagLabel(f)
      const row = f === 'slow' ? '<span>Toward</span>' : f === 'awaySlow' ? '<span>Away</span>' : ''
      return (
        row +
        '<button ' +
        binding +
        ' title="' +
        label +
        '" aria-label="' +
        label +
        ' (' +
        key +
        ')"' +
        (f === 'stop' ? ' class="stopKey"' : '') +
        '>' +
        key +
        ' · ' +
        speed[0].toUpperCase() +
        speed.slice(1) +
        '</button>'
      )
    })
    .join('')
}
