import { platformX } from './gauge'
import { tiledPanel } from './roofs'
import { loadingMarks } from './loading'
import { island } from './passenger'
import { stepSide } from './gauge'
import * as T from 'three'
import {
  Model,
  PI,
  v,
  black,
  iron,
  steel,
  ivory,
  yellow,
  glass,
  green,
  label,
  board,
  child,
  rand,
  choose,
} from './kit'
import { tree, shrubs, roadZ } from './landscape'
import { crate } from './stock'
import { Sim, DOCK, track, gateZ } from './sim'

const ochre = 0xf1b664,
  tile = 0xc74b24,
  brick = 0xb85530,
  blue = 0x2268ad,
  concrete = 0xaaa294
function windowAt(m: Model, x: number, y: number, z: number, w: number, h: number, color = ivory) {
  m.box(color, x, y, z, w + 0.207, h + 0.212, 0.137)
  m.box(0x28455b, x, y, z + 0.087, w, h, 0.051)
  m.box(0x516676, x - w * 0.236, y, z + 0.121, w * 0.42, h - 0.081, 0.016)
  m.box(color, x, y, z + 0.124, 0.057, h, 0.051)
  m.box(color, x, y + h * 0.184, z + 0.134, w, 0.054, 0.05)
  m.box(color, x, y - h * 0.5 - 0.071, z + 0.073, w + 0.33, 0.131, 0.383)
}
function station(scene: T.Scene) {
  // Local X follows the platform, local Z faces the rails.
  const m = child(scene, platformX + 11.36, 0, 21)
  m.rotation.y = -PI / 2
  m.box(0xb1a69a, 0, 0.05, 4, 70, 0.59, 8)
  m.box(ivory, 0, 0.24, 8, 70, 0.27, 0.451)
  for (let i = -34; i < 35; i += 2) m.box(0x817e79, i, 0.348, 6.283, 0.018, 0.012, 3.417)
  m.box(ochre, 0, 4.032, 0, 23, 8.01, 8)
  m.box(0xab8263, 0, 0.734, 0, 23.2, 0.839, 8.198)
  for (const h of [4.04, 7.876]) m.box(ivory, 0, h, 0, 23.33, 0.271, 8.28)
  for (let j = -3; j <= 3; j++) {
    windowAt(m, 3.06 * j, 6, 4, 1.51, 2.22)
    if (j % 2 === 0) {
      m.box(0x754334, j * 3.06, 1.884, 4.13, 1.721, 3.056, 0.23)
      for (const t of [-1, 1]) m.box(glass, j * 3.06 + t * 0.39, 2.31, 4.268, 0.65, 1.47, 0.081)
    } else windowAt(m, j * 3.06, 2.293, 4, 1.47, 1.846, 0x974f30)
  }
  for (const a of [-1, 1]) {
    m.box(ivory, a * 11.12, 4.092, 4.079, 0.523, 7.78, 0.254)
    m.part(tiledPanel(24.39, 5.04, a), tile, 0, 9.075, a * 2.2, 24.39, 0.206, 5.04, a * 0.458)
    m.box(0x714939, 0, 7.94, a * 4.44, 24.51, 0.168, 0.146)
    for (const side of [-1, 1]) m.cyl(0x896957, a * 10.77, 4.11, side * 4.198, 0.082, 7.67)
    m.profile(
      ochre,
      [
        [-4, 0],
        [0, 2.093],
        [4, 0],
      ],
      a * 11.47,
      7.97,
      0,
      0.08,
      0,
      PI / 2,
    )
    for (const z of [-2.52, 0, 2.52]) for (const y of [2.29, 6]) m.box(glass, a * 11.523, y, z, 0.115, 1.94, 1.42)
    m.box(0x954531, a * 6.53, 9.89, -0.897, 0.743, 2.29, 0.755)
    m.box(0x64372b, a * 6.53, 11.114, -0.897, 0.9, 0.221, 0.903)
  }
  m.cyl(tile, 0, 10.223, 0, 0.149, 24.54, 'x', 8)
  for (const x of [-8, -4, 0, 4, 8]) {
    m.box(0x863a29, x, 9.544, 2.94, 1.65, 1.419, 1.093)
    m.box(glass, x, 9.595, 3.498, 1.33, 1.108, 0.041)
    m.box(0x502f25, x, 9.595, 3.54, 0.09, 1.105, 0.092)
    m.box(0x623a31, x, 10.318, 2.788, 2.04, 0.16, 1.862, 0.079)
  }
  m.box(0x99512e, 0, 3.847, 5.024, 20.15, 0.138, 2.163, 0.091)
  for (const x of [-9.8, -6, -2.19, 2.19, 6, 9.8]) {
    m.line(iron, v(x, 2.65, 4.1), v(x, 3.621, 5.727), 0.062)
    m.box(iron, x, 3.664, 5.06, 0.101, 0.096, 2.03)
  }
  label(m, 'GÖMÖRI', 0, 3.481, 5.99, 4.288, 0.803, 0, '#154879')
  for (const x of [-15, 14, 20]) {
    m.box(green, x, 0.824, 6.087, 2.362, 0.1, 0.476)
    for (let j = 0; j < 3; j++) m.box(green, x, 1.003 + 0.145 * j, 5.849, 2.346, 0.106, 0.085)
    for (const s of [-1, 1]) m.box(iron, x + s * 0.931, 0.593, 6.109, 0.09, 0.51, 0.451)
    m.box(0x938476, x + 2, 0.627, 6, 0.802, 0.677, 0.819)
    for (let j = 0; j < 14; j++)
      m.stone(
        choose([0x467729, 0x679123, 0xf0582c]),
        x + 1.717 + rand() * 0.535,
        1 + rand() * 0.249,
        5.75 + rand() * 0.523,
        0.197,
        0.161,
        0.18,
      )
  }
  for (const x of [-25, -13, 13, 25]) {
    m.cyl(green, x, 2.62, 7.142, 0.052, 5.123)
    m.box(iron, x, 5.123, 7.142, 0.834, 0.14, 0.349)
    m.box(ivory, x, 5.047, 7.142, 0.713, 0.071, 0.281)
    m.box(blue, x, 2.921, 7.13, 0.596, 0.661, 0.063)
    label(m, '1', x, 2.922, 7.175, 0.528, 0.59, 0, '#154879')
  }
  m.finish()
}
function housing(scene: T.Scene) {
  for (let i = -3; i < 6; i++) {
    const block = child(scene, 52 + rand() * 14, 0, i * 31)
    block.rotation.y = -PI / 2
    const base = choose([0xe5d0b1, 0xbab4a5, 0xded9c1]),
      n = 4 + Math.floor(rand() * 4)
    block.box(base, 0, n * 1.464, 0, 24.36, n * 2.929, 9.83)
    block.box(iron, 0, n * 2.928, 0, 24.58, 0.247, 10.121)
    block.box(base, -4, n * 2.929 + 0.74, 0, 5.4, 1.47, 3.76)
    block.box(iron, -4, n * 2.929 + 1.54, 0, 5.75, 0.17, 4.06)
    for (const side of [-1, 1]) {
      block.cyl(0x606974, 7 * side, n * 2.93 + 1.9, -1.6, 0.045, 4.26)
      for (let k = 0; k < 4; k++)
        block.box(0x75818c, 7 * side, n * 2.93 + 2.81 + 0.34 * k, -1.6, 1.75 - 0.24 * k, 0.042, 0.046)
      for (let k = 0; k < n; k++) {
        const h = 1.37 + k * 2.93
        block.box(ivory, 12.21 * side, h, 0.54, 0.1, 1.74, 1.62)
        for (const a of [-1, 1]) block.box(glass, 12.28 * side, h, 0.54 + a * 0.37, 0.06, 1.54, 0.66)
      }
    }
    for (let j = 0; j < n; j++)
      for (let k = -3; k <= 3; k++) {
        const h = 1.485 + j * 2.93
        block.box(0x53606b, k * 3.176, h, 4.94, 1.724, 1.581, 0.071)
        block.box(ivory, k * 3.176, h, 5.01, 0.073, 1.593, 0.091)
        block.box(0xfff0ce, k * 3.176, h - 0.832, 5.04, 1.915, 0.139, 0.18)
        if (Math.abs(k) === 2) {
          block.box(0xbb8e56, k * 3.176, h - 1.169, 5.435, 2.825, 0.181, 1.289)
          block.box(0xdfab6e, k * 3.176, h - 0.676, 6.026, 2.811, 0.87, 0.112)
        }
      }
    block.finish(false)
    const house = child(scene, 43, 0, i * 26 + 5 + (i === 2 ? -3 : 0))
    house.rotation.y = -PI / 2
    house.box(choose([0xffdfac, 0xf1b673, 0xe3d0ae]), 1, 2, 0, 14, 4.28, 7)
    for (const x of [-4, -1, 2, 5]) windowAt(house, x, 2.15, 3.54, 1.388, 1.916, 0x80523c)
    const clay = [tile, 0xb64c2a, 0xd86943, 0xac4c2b][(i + 3) % 4]
    for (const a of [-1, 1]) {
      house.part(tiledPanel(15.07, 4.122, a), clay, 1, 4.946, a * 1.885, 15.07, 0.182, 4.122, a * 0.416)
      house.box(0x714939, 1, 4.071, a * 3.76, 15.13, 0.143, 0.125)
      house.cyl(0x816457, 1 + a * 6.78, 1.971, 3.632, 0.081, 4.155)
    }
    house.cyl(clay, 1, 5.828, 0, 0.141, 15.17, 'x', 8)
    house.profile(
      ochre,
      [
        [-3.5, 0],
        [0, 1.647],
        [3.5, 0],
      ],
      1,
      4.082,
      0,
      13.962,
      0,
      PI / 2,
    )
    house.box(brick, 4.781, 5.65, 0.565, 0.918, 2.04, 0.731)
    house.finish()
  }
}

