import * as T from 'three'
import { Model, PI, ivory, black, iron, steel, glass, green, v, choose, withSeed, rand } from '../kit'
import { distantTree, shrubs, tree } from '../planting'
import { vehicle } from '../street'
import { lots, parked, type TownPiece } from './lots'
import type { Road } from './layout'
import type { Stream } from './stream'

const plaster = [0xe9b562, 0xedc191, 0xf6daa1, 0xe39773, 0xd4d8bc, 0xf4cf86]
const tiles = [0xcd5734, 0xb64c2a, 0xd66a46, 0x9d4432, 0xa84825, 0xda7944]
const frames = 0xffefcf,
  plinth = 0x9c8b7b
const sides = [-1, 1]
const hip = new T.BufferGeometry()
// Unit hip roof, short ridge, separate face normals.
const A = [-1, 0, -1],
  B = [1, 0, -1],
  C = [1, 0, 1],
  D = [-1, 0, 1],
  E = [0, 1, -0.62],
  F = [0, 1, 0.62]
hip.setAttribute(
  'position',
  new T.Float32BufferAttribute([A, E, B, B, E, F, B, F, C, C, F, D, D, F, E, A, D, E].flat(), 3),
)
hip.computeVertexNormals()

function roof(m: Model, color: number, x: number, h: number, w: number, l: number, rise: number) {
  m.box(0x664337, x, h, 0, w + 0.66, 0.23, l + 0.67)
  m.part(hip, color, x, h + 0.09, 0, w / 2 + 0.39, rise, l / 2 + 0.38)
  m.box(0xe18250, x, h + rise + 0.12, 0, 0.2, 0.16, l * 0.64)
  for (const a of sides) {
    const edge = x + a * (w / 2 + 0.31)
    m.box(0x735145, edge, h - 0.08, 0, 0.13, 0.16, l + 0.78)
    for (let i = 1; i < 10; i++) {
      const s = i / 10
      m.box(
        i % 2 ? 0xa64a2c : 0xb75636,
        x + (w / 2 + 0.39) * a * (1 - s),
        h + 0.09 + rise * s,
        0,
        0.072,
        0.054,
        (l + 0.71) * (1 - s * 0.38),
      )
    }
    for (const z of sides)
      m.box(0x795b49, x + (w / 2 + 0.08) * a, (h - 0.1) / 2, z * (l / 2 - 0.32), 0.115, h, 0.115)
  }
  for (const z of [-0.26, 0.27]) {
    if (l < 14 && z > 0) continue
    m.box(0x9b563d, x - 0.64, h + rise - 0.23, z * l, 0.58, 2.1, 0.69)
    m.box(0x754c3b, x - 0.64, h + rise + 0.84, z * l, 0.77, 0.17, 0.86)
    m.box(0xb75f42, x - 0.64, h + rise + 1, z * l, 0.44, 0.28, 0.43)
  }
}

