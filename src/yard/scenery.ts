import { slipTrack } from './slips'
import { ladders } from './ladder'
import * as T from 'three'
import {
  board,
  label,
  child,
  iron,
  black,
  steel,
  yellow,
  ivory,
  red,
  glass,
  green,
  v,
  PI,
  rand,
  Model,
} from '../kit'
import { cableWorks } from './cable'
import { country, lineEquipment, riverDistance } from './line'
import { stationOf } from './layout'
import { worker } from '../worker'
import { tree, shrubs, Triangles, grass } from '../landscape'
import { vehicle } from '../street'
import { railRepeater, roadSignal, crossingCabinet } from '../crossing'
import { signs } from '../steps'
import { gauge } from '../points'
import { HATCH_TOLERANCE } from '../sim'
import { loadingMarks } from '../loading'
import { shedModel } from '../shed'
import { bufferStop, yardBend, yardJunction, yardStraight } from '../rails'
import { turnoutShape } from './layout'
import {
  get,
  plan,
  angle,
  railBox,
  fencePosts,
  oriented,
  sites,
  world,
  ends,
  footprint,
  type Site,
  geometry,
  lineBox,
  shedBox,
} from './layout'
import { bounds } from './drawing'
import { crossingPlaces, equipment } from './ground'
import { tolerance, transferTime, type Shift } from './shift'