function sawmill(scene: T.Scene, x: number, z: number, n: number) {
  const m = child(scene, x, 0, z)
  m.box(brick, 0, 3.824, 0, n * 6, 8.02, 14)
  m.box(0x884426, 0, 0.582, 0, n * 6 + 0.13, 1.333, 14.06)
  for (let i = 0; i < n; i++) {
    const c = (i - n / 2) * 6 + 3
    m.profile(
      brick,
      [
        [-3, 0],
        [2.98, 2.73],
        [3, 0],
      ],
      c,
      7.79,
      0,
      14.017,
    )
    m.box(0x8296a0, c, 9.272, 0, 6.624, 0.156, 14.733, 0, 0, 0.423)
    m.box(0x405d69, c + 2.976, 9.195, 0, 0.147, 2.329, 13.838)
    for (const side of [-1, 1]) {
      const face = 7.08 * side
      m.box(0x294655, c, 4.753, face, 4.912, 3.646, 0.121)
      for (let j = 0; j < 9; j++)
        m.box(0x595457, c - 2.44 + j * 0.608, 4.753, face + 0.096 * side, 0.061, 3.721, 0.046)
      for (let h = 0; h < 6; h++) m.box(0x625248, c, 2.949 + h * 0.727, face + 0.09 * side, 4.998, 0.055, 0.061)
      m.box(0x9d4427, c - 2.84, 4.051, face, 0.418, 8.325, 0.478)
      for (let q = 0; q < 28; q++)
        m.box(
          choose([0xc56a45, 0xa84d29, 0xad4a2a]),
          c - 2.642 + rand() * 5.24,
          6.797 + rand() * 0.954,
          face - 0.048 * side,
          0.396,
          0.147,
          0.087,
        )
    }
  }
  for (const a of [-1, 1]) {
    const x = (n * 3 + 0.09) * a
    for (let j = 0; j < 3; j++) {
      m.box(glass, x, 4.8, j * 4.5 - 4.5, 0.078, 3.612, 4.065)
      m.box(0x893b27, x, 4.131, j * 4.5 - 6.67, 0.361, 8.494, 0.321)
      for (let k = 0; k < 5; k++) m.box(0x625248, x + a * 0.047, 4.8, j * 4.5 - 6.1 + k * 0.8, 0.056, 3.641, 0.052)
    }
    for (let k = 0; k < 4; k++) m.box(0x75634d, x + a * 0.063, 3.5 + k * 0.833, 0, 0.05, 0.057, 13.7)
    m.cyl(0xe9bd7c, a * (n * 3 + 0.686), 5.05, -6.04, 0.139, 10)
  }
  m.cyl(0xf2cc93, 0, 7.307, -7.639, 0.171, n * 6 + 2, 'x')
  for (let j = 0; j < 10; j++) m.cyl(0x9b826a, (j / 10 - 0.5) * 6 * n, 7.307, -7.639, 0.188, 0.14, 'x')
  m.finish()
}
function chimney(scene: T.Scene, x: number, z: number, h: number) {
  const m = child(scene, x, 0, z)
  for (let j = 0; j < 12; j++)
    m.cyl(
      j % 2 ? 0xd85432 : 0xffdfba,
      0,
      (h * (j + 0.5)) / 12,
      0,
      1.62 - 0.056 * j,
      h / 12 + 0.025,
      'y',
      16,
      1 - 0.056 / (1.62 - 0.056 * j),
    )
  m.cyl(0x58443f, 0, h, 0, 1.089, 0.49, 'y', 16)
  m.finish()
}
function tanks(scene: T.Scene, x: number, z: number) {
  const m = child(scene, x, 0, z)
  for (let j = 0; j < 3; j++) {
    const a = j * 6 - 6
    m.cyl(0x897968, 0, 0.25, a, 2.756, 0.928, 'y', 20)
    m.cyl(ivory, 0, 5.489, a, 2.568, 9.79, 'y', 24)
    m.cyl(0xf3dfbe, 0, 10.73, a, 2.574, 0.79, 'y', 24, 0.183)
    m.cyl(0xad9271, 0, 11.188, a, 0.481, 0.25)
    for (const h of [1.042, 5.693, 10.356]) m.torus(0xac9879, 0, h, a, 2.576, 0.04, 'y')
    m.torus(yellow, 0, 11.39, a, 2.403, 0.046, 'y')
    for (let i = 0; i < 12; i++)
      m.cyl(yellow, Math.sin((i * PI) / 6) * 2.403, 10.881, a + Math.cos((i * PI) / 6) * 2.401, 0.026, 1.017)
    m.cyl(yellow, 2.78, 5.789, a, 0.113, 11.81)
    m.cyl(yellow, 1.415, 11.675, a, 0.114, 2.94, 'x')
  }
  m.cyl(green, 3.2, 1.42, 0, 0.194, 18, 'z')
  for (const a of [2.793, 3.436]) m.cyl(steel, a, 6.05, -6.97, 0.046, 12)
  for (let k = 0; k < 30; k++) m.box(steel, 3.11, 0.36 + k * 0.385, -6.97, 0.691, 0.047, 0.043)
  m.finish()
}
function warehouse(scene: T.Scene) {
  const z = track(DOCK).z
  const m = child(scene, -18, 0, z)
  m.box(0xb8afa2, -5.409, 0.541, 0, 4.802, 1.442, 32)
  m.box(0xd3c4a9, -5.435, 1.307, 0, 4.88, 0.133, 32)
  for (let j = -32; j < 32; j++) m.box(j % 2 ? yellow : black, -2.992, 1.238, 0.245 + j * 0.5, 0.044, 0.224, 0.49)
  m.box(brick, -14.648, 4.59, 0, 14.02, 9.612, 34)
  for (const s of [-1, 1]) {
    m.box(blue, -14.668 + s * 3.6, 10.139, 0, 7.424, 0.211, 34.613, 0, 0, -s * 0.205)
    m.box(0x993f27, -7.542, 5.303, s * 6.163, 0.384, 8.11, 0.55)
    m.box(0x254c59, -7.609, 7.507, s * 8, 0.126, 2.332, 15.36)
    for (let j = 0; j < 19; j++) m.box(iron, -7.501, 7.48, s * (0.418 + j * 0.835), 0.081, 2.453, 0.063)
    m.box(iron, -7.479, 7.54, s * 8, 0.075, 0.085, 15.6)
  }
  for (let i = -2; i <= 2; i++) {
    const dz = i * 6.669
    m.box(i === 0 ? 0x251f20 : 0x265578, -7.534, 3.434, dz, 0.228, 4.144, 4.394)
    m.box(blue, -7.248, 5.5, dz, 0.466, 0.309, 4.829)
    if (i !== -1 && i !== 0) for (let k = 0; k < 3; k++) crate(m, -6.26 + k * 1.223, 1.39, dz + 2.122)
  }
  m.box(0x1c5995, -4.559, 6.231, 0, 6.503, 0.179, 33, 0, 0, -0.065)
  m.box(blue, -1.31, 5.931, 0, 0.205, 0.486, 33)
  for (let j = -3; j <= 3; j++) {
    const dz = j * 4.981 + 2.137 + (j === -1 ? -2.4 : j === 0 ? 1.68 : 0)
    // Solid bands occupy separate height intervals, with no paint layer
    // competing with the post or the neighbouring stripe.
    m.box(0x15477d, -3.328, 4.27275, dz, 0.157, 3.3985, 0.17)
    m.box(0x1c578a, -4.663, 5.849, dz, 6.303, 0.222, 0.161, 0, 0, -0.065)
    m.line(0x1c5380, v(-3.328, 4.296, dz), v(-4.506, 5.83, dz), 0.082)
    for (let t = 0; t < 6; t++) m.box(t % 2 ? yellow : black, -3.328, 1.4735 + t * 0.2, dz, 0.157, 0.2, 0.17)
  }
  for (const dz of [-12, -6, 0, 6, 12]) {
    m.box(iron, -4.165, 5.981, dz, 0.5, 0.09, 1.76)
    m.box(0xffffeb, -4.165, 5.924, dz, 0.429, 0.061, 1.669)
  }
  const dockLight = new T.PointLight(0xffe9bf, 11, 8)
  dockLight.position.set(-4.165, 5.704, 0)
  m.add(dockLight)
  label(m, 'W   •   RAKTÁR', -4.46, 5.385, -16.51, 5.08, 0.863, PI, '#11518b')
  label(m, 'W   •   RAKTÁR', -1.196, 5.98, 0, 4.678, 0.79, PI / 2, '#144889')
  const markerX = stepSide(0.49, 0.22)
  loadingMarks(m)
  m.box(iron, markerX, 0.51, -1.2, 0.082, 1.45, 0.082)
  board(m, 'W', markerX, 1.187, -1.2, 0.972, 0.473, '#ffbc1c', '#2f2420')
  m.finish()
  const plate = child(scene, -20.24, 1.404, z)
  plate.box(steel, 0, 0, 0, 1.723, 0.039, 1.903)
  plate.finish(false)
  return plate
}
export function grounds(scene: T.Scene) {
  station(scene)
  island(scene)
  housing(scene)
  sawmill(scene, -38, 41, 4)
  sawmill(scene, -10.51, 89, 1)
  sawmill(scene, -36, -18, 5)
  sawmill(scene, -7.5, 147, 1)
  chimney(scene, -11, 104, 30)
  chimney(scene, -39, 51, 38)
  tanks(scene, -11, 119)
  tanks(scene, -34, 6)
  const plate = warehouse(scene)
  const m = child(scene)
  for (let j = 0; j < 34; j++) {
    const z = j * 2 - 5
    if (Math.abs(z - roadZ) < 7) continue
    m.box(0x92877b, -24, 0.743, z, 0.213, 2.018, 1.977)
    m.box(concrete, -24, 1.727, z, 0.32, 0.127, 2.02)
    m.box(0xaba593, -24, 0.811, z - 0.98, 0.329, 2.199, 0.182)
    if (j % 5 === 0) tree(m, -23.204, z, 12 + rand() * 4, true)
    else if (j % 3 === 0) shrubs(m, -23.177, z, 1.516)
  }
  for (let j = 0; j < 23; j++) {
    const z = j * 2.92 + 27
    if (z < 39 || (z > 57 && z < 76)) continue
    if (j % 3 === 0) tree(m, z < 58 ? -25.63 : -5.77, z, 10 + rand() * 6, true)
  }
  // Continue the works boundary on both sides of the sliding gates.
  // The leaves run along the road face of the panels.
  const fenceZ = gateZ + 0.41
  for (const side of [-1, 1]) {
    for (let i = 0; i < (side < 0 ? 11 : 5); i++) {
      const x = -18 + side * (3.35 + i * 2.16)
      m.box(0x817c70, x, 0.88, fenceZ, 0.164, 2.32, 0.215)
      for (let k = 0; k < 5; k++)
        m.box(k === 0 ? 0x8e857a : 0xb3ad98, x + side * 1.08, 0.008 + k * 0.439, fenceZ, 2.087, 0.428, 0.092)
      m.box(concrete, x + side * 1.08, 2.022, fenceZ, 2.16, 0.084, 0.233)
      if (i > 2 && i % 3 === 0) shrubs(m, x, fenceZ - 0.94, 1.26)
    }
  }
  // A gravel footpath from the warehouse to the crossing cabinet.
  m.box(0xbaaa8c, -15.384, -0.224, 90.05, 1.66, 0.137, 24.1)
  for (let i = 0; i < 12; i++) m.box(0x99866e, -15.384, -0.15, 79.1 + 2 * i, 1.653, 0.015, 0.025)
  m.box(0xbdae94, -15.384, -0.226, 114.5, 1.66, 0.136, 24.8)
  // The row of poplars and wire fence continue beyond the neck.
  for (let i = 0; i < 26; i++) {
    const z = -12 - i * 2.75
    m.box(concrete, -10.6, 0.752, z, 0.121, 2.06, 0.121)
    for (let k = 0; k < 6; k++) m.box(0x50624c, -10.6, 0.028 + k * 0.326, z - 1.375, 0.023, 0.021, 2.75)
    if (i % 3 === 1) tree(m, -13.8, z, 10 + rand() * 4, true)
    if (i % 4 !== 0) shrubs(m, -11.33, z, 1.1 + rand() * 0.66)
  }
  for (let j = 0; j < 9; j++) {
    const x = j % 2 ? -16.5 : -8.63
    tree(m, x, -82 - j * 1.61, 8.9 + rand() * 4.2, true)
    shrubs(m, x * 0.87, -78 - j * 1.84, 1.26)
  }
  // A narrow path on the engine's ladder side.
  m.box(0xc4b595, -3.68, -0.256, 20, 3.12, 0.137, 10)
  for (let j = 0; j < 5; j++) m.box(0x938572, -3.68, -0.186, j * 2 + 15, 3.119, 0.011, 0.023)
  for (const z of [1, 24, 37, 56, -16, -39]) {
    const p = track(z, true, -3.65)
    m.cyl(0x566364, p.x, 3.296, p.z, 0.073, 7.1)
    m.line(steel, v(p.x, 6.81, p.z), v(p.x + 1.21, 7.44, p.z), 0.061)
    m.box(iron, p.x + 1.45, 7.451, p.z, 0.824, 0.138, 0.291)
    m.box(ivory, p.x + 1.45, 7.377, p.z, 0.671, 0.074, 0.205)
  }
  for (const z of [-16, 5, 22, 49, 55, 96, 115]) {
    const x = track(z, true, -6).x
    if (z < 79 && z !== 22) shrubs(m, x, z, 1.092)
  }
  m.finish()
  return (s: Sim) => {
    plate.visible = s.door > 0.85
    plate.position.z = track(s.car).z
  }
}
