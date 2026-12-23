import { mainX, outerX } from './gauge'
import * as T from 'three'
import { receiveSun } from './shadows'
import { Model, PI, rand, choose, child, v } from './kit'
import { roadZ, track, J3, I2 } from './sim'

import { tree as crownTree, shrubs as thicket } from './planting'
import { meadowPlane } from './meadow'
// The planted strips in the numbered orders sit between operating
// tracks. Keep the taller poplars columnar and the hedges clipped.
export function tree(m: Model, x: number, z: number, h: number, poplar = false) {
  crownTree(m, x, z, h, poplar, -0.23, x > -34 && x < 33, poplar ? 0.61 : 0.75)
}
export function shrubs(m: Model, x: number, z: number, h: number) {
  thicket(m, x, z, h * 0.52, -0.22)
}
export { daylight as lighting } from './sky'

export class Triangles {
  p: number[] = []
  private colors: number[] = []
  private palette = new Map<number, T.Color>()
  add(a: T.Vector3, b: T.Vector3, c: T.Vector3, color: number, lighten = 1) {
    // A single verge can contain tens of thousands of blades, all drawn
    // from a handful of colours. Convert each swatch to linear RGB once.
    let col = this.palette.get(color)
    if (!col) this.palette.set(color, (col = new T.Color(color)))
    this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
    this.colors.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r * lighten, col.g * lighten, col.b * lighten)
  }
  build(scene: T.Object3D, lit: boolean, material?: T.Material) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    geo.computeVertexNormals()
    const opts = { vertexColors: true, side: T.DoubleSide }
    const mesh = new T.Mesh(
      geo,
      material ?? (lit ? new T.MeshLambertMaterial(opts) : new T.MeshBasicMaterial(opts)),
    )
    mesh.userData.tile = true
    if (lit) receiveSun(mesh)
    scene.add(mesh)
  }
}

