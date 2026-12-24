import * as T from 'three'
import { child, v, black, iron, ivory, steel, label, type Model } from '../kit'
import type { Land } from './landform'
import type { Stream } from './stream'
import { runningRails, world, joins, ends } from './layout'
import type { Shift } from './shift'
import { mainHeads, shuntLimit, signalName, signalPost } from './signalling'
import { catenary } from './catenary'
import { shuntHead } from '../rails'

type Frame = ReturnType<typeof world>

// Join successive cross-sections of the track bed across water.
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

function lens(post: Model, name: string, y: number) {
  post.cyl(black, 0, y, 0.181, 0.32, 0.153, 'z', 20)
  post.box(black, 0, y + 0.282, 0.35, 0.64, 0.06, 0.47, -0.12)
  const lamp = new T.Mesh(new T.CircleGeometry(0.237, 20), new T.MeshBasicMaterial())
  lamp.name = name
  lamp.position.set(0, y, 0.265)
  post.add(lamp)
  return lamp.material.color
}

export function lineEquipment(scene: T.Scene, g: Shift, land: Land, stream: Stream) {
  const m = g.map
  const water = m.terrain?.some((a) => a.kind === 'river' || a.kind === 'lake')
  const shunts = g.signalling.heads.map((h) => {
    const p = signalPost(m, h, h.dir)
    const set = shuntHead(scene, p.x, p.z, p.yaw, h.id, true, p.compact)
    return (lit: ReturnType<Shift['lights']>) => {
      const aspect = lit.low(h)
      set(aspect !== 'Red', aspect === 'RedWhite')
    }
  })
  function linePost(h: ReturnType<typeof shuntLimit>, name: string) {
    const { x, z, yaw } = signalPost(m, h, h.dir)
    const post = child(scene, x, 0, z)
    post.rotation.y = yaw
    post.name = name + ' ' + h.id
    // The bridge deck is narrower than the normal lineside offset.
    // Carry a post over water on a bracket outside the walkway.
    if (land.banks.distance(z, -x) < 3.5) {
      post.box(steel, -0.5, -0.253, 0, 1.99, 0.13, 1.28)
      for (const side of [-0.48, 0.48]) {
        post.box(0x28505b, -0.62, -0.37, side, 2.15, 0.14, 0.13)
        post.line(iron, v(-1.28, -0.76, side), v(0.26, -0.4, side), 0.076)
      }
    }
    post.box(0x979485, 0, 0.09, 0, 0.61, 0.58, 0.68)
    return post
  }
  const distants = g.signalling.distants.map((h) => {
    const board = linePost(shuntLimit(h), 'TH')
    board.cyl(iron, 0, 1.2, 0, 0.085, 2.08)
    board.box(0x162f46, 0, 2.53, 0, 1.14, 0.84, 0.21)
    label(board, 'TH', 0, 2.53, 0.111, 1.02, 0.72, 0, '#fffae7', '#162f46')
    board.finish()
    const post = linePost(h, 'Distant')
    post.cyl(iron, 0, 1.8, 0, 0.115, 3.32)
    // A striped yellow mast and a chevron distinguish the warning from
    // a main signal. It has no stop lamp and never limits movement.
    for (let i = 0; i < 5; i++) post.cyl(i % 2 ? black : 0xffc53b, 0, 0.66 + i * 0.4, 0, 0.123, 0.398)
    post.box(black, 0, 3.97, 0, 0.88, 1.64, 0.27)
    post.box(black, 0, 2.85, 0, 0.95, 0.57, 0.26)
    for (const side of [-1, 1]) post.box(0xffcc3b, side * 0.19, 2.85, 0.15, 0.49, 0.12, 0.06, 0, 0, side * 0.62)
    post.box(black, 0, 2.26, 0.12, 0.92, 0.43, 0.07)
    label(post, signalName(h.id, 'Distant'), 0, 2.26, 0.16, 0.88, 0.39, 0, '#ffdc65', '#182632')
    const yellow = lens(post, 'Yellow', 3.61)
    const white = lens(post, 'White', 4.32)
    post.finish()
    return (lit: ReturnType<Shift['lights']>) => {
      const aspect = lit.distant(h.id)
      yellow.setHex(aspect === 'ExpectClear' ? 0x342c14 : 0xffcf13)
      white.setHex(aspect === 'ExpectStop' ? 0x20282c : 0xf3ffff)
    }
  })
  const signals = mainHeads(m).map(({ signal: s, entry, x, z, yaw, compact }) => {
    const mast = child(scene, x, 0, z)
    mast.rotation.y = yaw
    mast.name = (entry ? 'Entry ' : 'Exit ') + s.id
    mast.box(0x979485, 0, 0.09, 0, 0.61, 0.58, 0.68)
    // On close rows carry the plate and head above the full flag sweep.
    const lift = compact ? 1.5 : 0
    mast.cyl(iron, 0, 1.98 + lift / 2, 0, 0.115, 3.54 + lift)
    for (let i = 0; i < 6; i++) mast.cyl(i % 2 ? ivory : 0xb62b24, 0, 0.74 + i * 0.42, 0, 0.123, 0.418)
    const post = compact ? child(mast, 0, lift, 0) : mast
    if (compact) mast.finish()
    post.box(black, 0, entry ? 4.58 : 4.22, 0, 0.82, entry ? 2.44 : 1.73, 0.27)
    post.box(iron, 0, entry ? 4.58 : 4.22, 0, 0.92, entry ? 2.24 : 1.53, 0.24)
    post.box(black, 0, 2.77, 0.12, 0.92, 0.43, 0.07)
    label(post, signalName(s.id, entry ? 'Entry' : 'Exit'), 0, 2.77, 0.16, 0.88, 0.39, 0, '#fffae7', '#182632')
    post.box(black, 0, 3.18, 0.12, 0.72, 0.36, 0.09)
    post.box(ivory, 0.02, 3.18, 0.175, 0.51, 0.052, 0.02)
    for (const a of [-1, 1]) post.box(ivory, -0.17, 3.18 + a * 0.063, 0.178, 0.214, 0.053, 0.024, 0, 0, a * 0.72)
    const red = lens(post, 'Red', 3.88)
    const green = lens(post, 'Green', entry ? 5.3 : 4.59)
    const yellow = entry && lens(post, 'Yellow', 4.59)
    post.box(black, 0, 2.06, 0, 0.82, 0.84, 0.27)
    post.box(iron, 0, 2.06, 0, 0.92, 0.66, 0.24)
    const white = lens(post, 'White', 2.06)
    post.finish()
    return (lit: ReturnType<Shift['lights']>) => {
      const aspect = entry ? lit.main(s.id) : g.exitLamp(s)
      red.setHex(aspect === 'Red' || aspect === 'RedWhite' ? 0xff2c17 : 0x461e1c)
      green.setHex(aspect === 'Green' ? 0x1aff93 : 0x15312e)
      if (yellow) yellow.setHex(aspect === 'Yellow' ? 0xffcf13 : 0x342c14)
      white.setHex(aspect === 'RedWhite' ? 0xf3ffff : 0x20282c)
    }
  })
  catenary(g, land, stream)
  function run(rail: string, start: number, end: number, plain = true) {
    const sample = (d: number) => world(m, { rail, x: d })
    const steps = Math.max(1, Math.ceil((end - start) / 34)) * 12
    for (let first = 0; first < steps; first += 36) {
      const last = Math.min(steps, first + 36)
      const centre = sample(start + ((end - start) * (first + last)) / 2 / steps)
      stream.add(centre.x, centre.z, 470, (roots) => {
        let prev = sample(start + ((end - start) * first) / steps)
        for (let j = first + 1; j <= last; j++) {
          const p = sample(start + ((end - start) * j) / steps)
          if (land.banks.distance((p.z + prev.z) / 2, -(p.x + prev.x) / 2) < 3.5)
            bridge(roots, land, prev, p, j % 4 === 0, plain)
          prev = p
        }
      })
    }
  }
  if (water) {
    for (const t of runningRails(m)) if (t.end > t.start) run(t.id, t.start, t.end)
    for (const c of joins(m)) run(c.id, 0, ends(m, c)[0].length, !('at' in c))
  }
  return () => {
    if (!signals.length && !shunts.length) return
    const lit = g.lights()
    for (const update of signals) update(lit)
    for (const update of distants) update(lit)
    for (const update of shunts) update(lit)
  }
}
