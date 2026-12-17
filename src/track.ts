import { gauge, mainX, outerX, platformX } from './gauge'
import type { Sim } from './sim'
// Distance in metres along the route increases towards the works.
// The station routes share a common reversing neck up to J3.
export const ENGINE = 11.6,
  WAGON = 12.4,
  LINK = (ENGINE + WAGON) / 2
export const B17 = 46,
  DOCK = 106,
  TANKER = 50.5,
  CROSSING = 70,
  LIMIT = 15
export const SPOT = DOCK - LINK,
  TOLERANCE = 1.2,
  MILL_TOLERANCE = 2.4
export const STEP = 1 / 60
// Distance from vehicle centre to the outermost wheelset (not the bogie pivot).
export const dieselAxle = 3.8,
  wagonAxle = 3.75
// Level track, speed in m/s. Keep notch one a spotting gear even with
// low free-rolling resistance. Neither depends on a mission speed limit.
export const rollingResistance = (v: number) => 0.015 + 0.0015 * v + 0.001 * v * v
export const effort = (power: number, v: number) =>
  power === 1 ? 0.165 / (1 + 2.1 * v + 12 * v * v) : 0.31 * Math.max(0, power - 1)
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
const departure = bend(J3, mainX)
export const curveEnd = works.arc * 2
// I1 lies beyond the warehouse. Its diverging road repeats the geometry
// of J in a local frame so the two sets of blades and crossings match.
export const I1 = 125,
  PUMP = 208,
  OIL_LOAD = 24
export const I2 = 167,
  HOPPER = 188,
  STORAGE_END = 198,
  SILO = 232,
  GRAIN_END = SILO + 15
const grainCurve = bend(0, 10.4)
export const MILL = 151,
  ELECTRIC = 14.6,
  RECEIVING = 39,
  T4 = 22,
  T3 = 18,
  WORKS_HEAD = 26
export const junctionMid = J3 + departure.arc
export const farToe = J3 + departure.length
export const throughOffset = departure.length - 2 * departure.arc
export type StationRoute = 'main' | 'relief' | 'loop' | 'one' | 'two'
export type Route = boolean | 'three' | 'oil' | StationRoute | 'grain' | 'grainCurve'

// Each end has a ladder from 4 to 3, 3 to 2, then 2 to 1. Distances
// run outwards from the platform. The survey also drives the 3D turnouts.
export const throats = {
  north: { sign: -1, bypass: 28, freight: 104, fast: 160 },
  south: { sign: 1, bypass: 78, freight: 137, fast: 193 },
} as const
export const shortLink = departure.length,
  longLink = grainCurve.length
const extra = 2 * departure.arc - shortLink

function stationTrack(s: number, line: StationRoute, side: number) {
  if (line === 'one' || line === 'two') return { x: (line === 'one' ? platformX : outerX) + side, z: s, yaw: 0 }
  const z = s + throughOffset
  const { sign, bypass, freight, fast } = z < 0 ? throats.north : throats.south
  const d = Math.abs(z)
  const start = line === 'loop' ? bypass : freight
  let x = line === 'loop' ? 0 : mainX
  if (d <= start) return { x: x + side, z, yaw: 0 }
  const second = line === 'main' && d >= fast + extra
  const from = second ? fast : start
  if (second) x = outerX
  const p = track(d - from - (second ? extra : 0) + (second ? 0 : J3), second ? 'grainCurve' : 'three', side)
  return { x: x + p.x, z: sign * (from + p.z - (second ? 0 : J3)), yaw: sign * p.yaw }
}
// The bypass adds one reverse curve at each end. Change paths only on
// common tangent track and keep the body and both bogies at the same point.
export const loopDistance = (at: number) => at + Math.sign(at) * extra
export const inbound = (s: Sim) => s.job === 'inbound' || (s.job === 'roundtrip' && !s.returning)
export const outbound = (s: Sim) => s.job === 'outbound' || (s.job === 'roundtrip' && s.returning)

/** One alignment for railheads, sleepers, axles and clearances. */
export function track(s: number, branch: Route = true, side = 0): { x: number; z: number; yaw: number } {
  if (
    typeof branch === 'string' &&
    branch !== 'oil' &&
    branch !== 'three' &&
    branch !== 'grainCurve' &&
    branch !== 'grain'
  )
    return stationTrack(s, branch, side)
  if ((branch === 'oil' && s > I1) || (branch === 'grain' && s > I2)) {
    const start = branch === 'grain' ? I2 : I1
    const origin = track(start)
    const p = track(s - start, branch === 'grain' ? 'grainCurve' : true, side)
    return { x: origin.x + p.x, z: origin.z + p.z, yaw: p.yaw }
  }
  let x = 0,
    z = s,
    yaw = 0
  const { start, offset, arc, length } =
    branch === 'three' ? departure : branch === 'grainCurve' ? grainCurve : works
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

// The two gauge boundaries meet where the outside offset of the curve
// touches the inside offset of the straight. The same point has different
// chainages along the two roads, especially on the second half of a bend.
export function clearanceMark(route: true | 'three' | 'grainCurve') {
  const start = route === 'three' ? J3 : 0
  const side = route === true ? -1 : 1
  const edge = (d: number) => track(start + d, route, -side * gauge.step)
  let lo = 0,
    hi = curveEnd
  for (let i = 0; i < 36; i++) {
    const mid = (lo + hi) / 2
    if (edge(mid).x * side < gauge.step) lo = mid
    else hi = mid
  }
  const { x, z, yaw } = edge(hi)
  return { x, z, yaw: yaw / 2, straight: z - start, curved: hi }
}
export const yardMark = clearanceMark(true)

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
  STANDING = 34

export const collecting = (s: Sim) => s.job === 'collection' || outbound(s) || s.job === 'grain'
export const reach = (s: Sim) => (s.coupled ? LINK + WAGON / 2 + (s.paired ? WAGON : 0) : ENGINE / 2)
export const ends = (s: Sim) => ({ low: s.s - ENGINE / 2, high: s.s + reach(s) })
