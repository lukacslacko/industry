import * as T from 'three'
import { Model, rand, withSeed, choose } from '../kit'
import { tree, shrubs, Triangles, grass } from '../landscape'
import { hash, smooth, noise, Land } from './landform'
import { release } from './stream'

const size = 96
const waterLevel = -0.62
const meadow = new T.Color(0x93aa46)
const ochre = new T.Color(0xc3b75b)
const cool = new T.Color(0x51752d)
const dust = new T.Color(0xb69b72)
const stone = new T.Color(0x93806a)
const shore = new T.Color(0xc2ad77)
const soil = new T.Color(0x766c42)
const water = new T.Color(0x287a98)
const shallows = new T.Color(0x73b1a1)

function grain() {
  const n = 256,
    pixels = new Uint8Array(n * n * 4)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const p = (j * n + i) * 4
      const light = 136 + hash(i, j) * 78 + noise(i / 4, j / 4) * 34
      pixels[p] = pixels[p + 1] = pixels[p + 2] = light
      pixels[p + 3] = 255
    }
  const map = new T.DataTexture(pixels, n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}
const groundMaterial = new T.MeshLambertMaterial({ vertexColors: true, map: grain() })
const waterMaterial = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x9eccdd, shininess: 40 })
const blades = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })

// Every edge is sampled on the same global lattice. Central differences
// use the extra row on either side, including at a tile boundary.
function surface(tile: Model, land: Land, x0: number, y0: number) {
  const n = size / 2,
    step = size / n
  const side = n + 3,
    heights = new Float32Array(side * side)
  const geo = new T.PlaneGeometry(size, size, n, n).rotateX(-Math.PI / 2)
  const { position, normal, uv } = geo.attributes
  const colors = new T.BufferAttribute(new Float32Array(position.count * 3), 3)
  let wet = false
  const col = new T.Color()
  for (let j = -1; j <= n + 1; j++)
    for (let i = -1; i <= n + 1; i++) {
      const x = x0 + (i - n / 2) * step,
        y = y0 + (j - n / 2) * step
      const k = (j + 1) * side + i + 1
      const r = land.rail.distance(x, y),
        h = land.hard.distance(x, y),
        b = land.banks.distance(x, y)
      const height = land.height(x, y, r, h, b)
      heights[k] = height
      if (i < 0 || j < 0 || i > n || j > n) continue
      const index = j * (n + 1) + i
      position.setY(index, height)
      uv.setXY(index, i / 6, j / 6)
      if (height < waterLevel) wet = true
      const patch = noise(x / 21, y / 21) * 0.72 + noise(x / 6, y / 6) * 0.28
      col
        .copy(meadow)
        .lerp(ochre, smooth((patch - 0.39) * 2))
        .lerp(cool, smooth((0.53 - patch) * 2))
      col.lerp(cool, smooth(height / 32) * 0.37)
      col.lerp(dust, smooth((2 - h + patch) / 3) * 0.86)
      col.lerp(stone, smooth((-1.5 - r + patch * 0.65) / 2.3))
      col.lerp(shore, smooth((3 - b) / 3))
      col.multiplyScalar(0.94 + hash(x, y) * 0.29)
      colors.setXYZ(index, col.r, col.g, col.b)
    }
  const normalVector = new T.Vector3()
  for (let j = 0; j <= n; j++)
    for (let i = 0; i <= n; i++) {
      const k = (j + 1) * side + i + 1,
        index = j * (n + 1) + i
      // Plan X is world Z. Plan Y is negative world X.
      normalVector
        .set(heights[k + side] - heights[k - side], step * 2, heights[k - 1] - heights[k + 1])
        .normalize()
      normal.setXYZ(index, normalVector.x, normalVector.y, normalVector.z)
      if (normalVector.y < 0.92) {
        col.fromBufferAttribute(colors, index).lerp(soil, smooth((0.92 - normalVector.y) * 4) * 0.68)
        colors.setXYZ(index, col.r, col.g, col.b)
      }
    }
  // Plane grid columns originally run along world X.
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i)
    position.setX(i, -position.getZ(i))
    position.setZ(i, u)
  }
  geo.setAttribute('color', colors)
  const mesh = new T.Mesh(geo, groundMaterial)
  mesh.position.set(-y0, 0, x0)
  mesh.userData.tile = true
  mesh.receiveShadow = true
  tile.add(mesh)
  if (!wet) return
  const pool = new T.PlaneGeometry(size, size, n, n).rotateX(-Math.PI / 2)
  const ps = pool.attributes.position,
    tints = new T.BufferAttribute(new Float32Array(ps.count * 3), 3)
  for (let i = 0; i < ps.count; i++) {
    const x = x0 + ps.getZ(i),
      y = y0 - ps.getX(i)
    const t = land.banks.distance(x, y)
    col
      .copy(water)
      .lerp(shallows, smooth((t + 6) / 6))
      .multiplyScalar(0.92 + 0.19 * noise(x / 6, y / 6))
    tints.setXYZ(i, col.r, col.g, col.b)
    ps.setY(i, waterLevel + 0.025 * noise(x * 1.1, y * 0.25))
  }
  pool.setAttribute('color', tints)
  pool.computeVertexNormals()
  const river = new T.Mesh(pool, waterMaterial)
  river.position.set(-y0, 0, x0)
  river.userData.tile = true
  river.receiveShadow = true
  tile.add(river)
}

