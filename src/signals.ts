import { betweenTracks, stepSide, plainSide } from './gauge'
import { collecting, ends, ELECTRIC, T2, T3, WORKS_HEAD, J3, track, Route } from './track'
import type { Sim } from './sim'

// The lower white light permits the current ordered movement. Position
// relative to the route tangent, including on the curved works lead.
export type Head = {
  code: string
  at: number
  route: Route
  direction: -1 | 1
  offset: number
  clear: (s: Sim) => boolean
}
const fromShed = (s: Sim) => s.job === 'shed' && s.phase === 'approach'
const toShed = (s: Sim) => s.job === 'shed' && s.phase === 'withdraw'
const toWorks = (s: Sim) => s.phase === 'shove' || (s.phase === 'spot' && s.heldRoad)
const fromThree = (s: Sim) =>
  (s.job === 'inbound' && s.phase === 'draw') || (collecting(s) && s.phase === 'withdraw')
const toThree = (s: Sim) =>
  s.phase === 'assemble' || s.phase === 'stow' || (s.job === 'inbound' && s.phase === 'approach')
export const heads: Head[] = [
  {
    code: 'D',
    at: -67,
    route: false,
    direction: 1,
    offset: 2.42,
    clear: (s) => fromShed(s) && ends(s).high <= -67,
  },
  {
    code: 'J3',
    at: J3 - 4,
    route: false,
    direction: 1,
    offset: plainSide(0.3, 0.36),
    clear: (s) => (fromShed(s) || toWorks(s) || toThree(s)) && ends(s).high <= J3 - 4,
  },
  {
    code: 'J',
    at: -3.9,
    route: false,
    direction: 1,
    offset: plainSide(0.3, 0.36),
    clear: (s) => (fromShed(s) || toWorks(s)) && ends(s).high <= -3.9,
  },
  {
    code: 'T2',
    at: T2,
    route: false,
    direction: -1,
    offset: betweenTracks,
    clear: (s) =>
      (toShed(s) || ((s.job === 'delivery' || s.job === 'oil') && s.phase === 'draw')) && ends(s).low >= T2,
  },
  {
    code: 'T3',
    at: T3,
    route: 'three',
    direction: -1,
    offset: betweenTracks + 0.055,
    clear: (s) =>
      (fromThree(s) && ends(s).low >= T3) ||
      ((s.phase === 'arrival' || s.phase === 'departure') && s.exchangeDone && s.electric - ELECTRIC / 2 >= T3),
  },
  {
    code: 'W',
    at: WORKS_HEAD,
    route: true,
    direction: -1,
    offset: stepSide(0.3, 0.45),
    clear: (s) => collecting(s) && s.phase === 'draw' && ends(s).low >= WORKS_HEAD,
  },
  {
    code: 'S',
    at: -67,
    route: false,
    direction: -1,
    offset: betweenTracks,
    clear: (s) => toShed(s) && ends(s).low >= -67,
  },
]
export function placement(head: Head) {
  const p = track(head.at, head.route, -head.direction * head.offset)
  return { ...p, yaw: p.yaw + (head.direction > 0 ? Math.PI : 0) }
}
