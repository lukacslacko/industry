import * as T from 'three'
import { child, v, black, iron, ivory, steel, green, label, PI } from '../kit'
import type { Land } from './landform'
import type { Stream } from './stream'
import { runningRails, wired, boundary, get, world, joins, ends } from './layout'
import type { Shift } from './shift'

export function lineEquipment(scene: T.Scene, g: Shift, land: Land, stream: Stream) {
  const m = g.map
  const signals = (m.signals ?? []).map((s) => {
    const t = get(m.tracks, s.rail)
    const p = world(m, { rail: s.rail, x: boundary(t, s.end) })
    const post = child(scene, p.x - s.end * 3.4 * Math.cos(p.yaw), 0, p.z + s.end * 3.4 * Math.sin(p.yaw))
    post.rotation.y = p.yaw + (s.end === 1 ? PI : 0)
    post.box(0x979485, 0, 0.09, 0, 0.61, 0.58, 0.68)
    post.cyl(iron, 0, 1.98, 0, 0.115, 3.54)
    for (let i = 0; i < 6; i++) post.cyl(i % 2 ? ivory : 0xb62b24, 0, 0.74 + i * 0.42, 0, 0.123, 0.418)
    post.box(black, 0, 4.22, 0, 0.82, 1.73, 0.27)
    post.box(iron, 0, 4.22, 0, 0.92, 1.53, 0.24)
    label(post, s.id, 0, 2.77, 0.16, 0.82, 0.39, 0, '#fffae7', '#182632')
    const lamps = [3.88, 4.59].map((y) => {
      post.cyl(black, 0, y, 0.181, 0.32, 0.153, 'z', 20)
      post.box(black, 0, y + 0.282, 0.35, 0.64, 0.06, 0.47, -0.12)
      const light = new T.MeshBasicMaterial()
      const lens = new T.Mesh(new T.CircleGeometry(0.237, 20), light)
      lens.position.set(0, y, 0.265)
      post.add(lens)
      return light.color
    })
    post.finish()
    return () => {
      const clear = g.clearSignal(s)
      lamps[0].setHex(clear ? 0x461e1c : 0xff2c17)
      lamps[1].setHex(clear ? 0x1aff93 : 0x15312e)
    }
  })
  // Reserve supports by span, before streaming their visual details. This
  // keeps supports at adjacent wires consistent across camera changes.
  const piers = new Set<string>()
  const key = (x: number, z: number) => Math.floor(x / 8) + ',' + Math.floor(z / 8)
  function run(rail: string, start: number, end: number, line = false) {
    const power = wired(m, rail)
    const sample = (d: number) => world(m, { rail, x: d })
    const spans = Math.max(1, Math.ceil((end - start) / 34))
    const steps = spans * 12
    const supports = new Set<number>()
    for (let j = 6; power && j < steps; j += 12) {
      const p = sample(start + ((end - start) * j) / steps)
      const id = key(p.x, p.z)
      if (!piers.has(id) && land.banks.distance(p.z, -p.x) > 3) {
        supports.add(j)
        piers.add(id)
      }
    }
    for (let first = 0; first < steps; first += 36) {
      const last = Math.min(steps, first + 36)
      const centre = sample(start + ((end - start) * (first + last)) / 2 / steps)
      stream.add(centre.x, centre.z, 470, (roots) => {
        let prev = sample(start + ((end - start) * first) / steps)
        for (let j = first + 1; j <= last; j++) {
          const p = sample(start + ((end - start) * j) / steps)
          const wet = line && land.banks.distance(p.z, -p.x) < 3
          if (wet) {
            for (const d of [-2.18, 2.18]) {
              const at = (p: ReturnType<typeof sample>, y: number) =>
                v(p.x + d * Math.cos(p.yaw), y, p.z - d * Math.sin(p.yaw))
              roots.line(0x31535c, at(prev, 0.06), at(p, 0.06), 0.45, 0.38)
              roots.line(steel, at(prev, 0.82), at(p, 0.82), 0.061)
              roots.line(steel, at(prev, 0.38), at(p, 0.38), 0.044)
              roots.line(0x355766, at(p, 0), at(p, 0.82), 0.079)
            }
          }
          if (power) {
            const at = (p: ReturnType<typeof sample>, h: number) => v(p.x, h, p.z)
            const height = (i: number) => 6.76 - 0.48 * Math.abs(Math.cos(PI * (i / 12)))
            roots.line(0x403633, at(prev, 5.78), at(p, 5.78), 0.029)
            roots.line(iron, at(prev, height(j - 1)), at(p, height(j)), 0.025)
            if (j % 3 === 0) roots.line(iron, at(p, 5.79), at(p, height(j)), 0.018)
            if (!wet && supports.has(j)) {
              for (const d of [-1, 1]) {
                const x = p.x + 5.88 * d * Math.cos(p.yaw),
                  z = p.z - 5.88 * d * Math.sin(p.yaw)
                if (
                  !land.space(z, -x, 0.4) ||
                  m.signals?.some(
                    (s) =>
                      s.rail === rail &&
                      Math.abs(boundary(get(m.tracks, rail), s.end) - (start + ((end - start) * j) / steps)) < 5,
                  )
                )
                  continue
                roots.box(0xafa595, x, 0.18, z, 0.65, 0.76, 0.72)
                for (const a of [-0.19, 0.19]) roots.box(green, x + a, 3.73, z, 0.087, 7.36, 0.15)
                for (let k = 0; k < 14; k++)
                  roots.line(
                    green,
                    v(x + (k % 2 ? -0.19 : 0.19), 0.5 + k * 0.48, z),
                    v(x + (k % 2 ? 0.19 : -0.19), 0.98 + k * 0.48, z),
                    0.045,
                  )
                roots.line(green, v(x, 6.35, z), at(p, 6.76), 0.091)
                roots.line(green, v(x, 5.21, z), at(p, 6.76), 0.068)
                roots.line(iron, v(x, 5.51, z), at(p, 5.82), 0.054)
                break
              }
            }
          }
          prev = p
        }
      })
    }
  }
  for (const t of runningRails(m)) if (t.wired && t.end > t.start) run(t.id, t.start, t.end)
  for (const c of joins(m)) if (wired(m, c.id) || c.line) run(c.id, 0, ends(m, c)[0].length, !!c.line)
  return () => signals.forEach((update) => update())
}
