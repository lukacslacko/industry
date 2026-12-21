import { inbound } from './track'
import {
  clamp,
  collecting,
  grainJob,
  grainLined,
  electricPickup,
  J3,
  onBranch,
  onThree,
  toPump,
  radius,
  Sim,
  track,
} from './sim'

export const gauge = 0.752 // Half the distance between railhead centres
export const bladeLength = 6
export const throwDistance = 0.18
export const headWidth = 0.076
export const turnouts = [
  { start: 0, side: -1, route: true, name: 'J' },
  { start: J3, side: 1, route: 'three', name: 'J3' },
] as const
// I1 is drawn in its own local coordinates at the end of the common lead.
export const localPoint = { ...turnouts[0], name: 'I1' } as const
export const grainPoint = { start: 0, side: 1, route: 'grainCurve', name: 'I2' } as const
export type Turnout = typeof grainPoint | (typeof turnouts)[number] | typeof localPoint

// At the crossing, the inside rail of the diverging route (R + gauge)
// cuts the straight rail at a common point measured in two arc lengths.
const frogZ = Math.sqrt(4 * radius * gauge)
export const frog = (curved: boolean) => (curved ? radius * Math.asin(frogZ / (radius + gauge)) : frogZ)
export const guardLength = 4
export const switchEnd = (curved: boolean) => frog(curved) + guardLength / 2
export function alignment(s: Sim, t: Turnout) {
  if (t.name === 'I2')
    return grainJob(s) && s.phase === 'throw' ? clamp(s.timer / 1.6, 0, 1) : Number(grainLined(s))
  if (t.name === 'I1')
    return s.job === 'oil' && s.phase === 'throw' ? clamp(s.timer / 1.6, 0, 1) : Number(toPump(s))
  if (s.phase === 'bypass') {
    const p = clamp((s.timer - 0.38) / 1.42, 0, 1)
    return t.route === 'three' ? 1 - p : p
  }
  // The diesel has cleared J onto the works lead. Restore the
  // straight road before the electric comes off the north crossover.
  if (s.job === 'roundtrip' && s.returning && ['runround', 'departure', 'done'].includes(s.phase))
    return Number(t.route === true && s.phase === 'runround') * (1 - clamp(s.timer / 1.6, 0, 1))
  const setting = s.phase === 'setting'
  const progress = clamp((s.timer - 0.38) / 1.42, 0, 1)
  if (t.route === 'three') {
    if (s.phase === 'dispatch' || s.phase === 'departure' || (electricPickup(s) && s.phase === 'done')) return 0
    return setting ? (collecting(s) ? progress : inbound(s) ? 1 - progress : 0) : Number(onThree(s))
  }
  return setting ? (collecting(s) ? 1 - progress : progress) : Number(onBranch(s))
}

// The stock rails are fixed. Only the facing tips travel, each on the
// gauge side of its own stock rail. The heels join the closure rails.
export function blade(
  t: Turnout,
  curved: boolean,
  d: number,
  movement: number,
  profile?: ReturnType<typeof tangentCrossing>,
) {
  const side = curved ? -t.side : t.side
  const turn = profile ? profile.branch(d, side * gauge) : track(t.start + d, t.route, side * gauge)
  const edge = curved ? turn : track(t.start + d, false, side * gauge)
  const width = headWidth * (0.145 + 0.855 * clamp(d / 3.6, 0, 1))
  const open = curved ? 1 - movement : movement
  const seat = Math.max(0, (headWidth + width) / 2 - Math.abs(turn.x - side * gauge))
  const gap = seat + throwDistance * open * (1 - d / bladeLength) ** 2
  return { x: edge.x - side * gap, z: edge.z, width }
}

// Work in a single longitudinal coordinate through the crossing, measured
// from the intersection of the two rail centres. Positive x faces the fork.
// The two closure rails turn away from one another BEFORE the intersection,
// then run alongside the opposite route. Never draw two rails over the X.
export const frogStart = -1.2,
  frogEnd = 1.45
export const crossingDistance = (curved: boolean, d: number) =>
  curved ? radius * Math.asin((frogZ + d) / (radius + gauge)) : frogZ + d
export const curvedX = (d: number) => radius - Math.sqrt((radius + gauge) ** 2 - (frogZ + d) ** 2)
// A snapped toe changes the radius even when the ladder angle is unchanged.
// The blades, rails and crossing all follow that arc and its exit tangent.
export function tangentCrossing({ theta, radius }: { theta: number; radius: number }) {
  const branch = (s: number, offset: number) => {
    const a = Math.min(theta, s / radius),
      extra = Math.max(0, s - radius * theta)
    return {
      x: (radius + offset) * Math.cos(a) - radius - extra * Math.sin(a),
      z: (radius + offset) * Math.sin(a) + extra * Math.cos(a),
      yaw: -a,
    }
  }
  // The crossing nose can already be on the tangent at shallow angles.
  const r = radius + gauge
  const z0 = r * Math.sin(theta),
    x0 = radius - r * Math.cos(theta)
  const inverse = (x: number) => (x <= x0 ? Math.sqrt(r * r - (radius - x) ** 2) : z0 + (x - x0) / Math.tan(theta))
  const z = inverse(gauge)
  const at = (curved: boolean, d = 0) =>
    !curved
      ? z + d
      : z + d <= z0
        ? radius * Math.asin((z + d) / r)
        : radius * theta + (z + d - z0) / Math.cos(theta)
  return {
    branch,
    at,
    x: (d: number) =>
      z + d <= z0 ? radius - Math.sqrt(r * r - (z + d) ** 2) : x0 + (z + d - z0) * Math.tan(theta),
    inverse: (x: number) => inverse(x) - z,
  }
}
export function crossingPlan(profile?: ReturnType<typeof tangentCrossing>) {
  const h = headWidth / 2,
    separation = 0.144
  const inverse = profile?.inverse ?? ((x: number) => Math.sqrt((radius + gauge) ** 2 - (radius - x) ** 2) - frogZ)
  const curve = profile?.x ?? curvedX
  const throat = inverse(gauge - separation)
  const split = inverse(gauge + headWidth)
  const ends = [frogStart, throat, 0, 0.48, 0.94, frogEnd]
  type Pair = [number, number]
  const wings = [-1, 1].map((side) => {
    const edge = (delta: number) =>
      ends.map((d) => {
        const c = curve(d)
        const center = side === 1 ? Math.max(gauge, c + separation) : Math.min(c, gauge - separation)
        const flare = Math.max(0, d - 0.94) * 0.22
        return [center + side * flare + delta, d] as Pair
      })
    return [...edge(-h), ...edge(h).reverse()]
  })
  // A single solid nose, widening from the blunt tip into two railheads.
  const tip = inverse(gauge - headWidth + 0.018)
  const nose: Pair[] = [
    [gauge - h, tip],
    [gauge - h, frogEnd],
    [gauge + h, frogEnd],
    [gauge + h, split],
  ]
  for (const d of [0.75, 1.1, frogEnd]) nose.push([curve(d) - h, d])
  for (const d of [frogEnd, 1.1, 0.75, split, tip]) nose.push([curve(d) + h, d])
  return [...wings, nose]
}
