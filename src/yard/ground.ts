import { clamp, stepZ } from '../track'
import { footX, signs, stepAlong, stepX } from '../steps'
import { footprint, size, world, type Side, type Unit } from './layout'
import type { Shift } from './shift'

export type Role = 'driver' | 'flagman'
type Point = { x: number; z: number }
type Pose = Point & { yaw: number }
type Perch = { id: string; end: Side }
type Kind = 'point' | 'gate' | 'road' | 'cab' | 'step' | 'brake' | 'joint'
type Aim = { kind: Kind; id: string }
export type Walker = Pose & { pitch: number; aim?: Aim }
export type CrewState = { active: Role; driver?: Walker; flagman?: Walker; perch?: Perch }
type Place = Aim & Point & { label: string; side?: Side; end?: Side }
export type Choice = Place & { distance: number }
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)

// Use the same two axle centres for the body, the steps and the walkable
// envelope. The centre of a chord is inside the rail curve.
export function bodyPose(g: Shift, u: Unit, d = 0) {
  const base = u.kind === 'diesel' ? 2.93 : 3.75
  const at = (z: number) => world(g.map, g.net.offset(u, d + z, g.s.points))
  const a = at(-base),
    b = at(base)
  return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: Math.atan2(b.x - a.x, b.z - a.z) }
}
export function beside(p: Pose, x: number, z: number) {
  const c = Math.cos(p.yaw),
    s = Math.sin(p.yaw)
  return { x: p.x + x * c + z * s, z: p.z + z * c - x * s }
}
function inside(p: Point, body: Pose, len: number) {
  const dx = p.x - body.x,
    dz = p.z - body.z,
    c = Math.cos(body.yaw),
    s = Math.sin(body.yaw)
  return Math.abs(dx * c - dz * s) < 2 && Math.abs(dx * s + dz * c) < len / 2 + 0.35
}
export function crewInPath(g: Shift, d = 0) {
  const p = g.s.crew.flagman
  if (!p) return false
  return g.train.some((id) => {
    const car = g.unit(id)
    return inside(p, bodyPose(g, car, d), size(car))
  })
}
export function assignment(g: Shift): Perch {
  const { perch } = g.s.crew
  if (perch) return perch
  const { command, dir } = g.s
  const front = command.target === 'couple',
    rear = command.target === 'clear'
  const id = front || rear ? (front === (dir === 1) ? g.train.at(-1)! : g.train[0]) : command.car
  const end =
    id === g.engine.id ? (rear ? -dir : dir) : g.train.indexOf(id) < g.train.indexOf(g.engine.id) ? -1 : 1
  return { id, end: end > 0 ? 1 : -1 }
}
export const leverX = 4,
  leverZ = 0.65
export function equipment(g: Shift) {
  const list: Place[] = []
  for (const node of g.net.nodes) {
    if (node.stub) continue
    const other = g.net.nodes.find((q) => q.id === node.id && q !== node)!
    list.push({
      kind: 'point',
      id: node.id,
      x: -node.rail.y + leverX * Math.sign(other.rail.y - node.rail.y),
      z: node.x + leverZ * node.dir,
      label: node.id + (g.s.points.includes(node.id) ? ' · Set straight' : ' · Set diverging'),
    })
  }
  for (const d of signs) {
    for (const c of g.net.crossings)
      list.push({
        kind: 'road',
        id: c.id,
        x: world(g.map, c).x + d * 3.72,
        z: c.x + d * 5,
        label: c.id + (g.s.closed.includes(c.id) ? ' · Open road' : ' · Hold road'),
      })
    for (const gate of g.map.gates ?? [])
      list.push({
        kind: 'gate',
        id: gate.id,
        side: d,
        x: world(g.map, gate).x + d * 3.6,
        z: gate.x,
        label: gate.id + (g.s.openGates.includes(gate.id) ? ' · Close gate' : ' · Open gate'),
      })
  }
  return list
}

