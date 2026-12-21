import * as T from 'three'
import { surfaceMaterials } from './kit'
import { hash } from './noise'

// Unit hip roof. The long ridge follows local Z, the eaves are at Y = 0.
export const hip = new T.BufferGeometry()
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

const repeat = 16
function firedClay() {
  const step = 24,
    size = repeat * step
  const data = new Uint8ClampedArray(size * size * 4)
  for (let j = 0; j < size; j++) {
    const row = Math.floor(j / step)
    const v = (j % step) / step
    for (let i = 0; i < size; i++) {
      const x = (i + ((row % 2) * step) / 2) % size
      const u = (x % step) / step
      const colour = hash(Math.floor(x / step), row)
      const grain = hash(i, j) - 0.5
      // The rounded lip catches the sun, the top is under the next course.
      const roll = 1 - 0.14 * Math.cos(u * 2 * Math.PI)
      const seam = u < 0.06 ? 0.65 : u > 0.92 ? 0.92 : 1
      const overlap = v > 0.9 ? 0.56 : v < 0.08 ? 1.17 : 1 - 0.12 * v
      const light = (196 + 49 * colour + 17 * grain) * roll * seam * overlap
      const offset = (j * size + i) * 4
      data[offset] = light
      data[offset + 1] = light * (0.91 + 0.18 * colour)
      data[offset + 2] = light * (1.13 - 0.26 * colour)
      data[offset + 3] = 255
    }
  }
  const map = new T.DataTexture(new Uint8Array(data.buffer), size, size)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.needsUpdate = true
  return new T.MeshLambertMaterial({ map, color: new T.Color().setScalar(1.31) })
}

const roofs = new Map<string, T.BufferGeometry>()
let clay: T.Material | undefined

// Each side of a pitched roof has its own eave. Run the courses uphill.
export function tiledPanel(length: number, slope: number, side: number) {
  const key = 'gable/' + [length, slope, side].join('/')
  const saved = roofs.get(key)
  if (saved) return saved
  const g = new T.BoxGeometry()
  const { position, uv } = g.attributes
  const rows = Math.round(slope / 0.41)
  for (let i = 0; i < position.count; i++) {
    const u = (position.getX(i) * length) / 0.32
    const v = (0.5 - side * position.getZ(i)) * rows
    uv.setXY(i, u / repeat, v / repeat)
  }
  surfaceMaterials.set(g, (clay ??= firedClay()))
  roofs.set(key, g)
  return g
}

export function tiledHip(width: number, rise: number, length: number) {
  const key = [width, rise, length].join('/')
  const saved = roofs.get(key)
  if (saved) return saved
  const g = hip.clone()
  const { position, normal } = g.attributes
  const uv: number[] = []
  for (let i = 0; i < position.count; i++) {
    const end = normal.getX(i) === 0
    const along = end ? position.getX(i) * width : position.getZ(i) * length
    const slope = Math.hypot(end ? 0.38 * length : width, rise)
    const rows = Math.round(slope / 0.41)
    uv.push(along / (0.32 * repeat), (position.getY(i) * rows) / repeat)
  }
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  surfaceMaterials.set(g, (clay ??= firedClay()))
  roofs.set(key, g)
  return g
}