function windowBay(m: Model, x: number, y: number, z: number, side: number, w = 1.35, h = 1.68) {
  m.box(0x786859, x + side * 0.032, y + 0.04, z, 0.11, h + 0.24, w + 0.22)
  m.box(frames, x + side * 0.08, y, z, 0.11, h + 0.16, w + 0.16)
  m.box(choose([0x324654, 0x466173, 0x273b4b, 0x566d74]), x + side * 0.14, y, z, 0.06, h, w)
  m.box(0xe2d2b8, x + side * 0.18, y + 0.02, z, 0.07, h, 0.068)
  m.box(0xdfceb3, x + side * 0.18, y + h * 0.24, z, 0.07, 0.07, w)
  m.box(frames, x + side * 0.15, y - h / 2 - 0.08, z, 0.4, 0.14, w + 0.4)
  if (rand() < 0.24) m.box(0xdacaae, x + side * 0.185, y + h * 0.34, z, 0.08, h * 0.32, w + 0.04)
}
function fence(m: Model, x: number, z: number, w: number, l: number) {
  m.box(0xa19786, x, 0.07, z, w + 0.14, 0.37, l + 0.14)
  for (const y of [0.48, 1.15]) m.box(0x315842, x, y, z, w + 0.07, 0.084, l + 0.07)
  for (let i = 0; i <= 8; i++)
    m.box(
      i % 4 ? 0x36604d : 0x938875,
      x + w * (i / 8 - 0.5),
      0.64,
      z + l * (i / 8 - 0.5),
      i % 4 ? 0.07 : 0.19,
      1.41,
      i % 4 ? 0.07 : 0.19,
    )
}
function home(m: Model, p: TownPiece, far: boolean) {
  const k = p.variant,
    station = p.building === 'station',
    small = p.building === 'cottage'
  const w = station ? 9 : small ? 7 : 9,
    l = station ? 25 : small ? 8 : 11
  const floors = station || (!small && k % 3 === 1) ? 2 : 1,
    h = floors * 3.23 + 0.82
  const x = station ? -1 : small ? 1.7 : 0.6
  m.box(station ? 0xf0b64f : plaster[k], x, h / 2, 0, w, h, l)
  if (far) {
    m.part(hip, tiles[k], x, h, 0, w / 2 + 0.39, station ? 2.45 : 1.98, l / 2 + 0.38)
    if (!station) distantTree(m, -5.08, -4.75, 7.3 + k * 0.68, true, -0.16, true)
    return
  }
  m.box(plinth, x, 0.17, 0, w + 0.21, 0.69, l + 0.21)
  m.box(frames, x, h - 0.18, 0, w + 0.34, 0.29, l + 0.34)
  roof(m, tiles[k], x, h, w, l, station ? 2.45 : 1.98)
  for (const a of sides) {
    const face = x + (a * w) / 2
    for (let i = 0; i < floors; i++) {
      const y = 2.02 + i * 3.22
      if (i && a > 0) m.box(0xffdfae, x, y - 1.6, 0, w + 0.23, 0.18, l + 0.23)
      const n = station ? 4 : 1
      for (let j = -n; j <= n; j++) {
        if (station && i && j === 0 && a > 0) continue
        const z = j * (station ? 2.68 : small ? 2.45 : 3.26)
        if (!i && (station ? j % 3 === 0 : j === 0)) {
          m.box(frames, face + 0.08 * a, 1.43, z, 0.19, 2.9, 1.83)
          m.box(k % 2 ? 0x38625c : 0x735039, face + 0.18 * a, 1.35, z, 0.12, 2.8, 1.57)
          for (const d of sides) m.box(glass, face + 0.26 * a, 1.85, z + d * 0.33, 0.064, 1.16, 0.52)
          m.box(0x9d8e78, face + 0.48 * a, 0.06, z, 1.1, 0.28, 2.07)
        } else windowBay(m, face, y, z, a, station ? 1.21 : 1.45)
      }
      for (const d of sides) {
        m.box(frames, x + d * w * 0.233, y, (l * a) / 2, 1.49, 1.85, 0.19)
        m.box(glass, x + d * w * 0.233, y, (l * a) / 2 + a * 0.11, 1.27, 1.62, 0.12)
        m.box(frames, x + d * w * 0.233, y, (l * a) / 2 + a * 0.18, 0.07, 1.63, 0.045)
      }
    }
  }
  if (station) {
    const face = x + w / 2
    m.box(0xd5c0a3, 0, -0.12, 0, 13.9, 0.27, 28.96)
    m.box(0xa3492b, face + 1.58, 3.54, 0, 3.38, 0.22, 19, 0, 0, -0.13)
    for (let i = -2; i <= 2; i++) {
      const z = 4.5 * i
      m.cyl(green, face + 2.9, 1.62, z, 0.086, 3.4)
      m.box(green, face + 1.47, 3.18, z, 3.16, 0.13, 0.12)
      for (const a of sides) m.line(green, v(face + 2.88, 2.39, z), v(face + 2.88, 3.22, z + 0.87 * a), 0.064)
    }
    for (const z of [-10.75, -4, 4, 10.75]) {
      m.box(0x905330, face + 0.85, 0.58, z, 0.61, 0.12, 2.44)
      m.box(0xa66737, face + 0.57, 0.95, z, 0.11, 0.63, 2.44)
      for (const d of sides) m.box(iron, face + 0.85, 0.29, z + d * 0.92, 0.47, 0.54, 0.11)
    }
    m.cyl(iron, face + 0.16, 5.79, 0, 0.95, 0.35, 'x', 32)
    m.cyl(ivory, face + 0.35, 5.79, 0, 0.84, 0.11, 'x', 32)
    for (let i = 0; i < 12; i++) {
      const angle = (i * PI) / 6
      m.box(
        iron,
        face + 0.42,
        5.79 + 0.72 * Math.cos(angle),
        0.72 * Math.sin(angle),
        0.042,
        i % 3 ? 0.112 : 0.19,
        0.052,
        angle,
      )
    }
    m.box(iron, face + 0.44, 6.05, 0, 0.06, 0.65, 0.074)
    m.box(iron, face + 0.44, 5.79, 0.211, 0.07, 0.095, 0.54)
    m.cyl(iron, face + 0.49, 5.79, 0, 0.081, 0.08, 'x')
    for (const z of [-12.94, 12.94]) shrubs(m, face + 1.2, z, 1.05)
    return
  }
  const b = lots[p.building]
  const front = b.h / 2 - 0.3
  m.box(0xd1b995, front - 1.3, -0.13, 0, 3.6, 0.18, 1.8)
  for (const a of sides) {
    const len = b.w / 2 - 1.6
    fence(m, front, a * (len / 2 + 1.32), 0, len)
    fence(m, 0, a * (b.w / 2 - 0.28), b.h - 0.6, 0)
    shrubs(m, front - 1, a * 3.38, 0.9)
    if (small)
      for (let j = 0; j < 4; j++) m.box(j % 2 ? 0x6a8929 : 0x988642, -5.7, 0.02, a * (1 + 1.14 * j), 4, 0.31, 0.68)
  }
  tree(m, -5.08, -4.75, 7.3 + k * 0.68, true, -0.16, true)
}

