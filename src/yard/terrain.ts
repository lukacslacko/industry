import { groundMaterial, meadowTint } from '../meadow'
import * as T from 'three'
import { Model, rand, withSeed, choose } from '../kit'
import { tree, shrubs, distantTree } from '../planting'
import { Triangles, grass } from '../landscape'
import { hash, smooth, noise, Land, edgeDistance, fieldAt, nearby, waterLevel } from './landform'
import { cultivated, furrows, markRows, tintCrop } from './crops'
import { release } from './stream'
import { tileSize as size, distantLand } from './distance'

const cool = new T.Color(0x51752d)
const dust = new T.Color(0xb69b72)
const stone = new T.Color(0x93806a)
const shore = new T.Color(0xc2ad77)
const soil = new T.Color(0x766c42)
const shale = new T.Color(0xa1977d)
const water = new T.Color(0x286589)
const shallows = new T.Color(0x557c67)

// The long and short ripples share a periodic height field. Adjacent water
// tiles meet with the same texture coordinates and no change of phase.
function riverSurface() {
  const n = 256,
    pixels = new Uint8ClampedArray(n * n * 4)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const u = (i / n) * 2 * Math.PI,
        v = (j / n) * 2 * Math.PI
      const a = 3 * Math.sin(v * 4 + u * 2) + 1.2 * Math.sin(u * 7 - v * 10)
      const b =
        Math.sin(u * 33 + v * 5 + a) * 0.4 +
        Math.sin(u * 67 + v * 8 + a) * 0.33 +
        Math.sin(u * 15 - v * 3 + a) * 0.27
      const l = 183 + b * 63 + hash(i, j) * 18
      const t = (i + n * j) * 4
      pixels[t] = l
      pixels[t + 1] = l
      pixels[t + 2] = l
      pixels[t + 3] = 255
    }
  const map = new T.DataTexture(new Uint8Array(pixels.buffer), n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.repeat.set(8, 8)
  map.needsUpdate = true
  return new T.MeshPhongMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.105,
    vertexColors: true,
    specular: 0x9eccdd,
    shininess: 86,
    emissive: 0x091427,
  })
}
let waterMaterial: T.MeshPhongMaterial | undefined
const blades = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })

// Break steep sections into short, layered outcrops, following the local
// contour. The centre of each slab sits inside the sampled hillside.
const slab = new T.IcosahedronGeometry(1, 0)
const faces = slab.attributes.position
for (let i = 0; i < faces.count; i++) {
  const x = faces.getX(i),
    y = faces.getY(i),
    z = faces.getZ(i)
  faces.setXYZ(i, x + 0.23 * y, y + 0.21 * x * z, z * (1 - 0.16 * y))
}
slab.computeVertexNormals()
function outcrop(tile: Model, x: number, y: number, h: number, slope: T.Vector3) {
  const turn = Math.atan2(slope.x, slope.z)
  const k = hash(x, y)
  const shift = (hash(y + 39, x) - 0.5) * 2.9
  const width = 1.05 + k * 2.74
  const depth = 0.83 + 0.94 * hash(y, x + 23)
  const colour = k < 0.42 ? 0x776f5c : k < 0.68 ? 0x9c917a : 0x918676
  x -= shift * Math.sin(turn)
  y -= shift * Math.cos(turn)
  tile.part(slab, colour, -y, h - 0.19, x, width, 0.88 * depth, depth, 0.14, turn, -0.17)
  if (k > 0.48)
    tile.part(slab, 0xaba08b, -y, h + 0.53, x, width * 0.84, 0.64, depth * 0.79, 0.12, turn + 0.24, -0.17)
}

