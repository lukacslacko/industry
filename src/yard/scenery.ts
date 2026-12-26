import { works } from './works'
import { dockLabel, outputOf } from './industries'
import { stationClock, updateStationClocks } from '../clocks'
import { outer } from './crossings'
import { vehicle as roadVehicle } from '../street'
import { townModels } from './buildings'
import { lotBox } from './lots'
import { waitingPassengers } from './travellers'
import { slipTrack, animatePoints } from './slips'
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
  withSeed,
  Model,
} from '../kit'
import { cableWorks } from './cable'
import { lineEquipment } from './line'
import { Land } from './landform'
import { terrain } from './terrain'
import { Stream } from './stream'
import { cover } from './detail'
import { stationOf } from './layout'
import { worker } from '../worker'
import { streets } from './roads'
import { railRepeater, roadSignal, crossingCabinet } from '../crossing'
import { signs } from '../steps'
import { gauge } from '../points'
import { HATCH_TOLERANCE, OIL_LOAD, TRANSFER_END, pumpMotion } from '../sim'
import { pumpStand } from '../pump'
import { loadingMarks } from '../loading'
import { paintCentre, paintWidth, sleeperDepth, stopYellow } from '../platformMarks'
import { platformStops } from './platforms'
import { shedModel } from '../shed'
import { bufferStop, clearanceBar, tangentJunction, yardBend, yardJunction, yardStraight } from '../rails'
import { leverAlong } from '../gauge'
import { isTurn, turnSide } from './layout'
import { closeParallel, gatePost, gateHinge, incline, diagonal, turnoutShape } from './layout'
import { get, plan, angle, fencePosts, sites, world, type Site, geometry, lineBox, shedBox } from './layout'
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
  let pump: ReturnType<typeof pumpStand> | undefined
  const flow = s.kind === 'grain' ? child(m) : undefined
  const panel = (title: string, x: number, y: number, w: number, h: number, bg: string) => {
    const face = label(m, title, x, y, 0, w, h, -PI / 2, bg)
    face.scale.x *= m.scale.x
  }
  if (!deck && !['grain', 'oil', 'timber', 'cable'].includes(s.kind)) {
    m.box(0xbfb49b, 9.5, -0.24, 0, 13, 0.35, 19.9)
    const update = works(m, s, g)
    const title = s.berth ? dockLabel(s.kind, s.berth) : sites[s.kind]
    m.box(iron, 3.64, 3.2, -6.99, 0.09, 6.56, 0.09)
    const face = child(m, 3.53, 5.86, -6.99)
    face.scale.x = m.scale.x
    face.rotation.y = -PI / 2
    board(face, s.id + ' · ' + title, 0, 0, 0, 4.93, 0.77, '#15535b', '#fff8d9')
    face.finish()
    loadingMarks(m, outputOf(s, 'hopper') ? HATCH_TOLERANCE : tolerance)
    m.finish()
    return update
  }
  if (s.kind === 'cable') {
    m.box(0xbfb49b, 9.5, -0.24, 0, 13, 0.35, 19.9)
    const update = cableWorks(m, s, g)
    panel(s.id + ' · ' + (s.berth ? dockLabel(s.kind, s.berth) : 'Cable factory'), 3.76, 5.84, 5.52, 0.83, '#185169')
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
    const canopy = platform ? 0x336565 : blue
    const roof = platform ? 0x985446 : 0x2871aa
    const edge = platform ? 0x593a30 : 0x234f73
    for (let i = 0; i < l; i++) {
      const z = i - l / 2 + 0.5
      m.box(i % 3 === 0 ? 0xcbb9a1 : 0xd9c7ab, 3 + w / 2, h, z, w + 0.02, 0.13, 0.993)
      m.box(i % 6 === 0 ? 0xe5d6c3 : 0xf2e5cf, 3.12, h - 0.022, z, 0.31, 0.16, 0.98)
      if (platform && i % 2 === 0) m.box(0xaba08b, 3.015, h * 0.28, z - 0.5, 0.115, 0.54, 0.12)
    }
    m.box(yellow, 3.35, h + 0.071, 0, 0.14, 0.01, l)
    // Shallow pitched roof, standing seams, rolled fascia and brackets.
    for (const d of [-1, 1]) {
      m.box(roof, 5.83 + 1.431 * d, 5.47, 0, 2.947, 0.16, l - 0.24, 0, 0, -0.153 * d)
      for (let j = 1; j < l; j++)
        m.box(edge, 5.83 + 1.437 * d, 5.548, j - l / 2, 2.954, 0.05, 0.058, 0, 0, -0.153 * d)
      m.box(edge, 5.83 + 2.874 * d, 5.21, 0, 0.137, 0.24, l - 0.09)
      m.box(canopy, 5.83 + 2.35 * d, 5.09, 0, 0.143, 0.21, l - 0.68)
    }
    m.box(edge, 5.83, 5.77, 0, 0.23, 0.13, l - 0.18)
    for (let z = -l / 2 + 2; z < l / 2; z += 5.4) {
      m.box(canopy, 6.87, 2.87, z, 0.168, 5.22, 0.165)
      m.box(canopy, 6.87, h + 0.36, z, 0.32, 0.74, 0.36)
      m.box(canopy, 6.87, h + 0.78, z, 0.39, 0.09, 0.43)
      m.box(canopy, 5.77, 5.045, z, 5.27, 0.19, 0.165)
      m.line(canopy, v(6.86, 3.71, z), v(4.21, 5.04, z), 0.142, 0.142)
      m.line(canopy, v(6.86, 4.14, z), v(8.13, 5.04, z), 0.112, 0.112)
      m.box(0xfff3bd, 4.59, 4.904, z, 1.63, 0.126, 0.29)
    }
    if (platform) {
      for (const z of [-10, -4, 7]) {
        for (let i = 0; i < 4; i++) {
          m.box(0xb56330, 4.73 + i * 0.177, 1.09, z, 0.158, 0.108, 2.91)
          m.box(0x985029, 5.36, 1.19 + i * 0.16, z, 0.108, 0.138, 2.91)
        }
        for (const a of [-1, 1]) {
          m.box(iron, 5, 0.86, z + a, 0.26, 0.52, 0.1)
          m.box(iron, 5.43, 1.27, z + a, 0.094, 0.86, 0.086)
        }
      }
      waitingPassengers(m, h + 0.067)
      for (const z of [-15.6, 15.6]) {
        m.box(0xe4d5bb, 7.44, h + 0.28, z, 1.48, 0.46, 1.06)
        m.box(0x886141, 7.44, h + 0.52, z, 1.35, 0.04, 0.96)
        for (let i = 0; i < 7; i++) {
          const x = 7.44 + 0.53 * Math.cos(i * 2.39),
            a = z + 0.35 * Math.sin(i * 2.39)
          m.stone(0x548231, x, h + 0.68, a, 0.33, 0.31, 0.34)
          m.stone(i % 2 ? 0xe94925 : 0xfdaa26, x, h + 0.944, a, 0.127, 0.144, 0.123)
        }
      }
      const st = stationOf(g.map, s.rail)
      const width = st ? 6.6 : 2.47
      for (const d of [-1, 1]) m.box(canopy, 3.04, 5.04, d * width * 0.39, 0.072, 0.46, 0.076)
      m.box(0x224c57, 3.04, 4.49, 0, 0.16, 0.965, width + 0.18)
      m.box(canopy, 3.35, 4.96, 5.1, 0.14, 0.68, 0.1)
      stationClock(m, 3.33, 4.47, 5.1, 0.57, -1)
      panel(st ? st.name + ' · ' + s.id : s.id, 2.941, 4.49, width, 0.77, '#135d7b')
      loadingMarks(m, tolerance)
    } else {
      m.box(0xac5031, 11.85, 3.37, 0, 6.11, 7.02, 19.7)
      m.box(0x958272, 11.85, 0.46, 0, 6.32, 1.31, 19.86)
      m.box(blue, 11.84, 6.98, 0, 6.45, 0.235, 20)
      m.box(black, 8.75, 3.11, 0, 0.13, 3.44, 4.58)
      for (const a of [-1, 1]) {
        m.cyl(0x695447, 14.62, 3.38, a * 9.91, 0.102, 6.99)
        for (const x of [10.51, 13.02]) {
          m.box(0x936149, x, 3.97, a * 9.872, 2.111, 2.83, 0.113)
          m.box(glass, x, 3.97, a * 9.944, 1.85, 2.6, 0.068)
          m.box(steel, x, 3.97, a * 9.998, 0.071, 2.65, 0.078)
          for (const dy of [-0.44, 0.44]) m.box(steel, x, 3.97 + dy, a * 9.998, 1.89, 0.068, 0.078)
          m.box(0xab9480, x, 2.57, a * 9.954, 2.16, 0.11, 0.35)
        }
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
        m.cyl(green, 6.84, 1.017, z, 0.125, 1.8, 'x')
        m.cyl(yellow, 6.03, 1.017, z, 0.19, 0.09, 'x')
      }
      m.cyl(green, 7.62, 1.017, 0, 0.16, 9.04, 'z')
      pump = pumpStand(m)
      panel(s.id + ' · Oil depot', 6.04, 4.48, 5, 0.86, '#145556')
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
    if (pump) {
      const { time, hose, tonnes } = pumpMotion(p * TRANSFER_END)
      const car = active && g.unit(a.car)
      pump(time, hose, car ? car.x - s.x + (car.reversed ? -1 : 1) : 0, tonnes / OIL_LOAD)
    }
    if (s.kind === 'timber') work.position.y = 0.65 * h
    if (active && !flow) work.position.z = g.unit(a.car).x - s.x
  }
}