function pole(m: Model, id: string, x: number, z: number, color = '#fff1d1', fg = '#172f34') {
  m.box(iron, x, 0.86, z, 0.076, 2.08, 0.076)
  const sign = child(m, x, 2.06, z)
  sign.scale.set(m.scale.x, 1, m.scale.z)
  board(sign, id, 0, 0, 0, 1.05, 0.61, color, fg)
  sign.finish()
}
function factory(parent: T.Object3D, s: Site, g: Shift) {
  const p = world(g.map, s)
  const m = child(parent, p.x, 0, p.z)
  // Model the equipment along the positive side, then mirror the entire lot.
  m.rotation.y = p.yaw
  m.scale.x = -s.side
  const blue = 0x235580,
    orange = 0xf5a22a
  const deck = s.kind === 'warehouse' || s.kind === 'platform'
  const lamp = s.kind === 'platform' ? '#126987' : '#ffcc3c'
  pole(m, s.id, 3.65, s.kind === 'platform' ? 14 : -8.9, lamp, s.kind === 'platform' ? '#ffffff' : '#21241d')
  const work = child(m)
  const flow = s.kind === 'grain' ? child(m) : undefined
  const panel = (title: string, x: number, y: number, w: number, h: number, bg: string) => {
    const face = label(m, title, x, y, 0, w, h, -PI / 2, bg)
    face.scale.x *= m.scale.x
  }
  if (s.kind === 'cable') {
    m.box(0xbfb49b, 9.5, -0.24, 0, 13, 0.35, 19.9)
    const update = cableWorks(m, s, g)
    panel(s.id + ' · Cable factory', 3.76, 5.84, 5.52, 0.83, '#185169')
    loadingMarks(m, tolerance)
    m.finish()
    return update
  }
  if (deck) {
    const platform = s.kind === 'platform',
      h = platform ? 0.65 : 1.366,
      w = platform ? 6 : 10,
      l = platform ? 34 : 20
    m.box(0xb6ab97, 3 + w / 2, h / 2 - 0.15, 0, w, h + 0.3, l)
    m.box(0xdac9ac, 3 + w / 2, h, 0, w + 0.04, 0.13, l)
    m.box(yellow, 3.35, h + 0.071, 0, 0.14, 0.01, l)
    m.box(blue, 5.8, 5.48, 0, 5.77, 0.27, l - 0.3)
    for (let z = -l / 2 + 2; z < l / 2; z += 5.4) {
      m.box(blue, 6.87, 2.87, z, 0.168, 5.22, 0.165)
      m.box(blue, 5.52, 5.17, z, 4.51, 0.24, 0.165)
      m.line(blue, v(6.86, 3.71, z), v(4.21, 5.14, z), 0.152, 0.152)
      m.box(0xfff3bd, 4.59, 5.084, z, 1.63, 0.126, 0.29)
    }
    if (platform) {
      for (const z of [-10, -4, 7]) {
        m.box(green, 5, 1.09, z, 0.72, 0.152, 2.91)
        m.box(green, 5.36, 1.411, z, 0.108, 0.61, 2.91)
        for (const a of [-1, 1]) m.box(iron, 5, 0.86, z + a, 0.26, 0.59, 0.1)
        worker(m, 4.45, h + 0.067, z + 2.28).rotation.y = PI
      }
      const st = stationOf(g.map, s.rail)
      panel(st ? st.name + ' · ' + s.id : s.id, 2.866, 5.486, st ? 6.6 : 2.47, 0.77, '#135d7b')
      loadingMarks(m, tolerance)
    } else {
      m.box(0xac5031, 11.85, 3.37, 0, 6.11, 7.02, 19.7)
      m.box(iron, 11.84, 6.98, 0, 6.45, 0.235, 20)
      m.box(black, 8.75, 3.11, 0, 0.13, 3.44, 4.58)
      for (const a of [-1, 1]) {
        m.box(blue, 8.71, 3.115, a * 4.465, 0.14, 3.49, 4.25)
        for (let i = 0; i < 7; i++) m.box(glass, 8.73, 5.934, a * (i * 1.337 + 0.76), 0.2, 0.82, 1.198)
        for (let i = 0; i < 8; i++)
          m.box(
            i % 2 ? 0xdb934b : 0xc38847,
            5.37,
            h + 0.459 + Math.floor(i / 4) * 0.8,
            a * (4 + (i % 4) * 1.15),
            1.03,
            0.774,
            1.09,
          )
      }
      work.box(orange, 0, 1.83, 0, 1.3, 0.77, 1)
      for (const d of [-1, 1]) work.box(iron, 0, 1.44, d * 0.332, 1.62, 0.117, 0.105)
      work.box(orange, 1.58, 1.861, 0, 1.21, 0.954, 1.36)
      work.box(iron, 0.9, 2.5, 0, 0.177, 2.3, 1.1)
      work.box(iron, 1.51, 3.63, 0, 1.36, 0.13, 1.36)
      for (const d of [-1, 1]) for (const x of [1.27, 1.86]) work.cyl(black, x, 1.62, d * 0.66, 0.27, 0.24, 'z')
    }
  } else {
    m.box(0xbfb49b, 9, -0.24, 0, 12, 0.35, 19.9)
    if (s.kind === 'grain') {
      for (const z of [-4.05, 4.05]) {
        m.cyl(ivory, 10.1, 7.24, z, 3.71, 14.52, 'y', 18)
        m.cyl(orange, 10.1, 11, z, 3.747, 2.24, 'y', 18)
        m.cyl(steel, 10.1, 15.23, z, 3.813, 1.51, 'y', 18, 0.164)
        for (const h of [1.65, 6, 9.58, 14.5]) m.torus(iron, 10.1, h, z, 3.741, 0.059, 'y')
        for (const d of [-1, 1]) m.box(steel, 6.21, 7.51, z + d * 0.39, 0.086, 15, 0.075)
        for (let j = 0; j < 36; j++) m.box(steel, 6.19, 0.3 + j * 0.41, z, 0.08, 0.078, 0.8)
        m.line(steel, v(10, 15.7, z), v(0, 9.21, 0), 0.31)
      }
      m.box(blue, 4.21, 5.15, 0, 1.33, 10.53, 2.77)
      m.box(blue, 2.37, 9.91, 0, 7.75, 0.382, 3.3)
      m.box(orange, 0, 8.36, 0, 2.2, 2.95, 2.27)
      m.cyl(orange, 0, 6.42, 0, 0.48, 1.2, 'y', 12, 2.18)
      work.cyl(iron, 0, 5.45, 0, 0.35, 1.02)
      for (let i = 0; i < 5; i++) work.cyl(steel, 0, 5.04 + 0.156 * i, 0, 0.41, 0.06)
      work.cyl(yellow, 0, 4.96, 0, 0.43, 0.094)
      flow!.cyl(0xf6ad2c, 0, 4.32, 0, 0.187, 0.543, 'y', 10, 1.25)
      for (let j = 0; j < 12; j++)
        flow!.stone(
          0xffdf7c,
          Math.cos(j * 2.4) * 0.21,
          4.09 + j * 0.041,
          Math.sin(j * 2.4) * 0.21,
          0.046,
          0.06,
          0.049,
        )
      flow!.finish()
    } else if (s.kind === 'oil') {
      for (const z of [-4.41, 4.41]) {
        m.cyl(ivory, 10, 4.31, z, 3.8, 8.87, 'y', 24)
        for (const h of [2.14, 6.61]) m.cyl(green, 10, h, z, 3.83, 0.94, 'y', 24)
        m.torus(steel, 10, 9.38, z, 3.72, 0.044, 'y')
        for (let j = 0; j < 18; j++)
          m.cyl(iron, 10 + 3.72 * Math.cos((j * PI) / 9), 8.97, z + 3.72 * Math.sin((j * PI) / 9), 0.037, 0.89)
        m.line(steel, v(6.85, 0.58, z), v(4.38, 0.58, 0), 0.135)
      }
      m.box(green, 4.38, 0.68, 0, 2.61, 1.41, 1.78)
      m.torus(red, 3.03, 1.1, 0, 0.36, 0.046, 'x')
      work.line(black, v(3.3, 0.78, 0), v(1.22, 1.4, 0), 0.08)
    } else {
      for (const x of [-3.46, 4.41]) {
        for (const z of [-7.45, 7.45]) m.box(orange, x, 4, z, 0.43, 8.33, 0.446)
        m.box(orange, x, 8.09, 0, 0.652, 0.74, 16.07)
      }
      m.box(blue, 1, 8.65, 0, 10.94, 0.917, 1.531)
      for (const z of [-2.5, 2.5]) work.box(black, 0, 5.83, z, 0.057, 4.88, 0.055)
      work.box(orange, 0, 3.791, 0, 0.843, 0.309, 6.78)
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6; i++)
          m.box(i % 2 ? 0xe79343 : 0xf9ba67, 7.36 + 0.47 * i, 0.13 + j * 0.364, 0, 0.451, 0.349, 11.12)
    }
  }
  if (s.kind !== 'platform') {
    const z = s.kind === 'warehouse' ? 5.49 : 6.91
    worker(m, 4.13, s.kind === 'warehouse' ? 1.434 : -0.063, z, true).rotation.y = PI
    loadingMarks(m, s.kind === 'grain' ? HATCH_TOLERANCE : tolerance)
    if (s.kind !== 'oil')
      panel(
        s.id + ' · ' + sites[s.kind],
        s.kind === 'warehouse' ? 2.86 : s.kind === 'timber' ? -4.53 : -1.527,
        s.kind === 'warehouse' ? 5.49 : s.kind === 'timber' ? 8.62 : 8.87,
        4.96,
        0.76,
        '#145556',
      )
  }
  work.finish()
  m.finish()
  return () => {
    const a = g.s.service,
      active = a?.site === s.id
    const p = active ? a.time / transferTime : 0,
      h = Math.sin(PI * p)
    work.visible = s.kind === 'grain' || s.kind === 'timber' || !!active
    if (s.kind === 'warehouse') work.position.x = 2.02 + 3.85 * (a?.action === 'load' ? 1 - p : p)
    if (flow) {
      const t = active ? Math.min(a.time, transferTime - a.time) : 0
      work.position.y = -0.38 * T.MathUtils.clamp((t - 1) * 2, 0, 1)
      flow.visible = t >= 1.5
      flow.rotation.y = g.s.elapsed * 8
    }
    if (s.kind === 'timber') work.position.y = 0.65 * h
    if (active && !flow) work.position.z = g.unit(a.car).x - s.x
  }
}

