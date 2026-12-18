import * as T from 'three'
import { board, child, black, iron, ivory, red, steel, yellow, PI } from '../kit'
import { gauge, headWidth } from '../points'
import { railSegment } from '../rails'
import { angle, ends, get, turnoutShape, world, type Switch } from './layout'
import { routeStand, spine } from './ladder'
import type { Shift } from './shift'

type Point = { x: number; z: number; yaw: number }
type Path = {
  sample: (s: number) => Point
  length: number
  arc?: boolean
  through?: boolean
  reverse?: boolean
  stub?: boolean
  routes?: Switch[]
}
const offset = (p: Point, d: number) => ({ x: p.x + d * Math.cos(p.yaw), z: p.z - d * Math.sin(p.yaw) })

// Draw shared steel once. Through rails cross the diagonal on long sleepers.
// Each slip is just one circular arc between tangent points on those two roads.
export function slipTrack(scene: T.Scene, g: Shift, routes: Switch[], updates: (() => void)[]) {
  const m = g.map,
    longest = spine(m, routes)
  const shape = turnoutShape(m, longest)
  const rails: Path[] = []
  const cuts: { id: string; start: number; end: number }[] = []
  const model = child(scene)
  for (const z of g.net.zones)
    if (z.id === longest.ladder)
      for (const p of z.marks) {
        const bar = child(scene, -p.y, 0, p.x)
        bar.rotation.y = p.yaw
        bar.box(0x736d63, 0, -0.216, 0, 1.53, 0.21, 0.34)
        bar.box(black, 0, -0.052, 0, 0.68, 0.145, 0.225)
        for (const d of [-1, 1]) bar.box(0xfffdf5, d * 0.52, -0.052, 0, 0.36, 0.145, 0.225)
        bar.finish()
      }
  const toWorld = (rail: string, x: number) => world(m, { rail, x })
  const done = new Set<string>()
  const rows = new Map<string, number[]>()
  for (const r of routes) {
    const path = turnoutShape(m, r)
    for (const node of ends(m, r)) {
      const id = node.rail.id
      const key = id + ':' + node.dir
      if (done.has(key)) continue
      done.add(key)
      const start = node.dir === 1 ? 0 : path.length - path.arc
      rails.push({
        length: path.arc,
        arc: true,
        through: id !== longest.from && id !== longest.to,
        stub: node.stub,
        reverse: node.dir < 0,
        routes: routes
          .filter((t) => t.from === id || t.to === id)
          .filter((t) => ends(m, t).some((q) => q.dir === node.dir && q.rail.id === id)),
        sample: (s) => toWorld(r.id, start + s),
      })
      if (node.stub) continue
      const endsAt = rows.get(id) ?? []
      endsAt.push(node.x)
      rows.set(id, endsAt)
    }
  }
  for (const [id, xs] of rows) {
    const start = Math.min(...xs),
      end = Math.max(...xs)
    const dir = routes.find((t) => t.from === id) ? longest.dir : -longest.dir
    const cut = {
      id,
      start: start - (xs.length === 1 && dir < 0 ? 17 : 0),
      end: end + (xs.length === 1 && dir > 0 ? 17 : 0),
    }
    cuts.push(cut)
    rails.push({ length: cut.end - cut.start, sample: (s) => toWorld(id, cut.start + s) })
  }
  rails.push({ length: shape.middle, sample: (s) => toWorld(longest.id, shape.arc + s) })
  // Query nearby centre lines in metre cells. Cut flangeways on the
  // inside of crossing railheads, leaving common tangent rails intact.
  const cells = new Map<string, { p: Point; path: Path }[]>()
  const cell = (x: number, z: number) => Math.floor(x) + ',' + Math.floor(z)
  for (const path of rails) {
    for (let s = 0; s <= path.length; s += 0.24) {
      const p = path.sample(s)
      const key = cell(p.x, p.z)
      if (!cells.has(key)) cells.set(key, [])
      cells.get(key)!.push({ p, path })
    }
  }
  const timbers: { x: number; z: number; yaw: number }[] = []
  for (const path of [...rails].reverse()) {
    for (let s = 0.28; s < path.length; s += 0.7) {
      const p = path.sample(s)
      // Extend the closest sleeper across a diamond rather than
      // laying a second row of timbers on top of it.
      const close = timbers.find(
        (b) =>
          Math.abs(p.x - b.x) < 3 &&
          Math.abs(p.z - b.z) < 3 &&
          Math.abs((p.x - b.x) * Math.sin(b.yaw) + (p.z - b.z) * Math.cos(b.yaw)) < 0.4 &&
          Math.hypot(p.x - b.x, p.z - b.z) < 2.78,
      )
      if (close) {
        const x = (p.x - close.x) * Math.cos(close.yaw) - (p.z - close.z) * Math.sin(close.yaw)
        if (Math.abs(x) < 0.35) continue
        const q = offset(close, x / 2)
        model.box(0x77604e, q.x, -0.176, q.z, 2.65 + Math.abs(x), 0.15, 0.22, 0, close.yaw)
        model.box(0x897566, q.x, -0.29, q.z, 3.8 + Math.abs(x), 0.234, 0.82, 0, close.yaw)
        continue
      }
      timbers.push(p)
      model.box(0x94806b, p.x, -0.288, p.z, 3.68, 0.23, 0.81, 0, p.yaw)
      model.box(timbers.length % 2 ? 0x755542 : 0x82604b, p.x, -0.169, p.z, 2.63, 0.153, 0.235, 0, p.yaw)
      for (const d of [-gauge, gauge]) {
        const q = offset(p, d)
        model.box(iron, q.x, -0.099, q.z, 0.32, 0.034, 0.149, 0, p.yaw)
      }
    }
  }
  for (const path of rails) {
    const blade = path.arc ? child(scene) : null
    const tip = path.sample(path.reverse ? path.length : 0)
    const turn = Math.sign(path.sample(path.length).yaw - path.sample(0).yaw)
    if (blade) {
      blade.position.set(tip.x, 0, tip.z)
      updates.push(() => {
        blade.rotation.y = path.routes?.some((r) => g.s.points.includes(r.id))
          ? 0
          : turn * (path.reverse ? -1 : 1) * 0.024
      })
    }
    for (const sign of [-1, 1]) {
      const at = (d: number) => offset(path.sample(d), sign * gauge)
      // Merge consecutive little sample intervals so the model stays small.
      let start = -1,
        previous = false
      const emit = (end: number) => {
        if (start < 0 || end - start < 0.002) return
        const a = at(start),
          b = at(end)
        if (previous && blade) {
          railSegment(
            blade,
            { x: a.x - tip.x, z: a.z - tip.z },
            { x: b.x - tip.x, z: b.z - tip.z },
            headWidth * 0.71,
          )
        } else railSegment(model, a, b)
      }
      for (let s = 0; s < path.length; s += 0.05) {
        const d = Math.min(path.length, s + 0.025),
          p = path.sample(d),
          q = at(d)
        const edge = path.reverse ? path.length - d : d
        const moving = !!path.arc && edge < 5 && !path.stub && sign === turn
        // At a tangency only one stock rail continues. The inner rail
        // tapers into a blade instead of crossing its neighbour.
        let gap =
          !!path.arc &&
          ((!path.stub && edge < 2.8 && sign !== turn) ||
            (path.through && path.length - edge < 2.8 && sign === turn))
        for (let i = -1; !gap && i <= 1; i++)
          for (let j = -1; !gap && j <= 1; j++) {
            const nearby = cells.get(cell(q.x + i, q.z + j))
            if (!nearby) continue
            for (const { p: b, path: other } of nearby) {
              if (path === other || Math.abs(b.yaw - p.yaw) < 0.095) continue
              const dx = q.x - b.x,
                dz = q.z - b.z
              if (Math.abs(dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) > 0.13) continue
              const dist = Math.abs(dx * Math.cos(b.yaw) - dz * Math.sin(b.yaw))
              if (dist > gauge - 0.165 && dist < gauge - 0.028) {
                gap = true
                break
              }
            }
          }
        if (gap || moving !== previous || s - start >= 0.5) {
          emit(s)
          start = -1
        }
        if (!gap && start < 0) start = s
        previous = moving
      }
      emit(path.length)
    }
    blade?.finish()
  }
  model.finish()
  for (const r of routes) {
    const at = routeStand(m, r)
    const p = offset(toWorld(at.rail, at.x), at.offset)
    const cabinet = child(scene, p.x, 0, p.z)
    cabinet.rotation.y = -angle(get(m.tracks, at.rail))
    cabinet.box(0x96897d, 0, -0.179, 0, 1.12, 0.32, 1.22)
    cabinet.box(iron, 0, 0.224, 0, 0.85, 0.53, 0.42)
    cabinet.box(yellow, 0, 0.39, 0, 0.86, 0.079, 0.436)
    cabinet.cyl(steel, 0, 0.51, 0, 0.153, 0.5, 'z')
    cabinet.box(black, Math.sign(at.offset) * 0.65, 0.52, 0, 0.07, 1.49, 0.07)
    board(cabinet, r.id, Math.sign(at.offset) * 0.65, 1.41, 0, 0.5, 0.32)
    const lever = child(cabinet, 0, 0.51, 0)
    lever.cyl(yellow, 0, 0.47, 0, 0.043, 1)
    lever.cyl(black, 0, 0.99, 0, 0.223, 0.181, 'z', 20)
    for (const side of [-1, 1]) {
      const half = new T.CircleGeometry(0.197, 10, 0, PI)
      for (const up of [false, true])
        lever.part(
          half,
          up ? ivory : red,
          0,
          0.99,
          side * 0.094,
          1,
          1,
          1,
          0,
          side > 0 ? 0 : PI,
          ((up ? 1 : -1) * PI) / 2,
        )
    }
    lever.cyl(steel, 0, 0.99, 0, 0.048, 0.21, 'z', 8)
    lever.finish()
    cabinet.finish()
    updates.push(() => {
      lever.rotation.z = (g.s.points.includes(r.id) ? 1 : -1) * 1.01
    })
  }
  return cuts
}