function block(m: Model, p: TownPiece, far: boolean) {
  const k = p.variant,
    shop = p.building === 'shop'
  const l = shop ? 17 : 27,
    w = shop ? 9 : 11
  const floors = shop ? 1 + (k % 2) : 4 + (k % 3),
    h = floors * 3.04 + 0.56
  const wall = shop ? plaster[k] : [0xe9d9c7, 0xe4cfb5, 0xcacac6, 0xf7debc, 0xeacdb0, 0xeacba3][k]
  const accent = [0xc98443, 0xc97142, 0x899474, 0x40807c, 0x987159, 0x977054][k]
  m.box(wall, 0, h / 2, 0, w, h, l)
  if (far) {
    if (shop) m.part(hip, tiles[k], 0, h, 0, w / 2 + 0.39, 1.58, l / 2 + 0.38)
    else m.box(0x736d68, 0, h, 0, w + 0.65, 0.28, l + 0.6)
    for (const a of sides)
      for (let i = 0; i < floors; i++) m.box(0x788080, (a * w) / 2, 1.88 + i * 3.04, 0, 0.18, 1.4, l - 1.8)
    return
  }
  m.box(plinth, 0, 0.14, 0, w + 0.18, 0.72, l + 0.23)
  if (shop) roof(m, tiles[k], 0, h, w, l, 1.58)
  else {
    m.box(0x736d68, 0, h, 0, w + 0.65, 0.28, l + 0.6)
    m.box(0xafa79b, -1, h + 0.81, -2, 4.52, 1.63, 6.1)
    for (const z of [-11, 7, 11]) {
      m.box(0xa6a098, 1, h + 0.67, z, 1.29, 1.35, 1.6)
      m.cyl(steel, 1, h + 2.35, z, 0.042, 3.54)
      for (let j = 0; j < 3; j++) m.box(steel, 1, h + 3 + j * 0.44, z, 0.048, 0.045, 2.01 - 0.32 * j)
    }
  }
  for (const a of sides) {
    const x = (a * w) / 2
    for (let i = 0; i < floors; i++) {
      const y = 1.98 + i * 3.04
      for (let j = shop ? -2 : -4; j <= (shop ? 2 : 4); j++) {
        const z = j * (shop ? 3.22 : 2.99)
        if (!i && j === 0) {
          m.box(0x42545b, x + 0.13 * a, 1.39, z, 0.31, 2.85, 2.15)
          m.box(steel, x + 0.31 * a, 1.43, z, 0.06, 2.86, 0.11)
          m.box(accent, x + a * 0.81, 2.97, z, 1.83, 0.21, 2.91)
        } else if (!i && shop) {
          m.box(glass, x + 0.09 * a, 1.56, z, 0.27, 2.15, 2.83)
          for (let t = -3; t <= 3; t++)
            m.box(t % 2 ? frames : accent, x + a * 0.77, 2.84, z + t * 0.42, 1.53, 0.14, 0.42, 0, 0, -0.28 * a)
        } else {
          windowBay(m, x, y, z, a, 1.57, 1.56)
          if (!shop && i > 0 && [2, 3].includes(Math.abs(j))) {
            m.box(0xebe0c9, x + 0.61 * a, y - 1.11, z, 1.46, 0.21, 2.89)
            m.box(accent, x + 1.23 * a, y - 0.61, z, 0.21, 0.94, 2.89)
            for (const d of sides) m.box(0xb9ae96, x + 0.66 * a, y - 0.64, z + d * 1.38, 1.18, 0.92, 0.109)
            if (rand() < 0.4)
              m.box(choose([0xaf4735, 0x54835e, 0x688933]), x + 1.25 * a, y - 0.06, z, 0.35, 0.32, 1.3)
          }
        }
      }
      if (!shop)
        for (const d of sides) {
          m.box(0xffefcf, 2.4 * d, y, (a * l) / 2, 1.79, 1.87, 0.21)
          m.box(glass, 2.4 * d, y, (a * l) / 2 + a * 0.12, 1.47, 1.62, 0.13)
        }
    }
    if (!shop) {
      m.box(accent, x, 0.56, 0, 0.15, 0.37, l)
      tree(m, 0, 14.18 * a, 13 + rand() * 3, true, -0.16, true)
      shrubs(m, 6.58, a * 8.2, 1.44)
    }
  }
}

