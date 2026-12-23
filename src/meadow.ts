import * as T from 'three'
import { receiveSun } from './shadows'
import { hash, noise, smooth } from './noise'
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
export const groundMaterial = new T.MeshLambertMaterial({ vertexColors: true, map: grain() })
const meadow = new T.Color(0x93aa46)
const ochre = new T.Color(0xc3b75b)
const cool = new T.Color(0x51752d)
export function meadowTint(col: T.Color, x: number, y: number) {
  const patch = noise(x / 21, y / 21) * 0.72 + noise(x / 6, y / 6) * 0.28
  col
    .copy(meadow)
    .lerp(ochre, smooth((patch - 0.39) * 2))
    .lerp(cool, smooth((0.53 - patch) * 2))
  return patch
}

// The numbered orders have a level track bed. Extend the field beyond
// the far plane, retaining fine colour variation by the walking paths.
export function meadowPlane(scene: T.Scene) {
  const n = 96,
    m = 360
  const geo = new T.PlaneGeometry(n * 2, m * 2, n, m).rotateX(-Math.PI / 2)
  const { position, uv } = geo.attributes
  const col = new T.Color(),
    colors = new T.BufferAttribute(new Float32Array(position.count * 3), 3)
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const t = j * (n + 1) + i
      const x = i === 0 ? -510 : i === n ? 510 : i * 2 - n
      const z = j === 0 ? -740 : j === m ? 740 : j * 2 - m
      position.setXYZ(t, x, -0.272, z)
      uv.setXY(t, x / 12, z / 12)
      meadowTint(col, x, z)
      col.multiplyScalar(0.94 + hash(x, z) * 0.29)
      colors.setXYZ(t, col.r, col.g, col.b)
    }
  geo.setAttribute('color', colors)
  const mesh = new T.Mesh(geo, groundMaterial)
  receiveSun(mesh)
  scene.add(mesh)
}
