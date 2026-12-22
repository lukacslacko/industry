import * as T from 'three'
import { child, v, black, iron, ivory, steel, green, label, PI, type Model } from '../kit'
import type { Land } from './landform'
import type { Stream } from './stream'
import { diagonalSections, wired, boundary, get, world, joins, ends } from './layout'
import type { Shift } from './shift'
import { mainHeads, signalPost } from './signalling'
import { shuntHead } from '../rails'

type Frame = ReturnType<typeof world>

// Each piece joins successive cross-sections of the track. Use the same
// spans as the overhead so a streamed section never repeats a support.
function bridge(m: Model, land: Land, a: Frame, b: Frame, pier: boolean, plain: boolean) {
  const x = (a.x + b.x) / 2,
    z = (a.z + b.z) / 2
  const length = Math.hypot(b.x - a.x, b.z - a.z)
  const yaw = Math.atan2(b.x - a.x, b.z - a.z)
  m.box(0x736e61, x, -0.43, z, 5.18, 0.31, length + 0.24, 0, yaw)
  if (pier) {
    m.box(0x968a78, b.x, -1.66, b.z, 3.99, 2.32, 1.19, 0, b.yaw)
    m.box(0xc3b297, b.x, -0.83, b.z, 5.12, 0.31, 1.63, 0, b.yaw)
  }
  for (const side of [-1, 1]) {
    const at = (p: Frame, h: number, d = 2.48) =>
      v(p.x + d * side * Math.cos(p.yaw), h, p.z - d * side * Math.sin(p.yaw))
    const edge = at({ x, z, yaw }, -0.52)
    m.box(0x28505b, edge.x, -0.51, edge.z, 0.24, 0.69, length + 0.06, 0, yaw)
    m.box(0x406875, edge.x, -0.19, edge.z, 0.39, 0.11, length + 0.08, 0, yaw)
    m.box(0x406875, edge.x, -0.82, edge.z, 0.37, 0.095, length + 0.08, 0, yaw)
    // Keep railings out of junctions, adjacent tracks and roads.
    const q = at(b, 0, 5.3)
    if (!plain || land.rail.distance(q.z, -q.x) < -0.6 || land.hard.distance(z, -x) < 3) continue
    for (const h of [0.39, 0.89]) m.line(steel, at(a, h), at(b, h), 0.042)
    m.line(0x355766, at(b, -0.89), at(b, 0.89), 0.084, 0.092)
  }
}

export function lineEquipment(scene: T.Scene, g: Shift, land: Land, stream: Stream) {
  const m = g.map
  const water = m.terrain?.some((a) => a.kind === 'river' || a.kind === 'lake')
  const shunts = g.signalling.heads.map((h) => {
    const p = signalPost(m, h, h.dir)
    const set = shuntHead(scene, p.x, p.z, p.yaw, h.id, true)
    return (lit: ReturnType<Shift['lights']>) => set(lit.shunts.has(h))
  })
  const signals = mainHeads(m).map(({ signal: s, entry, x, z, yaw }) => {
    const post = child(scene, x, 0, z)
    post.rotation.y = yaw
    post.name = (entry ? 'Entry ' : 'Exit ') + s.id
    post.box(0x979485, 0, 0.09, 0, 0.61, 0.58, 0.68)
    post.cyl(iron, 0, 1.98, 0, 0.115, 3.54)
    for (let i = 0; i < 6; i++) post.cyl(i % 2 ? ivory : 0xb62b24, 0, 0.74 + i * 0.42, 0, 0.123, 0.418)
    post.box(black, 0, 4.22, 0, 0.82, 1.73, 0.27)
    post.box(iron, 0, 4.22, 0, 0.92, 1.53, 0.24)
    label(post, s.id + (entry ? ' IN' : ''), 0, 2.77, 0.16, entry ? 1.13 : 0.82, 0.39, 0, '#fffae7', '#182632')
    post.box(black, 0, 3.18, 0.12, 0.72, 0.36, 0.09)
    post.box(ivory, 0.02, 3.18, 0.175, 0.51, 0.052, 0.02)
    for (const a of [-1, 1]) post.box(ivory, -0.17, 3.18 + a * 0.063, 0.178, 0.214, 0.053, 0.024, 0, 0, a * 0.72)
    const lamps = [3.88, 4.59].map((y) => {
      post.cyl(black, 0, y, 0.181, 0.32, 0.153, 'z', 20)
      post.box(black, 0, y + 0.282, 0.35, 0.64, 0.06, 0.47, -0.12)
      const light = new T.MeshBasicMaterial()
      const lens = new T.Mesh(new T.CircleGeometry(0.237, 20), light)
      lens.name = y < 4 ? 'Red' : 'Green'
      lens.position.set(0, y, 0.265)
      post.add(lens)
      return light.color
    })
    post.finish()
    return (lit: ReturnType<Shift['lights']>) => {
      const clear = entry ? lit.entry === s.id : g.clearSignal(s)
      lamps[0].setHex(clear ? 0x461e1c : 0xff2c17)
      lamps[1].setHex(clear ? 0x1aff93 : 0x15312e)
    }
  })
  // Reserve supports by span, before streaming their visual details. This
  // keeps supports at adjacent wires consistent across camera changes.
  const piers = new Set<string>()
  const key = (x: number, z: number) => Math.floor(x / 8) + ',' + Math.floor(z / 8)
  function run(rail: string, start: number, end: number, plain = true, power = wired(m, rail)) {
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
          const wet = water && land.banks.distance((p.z + prev.z) / 2, -(p.x + prev.x) / 2) < 3.5
          if (wet) bridge(roots, land, prev, p, j % 4 === 0, plain)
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
  for (const t of m.tracks) if ((water || t.wired) && t.end > t.start) run(t.id, t.start, t.end)
  for (const d of m.diagonals ?? []) {
    const pieces = diagonalSections(m, d, g.net.junctions)
    if (!pieces.length) run(d.id, d.start, d.end)
    for (const [i, p] of pieces.entries())
      if (water || p.wired)
        run(d.id, i ? p.start : d.start, i === pieces.length - 1 ? d.end : p.end, false, p.wired)
  }
  for (const c of joins(m)) if (water || wired(m, c.id)) run(c.id, 0, ends(m, c)[0].length, !('at' in c))
  return () => {
    if (!signals.length && !shunts.length) return
    const lit = g.lights()
    for (const update of signals) update(lit)
    for (const update of shunts) update(lit)
  }
}