function factory(m: Model, p: TownPiece, far: boolean) {
  const mill = p.building === 'mill',
    k = p.variant
  const w = mill ? 19 : 13,
    l = mill ? 29 : 21,
    h = mill ? 9 : 7
  const x = -1.24
  const wall = mill
    ? [0xd4cbbc, 0xdcbf9b, 0xc9c5b7, 0xb7bdba, 0xd6cbbc, 0xe7d0ac][k]
    : [0xaf5635, 0xc76c45, 0xa96448, 0xce9161, 0xab6952, 0xc9845e][k]
  const blue = [0x2873af, 0x427876, 0x4c758e, 0x4a697e, 0x2d6798, 0x3c7368][k]
  m.box(0xaaa18e, 0, -0.15, 0, w + 5.9, 0.15, l + 2.9)
  m.box(wall, x, h / 2, 0, w, h, l)
  if (far) {
    m.box(mill ? 0x99928a : blue, x, h + 0.55, 0, w + 0.69, 1.12, l + 0.48)
    return
  }
  m.box(plinth, x, 0.36, 0, w + 0.13, 0.98, l + 0.12)
  const n = mill ? 5 : 1
  const pitch = l / n
  for (let i = 0; i < n; i++) {
    const z = (i + 0.5) * pitch - l / 2
    if (mill) {
      m.profile(
        wall,
        [
          [-pitch / 2, 0],
          [-pitch / 2, 2.3],
          [pitch / 2, 0],
        ],
        x,
        h,
        z,
        w,
        0,
        -PI / 2,
      )
      m.box(glass, x, h + 1.14, z - pitch / 2 - 0.07, w - 0.54, 1.99, 0.16)
      for (let a = -4; a <= 4; a++) m.box(wall, x + 2.1 * a, h + 1, z - pitch / 2 - 0.17, 0.13, 2.28, 0.12)
      m.box(0x99928a, x, h + 1.22, z, w + 0.74, 0.23, Math.hypot(pitch, 2.3) + 0.29, Math.atan2(2.3, pitch))
    } else {
      m.profile(
        wall,
        [
          [-w / 2, 0],
          [0, 2],
          [w / 2, 0],
        ],
        x,
        h,
        0,
        l,
      )
      for (const d of sides) {
        const slope = Math.atan2(2, w / 2)
        m.box(blue, x + (d * w) / 4, h + 1, 0, Math.hypot(w / 2, 2) + 0.62, 0.25, l + 0.61, 0, 0, -d * slope)
        for (let j = -10; j <= 10; j++)
          m.box(0x4083b1, x + (d * w) / 4, h + 1.14, j, Math.hypot(w / 2, 2) + 0.6, 0.049, 0.084, 0, 0, -d * slope)
      }
    }
  }
  for (const a of sides) {
    const face = x + (a * w) / 2
    for (let z = -(l - 1) / 2; z < l / 2; z += 3.5) {
      m.box(0xc2b39e, face, h / 2, z, 0.49, h, 0.32)
      if (z + 3 > l / 2) continue
      m.box(glass, face + a * 0.1, h - 1.96, z + 1.74, 0.19, 2.26, 2.95)
      for (const d of sides) m.box(0x909a95, face + a * 0.23, h - 1.96, z + 1.74 + d * 0.53, 0.081, 2.3, 0.063)
      m.box(steel, face + a * 0.23, h - 1.94, z + 1.74, 0.081, 0.072, 3)
    }
    for (let j = -2; j <= 2; j++) {
      const cx = x + (j * (w - 1)) / 5,
        z = (a * l) / 2,
        span = (w - 1) / 5 - 0.36
      m.box(glass, cx, h * 0.54, z, span, 2.75, 0.22)
      m.box(steel, cx, h * 0.54, z + a * 0.12, 0.065, 2.78, 0.14)
      for (const d of sides) m.box(steel, cx, h * 0.54 + d * 0.48, z + a * 0.12, span, 0.069, 0.14)
      m.box(plinth, cx, h * 0.54 - 1.42, z + a * 0.1, span + 0.28, 0.152, 0.38)
    }
    for (const d of sides) {
      m.cyl(0x736359, face + 0.16 * a, h / 2, d * (l / 2 - 0.28), 0.094, h)
      const z = d * l * 0.226
      m.box(blue, face + a * 0.33, 2.08, z, 0.28, 4.21, 5.51)
      m.box(iron, face + a * 0.49, 2.08, z, 0.089, 4.14, 0.074)
      m.box(steel, face + a * 0.33, 4.21, z, 0.39, 0.17, 6.66)
    }
  }
  const f = x + w / 2
  m.box(blue, f + 1.89, 4.66, 0, 4, 0.18, l * 0.83, 0, 0, -0.11)
  for (const i of [-1, 0, 1]) {
    m.box(blue, f + 3.46, 2.14, i * l * 0.38, 0.15, 4.56, 0.16)
    m.line(blue, v(f + 3.46, 3.32, i * l * 0.38), v(f + 2, 4.55, i * l * 0.38), 0.09, 0.12)
  }
  for (let j = 0; j < 7; j++) m.box(0xd09a52, f + 1.76, j * 0.24, 1.5, 1.35, 0.2, 1.62)
}