// Groups of trees leave clearings between them. The same seed determines
// the grove edge, understory and distant crowns on every visit.
function grove(tile: Model, land: Land, x0: number, y0: number) {
  const woods = land.woods.filter(
    (b) => Math.abs(x0 - b.x) < (b.w + size) / 2 && Math.abs(y0 - b.y) < (b.h + size) / 2,
  )
  const dense = new Model()
  tile.add(dense)
  for (let i = 0; i < 320; i++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const gap = Math.min(land.rail.distance(x, y), land.hard.distance(x, y))
    const b = land.banks.distance(x, y)
    if (b < -0.3) {
      if (b < -2)
        tile.box(
          choose([0x96d5df, 0x68bbcc, 0x4ca3ba]),
          -y,
          waterLevel + 0.031,
          x,
          0.084,
          0.013,
          0.5 + rand() * 2.9,
        )
      continue
    }
    const patch = noise(x / 28 + 19, y / 28) * 0.64 + noise(x / 7, y / 7) * 0.36
    const forest = woods.some((q) => Math.abs(x - q.x) < q.w / 2 && Math.abs(y - q.y) < q.h / 2)
    const height = land.height(x, y)
    const bank = b < 5
    if (
      gap > 4.5 &&
      b > 1 &&
      (forest || (gap > 10 && land.rail.distance(x, y) > 22) || bank) &&
      patch > (forest ? 0.22 : bank ? 0.44 : height > 2 ? 0.48 : 0.58) &&
      rand() < (forest ? 0.78 : 0.48)
    ) {
      const poplar = rand() < (bank ? 0.58 : 0.19)
      const h = 6 + rand() * 7 + (poplar ? 4 : 0)
      if (forest || gap < 22 || bank) tree(dense, -y, x, h, poplar, height - 0.14, true)
      else {
        const r = h * (poplar ? 0.108 : 0.285)
        dense.box(0x625133, -y, height + h * 0.23, x, 0.34, h * 0.6, 0.34)
        for (let j = 0; j < 4; j++)
          dense.stone(
            choose(j < 2 ? [0x395b24, 0x426325] : [0x68872e, 0x85942d, 0x618021]),
            -y + r * Math.sin(j * 2.39) * 0.55,
            height + h * (0.43 + 0.102 * j),
            x + r * Math.cos(j * 2.39) * 0.55,
            r,
            h * 0.28,
            r,
            0,
            j,
          )
      }
    } else if (gap > 1.3 && (bank || forest || patch > 0.48) && rand() < 0.49) {
      shrubs(dense, -y, x, 0.55 + rand() * 1.16, height)
    }
  }
  tile.finish(false)
  dense.finish()
}

function verge(tile: Model, land: Land, x0: number, y0: number) {
  const bladesMesh = new Triangles()
  for (let j = 0; j < 4800; j++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const gap = land.rail.distance(x, y)
    if (gap < -3.2 || land.hard.distance(x, y) < 0.4 || land.banks.distance(x, y) < 1.5) continue
    if (gap > 6 || land.height(x, y) > 0) continue
    const h = (0.25 + rand() ** 2 * 0.42) * Math.min(1, (gap + 3.45) * 0.82)
    for (let i = 0; i < 9; i++) grass(bladesMesh, -y + rand() * 0.46, x + rand() * 0.57, h, i === 0 && j % 6 === 0)
  }
  if (bladesMesh.p.length) bladesMesh.build(tile, true, blades)
}

export function terrain(scene: T.Scene, land: Land) {
  const tiles = new Map<string, Model>()
  let lastX = Infinity,
    lastY = Infinity
  return (wx: number, wz: number) => {
    const x = wz,
      y = -wx
    if ((lastX - x) ** 2 + (lastY - y) ** 2 < 100) return
    lastX = x
    lastY = y
    const needed = new Set<string>()
    const cx = Math.round(x / size),
      cy = Math.round(y / size)
    for (let i = cx - 6; i <= cx + 6; i++)
      for (let j = cy - 6; j <= cy + 6; j++) {
        const d = Math.hypot(i * size - x, j * size - y)
        const load = (name: string, range: number, build: typeof surface) => {
          const id = name + i + ',' + j
          if (d > range + (tiles.has(id) ? 35 : 0)) return
          needed.add(id)
          if (tiles.has(id)) return
          const tile = new Model()
          withSeed(hash(i + 15, j + 9) * 4294967296, () => build(tile, land, i * size, j * size))
          tiles.set(id, tile)
          scene.add(tile)
        }
        load('ground', 546, surface)
        load('grove', 410, grove)
        load('grass', 152, verge)
      }
    for (const [id, tile] of tiles)
      if (!needed.has(id)) {
        release(tile)
        tiles.delete(id)
      }
  }
}
