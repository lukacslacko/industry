import * as T from 'three'
import { child, v, black, iron, ivory, steel, green, label, rand, PI, type Model } from '../kit'
import { tree, shrubs } from '../landscape'
import { ladders, spine } from './ladder'
import { turnoutShape, wired, boundary, get, lineBox, world, joins, ends, type Road } from './layout'
import type { Shift } from './shift'

export function riverDistance(a: Road, x: number, y: number) {
  const u = a.x2 - a.x,
    v = a.y2 - a.y
  const p = Math.max(0, Math.min(1, ((x - a.x) * u + (y - a.y) * v) / (u * u + v * v || 1)))
  return Math.hypot(x - a.x - p * u, y - a.y - p * v)
}

export function country(plants: Model, g: Shift, space: (x: number, y: number, r: number) => boolean) {
  for (const a of g.map.terrain ?? []) {
    const q = lineBox(a)
    if (a.kind === 'river') {
      const width = Math.hypot(q.w, q.h)
      const water = child(plants, -q.y, -0.146, q.x)
      water.rotation.y = Math.atan2(a.y - a.y2, a.x2 - a.x)
      water.box(0x398eaf, 0, 0, 0, 14, 0.019, width)
      for (const d of [-1, 1]) {
        water.box(0x85b8ab, d * 6.79, 0.02, 0, 1.3, 0.023, width)
        water.box(0xc8b578, d * 7.7, 0.023, 0, 0.81, 0.04, width)
      }
      for (let j = 0; j < width * 0.68; j++)
        water.box(
          j % 2 ? 0x73bdcc : 0x55a9bf,
          rand() * 12 - 6,
          0.022,
          (rand() - 0.5) * width,
          0.08,
          0.008,
          rand() * 2.2 + 0.22,
        )
      water.finish(false)
    } else if (a.kind === 'woods') {
      const count = Math.min(260, Math.ceil((q.w * q.h) / 57))
      for (let j = 0; j < count; j++) {
        const x = q.x + q.w * (rand() - 0.5),
          y = q.y + q.h * (rand() - 0.5)
        if (!space(x, y, 3)) continue
        tree(plants, -y, x, 6 + rand() * 12, rand() > 0.79)
        if (j % 3 === 0) shrubs(plants, -y + 2, x + 1, 1.8)
      }
    } else {
      // Reduce the footprint near tracks, so a hillside never buries a line.
      for (let j = 0; j < 9; j++) {
        const x = q.x + (rand() - 0.5) * q.w * 0.56,
          y = q.y + (rand() - 0.5) * q.h * 0.56
        let r = Math.min(q.w, q.h) * 0.36
        while (r > 2 && !space(x, y, r)) r *= 0.72
        if (r > 2)
          plants.stone([0x789348, 0x809844, 0x778d41][j % 3], -y, -1, x, r, r * (0.5 + rand() * 0.45), r, 1)
      }
    }
  }
}

export function lineEquipment(scene: T.Scene, g: Shift, space: (x: number, y: number, r: number) => boolean) {
  const m = g.map,
    roots = child(scene)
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
  const rivers = m.terrain?.filter((a) => a.kind === 'river') ?? []
  const piers: { x: number; z: number }[] = []
  function run(rail: string, start: number, end: number, line = false) {
    const power = wired(m, rail)
    const sample = (d: number) => world(m, { rail, x: d })
    const spans = Math.max(1, Math.ceil((end - start) / 34))
    let prev = sample(start)
    const steps = spans * 12
    for (let j = 1; j <= steps; j++) {
      const p = sample(start + ((end - start) * j) / steps)
      const wet = line && rivers.some((a) => riverDistance(a, p.z, -p.x) < 10)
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
        if (!wet && j % 12 === 6 && !piers.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 8)) {
          for (const d of [-1, 1]) {
            const x = p.x + 5.88 * d * Math.cos(p.yaw),
              z = p.z - 5.88 * d * Math.sin(p.yaw)
            if (
              !space(z, -x, 0.4) ||
              m.signals?.some(
                (s) =>
                  s.rail === rail &&
                  Math.abs(boundary(get(m.tracks, rail), s.end) - (start + ((end - start) * j) / steps)) < 5,
              )
            )
              continue
            piers.push(p)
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
  }
  for (const t of m.tracks) if (t.wired && t.end > t.start) run(t.id, t.start, t.end)
  for (const c of joins(m))
    if (!('ladder' in c && c.ladder) && (wired(m, c.id) || c.line)) run(c.id, 0, ends(m, c)[0].length, !!c.line)
  // Shared tangent spans take only one wire, even if several routes use them.
  for (const group of ladders(m)) {
    const base = spine(m, group),
      shape = turnoutShape(m, base)
    const start = ends(m, base)[0].x
    const built = new Set<string>(),
      spans: number[][] = []
    for (const p of group) {
      if (!wired(m, p.id)) continue
      const [a, b] = ends(m, p)
      for (const q of [a, b]) {
        const key = q.rail.id + ':' + q.dir
        if (built.has(key)) continue
        built.add(key)
        const s = q.dir === 1 ? 0 : q.length - shape.arc
        run(p.id, s, s + shape.arc)
      }
      const d = (a.x - start) / Math.cos(shape.theta)
      spans.push([d + shape.arc, d + a.length - shape.arc])
    }
    let last = 0
    for (const [a, b] of spans.sort((a, b) => a[0] - b[0])) {
      const lo = Math.max(a, last)
      if (b > lo + 0.001) run(base.id, lo, b)
      last = Math.max(last, b)
    }
  }
  roots.finish()
  return () => signals.forEach((update) => update())
}
