import { clamp } from './track'

// World-space samples are independent of tile order, camera and reloads.
export function hash(x: number, y: number) {
  let h = Math.imul(x, 0x1f1f1f1f) ^ Math.imul(y, 0x76ad452b)
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b)
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

export function smooth(t: number) {
  t = clamp(t, 0, 1)
  return t * t * (3 - 2 * t)
}

export function noise(x: number, y: number) {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = smooth(x - i),
    v = smooth(y - j)
  const a = hash(i, j) * (1 - u) + hash(i + 1, j) * u
  return a + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u - a) * v
}
