import type { Sim } from './sim'
import { STEP, clamp, roadZ, track, WAGON, ELECTRIC, loopDistance, type StationRoute } from './track'
import { platformX } from './gauge'

// Absolute times on the shift clock. A booked path waits for a conflicting
// move to clear. The next working keeps its original minute.
export const firstService = 32,
  interval = 60,
  dwell = 9,
  journey = 20
const station = 19,
  halfUnit = 17.6
export const serviceDuration = journey * 2 + dwell
export const platform = (number: number): 'two' | 'one' => (number % 2 === 0 ? 'two' : 'one')
export function passenger(s: Sim) {
  if (!s.service) return
  const path = platform(s.service - 1)
  const sign = path === 'one' ? -1 : 1
  const t = s.serviceTime
  const side = t < journey ? -1 : 1
  const u = clamp((side < 0 ? journey - t : t - journey - dwell) / journey, 0, 1)
  const z = station + side * sign * 271 * u * u
  return {
    path,
    z,
    sign,
    docked: u === 0,
    holding: Math.abs(z - roadZ) < halfUnit + 6 || ((roadZ - z) * sign > 0 && (roadZ - z) * sign < halfUnit + 102),
  }
}
export const freightRoute = (s: Sim) => s.phase === 'arrival' || s.phase === 'departure' || s.phase === 'runround'
export const serviceWait = (s: Sim) => freightRoute(s) && !!s.service
export const mainHeld = (s: Sim) => {
  const local = passenger(s)
  if (local) return local.holding
  if (s.phase === 'arrival') return track(s.tail + WAGON / 2, 'main').z > roadZ - 5.5
  if (s.job !== 'roundtrip') return false
  if (s.phase === 'runround') return s.electric > -18
  return (
    s.phase === 'departure' &&
    (s.exchangeDone
      ? track(s.car - WAGON / 2, 'relief').z < roadZ + 5.5
      : track(s.electric + ELECTRIC / 2, 'relief').z > roadZ - 5.5)
  )
}
const lengths = [10, 6, 5]
export function railGreen(s: Sim, main = false) {
  if (main ? !mainHeld(s) || s.warning < 2.8 : !s.heldRoad || s.timer < 2.8) return false
  const lo = main ? 0 : -18,
    hi = main ? platformX : -18
  return s.traffic.every((x, i) => x < lo - 4.8 - lengths[i] / 2 || x > hi + 4.8 + lengths[i] / 2)
}
export function stationTick(s: Sim) {
  if (s.service) {
    const local = passenger(s)!
    const gap = (roadZ - local.z) * local.sign - halfUnit
    if (gap > 9 || gap < 0 || railGreen(s, true)) s.serviceTime += STEP
    if (s.serviceTime >= serviceDuration) {
      s.service = 0
      s.serviceTime = 0
    }
  } else if (!freightRoute(s) && s.elapsed >= s.booked && s.phase !== 'done') {
    s.service = 1 + Math.round((s.booked - firstService) / interval)
    s.booked += interval
  }
  const main = mainHeld(s)
  s.warning = main ? s.warning + STEP : 0
  const speeds = [7.2, -8.5, 7.2]
  for (let i = 0; i < 3; i++) {
    const speed = speeds[i],
      x = s.traffic[i],
      dir = Math.sign(speed)
    const front = x + (dir * lengths[i]) / 2
    // The bus and car share a lane. Wait at the first road light until
    // there's room for the whole following vehicle beyond the last rail.
    const ahead = i === 0 ? 2 : 0
    const leading = s.traffic[ahead]
    const queued = i !== 1 && leading > x && leading - x < 10
    const blockedExit = i !== 1 && leading > x && leading - lengths[ahead] / 2 < platformX + 4.8 + lengths[i] + 1
    const stop = (line: number) => {
      const gap = (line - front) * dir
      return gap > 5.8 && gap < 7
    }
    // A bus and a following car cannot queue between the crossings.
    // Meter eastbound traffic at the first light, letting vehicles
    // already past W clear all four station roads.
    if (queued || (main && stop(dir > 0 ? -18 : platformX)) || ((s.heldRoad || blockedExit) && stop(-18))) continue
    const next = x + speed * STEP
    s.traffic[i] = next > 96 ? -102 : next < -104 ? 89 : next
  }
}

export const refuge = -78,
  turnback = 125,
  southEntry = 245,
  northEntry = -225
export const exchangeGap = (WAGON + ELECTRIC) / 2
export const electricPath = (s: Sim): StationRoute =>
  s.phase === 'runround'
    ? 'loop'
    : (s.phase === 'departure' || s.phase === 'dispatch' || s.phase === 'done') &&
        s.job !== 'inbound' &&
        (s.job === 'roundtrip' || !s.exchangeDone)
      ? 'relief'
      : 'main'
export const electricVisible = (s: Sim) =>
  s.job === 'roundtrip' ||
  (s.job === 'inbound'
    ? s.phase === 'request' || s.phase === 'arrival'
    : s.phase === 'departure' && !serviceWait(s))
export const electricForward = (s: Sim) =>
  s.phase === 'runround' || (s.phase === 'departure' && (s.job === 'roundtrip' ? s.exchangeDone : !s.exchangeDone))

// From a standing start, allow both ends to clear the crossover before
// changing the route and reversing. Use distance along the actual bypass.
export function runRound(s: Sim) {
  const a = loopDistance(refuge),
    b = loopDistance(turnback)
  const t = clamp((s.timer - 2) / 31, 0, 1)
  if (s.electric > 42 && s.electric < 50 && !railGreen(s, true)) {
    s.timer -= STEP
    return
  }
  s.electric = a + (b - a) * t * t * (3 - 2 * t)
  if (s.timer >= 36) {
    s.phase = 'departure'
    s.timer = 0
    s.electric = turnback
  }
}