// A continuous ballast strip in the distance keeps the line visible
// across the valley, well beyond the last detailed sleepers and fittings.
function embankment(root: Model, x: number, z: number, yaw: number, length: number) {
  root.box(0x937760, x, -0.29, z, 4.12, 0.44, length + 0.18, 0, yaw)
  root.box(0x605147, x, -0.08, z, 2.07, 0.18, length + 0.11, 0, yaw)
}

export function scenery(scene: T.Scene, g: Shift, land = new Land(g.map)) {
  const m = g.map
  const extra = g.offices.filter((o) => !o.placed).map((o) => o.lot)
  for (const p of extra) land.hard.box(lotBox(p))
  const ground = terrain(scene, land)
  const stream = new Stream(scene)
  townModels(stream, [...(m.town ?? []), ...extra], m.roads, g.offices)
  const stops = platformStops(g.net)
  const posts = fencePosts(m)
  for (const f of m.fences ?? []) {
    const box = lineBox(f)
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
  const updates = m.sites.map((s) => factory(scene, s, g))
  updates.push(lineEquipment(scene, g, land, stream))
  const timbers = new Map<string, number>()
  for (const c of [...(m.curves ?? []), ...m.switches.filter(isTurn)]) {
    const arc = geometry(m, c)
    const seats = stops.track(c.id, 0, arc.length)
    let first = 0,
      last = arc.length
    if (isTurn(c)) {
      const q = g.net.nodes.find((n) => n.id === c.id && !n.stub)!
      const location = plan(q.rail, q.x)
      const base = child(scene, -location.y, 0, location.x)
      base.rotation.y = -angle(q.rail)
      base.scale.set(turnSide(m, c), 1, q.dir)
      // Share timbers until the diverging centreline clears a sleeper.
      // Only this part stays resident. Stream the rest like an ordinary bend.
      const straight = Math.max(17, Math.ceil(Math.sqrt(2 * arc.radius * 2.7 - 2.7 ** 2)))
      const length = arc.radius * Math.asin(straight / arc.radius)
      const { toggle } = tangentJunction(
        base,
        { theta: Math.PI / 2, radius: arc.radius, length },
        c.id,
        stops.turnout(q, base.scale.x),
        leverAlong,
        straight,
      )
      timbers.set(c.id, straight)
      clearanceBar(base, q.mark)
      animatePoints(g, c.id, toggle, updates)
      base.finish()
      if (q.dir === 1) first = length
      else last -= length
    }
    for (let start = first; start < last; start += 112) {
      const length = Math.min(112, last - start)
      const mid = arc.at(start + length / 2)
      stream.add(
        mid.x,
        mid.z,
        495,
        (root) => withSeed(start + 351, () => yardBend(root, arc, seats, start, start + length)),
        (root) => {
          for (let d = 0; d < length; d += 6) {
            const span = Math.min(6, length - d)
            const p = arc.at(start + d + span / 2)
            embankment(root, p.x, p.z, p.yaw, span)
          }
        },
      )
    }
  }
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
  const cuts = g.net.junctions.flatMap((j) => slipTrack(scene, g, j, updates, stops))
  for (const p of m.switches) {
    if (incline(m, p) || isTurn(p)) continue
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
      const toggle = yardJunction(base, shape.arc, q.stub, p.id, stops.turnout(q, base.scale.x))
      if (toggle) animatePoints(g, p.id, toggle, updates)
      base.finish()
    }
  }
  for (const t of g.net.rails) {
    const group = child(scene)
    group.rotation.y = -angle(t)
    if (diagonal(t)) {
      const o = plan(t, 0, 0)
      group.position.set(-o.y, 0, o.x)
    }
    const straight = (a: number, b: number) => {
      const seats = stops.track(t.id, a, b)
      for (let start = a; start < b; start += 112) {
        const end = Math.min(b, start + 112)
        const mid = plan(t, (start + end) / 2)
        stream.add(
          -mid.y,
          mid.x,
          495,
          (root) => {
            root.rotation.copy(group.rotation)
            root.position.copy(group.position)
            withSeed(start * 871 + 9, () => yardStraight(root, -t.y, start, end, seats))
          },
          (root) => embankment(root, -mid.y, mid.x, group.rotation.y, end - start),
        )
      }
    }
    const nodes = g.net.nodes.filter((q) => q.rail === t)
    let x = t.start
    const spans = nodes
      .filter((q) => !q.stub && !q.junction)
      .map((n) => {
        const extent = n.x + n.dir * (timbers.get(n.id) ?? 17)
        return { start: Math.min(n.x, extent), end: Math.max(n.x, extent) }
      })
      .concat(cuts.filter((c) => c.id === t.id))
    for (const n of spans.sort((a, b) => a.start - b.start)) {
      straight(x, n.start)
      x = Math.max(x, n.end)
    }
    straight(x, t.end)
    for (const d of signs) {
      const at = d === 1 ? t.end : t.start
      if (
        nodes.some((c) => c.stub && c.dir === d && Math.abs(c.x - at) < 1e-6) ||
        m.gates?.some((gate) => gate.rail === t.id && gate.shed === -d)
      )
        continue
      bufferStop(group, -t.y, at, d, stops.buffer(t.id, d))
      if (!m.signals?.some((s) => s.rail === t.id && s.end === d)) {
        const behind = closeParallel(m, t, at, -1)
        pole(group, t.id, -t.y + (behind ? 0 : 3.77), at + (behind ? d * 0.7 : 0), '#124a59', '#fff4cd')
      }
    }
    group.finish()
  }
  streets(stream, m.roads, land)
  const controls = equipment(g)
  for (const p of controls) {
    if (p.kind !== 'gate' || m.gates?.some((a) => a.id === p.id && a.shed)) continue
    const side = p.side!
    const gate = get(m.gates!, p.id)
    const span = gateHinge(m, gate)
    const post = child(scene, p.x, 0, p.z)
    post.name = 'Gate ' + gate.id
    post.rotation.y = world(m, gate).yaw
    if (span < gatePost) {
      post.scale.y = 0.5
      post.box(iron, side * 0.16, 0.65, 0, 0.26, 1.38, 0.14)
    }
    post.box(iron, 0, 0.93, 0, 0.16, 2.04, 0.16)
    post.box(yellow, 0, 1.12, 0, 0.32, 0.53, 0.35)
    for (const d of [-1, 1]) post.cyl(black, 0, 1.12, d * 0.2, 0.098, 0.1, 'z')
    board(post, p.id, 0, 2.16, 0, span < gatePost ? 0.5 : 0.91, 0.43)
    const leaf = child(post)
    leaf.scale.x = span / gatePost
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
  for (const unit of g.net.roads)
    for (const c of unit.tracks) {
      const crossing = child(scene),
        r = get(m.tracks, c.rail)
      crossing.rotation.y = -angle(r)
      const x = -r.y
      // Keep the running surfaces exposed with a dark flangeway inside each rail.
      crossing.box(0x535353, x, -0.073, c.x, 5.9, 0.108, 7.7)
      for (const p of stops.deck(c))
        crossing.box(stopYellow, x + p.side * paintCentre, -0.005, p.at, paintWidth, 0.006, sleeperDepth)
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
        const train = railRepeater(crossing, a.x, a.z, -side, false, rail.compact)
        updates.push(() => train(g.roadClear(c.id)))
        if (outer(unit, c, side)) crossingCabinet(crossing, d.x, d.z, c.id)
        if (!outer(unit, c, -side)) continue
        const traffic = roadSignal(crossing, b.x, b.z, -side)
        crossing.box(ivory, b.x - side * 0.58, -0.056, c.x + side * 1.76, 0.3, 0.013, 3.26)
        updates.push(() => traffic(g.s.closed.includes(c.id), g.s.elapsed))
      }
      crossing.finish()
    }
  const fleet = new Map<number, T.Object3D>()
  const traffic = g.net.lanes.map((lane, i) => {
    const key = lane.type * 6 + (i % 6)
    if (!fleet.has(key)) fleet.set(key, roadVehicle(lane.type, i % 6).finish())
    const body = fleet.get(key)!.clone()
    body.name = 'Road vehicle ' + lane.unit.id
    scene.add(body)
    body.rotation.y = lane.unit.along ? (-lane.dir * PI) / 2 : lane.dir === 1 ? PI : 0
    return (camera: { x: number; z: number }) => {
      const along = g.s.traffic[i].at
      const x = lane.unit.along ? -lane.offset : -along,
        z = lane.unit.along ? along : lane.offset
      cover(body, 1 - T.MathUtils.smoothstep(Math.hypot(x - camera.x, z - camera.z), 405, 490))
      body.position.set(x, lane.unit.along ? -0.074 : -0.083, z)
    }
  })
  return (camera: { x: number; z: number } = world(m, g.engine)) => {
    for (const move of traffic) move(camera)
    ground(camera.x, camera.z)
    stream.update(camera.x, camera.z)
    updateStationClocks()
    updates.forEach((f) => f())
  }
}
