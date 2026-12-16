import { black, ivory, yellow, type Model } from './kit'
import { TOLERANCE } from './track'
import { signs } from './steps'

// Local Z is the loading datum. Keep the walking lane clear and the
// upright end markers beyond the 2.80 m step and flag envelope.
export function loadingMarks(m: Model, tolerance = TOLERANCE, paintOnlySide?: number) {
  for (const side of signs) {
    const x = side * 2.9
    m.box(0x444846, side * 2.22, -0.117, 0, 1.51, 0.116, 2 * tolerance + 0.44)
    m.box(ivory, side * 2.22, -0.046, 0, 1.5, 0.022, 0.107)
    for (const end of signs) {
      const z = end * tolerance
      m.box(yellow, side * 2.22, -0.045, z, 1.5, 0.023, 0.136)
      if (side === paintOnlySide) continue
      m.box(black, x, 0.013, z, 0.175, 0.137, 0.248)
      m.box(yellow, x, 0.404, z, 0.11, 0.645, 0.136)
      m.box(black, x, 0.826, z, 0.11, 0.199, 0.136)
      m.box(yellow, x, 1.045, z, 0.11, 0.239, 0.136)
      m.box(ivory, x, 1.187, z, 0.12, 0.046, 0.145)
    }
  }
}
