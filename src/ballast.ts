import * as T from 'three'
import { receiveSun } from './shadows'
import { rand, withSeed } from './kit'

// Six sleeper bays. Bake the little shaded facets and the contact shadows
// under the timber and fastenings once, across the full width of the bed.
function gravel() {
  const w = 288,
    h = 252
  const pixels = new Uint8ClampedArray(w * h * 4)
  withSeed(7403, () => {
    const cols = 63,
      rows = 56
    const seeds = Array.from({ length: cols * rows }, () => ({
      x: rand(),
      y: rand(),
      tone: 106 + rand() * 74,
      red: rand() * 24 - 5,
    }))
    for (let i = 0; i < w; i++) {
      const u = i / w,
        x = u * cols,
        s = Math.abs((u - 0.5) * 4.8)
      const stain = Math.max(0, 1 - Math.abs(s - 0.75) * 3)
      for (let j = 0; j < h; j++) {
        const v = j / h,
          y = v * rows,
          pitch = v * 6
        let min = Infinity,
          other = Infinity,
          tone = 0,
          red = 0
        for (let a = Math.floor(x) - 1; a <= Math.floor(x) + 1; a++)
          for (let b = Math.floor(y) - 1; b <= Math.floor(y) + 1; b++) {
            const chip = seeds[((a + cols) % cols) + cols * ((b + rows) % rows)]
            const dx = x - a - chip.x,
              dy = y - b - chip.y
            const d = dx * dx + dy * dy
            if (d < min) {
              other = min
              min = d
              tone = chip.tone - 32 * (dx + dy)
              red = chip.red
            } else if (d < other) other = d
          }
        const contact = s < 1.38 ? Math.max(0, 1 - Math.abs(pitch - Math.round(pitch)) * 3.45) : 0
        const shade = (0.58 + 0.42 * Math.min(1, (other - min) * 5)) * (1 - 0.46 * contact - 0.21 * stain)
        const g = tone * shade + (rand() - 0.5) * 18
        const p = 4 * (i + w * j)
        pixels[p] = g + red + stain * 17
        pixels[p + 1] = g - 5
        pixels[p + 2] = g - 11 - red * 0.4 - stain * 7
        pixels[p + 3] = 255
      }
    }
  })
  const map = new T.DataTexture(new Uint8Array(pixels.buffer), w, h)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.needsUpdate = true
  return new T.MeshLambertMaterial({ map })
}
let material: T.MeshLambertMaterial | undefined
export function ballast(
  parent: T.Object3D,
  start: number,
  end: number,
  sample: (s: number, side: number) => { x: number; z: number },
  offset = 0,
) {
  const vertices: number[] = [],
    uv: number[] = [],
    indexes: number[] = []
  const n = Math.max(1, Math.ceil((end - start) / 1.4))
  for (let i = 0; i <= n; i++) {
    const s = start + ((end - start) * i) / n
    for (const [j, side] of [-2.4, -1.57, 1.57, 2.4].entries()) {
      const p = sample(s, side)
      vertices.push(p.x, (Math.abs(side) > 2 ? -0.338 : -0.157) + offset, p.z)
      uv.push(side / 4.8 + 0.5, (s - start) / 4.2)
      if (i && j) {
        const k = i * 4 + j
        indexes.push(k - 5, k - 1, k, k - 5, k, k - 4)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indexes)
  geo.computeVertexNormals()
  const bed = new T.Mesh(geo, (material ??= gravel()))
  bed.userData.tile = true
  receiveSun(bed)
  parent.add(bed)
}
