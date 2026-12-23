import * as T from 'three'
import { receiveSun } from '../shadows'
import { groundMaterial, meadowTint } from '../meadow'
import { type Model } from '../kit'
import { type Land, waterLevel, noise, hash, edgeDistance, smooth, fieldAt, nearby } from './landform'
import { tintCrop } from './crops'

// Keep the full two-metre spacing around the rim. A distant tile can then
// touch a detailed one on any edge without cracks or vertical skirts.
export const tileSize = 96
export const farPlane = 1420
const step = 8
const n = tileSize / step

function grid() {
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = []
  const vertices = new Map<number, number>()
  function vertex(x: number, y: number) {
    const key = x * (tileSize + 1) + y
    let ref = vertices.get(key)
    if (ref === undefined) {
      ref = positions.length / 3
      vertices.set(key, ref)
      positions.push(tileSize / 2 - y, 0, x - tileSize / 2)
      uv.push(x / 12, y / 12)
    }
    return ref
  }
  for (let j = step; j < tileSize - step; j += step)
    for (let i = step; i < tileSize - step; i += step) {
      const a = vertex(i, j),
        b = vertex(i, j + step),
        c = vertex(i + step, j + step),
        d = vertex(i + step, j)
      indices.push(a, b, d, b, c, d)
    }
  for (let side = 0; side < 4; side++) {
    function at(u: number, v: number) {
      for (let k = 0; k < side; k++) [u, v] = [tileSize - v, u]
      return vertex(u, v)
    }
    for (let i = 0; i < n; i++) {
      const left = at(Math.max(1, i) * step, step)
      const right = at(Math.min(n - 1, i + 1) * step, step)
      for (let d = 0; d < step; d += 2) indices.push(at(i * step + d, 0), left, at(i * step + d + 2, 0))
      if (left !== right) indices.push(left, right, at((i + 1) * step, 0))
    }
  }
  const mesh = new T.BufferGeometry()
  mesh.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  mesh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  mesh.setIndex(indices)
  return mesh
}

const template = grid()
// Blend the last hills into the painted skyline by actual distance.
// Adjacent tiles share the same opacity along their edges. The closest
// corner is already invisible when a 96 m tile is unloaded at 1240 m.
const meadow = groundMaterial.clone()
const water = new T.MeshLambertMaterial({ color: 0x306884 })
for (const material of [meadow, water]) {
  material.transparent = true
  material.onBeforeCompile = (shader) => {
    const varying = 'varying vec2 viewGround;\n'
    shader.vertexShader =
      varying +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `#include <project_vertex>
      viewGround = (modelMatrix * vec4(transformed, 1.)).xz - cameraPosition.xz;`,
      )
    shader.fragmentShader =
      varying +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `diffuseColor.a *= 1. - smoothstep(930., 1160., length(viewGround));
      #include <opaque_fragment>`,
      )
  }
}
const forest = new T.Color(0x466730)
const crops = [0xa6ae51, 0xb7af5f, 0x829e44, 0xb69760, 0x98b148].map((c) => new T.Color(c))

export function distantLand(tile: Model, land: Land, x0: number, y0: number) {
  const geo = template.clone()
  const pos = geo.attributes.position
  const colors = new T.BufferAttribute(new Float32Array(pos.count * 3), 3)
  const color = new T.Color()
  const woods = nearby(land.woods, x0, y0, tileSize)
  const fields = nearby(land.fields, x0, y0, tileSize)
  let wet = false
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getZ(i),
      v = -pos.getX(i)
    const x = x0 + u,
      y = y0 + v
    const h = land.height(x, y)
    pos.setY(i, h)
    if (h < waterLevel) wet = true
    meadowTint(color, x, y)
    const field = hash(Math.floor((x + 0.13 * y) / 68), Math.floor((y - 0.13 * x) / 39))
    const wooded = woods.some((b) => edgeDistance(b, x, y) < 0)
    const cover = wooded ? 1 : smooth(noise(x / 42, y / 42) * 1.8 - 0.64 + smooth(h / 28) * 0.46)
    color.lerp(crops[Math.floor(field * crops.length)], 0.6).lerp(forest, cover)
    const parcel = fieldAt(fields, x, y)
    if (parcel && !wooded && land.space(x, y, 2) && land.arable(x, y, h)) tintCrop(color, parcel, x, y)
    colors.setXYZ(i, color.r, color.g, color.b)
  }
  geo.setAttribute('color', colors)
  geo.computeVertexNormals()
  const mesh = new T.Mesh(geo, meadow)
  // Flat ground has no sun-facing silhouette. Include ridges and banks
  // so their shade continues onto adjoining tiles and water.
  const normal = geo.attributes.normal
  let steep = false
  for (let i = 0; i < normal.count && !steep; i++) steep = normal.getY(i) < 0.92
  receiveSun(mesh, steep)
  mesh.renderOrder = -3
  mesh.position.set(-y0, 0, x0)
  mesh.userData.tile = true
  tile.add(mesh)
  if (wet) {
    const pool = new T.Mesh(new T.PlaneGeometry(tileSize, tileSize).rotateX(-Math.PI / 2), water)
    receiveSun(pool)
    pool.renderOrder = -2
    pool.position.set(-y0, waterLevel + 0.01, x0)
    pool.userData.tile = true
    tile.add(pool)
  }
}