function industry(m: Model, p: TownPiece, far: boolean) {
  if (p.building === 'chimney') {
    m.box(0xb36a44, 0, 2.16, 0, 5.8, 4.61, 5.8)
    const height = [33, 25.5, 19, 41, 28, 22][p.variant]
    const stripe = height / 9
    for (let i = 0; i < 9; i++) {
      const r = 2.31 - i * 0.117
      m.cyl(
        i % 2 ? 0xefe1c9 : 0xb44832,
        0,
        4.32 + (i + 0.5) * stripe,
        0,
        r,
        stripe + 0.02,
        'y',
        18,
        (r - 0.117) / r,
      )
    }
    m.cyl(iron, 0, height + 4.42, 0, 1.39, 0.24, 'y', 18)
    m.cyl(black, 0, height + 4.56, 0, 1.11, 0.07, 'y', 18)
  } else if (p.building === 'tanks') {
    m.box(0xadaba2, 0, -0.06, 0, 14.95, 0.28, 23.98)
    for (const z of [-7.3, 0, 7.3]) {
      const h = [12, 14, 16, 10, 9, 18][p.variant]
      m.cyl(0xf6e9d8, 0, h / 2, z, 3.21, h, 'y', 20)
      m.cyl(0xe4d6c6, 0, h + 0.5, z, 3.27, 1, 'y', 20, 0.13)
      if (far) continue
      m.torus(0xd69932, 0, h + 0.82, z, 3.23, 0.061, 'y')
      for (let j = 0; j < 14; j++)
        m.box(
          0xcc9926,
          3.17 * Math.sin((j * PI) / 7),
          h + 0.36,
          z + 3.17 * Math.cos((j * PI) / 7),
          0.064,
          1,
          0.065,
        )
      for (const d of sides) m.box(0xdd9c25, 3.32, h / 2, z + d * 0.42, 0.068, h + 1.31, 0.075)
      for (let i = 0; i <= h / 0.5; i++) m.box(0xdd9c25, 3.32, 0.5 * i, z, 0.062, 0.054, 0.92)
      m.box(0x984633, 4.41, 4.85, z, 3, 0.32, 0.38)
    }
    m.cyl(0x884433, 5.68, 4.85, 0, 0.21, 23, 'z')
  } else if (!far) {
    m.box(0xc8b69b, 0, -0.11, 0, 21.98, 0.16, 27.98)
    for (const a of sides) for (const z of [-11, 0, 11]) m.box(iron, -5 + 4 * a, 2.51, z, 0.24, 5.21, 0.23)
    for (const a of sides) m.box(0x686b68, -5 + 2.4 * a, 5.53, 0, 5.23, 0.26, 25, 0, 0, -0.23 * a)
    for (const x of [-7.3, -3.3, 2, 7])
      for (const z of [-9, -3, 4, 10]) {
        if (rand() < 0.24) continue
        const h = 6 + rand() * 10
        for (let j = 0; j < h; j++)
          m.box(choose([0xc48340, 0xe7ab5a, 0xe49947]), x, 0.18 * j, z, 2.76, 0.161, 5.33)
        for (const d of sides) m.box(iron, x, 0.09 * h - 0.08, z + d * 1.92, 2.81, 0.18 * h + 0.075, 0.065)
      }
  }
}

