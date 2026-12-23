import { deskEye } from './sight'

export const sleeperDepth = 0.239
export const sleeperPitch = 0.7
export const paintWidth = 0.412
export const paintCentre = 2.63 / 2 - paintWidth / 2
export const stopYellow = 0xffdf00
export type StopMark = { at: number; side: number }

// Measured from the centre of the set. The visible lower edge of the
// windscreen is the lip of the gauge panel in cab coordinates. Put the
// near edge of the paint on that sightline, leaving its whole top visible.
const height = deskEye.y - 0.57
const ahead = 8.8 + 8.54 + 1.28 - deskEye.z
const slope = (deskEye.y - 2.97537) / (deskEye.z - 1.63428)
export const sightHeight = (distance: number) => height - (distance - ahead) * slope
export const stopOffset = (surface = -0.0925) => ahead + (height - surface) / slope + sleeperDepth / 2

// Facing increasing local Z, the driver's right is negative local X.
// The platform may be on either side of the train.
export function platformMarks(centre: number): StopMark[] {
  return [
    { at: centre - stopOffset(), side: 1 },
    { at: centre + stopOffset(), side: -1 },
  ]
}

type Seat = { at: number; minus?: boolean; plus?: boolean }

// Keep the paint, timber and fastenings together. Ease the displacement
// over three bays either way. Plan the whole straight before it is split
// into streamed sections so even a mark on a section boundary occurs once.
export function markedSleepers(start: number, end: number, marks: StopMark[]) {
  if (!marks.length || end <= start) return
  const seats = new Map<number, Seat>()
  const index = (s: number) => Math.round((s - start) / sleeperPitch)
  const nominal = (i: number) => start + i * sleeperPitch
  const last = Math.ceil((end - start) / sleeperPitch) - 1
  for (const { at, side } of marks) {
    if (at < start || at >= end) continue
    const i = Math.min(index(at), last)
    const prev = seats.get(i)
    const seat = prev ? { ...prev, at: (at + prev.at) / 2 } : { at }
    if (side < 0) seat.minus = true
    else seat.plus = true
    seats.set(i, seat)
  }
  if (!seats.size) return
  for (const [i, seat] of [...seats]) {
    for (const step of [-1, 1]) {
      for (let d = 1; d < 3; d++) {
        const j = i + step * d
        if (seats.has(j) || nominal(j) < start || nominal(j) >= end) break
        seats.set(j, { at: nominal(j) + (seat.at - nominal(i)) * (1 - d / 3) })
      }
    }
  }
  return (s: number) => seats.get(index(s))
}
