// The whole sound bank is built locally, including for the file:// edition.
// All periodic layers run at a common reference speed of 480 rpm. Two turns
// of the crank fire eight cylinders. Give each a different valve and exhaust note.
export type Voice =
  | 'diesel'
  | 'electric'
  | 'knock'
  | 'fan'
  | 'starter'
  | 'fill'
  | 'vent'
  | 'roll'
  | 'grain'
  | 'oil'
  | 'timber'
  | 'warehouse'
  | 'joint'
  | 'buffer'
  | 'horn'
export const sampleRate = 24000
const tau = Math.PI * 2
const sin = (cycles: number) => Math.sin(cycles * tau)
const bank = new Map<Voice, Float32Array>()
export function sample(name: Voice) {
  const cached = bank.get(name)
  if (cached) return cached
  const loop = name !== 'joint' && name !== 'horn' && name !== 'buffer'
  const a = new Float32Array(sampleRate * (loop ? 3 : name === 'horn' ? 0.86 : 0.4))
  let seed = 7312 + name.charCodeAt(1)
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 2147483648 - 1
  }
  const cylinder = [1, 0.68, 0.83, 0.73, 0.97, 0.74, 0.91, 0.66]
  let bass = 0,
    mid = 0,
    treble = 0,
    previous = 0,
    grain = 0
  let peak = 0
  for (let i = 0; i < a.length; i++) {
    const t = i / sampleRate
    const n = noise()
    bass += (n - bass) * 0.041
    mid += (n - mid) * 0.23
    treble += (n - treble) * 0.68
    const high = n - treble
    const hiss = treble - mid
    const rumble = mid - bass
    const beat = 32 * t + 0.028 * sin(2 * t) + 0.018 * sin((13 * t) / 3)
    const phase = beat - Math.floor(beat)
    const strength = cylinder[Math.floor(beat) % 8]
    const puff = strength * Math.exp(-phase * 4)
    let v = 0
    switch (name) {
      case 'electric':
        v =
          0.47 * sin(98 * t) +
          0.18 * sin(196 * t) +
          0.09 * sin(392 * t + 0.09 * sin(7 * t)) +
          0.22 * bass +
          0.09 * rumble
        break
      case 'diesel':
        // Exhaust pressure pulse, two manifold resonances and block vibration.
        v =
          0.36 * sin(beat) +
          0.26 * sin(2 * beat) +
          0.11 * sin(beat / 2) +
          0.08 * sin(beat / 4) +
          puff * (1.15 * sin(phase * 3.4) + 0.44 * sin(phase * 5.7) + 0.63 * rumble) +
          0.17 * bass
        break
      case 'knock': {
        const u = (phase + 0.16) % 1
        v =
          strength * Math.exp(-u * 15) * (0.72 * sin(u * 19) + 0.47 * sin(u * 35) + 2.3 * hiss) +
          0.17 * puff * high +
          0.12 * rumble
        break
      }
      case 'fan':
        v =
          0.65 * rumble +
          0.4 * bass +
          0.09 * sin(185 * t + 0.06 * sin(8 * t)) +
          0.035 * sin(871 * t + 0.14 * sin(16 * t))
        break
      case 'starter':
        v =
          (0.48 + 0.38 * sin(8 * t)) * (0.3 * sin(152 * t) + 0.22 * sin(304 * t) + 0.29 * sin(71 * t) + rumble) +
          0.16 * hiss
        break
      case 'fill':
        v = (rumble + 0.39 * hiss + 0.056 * sin(414 * t + 0.14 * sin(5 * t))) * (0.85 + 0.13 * sin(9 * t))
        break
      case 'vent':
        v = hiss + 0.83 * high + 0.13 * rumble
        break
      case 'roll':
        v = bass + 0.28 * rumble + 0.08 * hiss + 0.03 * sin(94 * t + 0.21 * sin(4 * t))
        break
      case 'grain': {
        // Random strikes on a hollow hopper, over the granular flow.
        if (noise() > 0.963) grain = noise()
        const next = 1.893 * grain - 0.955 * previous
        previous = grain
        grain = next
        v =
          (0.43 * rumble + 0.58 * hiss + 0.23 * high + 0.098 * grain) *
          (0.88 + 0.09 * sin(3 * t) + 0.05 * sin((19 * t) / 3))
        break
      }
      case 'oil':
        v =
          0.29 * sin(49 * t) +
          0.19 * sin(98 * t) +
          0.07 * sin(294 * t) +
          (0.48 + 0.19 * sin(3 * t)) * rumble +
          0.1 * hiss
        break
      case 'timber':
        v =
          0.28 * sin(82 * t) +
          0.13 * sin(246 * t) +
          0.11 * sin(582 * t + 0.29 * sin(9 * t)) +
          (0.32 + 0.2 * sin(17 * t)) * rumble
        break
      case 'warehouse':
        v =
          0.18 * sin(63 * t) +
          0.11 * sin(126 * t) +
          0.08 * sin(357 * t + 0.11 * sin(6 * t)) +
          0.42 * rumble +
          0.07 * hiss
        break
      case 'buffer':
        // The metal faces click first, then the beam and body resonate.
        v =
          (0.85 * hiss + 0.3 * sin(1123 * t)) * Math.exp(-t * 86) +
          (0.46 * sin(355 * t) + 0.19 * sin(683 * t)) * Math.exp(-t * 24) +
          (0.82 * sin(83 * t) + 0.56 * sin(127 * t) + 0.81 * bass) * Math.exp(-t * 14)
        break
      case 'joint':
        for (const delay of [0, 0.025]) {
          const u = t - delay
          if (u < 0) continue
          v +=
            (delay ? 0.42 : 1) *
            ((1.1 * hiss + rumble) * Math.exp(-u * 148) +
              0.85 * sin(153 * u) * Math.exp(-u * 29) +
              0.4 * sin(468 * u) * Math.exp(-u * 23) +
              0.22 * sin(1267 * u) * Math.exp(-u * 18) +
              0.115 * sin(2455 * u) * Math.exp(-u * 15))
        }
        break
      case 'horn':
        for (const f of [311, 392]) {
          const b = f * (t + 0.004 * Math.exp(-t * 24)) + 0.015 * sin(5 * t)
          v += sin(b) + 0.54 * sin(b * 2) + 0.24 * sin(b * 3) + 0.19 * sin(b * 4) + 0.13 * hiss
        }
        v *= Math.min(1, t * 18, Math.max(0, (0.86 - t) * 6))
        break
    }
    a[i] = v
    peak = Math.max(peak, Math.abs(v))
  }
  // Wrap noisy layers smoothly without fading the crank at the loop point.
  const seam = (a[0] + a.at(-1)!) / 2
  for (let i = 0; i < a.length; i++) {
    const edge = Math.min(i, a.length - 1 - i)
    if (loop && edge < 24) a[i] = seam + ((a[i] - seam) * edge) / 24
    a[i] /= peak
  }
  bank.set(name, a)
  return a
}
