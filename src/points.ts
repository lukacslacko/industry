import { clamp, collecting, J3, onBranch, onThree, radius, Sim, track } from './sim'

export const gauge = 0.752 // Half the distance between railhead centres
export const bladeLength = 6
export const throwDistance = 0.18
export const headWidth = 0.076
export const turnouts = [
  { start: 0, side: -1, route: true, name: 'J' },
  { start: J3, side: 1, route: 'three', name: 'J3' },
] as const
export type Turnout = (typeof turnouts)[number]

// At the crossing, the inside rail of the diverging route (R + gauge)
// cuts the straight rail at a common point measured in two arc lengths.
const frogZ = Math.sqrt(4 * radius * gauge)
export const frog = (curved: boolean) => (curved ? radius * Math.asin(frogZ / (radius + gauge)) : frogZ)
export function alignment(s: Sim, t: Turnout) {
  const setting = s.phase === 'setting'
  const progress = clamp((s.timer - 0.38) / 1.42, 0, 1)
  if (t.route === 'three') return setting && collecting(s) ? progress : Number(onThree(s))
  return setting ? (collecting(s) ? 1 - progress : progress) : Number(onBranch(s))
}

// The stock rails are fixed. Only the facing tips travel, each on the
// gauge side of its own stock rail. The heels join the closure rails.
export function blade(t: Turnout, curved: boolean, d: number, movement: number) {
  const side = curved ? -t.side : t.side
  const edge = track(t.start + d, curved && t.route, side * gauge)
  const width = headWidth * (0.145 + 0.855 * clamp(d / 3.6, 0, 1))
  const open = curved ? 1 - movement : movement
  const branchX = track(t.start + d, t.route, side * gauge).x
  const seat = Math.max(0, (headWidth + width) / 2 - Math.abs(branchX - side * gauge))
  const gap = seat + throwDistance * open * (1 - d / bladeLength) ** 2
  return { x: edge.x - side * gap, z: edge.z, width }
}