function garden(m: Model, p: TownPiece) {
  if (p.building === 'garden') {
    for (const a of sides) {
      fence(m, 0, a * 6.8, 16.7, 0)
      fence(m, a * 8.28, 0, 0, 13.68)
    }
    m.box([0x537550, 0x697948, 0x985241, 0x426876, 0x866441, 0x538368][p.variant], -5, 1.14, -3, 4, 2.52, 4.6)
    roof(m, 0x714534, -5, 2.46, 4, 4.7, 1.1)
    windowBay(m, -3, 1.37, -4.01, 1, 1.2, 0.84)
    m.box(0x704831, -2.96, 0.96, -2.11, 0.16, 2.08, 1.26)
    for (const y of [0.26, 1.71]) m.box(0xa37047, -2.85, y, -2.11, 0.092, 0.14, 1.25)
    m.line(0xa37047, v(-2.85, 0.28, -2.66), v(-2.85, 1.69, -1.54), 0.113)
    for (let i = 0; i < 6; i++) {
      const z = 1.94 * i - 5
      m.box(0x866342, 2.5, -0.05, z, 8.7, 0.29, 1.63)
      for (let j = 0; j < 12; j++) {
        m.stone(i % 2 ? 0x628931 : 0x859d25, j * 0.68 - 1.3, 0.28, z, 0.45, 0.27 + rand() * 0.28, 0.56)
        if (i % 2) m.stone(0xe95926, j * 0.68 - 1.28, 0.6, z, 0.11, 0.11, 0.11)
      }
    }
    tree(m, -5, 3.8, 7, false, 0, true)
  } else if (p.building === 'park') {
    m.box(0xcaaa79, 0, -0.116, 0, 17, 0.15, 1.59)
    for (const a of sides) {
      tree(m, a * 3.1, -6, 9 + rand() * 2, false, -0.1, true)
      tree(m, a * 4.2, 6, 12 + rand() * 6, true, -0.1, true)
      shrubs(m, a * 4.5, -3.75, 1.6)
      m.box(0xa56131, a * 4, 0.44, 1.46, 2.44, 0.15, 0.61)
      for (const d of sides) m.box(iron, a * 4 + d, 0.2, 1.46, 0.11, 0.55, 0.47)
    }
  } else if (p.building === 'lamp') {
    m.cyl([green, 0x295a4b, 0x46525b, 0x24587e, 0x6a6645, 0xaab3b4][p.variant], 0, 0.72, 0, 0.19, 1.77)
    m.cyl(steel, 0, 3.62, 0, 0.101, 7.44, 'y', 8, 0.65)
    m.line(steel, v(0, 7.24, 0), v(1.43, 7.92, 0), 0.087)
    m.box(0xe6e1d8, 1.78, 7.88, 0, 1.32, 0.19, 0.61)
    m.box(0xffedb5, 1.78, 7.71, 0, 0.97, 0.17, 0.48)
  } else if (p.building === 'bus') {
    m.box(0x968d83, 0, -0.14, 0, 5.98, 0.19, 15.95)
    const bus = vehicle(0, p.variant)
    bus.rotation.y = PI / 2
    bus.position.set(0.9, -0.04, 0)
    m.add(bus)
    m.box(green, -2, 2.74, 2, 1.84, 0.18, 6.11)
    for (const z of [-0.8, 4.8]) m.box(green, -2.61, 1.32, z, 0.11, 2.77, 0.11)
    m.box(0xc88440, -2, 0.54, 2, 0.47, 0.12, 4.81)
    m.box(steel, -2, 1.55, -4, 0.09, 3.1, 0.09)
    m.box(0x2d6797, -2, 2.83, -4, 0.18, 0.81, 0.82)
  } else {
    tree(m, 0, 0, (p.building === 'poplar' ? 13 : 7) + p.variant * 0.74, p.building === 'poplar', -0.16, true)
  }
}

