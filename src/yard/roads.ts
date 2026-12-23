import * as T from 'three'
import { receiveSun } from '../shadows'
import { hash, noise } from '../noise'
import { PI, ivory, green, steel, v } from '../kit'
import type { Land } from './landform'
import type { Road } from './layout'
import type { Stream } from './stream'

// A strip of asphalt with worn wheel paths, a construction joint and
// fine aggregate. Keep the texture phase through streamed road sections.
function asphalt() {
  const w = 256,
    h = 512
  const pixels = new Uint8ClampedArray(w * h * 4)
  for (let i = 0; i < w; i++)
    for (let j = 0; j < h; j++) {
      const metres = Math.abs(i / w - 0.5) * 7.4
      const wear = Math.min(1, Math.abs(Math.abs(metres - 1.81) - 0.84) * 2.65)
      const seam = i === 128 || i === 42 || i === 204 ? 7 : 0
      const tint =
        94 +
        noise(i / 43, j / 56) * 13 +
        hash(i, j) * 18 +
        noise(i / 6, j / 10) * 10 -
        11 * wear -
        seam -
        Math.max(0, metres - 3.1) * 34
      const k = 4 * (i + w * j)
      pixels[k] = tint
      pixels[k + 1] = tint - 1
      pixels[k + 2] = tint + 5
      pixels[k + 3] = 255
    }
  const map = new T.DataTexture(new Uint8Array(pixels.buffer), w, h)
  map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.colorSpace = T.SRGBColorSpace
  map.needsUpdate = true
  return new T.MeshLambertMaterial({ map })
}
let pavement: T.MeshLambertMaterial | undefined
function roadSurface(parent: T.Group, start: number, end: number) {
  const geom = new T.PlaneGeometry(7.4, end - start).rotateX(-Math.PI / 2)
  const { uv, position } = geom.attributes
  for (let i = 0; i < uv.count; i++) uv.setY(i, (position.getZ(i) + (start + end) / 2) / 16)
  const surface = new T.Mesh(geom, (pavement ??= asphalt()))
  receiveSun(surface)
  surface.userData.tile = true
  parent.add(surface)
}

// Use the same cross-section for both orientations. Drop the kerbs and
// pavement at road junctions, at the tracks and on bridge decks.
export function streets(stream: Stream, roads: Road[], land: Land) {
  for (const road of roads) {
    const along = road.x !== road.x2
    const a = along ? Math.min(road.x, road.x2) : Math.min(road.y, road.y2)
    const b = along ? Math.max(road.x, road.x2) : Math.max(road.y, road.y2)
    const cross = along ? road.y : road.x
    const junctions: number[] = []
    for (const r of roads) {
      if ((r.x === r.x2) !== along) continue
      const u = along ? r.y : r.x,
        v = along ? r.y2 : r.x2
      if (cross >= Math.min(u, v) - 4 && cross <= Math.max(u, v) + 4) junctions.push(along ? r.x : r.y)
    }
    const at = (d: number, offset = 0) => (along ? { x: d, y: cross - offset } : { x: cross + offset, y: d })
    for (let start = a; start < b; start += 100) {
      const end = Math.min(start + 100, b),
        mid = (start + end) / 2,
        p = at(mid)
      stream.add(-p.y, p.x, 475, (strip) => {
        strip.position.set(-p.y, along ? -0.074 : -0.083, p.x)
        if (!along) strip.rotation.y = -PI / 2
        strip.box(0x585860, 0, -0.184, 0, 7.4, 0.32, end - start)
        roadSurface(strip, start, end)
        for (let i = start; i < end; i += 2.5) {
          const l = Math.min(2.5, end - i),
            d = i + l / 2,
            z = d - mid
          const c = at(d),
            rail = land.rail.distance(c.x, c.y),
            water = land.banks.distance(c.x, c.y)
          if (water < 3.5) {
            strip.box(0x948e84, 0, -0.33, z, 10.77, 0.41, l + 0.012)
            for (const side of [-1, 1]) strip.box(0x54736f, 4.93 * side, -0.58, z, 0.35, 0.46, l + 0.012)
            if ((i - a) % 12.5 === 0) {
              strip.box(0xb8a894, 0, -0.75, z, 10.47, 0.33, 1.37)
              for (const side of [-1, 1]) strip.cyl(0xaa9b88, side * 3.36, -1.66, z, 0.52, 1.95)
            }
          }
          if (rail < 0.25 || junctions.some((j) => Math.abs(j - d) < 5.4)) continue
          if ((i - a) % 5 === 0) strip.box(ivory, 0, 0.005, z, 0.125, 0.01, l * 0.82)
          for (const s of [-1, 1]) {
            const q = at(d, 4.59 * s)
            if (land.rail.distance(q.x, q.y) < 0.2) continue
            strip.box(0xc3b7a5, s * 3.65, -0.04, z, 0.2, 0.29, l - 0.013)
            strip.box((i - a) % 10 === 0 ? 0xc0ad9a : 0xc9baa7, s * 4.54, -0.061, z, 1.58, 0.29, l - 0.02)
            strip.box(0xe6dbb9, s * 3.32, 0.006, z, 0.08, 0.008, l)
            if ((i - a) % 20 === 5 && water > 2) {
              strip.box(0x494848, s * 3.04, 0.008, z, 0.46, 0.022, 0.7)
              for (let j = 0; j < 7; j++)
                strip.box(0x797470, s * 3.04, 0.022, z - 0.3 + j * 0.1, 0.42, 0.015, 0.037)
            }
            if (water < 1) {
              strip.box(steel, 5.21 * s, 0.59, z, 0.1, 1.08, 0.12)
              strip.box(steel, 5.21 * s, 1.12, z, 0.13, 0.11, l)
            }
            if ((i - a) % 55 !== (s === 1 ? 10 : 37.5) || water < 3 || rail < 3) continue
            const x = 4.98 * s
            strip.cyl(green, x, 0.73, z, 0.145, 1.52)
            strip.cyl(steel, x, 3.54, z, 0.094, 6.98, 'y', 8, 0.74)
            strip.line(steel, v(x, 6.93, z), v(x - s * 1.41, 7.64, z), 0.066)
            strip.cyl(0x415d57, x, 1.51, z, 0.173, 0.18)
            strip.cyl(0x415d57, x, 0.24, z, 0.206, 0.32)
            strip.box(0xa6a7a4, x - s * 1.74, 7.64, z, 1.17, 0.19, 0.47)
            strip.box(0xe9e9d8, x - s * 1.74, 7.54, z, 1.13, 0.12, 0.42)
            strip.box(0xffedbe, x - s * 1.74, 7.45, z, 0.96, 0.104, 0.34)
          }
        }
      }, (root) => {
        root.box(0x626367, -p.y, -0.3, p.x, along ? 7.4 : end - start, 0.47, along ? end - start : 7.4)
      })
    }
  }
}