export function scenery(scene: T.Scene, g: Shift) {
  const m = g.map,
    b = bounds(m)
  const ground = child(scene),
    plants = child(scene)
  ground.box(0x91aa3a, -b.y, -0.45, b.x, b.h + 950, 0.54, b.w + 950)
  ground.finish(false)
  // Keep decorative trees and housing outside the editable rectangle.
  for (const a of [-1, 1])
    for (let i = 0; i < b.w + 140; i += 6) {
      const x = -b.y + a * (b.h / 2 + rand() * 10),
        z = b.x - b.w / 2 - 70 + i
      if (rand() < 0.78) tree(plants, x, z, 7 + rand() * 8, rand() < 0.59)
      shrubs(plants, x - a * 2, z, 1.1 + rand())
      if (i % 36 === 0) {
        const h = 8 + rand() * 13
        plants.box(i % 72 ? 0xe4b274 : 0xf0d8ae, x + a * 23, h / 2, z, 13, h, 27)
        plants.box(0xb85431, x + a * 23, h, z, 13.6, 0.75, 27.6)
        for (let j = 2; j < h - 1; j += 3.1)
          for (let k = -4; k <= 4; k++) plants.box(glass, x + a * 16.46, j, z + k * 2.794, 0.11, 1.58, 1.283)
      }
    }
  for (const a of [-1, 1])
    for (let i = 0; i < b.h + 90; i += 4)
      tree(plants, -b.y - b.h / 2 - 45 + i, b.x + a * (b.w / 2 + rand() * 12), 6 + rand() * 11, rand() < 0.38)
  // Reserve rail, curve, road and work-site clearances before planting the verges.
  const reserved = m.roads.map((r) => ({
    x: (r.x + r.x2) / 2,
    y: (r.y + r.y2) / 2,
    w: Math.abs(r.x - r.x2) + 8,
    h: Math.abs(r.y - r.y2) + 8,
  }))
  reserved.push(...m.sites.map((s) => footprint(m, s)))
  for (const s of m.sites) {
    const r = get(m.tracks, s.rail)
    reserved.push(oriented(r, { x: s.x, y: r.y, w: 6, h: 10 }))
  }
  for (const c of g.net.crossings) {
    const r = get(m.tracks, c.rail)
    reserved.push(oriented(r, { x: c.x, y: r.y, w: 13.6, h: 12 }))
  }
  const posts = fencePosts(m)
  for (const f of m.fences ?? []) {
    const box = lineBox(f)
    reserved.push({ ...box, w: box.w + 0.8, h: box.h + 0.8 })
    const fence = child(scene, -box.y, 0, box.x)
    fence.rotation.y = Math.atan2(f.y - f.y2, f.x2 - f.x)
    const length = Math.hypot(box.w, box.h),
      panels = Math.ceil(length / 2.65),
      span = length / panels
    // Precast plinths and green steel railings. The open bars preserve a
    // sightline to the flag while the base prevents walking through.
    for (let i = 0; i <= panels; i++) {
      const z = span * i - length / 2
      const end = i === 0 || i === panels
      if (!end || !posts.some((g) => Math.hypot(g.x - (i ? f.x2 : f.x), g.y - (i ? f.y2 : f.y)) < 0.03)) {
        fence.box(0x918a7c, 0, 0.13, z, 0.25, 0.58, 0.25)
        fence.box(green, 0, 1.08, z, 0.113, 1.57, 0.113)
        fence.box(steel, 0, 1.88, z, 0.146, 0.066, 0.146)
      }
      if (i === panels) break
      const centre = z + span / 2
      fence.box(0xb7af9b, 0, 0.115, centre, 0.132, 0.52, span)
      for (const h of [0.46, 1.6]) fence.box(0x234a46, 0, h, centre, 0.071, 0.089, span)
      const bars = Math.ceil(span / 0.22)
      for (let j = 1; j < bars; j++) fence.box(green, 0, 1.054, z + (span * j) / bars, 0.047, 1.39, 0.047)
    }
    fence.finish()
  }
  for (const gate of m.gates ?? []) if (gate.shed) reserved.push(shedBox(m, gate))
  for (const p of m.switches) {
    const [a, b] = ends(m, p)
    const u = plan(a.rail, a.x),
      v = plan(b.rail, b.x)
    reserved.push({
      x: (u.x + v.x) / 2,
      y: (u.y + v.y) / 2,
      w: Math.abs(u.x - v.x) + 9,
      h: Math.abs(u.y - v.y) + 10,
    })
  }
  const clear = (x: number, y: number, margin: number) =>
    !m.terrain?.some((a) => a.kind === 'river' && riverDistance(a, x, y) < 8 + margin) &&
    !reserved.some((f) => Math.abs(f.x - x) < f.w / 2 + margin && Math.abs(f.y - y) < f.h / 2 + margin)
  const trackBoxes = m.tracks.map(railBox)
  // Follow the arcs when planting the verge. A rectangular exclusion
  // would leave a large empty field on both sides of a quarter turn.
  const bends = (m.curves ?? []).map((c) => geometry(m, c))
  for (const arc of bends) {
    for (let d = 0; d < arc.length; d += 4) {
      const p = arc.at(d + Math.min(2, (arc.length - d) / 2))
      trackBoxes.push({ x: p.z, y: -p.x, w: 4, h: 4 })
    }
  }
  const space = (x: number, y: number, margin: number) =>
    clear(x, y, margin) &&
    !trackBoxes.some((b) => Math.abs(x - b.x) < b.w / 2 + 3 + margin && Math.abs(y - b.y) < b.h / 2 + 3 + margin)
  for (const t of m.tracks)
    for (const d of [-1, 1]) {
      for (let z = t.start + 6; z < t.end; z += 7) {
        const p = plan(t, z, t.y + d * (10 + rand() * 3)),
          x = -p.y
        if (space(p.x, p.y, 3.4)) {
          if (d === -1 && rand() < 0.65 && !m.stations?.length) tree(plants, x, p.x, 7 + rand() * 8, true)
          if (rand() < 0.65) shrubs(plants, x + d, p.x, 1.1 + rand() * 1.2)
        }
      }
    }
  // Lanes have no timetable in open shifts. Add a parking bay on an
  // unobstructed stretch, leaving crossings and nearby sidings clear.
  for (const r of m.roads)
    if (r.y === r.y2) {
      let bay = false
      for (let z = Math.min(r.x, r.x2) + 12; z < Math.max(r.x, r.x2) - 7; z += 27) {
        const side = r.y <= b.y ? 1 : -1,
          x = -r.y + side * 5
        if (!space(z, -x, 0.55)) continue
        plants.cyl(iron, x, 3.27, z, 0.085, 6.87)
        plants.box(iron, x - side * 0.9, 6.67, z, 1.94, 0.11, 0.12)
        plants.box(ivory, x - side * 1.81, 6.57, z, 0.95, 0.18, 0.35)
        if (bay || !space(z + 8, r.y - side * 11, 6.6)) continue
        bay = true
        plants.box(0x969487, x + side * 3, -0.24, z + 8, 8, 0.31, 14)
        const bus = vehicle(r.y <= b.y ? 0 : 1)
        bus.position.set(x + side * 2, -0.08, z + 8)
        bus.rotation.y = PI / 2
        scene.add(bus)
      }
    }
  for (const arc of bends)
    for (const side of signs) {
      for (let d = 4; d < arc.length; d += 7 + rand() * 4) {
        const p = arc.at(d, side * (12 + rand() * 4))
        if (!space(p.z, -p.x, 3.8)) continue
        if (side === 1 && rand() < 0.72 && !m.stations?.length) tree(plants, p.x, p.z, 7 + rand() * 7, true)
        if (rand() < 0.74) shrubs(plants, p.x, p.z, 1.3 + rand())
      }
    }
  const cover = new Triangles()
  const density = Math.min(
    72,
    Math.round(
      39000 /
        m.tracks.reduce(
          (sum, t) => sum + t.end - t.start,
          bends.reduce((total, c) => total + c.length, 0),
        ),
    ),
  )
  for (const t of m.tracks) {
    for (let j = 0; j < (t.end - t.start) * density; j++) {
      const z = t.start + rand() * (t.end - t.start),
        dx = (j % 2 ? 1 : -1) * (1.85 + rand() ** 1.6 * 5.7),
        p = plan(t, z, t.y - dx)
      if (!clear(p.x, p.y, 0.27)) continue
      const h = (0.22 + 0.37 * rand() ** 2) * Math.min(1, Math.abs(dx) - 1.15)
      grass(cover, -p.y, p.x, h, j % 14 === 0)
    }
  }
  for (const arc of bends)
    for (let j = 0; j < arc.length * density; j++) {
      const dx = (j % 2 ? 1 : -1) * (2.06 + rand() ** 1.6 * 5.7)
      const p = arc.at(rand() * arc.length, dx)
      if (clear(p.z, -p.x, 0.28)) grass(cover, p.x, p.z, 0.19 + 0.34 * rand() ** 2, j % 14 === 0)
    }
  cover.build(scene, true)
  country(plants, g, space)
  const updates = m.sites.map((s) => factory(scene, s, g))
  updates.push(lineEquipment(scene, g, space))
  for (const arc of bends) yardBend(scene, arc)
  for (const gate of m.gates ?? []) {
    if (!gate.shed) continue
    const box = shedBox(m, gate)
    const set = shedModel(scene, -box.y, box.x, gate.shed, gate.id, false, world(m, gate).yaw)
    let open = +g.s.openGates.includes(gate.id),
      last = g.s.elapsed
    set(open)
    updates.push(() => {
      const dt = (g.s.elapsed - last) / 1.2
      last = g.s.elapsed
      open += T.MathUtils.clamp(+g.s.openGates.includes(gate.id) - open, -dt, dt)
      set(open)
    })
  }
  const cuts = ladders(m).flatMap((routes) => slipTrack(scene, g, routes, updates))
  for (const p of m.switches) {
    if (p.ladder) continue
    const shape = turnoutShape(m, p)
    const nodes = g.net.nodes.filter((k) => k.id === p.id)
    if (shape.middle > 0.001)
      yardBend(scene, {
        length: shape.middle,
        at: (d, offset) => {
          const w = world(m, { rail: p.id, x: shape.arc + d })
          return { ...w, x: w.x + offset * Math.cos(w.yaw), z: w.z - offset * Math.sin(w.yaw) }
        },
      })
    for (const q of nodes) {
      const location = plan(q.rail, q.x)
      const base = child(scene, -location.y, 0, location.x)
      base.rotation.y = -angle(q.rail)
      const other = nodes.find((k) => k !== q)!
      base.scale.set(Math.sign(other.rail.y - q.rail.y), 1, q.dir)
      const toggle = yardJunction(base, shape.arc, q.stub, p.id)
      if (toggle) {
        let throwAt = +g.s.points.includes(p.id)
        let last = g.s.elapsed
        updates.push(() => {
          const travel = (g.s.elapsed - last) / 0.55
          const delta = +g.s.points.includes(p.id) - throwAt
          throwAt += Math.max(-travel, Math.min(travel, delta))
          toggle(throwAt)
          last = g.s.elapsed
        })
      }
      base.finish()
    }
  }
  for (const t of m.tracks) {
    const group = child(scene)
    group.rotation.y = -angle(t)
    const nodes = g.net.nodes.filter((q) => q.rail === t)
    let x = t.start
    const spans = nodes
      .filter((q) => !q.stub && !q.ladder)
      .map((n) => ({ start: n.x - (n.dir === 1 ? 0 : 17), end: n.x + (n.dir === 1 ? 17 : 0) }))
      .concat(cuts.filter((c) => c.id === t.id))
    for (const n of spans.sort((a, b) => a.start - b.start)) {
      yardStraight(group, -t.y, x, n.start)
      x = n.end
    }
    yardStraight(group, -t.y, x, t.end)
    for (const d of [-1, 1]) {
      const at = d === 1 ? t.end : t.start
      if (
        nodes.some((c) => c.stub && c.dir === d && Math.abs(c.x - at) < 1e-6) ||
        m.gates?.some((gate) => gate.rail === t.id && gate.shed === -d)
      )
        continue
      bufferStop(group, -t.y, at, d)
      if (!m.signals?.some((s) => s.rail === t.id && s.end === d))
        pole(group, t.id, -t.y + 3.77, at, '#124a59', '#fff4cd')
    }
    group.finish()
  }
  for (const r of m.roads) {
    const along = r.x !== r.x2,
      d = Math.hypot(r.x - r.x2, r.y - r.y2)
    const strip = child(scene, -(r.y + r.y2) / 2, along ? -0.071 : -0.064, (r.x + r.x2) / 2)
    if (!along) strip.rotation.y = PI / 2
    strip.box(0x767a79, 0, -0.16, 0, 7.4, 0.32, d)
    for (let j = -d / 2 + 2; j < d / 2 - 1; j += 5) strip.box(ivory, 0, 0.008, j, 0.109, 0.01, 2.26)
    for (const a of [-1, 1]) strip.box(0xbfb9ac, 3.58 * a, 0.011, 0, 0.22, 0.088, d)
    strip.finish()
  }
  const controls = equipment(g)
  for (const p of controls) {
    if (p.kind !== 'gate' || m.gates?.some((a) => a.id === p.id && a.shed)) continue
    const side = p.side!
    const post = child(scene, p.x, 0, p.z)
    post.rotation.y = world(m, get(m.gates!, p.id)).yaw
    post.box(iron, 0, 0.93, 0, 0.16, 2.04, 0.16)
    post.box(yellow, 0, 1.12, 0, 0.32, 0.53, 0.35)
    for (const d of [-1, 1]) post.cyl(black, 0, 1.12, d * 0.2, 0.098, 0.1, 'z')
    board(post, p.id, 0, 2.16, 0, 0.91, 0.43)
    const leaf = child(post)
    const h = -side * 1.78
    for (const y of [0.42, 1.42]) {
      leaf.box(red, h, y, 0, 3.54, 0.16, 0.12)
      for (let j = 0; j < 4; j++) leaf.box(ivory, -side * (0.38 + 0.87 * j), y, 0, 0.39, 0.162, 0.125)
    }
    for (const x of [-side * 0.18, -side * 3.45]) leaf.box(iron, x, 0.9, 0, 0.099, 1.08, 0.098)
    leaf.line(iron, v(-side * 0.18, 0.5, 0), v(-side * 3.45, 1.34, 0), 0.082)
    leaf.finish()
    post.finish()
    const angle = () => (g.s.openGates.includes(p.id) ? (side * PI) / 2 : 0)
    leaf.rotation.y = angle()
    updates.push(() => {
      leaf.rotation.y += Math.max(-0.103, Math.min(0.103, angle() - leaf.rotation.y))
    })
  }
  for (const c of g.net.crossings) {
    const crossing = child(scene),
      r = get(m.tracks, c.rail)
    crossing.rotation.y = -angle(r)
    const x = -r.y
    // Keep the running surfaces exposed with a dark flangeway inside each rail.
    crossing.box(0x535353, x, -0.073, c.x, 5.9, 0.108, 7.7)
    for (let i = -3; i <= 3; i++) {
      const z = c.x + i * 1.1
      crossing.box(0x706f69, x, -0.034, z, 2 * (gauge - 0.115), 0.056, 1.085)
      for (const d of signs) {
        crossing.box(0x716e69, x + d * (gauge + 1.111), -0.034, z, 2.12, 0.056, 1.085)
        crossing.box(black, x + d * (gauge - 0.08), -0.031, z, 0.07, 0.032, 1.1)
      }
    }
    for (const side of signs) {
      const { rail, road, cabinet } = crossingPlaces(g, c, side)
      const at = (p: { x: number; z: number }) => v(p.x, 0, p.z).applyAxisAngle(v(0, 1, 0), angle(r))
      const a = at(rail),
        b = at(road),
        d = at(cabinet)
      const traffic = roadSignal(crossing, b.x, b.z, -side)
      const train = railRepeater(crossing, a.x, a.z, -side)
      crossingCabinet(crossing, d.x, d.z, c.id)
      crossing.box(ivory, b.x - side * 0.58, -0.056, c.x + side * 1.76, 0.3, 0.013, 3.26)
      updates.push(() => {
        const held = g.s.closed.includes(c.id)
        train(held)
        traffic(held, g.s.elapsed)
      })
    }
    crossing.finish()
  }
  ground.finish()
  plants.finish()
  return () => updates.forEach((f) => f())
}
