import * as T from 'three'
import { Model, PI, rand, v } from './kit'

// Keep identical vertices on neighbouring facets together. Darker lower
// faces give the clusters depth even outside the sun's shadow map.
function crown(detail: number) {
  const g = new T.IcosahedronGeometry(1, detail)
  const p = g.attributes.position
  const colors: number[] = []
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const r = 1 + 0.13 * Math.cos(x * 7 - y * 4 + z * 2) + 0.066 * Math.cos(z * 11 + y * 3)
    p.setXYZ(i, r * x + 0.11 * y, r * y, r * z)
    const light = 0.79 + 0.35 * y + 0.1 * Math.sin(z * 12 + x * 3)
    colors.push(light * (1 + 0.18 * y), light, light * (1 - 0.18 * y))
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}
const round = crown(1),
  leaf = crown(0)
const foliage = [
  [0x29461c, 0x45711e, 0x86a725, 0xafbd22],
  [0x203f28, 0x386126, 0x678e1d, 0x91ac29],
  [0x344c16, 0x5c8114, 0xa0b21c, 0xc0c927],
  [0x233d2c, 0x446e31, 0x779638, 0x9aaa31],
]
const palette = () => foliage[Math.floor(rand() * foliage.length)]

// The same palette and proportions as the foreground models. Above the
// tree line, a single crown is enough to preserve the distant silhouette.
export function distantTree(
  m: Model,
  x: number,
  z: number,
  h: number,
  poplar: boolean,
  base: number,
  far: boolean,
) {
  const p = palette(),
    a = rand() * 2 * PI
  const w = h * (poplar ? 0.116 : 0.413)
  const crown = h * (poplar ? 0.45 : 0.35)
  const y = base + h * (poplar ? 0.55 : 0.6)
  if (far) {
    m.part(leaf, p[1], x, y, z, w, crown * 1.18, w, 0, a)
    return
  }
  m.part(leaf, p[0], x, y - crown * 0.34, z, w, crown * 0.87, w, 0, a)
  m.part(leaf, p[1], x + w * 0.4, y, z - w * 0.13, w * 0.78, crown * 0.86, w * 0.81, 0, a + 1)
  m.part(leaf, p[2], x - w * 0.22, y + crown * 0.45, z, w * 0.66, crown * 0.69, w * 0.7, 0, a + 2)
  if (!poplar) m.box(0x58432f, x, base + h * 0.16, z, 0.41, h * 0.46, 0.43)
}

export function tree(
  m: Model,
  x: number,
  z: number,
  h: number,
  poplar = false,
  base = 0,
  detailed = false,
  spread = 1,
) {
  const w = h * spread * (poplar ? 0.093 : 0.28),
    p = palette()
  const phase = rand() * PI * 2
  const root = base + h * (poplar ? 0.24 : 0.42)
  const n = poplar ? 9 : 7
  m.box(0x58432f, x, base + h * 0.21, z, 0.21 + h * 0.014, h * 0.59, 0.19 + h * 0.015)
  m.part(round, p[0], x, base + h * 0.54, z, w * 0.94, h * (poplar ? 0.41 : 0.29), w, 0, phase)
  for (let j = 0; j < n; j++) {
    const t = j / (n - 1),
      a = phase + j * 2.4
    const radius = w * (poplar ? 0.84 - 0.45 * t : 0.62 + 0.21 * rand())
    const d = w * (poplar ? 0.46 - 0.23 * t : 0.97 - 0.82 * t)
    const u = x + d * Math.sin(a),
      q = z + d * Math.cos(a)
    const y = root + h * t * (poplar ? 0.705 : 0.39) + rand() * h * 0.04
    const height = poplar ? 0.192 * h * (1 - 0.57 * t) : radius * (0.86 + 0.44 * rand())
    const shade = t < 0.29 ? 0 : t < 0.64 ? 1 : 2
    m.part(detailed ? round : leaf, p[shade], u, y, q, radius, height, radius, 0.14, a, -0.14)
    if (detailed && j < 3 && !poplar) m.line(0x58432f, v(x, root - h * 0.18, z), v(u, y, q), h * 0.014, h * 0.016)
    if (detailed || j % 2 === 0) {
      const b = a + 1.23
      m.part(
        leaf,
        p[shade + 1],
        u + Math.sin(b) * radius * 0.76,
        y + height * 0.41,
        q + Math.cos(b) * radius * 0.78,
        radius * 0.61,
        height * 0.71,
        radius * 0.62,
        -0.13,
        b,
        0.23,
      )
      if (detailed)
        m.part(
          leaf,
          p[shade + 1],
          u + Math.sin(a) * radius * 0.79,
          y + height * 0.08,
          q + Math.cos(a) * radius * 0.76,
          radius * 0.5,
          height * 0.75,
          radius * 0.57,
          0,
          a,
          0.12,
        )
    }
  }
}

export function shrubs(m: Model, x: number, z: number, h: number, base = 0) {
  const p = palette()
  const a = rand() * 2 * PI
  m.part(leaf, p[0], x, base + h * 0.2, z, h * 0.93, h * 0.58, h * 0.85, 0, a)
  for (let j = 0; j < 5; j++) {
    const b = a + j * 2.4,
      r = h * (0.28 + rand() * 0.32)
    const u = x + Math.sin(b) * h * 0.7,
      q = z + Math.cos(b) * h * 0.62
    m.part(leaf, p[j % 2], u, base + 0.24 * h, q, r * 1.16, r * 1.07, r, 0, b)
    m.part(
      leaf,
      p[1 + (j % 2)],
      u - 0.13 * h,
      base + 0.24 * h + 0.66 * r,
      q,
      r * 0.83,
      r * 0.94,
      r * 0.91,
      -0.33,
      b,
    )
    if (j % 2)
      m.part(leaf, p[3], u + 0.27 * h, base + 0.27 * h + 0.78 * r, q, r * 0.59, r * 0.68, r * 0.51, 0.21, a, 0.24)
  }
}