// Every edge is sampled on the same global lattice. Central differences
// use the extra row on either side, including at a tile boundary.
function surface(tile: Model, land: Land, x0: number, y0: number) {
  const fields = nearby(land.fields, x0, y0, size)
  const woods = fields.length ? nearby(land.woods, x0, y0, size) : []
  const n = size / 2,
    step = size / n
  const side = n + 3,
    heights = new Float32Array(side * side)
  const geo = new T.PlaneGeometry(size, size, n, n).rotateX(-Math.PI / 2)
  const { position, normal, uv } = geo.attributes
  const rows = fields.length ? new T.BufferAttribute(new Float32Array(position.count * 2), 2) : undefined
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
      const patch = meadowTint(col, x, y)
      const field = fields.length ? fieldAt(fields, x, y) : undefined
      if (field && rows && r > 2 && h > 2 && b > 3 && !woods.some((a) => edgeDistance(a, x, y) < 0)) {
        tintCrop(col, field, x, y)
        markRows(rows, index, field)
      }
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
        const x = x0 + (i - n / 2) * step,
          y = y0 + (j - n / 2) * step,
          h = heights[k]
        const seam = noise(x / 32 + h / 27, y / 32) * 0.68 + 0.32 * noise(y / 15 + h / 14, x / 22)
        const rock = smooth((0.93 - normalVector.y) * 4.3) * smooth((seam - 0.35) * 3.2)
        col.lerp(shale, rock)
        // Each rim sample belongs to just one tile.
        if (rock > 0.59 && h > 3 && i < n && j < n && hash(y, x) < rock * 0.47 && land.space(x, y, 5))
          outcrop(tile, x, y, h, normalVector)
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
  if (rows) geo.setAttribute('cropRows', rows)
  const mesh = new T.Mesh(geo, rows ? cultivated : groundMaterial)
  mesh.position.set(-y0, 0, x0)
  mesh.userData.tile = true
  mesh.receiveShadow = true
  tile.add(mesh)
  tile.finish()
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
      .lerp(shallows, smooth((t + 4 * noise(x / 7, y / 7) + 0.5) / 2.8))
      .multiplyScalar(0.92 + 0.19 * noise(x / 6, y / 6))
    tints.setXYZ(i, col.r, col.g, col.b)
    ps.setY(i, waterLevel + 0.025 * noise(x * 1.1, y * 0.25))
  }
  pool.setAttribute('color', tints)
  pool.computeVertexNormals()
  const river = new T.Mesh(pool, (waterMaterial ??= riverSurface()))
  river.position.set(-y0, 0, x0)
  river.userData.tile = true
  river.receiveShadow = true
  tile.add(river)
  bankPlants(tile, land, x0, y0)
}

function bankPlants(tile: Model, land: Land, x0: number, y0: number) {
  const reeds = new Triangles()
  for (let j = 0; j < 3200; j++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const b = land.banks.distance(x, y)
    if (b > 3 || land.rail.distance(x, y) < 0.4 || land.hard.distance(x, y) < 0.4) continue
    if (b < -1.1) {
      if (rand() < 0.045) {
        const l = 0.34 + rand() * 0.83
        for (let i = 0; i < 3; i++)
          tile.box(
            choose([0x93d1dc, 0x68aabb, 0x41879f]),
            -y + i * 0.13,
            waterLevel + 0.029,
            x + rand() * 0.66,
            0.034,
            0.01,
            l * rand(),
          )
      }
      continue
    }
    const patch = noise(x / 7, y / 7)
    const base = land.height(x, y)
    if (patch > 0.61 && b > 1.3 && rand() < 0.38) shrubs(tile, -y, x, rand() * 1.1 + 0.63, base - 0.17)
    if (patch > 0.46) {
      const h = 0.5 + rand() * 0.69
      for (let i = 0; i < 11; i++)
        grass(reeds, -y + rand() * 0.69 - 0.33, x + rand() * 0.65 - 0.32, h, false, base - 0.23)
    } else if (b > -0.3) {
      for (let i = 0; i < 4; i++) {
        const r = 0.11 + rand() * 0.24
        tile.stone(
          choose([0x9f9076, 0xb7af8b, 0x736d59, 0x8c8167]),
          -y + rand() * 0.55,
          base - 0.08,
          x + rand() * 0.47,
          r,
          r * 0.79,
          r * 0.87,
          0,
          i,
        )
      }
    }
  }
  tile.finish()
  if (reeds.p.length) reeds.build(tile, true, blades)
}

