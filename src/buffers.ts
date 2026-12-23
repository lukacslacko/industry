// One stroke describes the two facing sets of buffers. The standing cut
// stays secured. The approaching cut moves the full stroke and each pair
// of plungers takes up half of it.
export type BufferStroke = {
  speed: number
  age: number
  peakTime: number
  offset: number
}

export function bufferStroke(speed: number, mass: number): BufferStroke {
  // For a critically damped spring, x(t) = v t exp(-t / tau), with
  // tau proportional to sqrt(mass). Limit the combined travel to 18 cm
  // even in a hard impact. A nudge at rest takes very little time.
  const v = Math.abs(speed)
  const peakTime = Math.min(0.31 * Math.sqrt(mass), (0.18 * Math.E) / v, 0.06 + v * 3)
  return { speed, peakTime, age: 0, offset: 0 }
}

// Return the signed offset from first touch, including the fractional
// tick after first touch. Compute from elapsed time so a save during the
// stroke settles at exactly the same joint without another impact.
export function settleBuffers(s: { buffer: BufferStroke | null; v: number }, dt: number) {
  const b = s.buffer!
  const { speed, peakTime } = b
  b.age += dt
  if (b.age <= peakTime) {
    const t = b.age / peakTime
    const decay = speed * Math.exp(-t)
    b.offset = decay * b.age
    s.v = decay * (1 - t)
  } else {
    // The automatic brake takes hold as the spring unloads. Ease back
    // to the joint with zero final velocity and no second bounce.
    const peak = (speed * peakTime) / Math.E
    const release = Math.max(peakTime * 2.8, Math.abs(peak) * 5)
    const t = (b.age - peakTime) / release
    if (t >= 1) {
      s.buffer = null
      s.v = 0
      return 0
    }
    b.offset = peak * (1 + 3 * t) * (1 - t) ** 3
    s.v = ((-12 * peak) / release) * t * (1 - t) ** 2
  }
  return b.offset
}