export { roadZ } from './sim'
export function landscape(scene: T.Scene) {
  meadowPlane(scene)
  const ground = child(scene)
  for (let j = 0; j < 320; j++) {
    const a = rand() * 2 * PI,
      r = 84 + rand() * 22
    const x = r * Math.sin(a),
      z = r * Math.cos(a) * 1.72 + 33 + Math.max(0, Math.cos(a)) ** 4 * 98
    // Keep the passenger line, works lead and oil spur clear.
    const u = x > -10 && x < 34 ? (x < 5 ? -13 : 41) : Math.cos(a) > 0 && x < -24 ? Math.min(-49, x) : x
    crownTree(ground, u, z, 7 + rand() * 12, j % 4 === 0, -0.27, false, 0.75)
  }
  ground.finish()
  for (let k = -75; k < 155; k += 25) {
    const trees = child(scene)
    for (let i = 0; i < 7; i++) {
      const z = k + rand() * 25
      if (Math.abs(z - roadZ) > 7) tree(trees, 35 + rand() * 8, z, 7 + rand() * 10, i % 2 === 0)
      if (Math.abs(z - roadZ) > 6) tree(trees, -50 - rand() * 10, z, 7 + rand() * 11, i % 2 === 1)
    }
    for (let i = 0; i < 3; i++) {
      const z = k + i * 8.1 + 2
      if (z < 55) tree(trees, -28 - rand() * 4, z, 10 + rand() * 9, true)
      if (z < 3 || (z > 49 && Math.abs(z - roadZ) > 7)) tree(trees, 31 + rand() * 7, z, 7 + rand() * 9, true)
      if (z > 44 && z < 141 && Math.abs(z - roadZ) > 7 && Math.abs(z - 89) > 10 && Math.abs(z - 119) > 11)
        tree(trees, z < 60 ? -26.55 : -6.55, z, 8 + rand() * 5, true)
      if (z < -6) tree(trees, -23 - rand() * 7, z, 8 + rand() * 8, i % 2 === 0)
    }
    for (let i = 0; i < 13; i++) {
      const z = k + rand() * 25
      if (z > 38 || z < 0) shrubs(trees, 29.2, z, 0.83 + rand())
      if (z < 4 || (z > 37 && z < 58)) shrubs(trees, -25, z, 1.05 + rand())
      if (z > 36 && Math.abs(z - roadZ) > 6) shrubs(trees, -4.35, z, 0.65 + rand() * 0.68)
    }
    trees.finish()
  }
  const boundary = child(scene)
  for (let i = 0; i < 15; i++) {
    const z = 181 + i * 5.2
    tree(boundary, 33 + rand() * 6, z, 9 + rand() * 8, i % 2 === 0)
    shrubs(boundary, 29.2, z, 1.2 + rand())
  }
  for (let i = 0; i < 6; i++) shrubs(boundary, -8.7, 172 + i * 2.1, 1.26)
  for (let i = 0; i < 4; i++) tree(boundary, -25, 161 + 4.68 * i, 9 + i * 1.81, true)
  boundary.finish()
  // A seeded ground cover layer follows the routes. Leave the gauge,
  // ballast shoulders, road and working paths clear.
  for (let k = -55; k < 248; k += 18) {
    const patch = new Triangles()
    for (let i = 0; i < 2900; i++) {
      const s = k + rand() * 18
      const branch = s > 0 && i % 2 === 0
      const dx = (rand() > 0.5 ? 1 : -1) * (1.63 + rand() ** 1.65 * 5.76)
      const { x, z } = track(s, branch && s > I2 ? 'grain' : branch, dx)
      if (
        s > 149 &&
        ((x < -15 && z < 197) ||
          (x < -9.24 && z > 203) ||
          (x < -6 && z < 167) ||
          (x < -1.7 && z > 241) ||
          (x < -4 && Math.abs(x - track(z + 5.1, 'grain').x) < 2.2) ||
          (s > 191 && x > -1.8))
      )
        continue
      if (
        Math.abs(x) < 1.68 ||
        (z > J3 && Math.abs(x - track(z + Math.min(0.62, (z - J3) * 0.021), 'three').x) < 1.8) ||
        Math.abs(x - mainX) < 1.78 ||
        Math.abs(x - outerX) < 1.73 ||
        (x < -6.3 && Math.abs(z - roadZ) < 5.4) ||
        (x < -19.8 && z > 80) ||
        (z > 77.95 && z < 102.14 && Math.abs(x + 15.384) < 0.91) ||
        (x < -5.8 && z > 2 && z < 24)
      )
        continue
      if (!branch && s > 0 && Math.abs(x - track(s + (s / 65) * 3).x) < 1.86) continue
      const h = (0.102 + rand() ** 2 * 0.389) * Math.min(1, Math.abs(dx) - 1.25)
      grass(patch, x, z, h, i % 15 === 0)
    }
    patch.build(scene, true)
  }
}

export function grass(patch: Triangles, x: number, z: number, h: number, flower: boolean, base = -0.278) {
  const c = choose([0x79852b, 0x768126, 0x7c9a2d, 0x9a9c2d, 0x70892b, 0x638128, 0xad962f, 0x5d7924])
  for (let j = 0; j < 4; j++) {
    const a = rand() * PI * 2,
      l = h * (0.58 + rand() * 0.73),
      u = x + j * 0.067 - 0.115,
      w = z + rand() * 0.12
    patch.add(
      v(u - 0.044, base, w),
      v(u + 0.051, base + 0.004, w - 0.033),
      v(u + 0.134 * Math.sin(a), l + base + 0.005, w + 0.13 * Math.cos(a)),
      c,
      1.68,
    )
  }
  if (flower) {
    const y = h + base - 0.002
    patch.add(v(x - 0.016, base + 0.008, z), v(x + 0.016, base + 0.008, z), v(x, y, z), 0x5c7324)
    patch.add(
      v(x - 0.082, y + 0.036, z),
      v(x + 0.075, y + 0.063, z),
      v(x, y - 0.024, z + 0.051),
      choose([0xffb51a, 0xffda43, 0xffe590, 0xe14f20]),
    )
  }
}