export class Ground {
  moving = false
  private readonly lots
  private readonly posts
  private readonly limits
  constructor(readonly g: Shift) {
    this.lots = g.map.sites.map((s) => footprint(g.map, s))
    this.posts = equipment(g)
    const xs = g.map.tracks.map((t) => -t.y)
    this.limits = {
      left: Math.min(...xs) - 25,
      right: Math.max(...xs) + 25,
      low: Math.min(...g.map.tracks.map((t) => t.start)) - 15,
      high: Math.max(...g.map.tracks.map((t) => t.end)) + 15,
    }
  }
  get crew() {
    return this.g.s.crew
  }
  get walker() {
    return this.crew[this.crew.active]
  }
  get driver() {
    return this.crew.active === 'driver'
  }
  get role() {
    return this.driver ? 'Driver' : 'Flagman'
  }
  select(role: Role) {
    this.moving = false
    this.crew.active = role
  }
  returnTo(): Aim {
    return this.driver ? { kind: 'cab', id: this.g.engine.id } : { kind: 'step', id: assignment(this.g).id }
  }
  dismount(side: Side = -1, walking?: Point) {
    const g = this.g,
      s = g.s
    if (s.v) return 'Stop before climbing down.'
    if (this.walker) return ''
    g.brake()
    const { id, end } = assignment(g)
    const u = this.driver ? g.engine : g.unit(id)
    const p = bodyPose(g, u)
    const x = footX * (this.driver ? side : s.side)
    const at = (!this.driver && walking) || beside(p, x, this.driver ? stepZ : end * stepAlong(size(u)))
    const limit = g.limit().stop,
      [obstacle, key] = limit.split(' ')
    const held = g.held(g.train)
    const aim: Aim = held
      ? { kind: 'brake', id: held }
      : obstacle === 'Road'
        ? { kind: 'road', id: key }
        : obstacle === 'Gate'
          ? { kind: 'gate', id: key }
          : this.returnTo()
    this.crew[this.crew.active] = { x: at.x, z: at.z, yaw: p.yaw + (s.dir === 1 ? Math.PI : 0), pitch: -0.14, aim }
    return this.role + ' · On foot'
  }
  steer(dx: number, dy: number) {
    const w = this.walker
    if (w) {
      w.yaw += dx
      w.pitch = clamp(w.pitch + dy, -1.36, 1.24)
    }
  }
  walk(dt: number, forward: number, right: number, fast = false) {
    const w = this.walker,
      g = this.g
    this.moving = false
    if (!w || !(forward || right)) return
    const v = (fast ? 5.6 : 2.85) * dt
    const steps = Math.ceil(v / 0.1)
    if (!steps) return
    const step = v / (steps * Math.hypot(forward, right))
    const dx = (right * Math.cos(w.yaw) - forward * Math.sin(w.yaw)) * step
    const dz = (-right * Math.sin(w.yaw) - forward * Math.cos(w.yaw)) * step
    const bodies = g.s.stock.map((u) => ({ p: bodyPose(g, u), len: size(u) }))
    const gates = (g.map.gates ?? []).filter((p) => !g.s.openGates.includes(p.id)).map((a) => world(g.map, a))
    const l = this.limits
    const blocked = (p: Point) =>
      p.x < l.left ||
      p.x > l.right ||
      p.z < l.low ||
      p.z > l.high ||
      this.posts.some((a) => distance(a, p) < (a.kind === 'road' ? 0.76 : 0.57)) ||
      bodies.some((a) => inside(p, a.p, a.len)) ||
      this.lots.some((l) => Math.abs(p.x + l.y) < l.h / 2 + 0.24 && Math.abs(p.z - l.x) < l.w / 2 + 0.24) ||
      gates.some((a) => Math.abs(p.x - a.x) < 3.55 && Math.abs(p.z - a.z) < 0.34)
    const { x, z } = w
    for (let i = 0; i < steps; i++) {
      if (!blocked({ x: w.x + dx, z: w.z + dz })) {
        w.x += dx
        w.z += dz
      } else if (!blocked({ x: w.x + dx, z: w.z })) w.x += dx
      else if (!blocked({ x: w.x, z: w.z + dz })) w.z += dz
    }
    this.moving = distance({ x, z }, w) > 0.001
  }
  private places(): Place[] {
    const g = this.g,
      s = g.s,
      places = equipment(g)
    for (const cut of s.cuts) {
      const edge = g.net.limit(s.stock, cut, s.points, s.closed, 1, s.openGates)
      for (const [i, id] of cut.entries()) {
        const u = g.unit(id),
          p = bodyPose(g, u)
        const next = cut[i + 1] ?? (edge.distance <= 0.02 ? edge.contact : '')
        for (const side of signs) {
          if (this.driver && u === g.engine)
            places.push({ kind: 'cab', id, side, label: 'Board cab', ...beside(p, side * 1.62, stepZ) })
          if (!this.driver)
            for (const end of signs)
              places.push({
                kind: 'step',
                id,
                side,
                end,
                label: 'Board ' + id,
                ...beside(p, side * stepX, end * stepAlong(size(u))),
              })
          places.push({
            kind: 'brake',
            id,
            side,
            label: (s.handbrakes.includes(id) ? 'Release ' : 'Apply ') + id + ' brake',
            ...beside(p, side * 1.55, u === g.engine ? stepZ : -4.69),
          })
          if (next)
            places.push({
              kind: 'joint',
              id,
              side,
              label: (cut[i + 1] ? 'Uncouple ' : 'Couple ') + id + ' / ' + next,
              ...beside(p, side * 1.98, size(u) / 2),
            })
        }
      }
    }
    return places
  }
  choices() {
    const w = this.walker
    if (!w) return {}
    const list: Choice[] = this.places()
      .map((p) => ({ ...p, distance: distance(p, w) }))
      .sort((a, b) => a.distance - b.distance)
    const aim = w.aim ?? this.returnTo()
    const target = list.find((a) => a.kind === aim.kind && a.id === aim.id)
    const nearby = list.filter((p) => p.distance <= (p.kind === 'brake' ? 2.35 : p.kind === 'joint' ? 1.85 : 2.1))
    const joint = nearby.find((a) => a.kind === 'joint')
    const brake =
      nearby.find((a) => a.kind === 'brake' && a === target) ??
      (joint && nearby.find((a) => a.kind === 'brake' && a.id !== this.g.engine.id)) ??
      nearby.find((a) => a.kind === 'brake')
    const board = nearby.find((a) => a.kind === 'step' || a.kind === 'cab')
    // Honour an explicitly marked fitting. The diesel ladder is close
    // enough to the buffer joint that both can be within reach.
    const primary =
      target && nearby.includes(target) && target.kind !== 'step'
        ? target
        : (nearby.find((a) => a.kind !== 'brake') ?? brake)
    return { primary, brake, joint, board, target }
  }
  face() {
    const w = this.walker,
      t = this.choices().target
    if (!w || !t) return
    w.yaw = Math.atan2(w.x - t.x, w.z - t.z)
    w.pitch = -Math.atan2(0.55, Math.max(0.5, t.distance))
  }
  aim(kind: Kind, id: string) {
    const w = this.walker
    if (!w) return ''
    w.aim = { kind, id }
    const t = this.choices().target
    if (!t) {
      w.aim = this.returnTo()
      return 'No nearby connection.'
    }
    return 'Walk to ' + id + ' · Q to face'
  }
  use(key: 'primary' | 'brake' | 'joint' | 'board' = 'primary') {
    const w = this.walker,
      g = this.g
    if (!w) return ''
    const p = this.choices()[key]
    if (!p)
      return key === 'brake'
        ? 'Stand by a yellow handwheel or cab ladder.'
        : key === 'joint'
          ? 'Stand beside touching buffers.'
          : 'Move closer to the equipment or a step.'
    if (g.s.v) return 'Stop the train first.'
    if (p.kind === 'cab' || p.kind === 'step') {
      if (p.kind === 'step') {
        this.crew.perch = { id: p.id, end: p.end! }
        g.s.side = p.side!
      }
      delete this.crew[this.crew.active]
      this.moving = false
      return this.role + ' · Aboard ' + p.id
    }
    if (g.free) return g.free
    const { kind, id } = p
    // Leave the marker in place on a refused action.
    const changed = () => {
      switch (kind) {
        case 'road':
          return g.s.closed.includes(id)
        case 'gate':
          return g.s.openGates.includes(id)
        case 'point':
          return g.s.points.includes(id)
        case 'brake':
          return g.s.handbrakes.includes(id)
        case 'joint':
          return g.s.cuts.length
      }
    }
    const before = changed()
    let result = ''
    if (kind === 'joint') {
      const cut = g.cut(id),
        i = cut.indexOf(id) + 1
      result = i < cut.length ? g.split(i, cut, true) : g.join(1, cut, true)
    } else if (kind === 'brake') result = g.handbrake(id)
    else if (kind === 'road') result = g.road(id)
    else if (kind === 'point') result = g.points(id)
    else if (kind === 'gate') result = g.gate(id)
    if (w.aim?.kind === kind && w.aim.id === id && changed() !== before) w.aim = this.returnTo()
    return result
  }
}