// Groups of trees leave clearings between them. The same seed determines
// the grove edge, understory and distant crowns on every visit.
function grove(tile: Model, land: Land, x0: number, y0: number, detail = 2) {
  function bush(x: number, y: number, h: number, base: number) {
    const seed = rand()
    if (detail === 2) withSeed(seed * 4294967296, () => shrubs(tile, -y, x, h, base))
    else if (detail === 1)
      tile.stone(seed < 0.5 ? 0x547225 : 0x69902e, -y, base + h * 0.41, x, h * 1.27, h * 0.86, h, 0, seed * 6.28)
  }
  const woods = nearby(land.woods, x0, y0, size)
  const fields = nearby(land.fields, x0, y0, size)
  for (let i = 0; i < 320; i++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const gap = Math.min(land.rail.distance(x, y), land.hard.distance(x, y))
    const b = land.banks.distance(x, y)
    if (b < 0.3) continue
    const patch = noise(x / 28 + 19, y / 28) * 0.64 + noise(x / 7, y / 7) * 0.36
    const forest = woods.some(
      (q) => Math.abs(x - q.x) < q.w / 2 && Math.abs(y - q.y) < q.h / 2 && edgeDistance(q, x, y) < 0,
    )
    const bank = b < 5
    if (!forest && !bank && fieldAt(fields, x, y)) continue
    const height = land.height(x, y)
    if (
      gap > 4.5 &&
      b > 1 &&
      (forest || (gap > 10 && land.rail.distance(x, y) > 22) || bank) &&
      patch > (forest ? 0.22 : bank ? 0.44 : height > 2 ? 0.48 : 0.58) &&
      rand() < (forest ? 0.78 : 0.48)
    ) {
      const poplar = rand() < (bank ? 0.58 : 0.19)
      const h = 6 + rand() * 7 + (poplar ? 4 : 0)
      // Isolate each model's random draws, so changing detail never moves
      // the neighbouring trees, including while orbiting a preview.
      withSeed(rand() * 4294967296, () => {
        if (detail < 2) distantTree(tile, -y, x, h, poplar, height - 0.14, detail === 0)
        else tree(tile, -y, x, h, poplar, height - 0.14, gap < 18 || bank)
      })
      if (gap > 6 && rand() < 0.38) bush(x + 0.85, y + 0.58, 1.3 + rand(), height)
    } else if (gap > 1.6 && (bank || forest || patch > 0.53) && rand() < 0.39) {
      const h = 0.55 + rand() * 1.14
      bush(x, y, h, height - 0.12)
      if (gap > 3.1 && rand() < 0.57)
        bush(x + 0.7, y - h * 1.2, h * 0.77, land.height(x + 0.7, y - h * 1.2) - 0.08)
    }
  }
  tile.finish(detail === 2)
}

function verge(tile: Model, land: Land, x0: number, y0: number) {
  const bladesMesh = new Triangles()
  const fields = nearby(land.fields, x0, y0, size)
  furrows(tile, land, x0, y0, size, fields)
  for (let j = 0; j < 4800; j++) {
    const x = x0 + size * (rand() - 0.5),
      y = y0 + size * (rand() - 0.5)
    const gap = land.rail.distance(x, y)
    const built = land.hard.distance(x, y)
    // The pavement extends 1.33 m past the road clearance. Allow room for
    // the outer blades in a clump, including on north–south streets.
    if (gap < -3.1 || built < 2.28 || land.banks.distance(x, y) < 2.9) continue
    if (gap > 1.5 && fieldAt(fields, x, y)) continue
    const patch = noise(x / 7, y / 7)
    if (gap > 4 && built > 3 && patch < 0.74) continue
    const base = land.height(x, y)
    if (base > 0.3) continue
    const h = (0.19 + rand() ** 2 * 0.46 + patch * 0.12) * Math.min(1, (gap + 3.26) * 0.88)
    const spread = rand() * 0.68 + 0.27
    const flowers = patch > 0.58 && rand() < 0.44
    for (let i = 0; i < 8; i++)
      grass(
        bladesMesh,
        -y + (rand() - 0.5) * spread,
        x + (rand() - 0.5) * spread * 1.8,
        h,
        flowers && i % 3 === 0,
        base - 0.068,
      )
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
    for (let i = cx - 14; i <= cx + 14; i++)
      for (let j = cy - 14; j <= cy + 14; j++) {
        const d = Math.hypot(i * size - x, j * size - y)
        const key = i + ',' + j
        const load = (name: string, range: number, build: typeof surface) => {
          const id = name + key
          if (d > range + (tiles.has(id) ? 35 : 0)) return false
          needed.add(id)
          if (tiles.has(id)) return true
          const tile = new Model()
          withSeed(hash(i + 15, j + 9) * 4294967296, () => build(tile, land, i * size, j * size))
          tiles.set(id, tile)
          scene.add(tile)
          return true
        }
        if (!load('ground', 439, surface)) load('far', 1240, distantLand)
        if (!load('grove', 198, grove) && !load('canopy', 445, (m, l, x, y) => grove(m, l, x, y, 1)))
          load('treeline', 980, (m, l, x, y) => grove(m, l, x, y, 0))
        load('grass', 152, verge)
      }
    for (const [id, tile] of tiles)
      if (!needed.has(id)) {
        release(tile)
        tiles.delete(id)
      }
  }
}
