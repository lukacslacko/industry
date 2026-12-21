import { PI, ivory, green, steel, v } from '../kit'
import type { Land } from './landform'
import type { Road } from './layout'
import type { Stream } from './stream'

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
        strip.box(0x696970, 0, -0.16, 0, 7.4, 0.32, end - start)
        for (let i = start; i < end; i += 2.5) {
          const l = Math.min(2.5, end - i),
            d = i + l / 2,
            z = d - mid
          const c = at(d),
            rail = land.rail.distance(c.x, c.y),
            water = land.banks.distance(c.x, c.y)
          if (rail < 0.25 || junctions.some((j) => Math.abs(j - d) < 5.4)) continue
          if ((i - a) % 5 === 0) strip.box(ivory, 0, 0.005, z, 0.125, 0.01, l * 0.82)
          for (const s of [-1, 1]) {
            const q = at(d, 4.59 * s)
            if (land.rail.distance(q.x, q.y) < 0.2) continue
            strip.box(0xc3b7a5, s * 3.65, -0.04, z, 0.2, 0.29, l - 0.013)
            strip.box((i - a) % 10 === 0 ? 0xc0ad9a : 0xc9baa7, s * 4.54, -0.061, z, 1.58, 0.29, l - 0.02)
            strip.box(0xe6dbb9, s * 3.32, 0.006, z, 0.08, 0.008, l)
            if (water < 1) {
              strip.box(steel, 5.21 * s, 0.59, z, 0.1, 1.08, 0.12)
              strip.box(steel, 5.21 * s, 1.12, z, 0.13, 0.11, l)
            }
            if ((i - a) % 55 !== (s === 1 ? 10 : 37.5) || water < 3 || rail < 3) continue
            const x = 4.98 * s
            strip.cyl(green, x, 0.73, z, 0.145, 1.52)
            strip.cyl(steel, x, 3.54, z, 0.094, 6.98, 'y', 8, 0.74)
            strip.line(steel, v(x, 6.93, z), v(x - s * 1.41, 7.64, z), 0.066)
            strip.box(0xe9e9d8, x - s * 1.74, 7.58, z, 1.13, 0.185, 0.42)
            strip.box(0xffedbe, x - s * 1.74, 7.45, z, 0.96, 0.104, 0.34)
          }
        }
      })
    }
  }
}