export function buildingModel(p: TownPiece, far = false) {
  const m = new Model()
  withSeed(p.variant * 27893 + 5, () => {
    switch (p.building) {
      case 'house':
      case 'station':
      case 'cottage':
        home(m, p, far)
        break
      case 'shop':
      case 'flats':
        block(m, p, far)
        break
      case 'mill':
      case 'workshop':
        factory(m, p, far)
        break
      case 'timber':
      case 'chimney':
      case 'tanks':
        industry(m, p, far)
        break
      case 'car':
      case 'coach':
      case 'lorry':
        if (!far) m.add(vehicle(p.building === 'coach' ? 0 : p.building === 'lorry' ? 1 : 2, p.variant))
        break
      default:
        if (!far) garden(m, p)
        else if (p.building === 'tree' || p.building === 'poplar' || p.building === 'park')
          distantTree(
            m,
            0,
            0,
            (p.building === 'poplar' ? 13 : 7) + p.variant * 0.74,
            p.building === 'poplar',
            -0.16,
            true,
          )
    }
  })
  m.position.set(-p.y, 0, p.x)
  m.rotation.y = (-p.heading * PI) / 2
  return m
}

export function townModels(stream: Stream, pieces: TownPiece[], roads: Road[]) {
  const blocks = new Map<string, TownPiece[]>()
  for (const p of pieces) {
    const key = Math.floor(p.x / 64) + ',' + Math.floor(p.y / 64)
    let group = blocks.get(key)
    if (!group) blocks.set(key, (group = []))
    group.push(p)
  }
  for (const group of blocks.values()) {
    const x = Math.floor(group[0].x / 64) * 64 + 32,
      y = Math.floor(group[0].y / 64) * 64 + 32
    const build = (far: boolean) => (root: Model) => {
      root.userData.parcels = group
      for (const p of group) {
        const model = buildingModel(p, far)
        if (!far && parked(p.building)) {
          const street = roads.find(
            (r) =>
              p.x >= Math.min(r.x, r.x2) - 3.7 &&
              p.x <= Math.max(r.x, r.x2) + 3.7 &&
              p.y >= Math.min(r.y, r.y2) - 3.7 &&
              p.y <= Math.max(r.y, r.y2) + 3.7,
          )
          model.position.y = street ? (street.y === street.y2 ? -0.074 : -0.083) : -0.18
        }
        root.absorb(model)
      }
    }
    stream.add(-y, x, 465, build(false), build(true))
  }
}
