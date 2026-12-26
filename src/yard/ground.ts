import type { Land } from './landform'
import { outer } from './crossings'
import { mainHeads, shuntLimit, signalPost } from './signalling'
import { lotBox } from './lots'
import { leverSite, slipLabel } from './ladder'
import { beside, cabSight } from '../sight'
export { beside } from '../sight'
import { clamp, stepZ } from '../track'
import { leverAlong, leverOffset } from '../gauge'
import { canStep, stepWarning, dieselBrakeZ, footX, signs, stepAlong, stepX, tailSocket, wagonBrakeZ } from '../steps'
import {
  get,
  closeParallel,
  isTurn,
  turnSide,
  oriented,
  plan,
  local,
  shedFront,
  gateRadius,
  gateHinge,
  gatePost,
  footprint,
  hasTailLights,
  size,
  world,
  type Position,
  type Side,
  type Unit,
} from './layout'
import type { Shift } from './shift'
import type { Flag } from '../sim'

export type Role = 'driver' | 'flagman'
export const deskX = 0.69
type Point = { x: number; z: number }
type Pose = Point & { yaw: number }
type Look = { yaw: number; pitch: number }
type Perch = { id: string; end: Side }
type Kind = 'board' | 'point' | 'gate' | 'road' | 'cab' | 'step' | 'brake' | 'joint'
type Aim = { kind: Kind; id: string; end?: Side }
export type Walker = Point & Look & { aim?: Aim }
export type CrewState = {
  active: Role
  driver?: Walker
  flagman?: Walker
  views?: Partial<Record<Role, Look>>
  perch?: Perch
  window?: Side
  signal?: Flag
  signalDir?: Side
}
type Place = Aim & Point & { label: string; side?: Side; end?: Side; sight?: Point & { height?: number } }
export type Choice = Place & { distance: number }
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)

// Measure reach from the path, but aim at the visible fitting. In particular
// the face of a buffer lies well inboard of where the worker stands.
function lookAt(w: Walker, p: Place) {
  const t = p.sight ?? p
  const height =
    p.sight?.height ?? (p.kind === 'step' ? 0.57 : p.kind === 'point' ? 0.9 : p.kind === 'road' ? 1.24 : 1.04)
  return {
    yaw: Math.atan2(w.x - t.x, w.z - t.z),
    pitch: Math.atan2(height - 1.69, distance(w, t)),
  }
}

// Use the same two axle centres for the body, the steps and the walkable
// envelope. The centre of a chord is inside the rail curve.
export function bodyPose(g: Shift, u: Unit, d = 0) {
  const base = u.kind === 'diesel' ? 2.93 : u.kind === 'passenger' ? 5.7 : u.kind === 'electric' ? 4.6 : 3.75
  const at = (z: number) => world(g.map, g.net.offset(u, d + z, g.s.points))
  const a = at(-base),
    b = at(base)
  return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: Math.atan2(b.x - a.x, b.z - a.z) }
}
// On curves each half of a passenger set has its own heading.
export function cabBody(g: Shift, end = g.s.cabEnd) {
  return bodyPose(g, g.engine, g.engine.kind === 'passenger' ? end * 8.8 : 0)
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
export function driverWindow(g: Shift) {
  return g.s.crew.window ?? g.s.side
}
export function flagPosition(g: Shift) {
  const crew = g.s.crew
  if (crew.flagman) return crew.flagman
  const { id, end } = assignment(g)
  const car = g.unit(id)
  return beside(bodyPose(g, car), g.s.side * stepX, end * stepAlong(size(car)))
}

function walls(g: Shift) {
  return (g.map.gates ?? []).flatMap((a) => {
    if (!a.shed) return []
    const t = get(g.map.tracks, a.rail),
      x = a.x - a.shed * shedFront
    return [
      ...signs.map((side) => oriented(t, { x, y: t.y + side * 3.2, w: 20.9, h: 0.42 })),
      oriented(t, { x: x - a.shed * 10.25, y: t.y, w: 0.38, h: 6.7 }),
    ]
  })
}
export function driverSight(g: Shift, side = driverWindow(g)) {
  const { crew, stock, openGates } = g.s
  if (crew.driver) return 'Driver on foot'
  const { blocked, intersects } = cabSight(bodyPose(g, g.engine), side, flagPosition(g), !!crew.flagman)
  if (blocked) return blocked
  for (const u of stock) {
    if (u === g.engine) continue
    const h = u.kind === 'flat' ? (u.loaded ? 3.4 : 1.38) : 4.1
    if (intersects(bodyPose(g, u), 1.46, size(u) / 2 - 0.96, h)) return u.id + ' blocks view'
  }
  if (walls(g).some((l) => intersects({ x: -l.y, z: l.x, yaw: 0 }, l.h / 2, l.w / 2, 6))) return 'Shed blocks view'
  for (const gate of g.map.gates ?? []) {
    if (openGates.includes(gate.id)) continue
    const narrow = !gate.shed && gateHinge(g.map, gate) < gatePost
    if (intersects(world(g.map, gate), narrow ? 2.7 : 3.3, 0.12, gate.shed ? 5.2 : narrow ? 1.23 : 2.45))
      return gate.id + ' blocks view'
  }
  for (const site of g.map.sites) {
    const lot = footprint(g.map, site)
    if (site.kind !== 'platform' && intersects({ x: -lot.y, z: lot.x, yaw: 0 }, lot.h / 2, lot.w / 2, 6))
      return site.id + ' blocks view'
  }
  return ''
}
// A positive side is the +Z approach for trains. Motorists approach the
// same side of the road from -X. Both see their signal on their right.
export function crossingPlaces(g: Shift, c: Position, side: Side) {
  const p = world(g.map, c)
  const compact = closeParallel(g.map, get(g.map.tracks, c.rail), c.x, -side)
  return {
    cabinet: beside(p, side * 3.94, side * 5.58),
    rail: { ...beside(p, side * (compact ? 3 : 3.36), side * 4.7), compact },
    road: beside(p, -side * 4.92, side * 4.54),
  }
}
export function equipment(g: Shift) {
  const list: Place[] = []
  for (const node of g.net.nodes) {
    if (node.junction) {
      if (node.dir === 1) {
        const p = get(g.map.switches, node.id),
          a = leverSite(g.map, p, node.junction)
        if (a)
          list.push({
            kind: 'point',
            id: p.id,
            ...beside(a, a.offset * a.flip, a.along * a.dir),
            label:
              p.id +
              ' · ' +
              (g.net.isDouble(p.id) ? 'Double slip' : slipLabel(g.map, p)) +
              (g.s.points.includes(p.id) ? ' · Set straight' : ' · Set diverging'),
          })
      }
      continue
    }
    if (node.stub) continue
    const p = get(g.map.switches, node.id)
    const other = g.net.nodes.find((q) => q.id === node.id && q !== node)!
    const side = isTurn(p) ? turnSide(g.map, p) : Math.sign(other.rail.y - node.rail.y)
    list.push({
      kind: 'point',
      id: node.id,
      ...beside(
        world(g.map, { rail: node.rail.id, x: node.x }),
        leverOffset * side,
        leverAlong * node.dir,
      ),
      label: node.id + (g.s.points.includes(node.id) ? ' · Set straight' : ' · Set diverging'),
    })
  }
  for (const d of signs) {
    for (const unit of g.net.roads)
      for (const c of unit.tracks)
        if (outer(unit, c, d))
          list.push({
            kind: 'road',
            id: c.id,
            ...crossingPlaces(g, c, d).cabinet,
            label:
              c.id +
              (g.roadClear(c.id)
                ? ' · Open road'
                : g.s.closed.includes(c.id)
                  ? ' · Clearing · Cancel'
                  : ' · Hold road'),
          })
    for (const gate of g.map.gates ?? []) {
      if (gate.shed && d !== -gate.shed) continue
      list.push({
        kind: 'gate',
        id: gate.id,
        side: d,
        ...beside(world(g.map, gate), d * (gate.shed ? 2.91 : gateHinge(g.map, gate)), -(gate.shed ?? 0) * 0.62),
        label:
          gate.id +
          (g.s.openGates.includes(gate.id) ? ' · Close ' : ' · Open ') +
          (gate.shed ? 'shed doors' : 'gate'),
      })
    }
  }
  return list
}

export class Ground {
  masts?: Land['masts']
  moving = false
  private picked?: Aim
  private readonly lots
  private readonly posts
  private readonly limits
  constructor(readonly g: Shift) {
    this.lots = [
      ...walls(g),
      ...g.offices.filter((o) => !o.placed).map((o) => lotBox(o.lot)),
      ...g.map.sites.map((s) => footprint(g.map, s)),
      ...(g.map.town ?? []).filter((p) => p.building !== 'park').map(lotBox),
    ]
    this.posts = equipment(g).map((a) => ({ x: a.x, z: a.z, radius: a.kind === 'road' ? 0.76 : 0.57 }))
    for (const unit of g.net.roads)
      for (const c of unit.tracks)
        for (const side of signs) {
          const { rail, road } = crossingPlaces(g, c, side)
          this.posts.push({ ...rail, radius: 0.49 })
          if (outer(unit, c, -side)) this.posts.push({ ...road, radius: 0.49 })
        }
    for (const p of mainHeads(g.map)) this.posts.push({ ...p, radius: 0.46 })
    for (const h of [...g.signalling.heads, ...g.signalling.distants, ...g.signalling.distants.map(shuntLimit)])
      this.posts.push({ ...signalPost(g.map, h, h.dir), radius: 0.46 })
    const pts = g.map.tracks.flatMap((t) => [plan(t, t.start), plan(t, t.end)])
    pts.push(...g.offices.map((o) => o.lot))
    const xs = pts.map((p) => -p.y)
    this.limits = {
      left: Math.min(...xs) - 25,
      right: Math.max(...xs) + 25,
      low: Math.min(...pts.map((p) => p.x)) - 15,
      high: Math.max(...pts.map((p) => p.x)) + 15,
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
  // Each person's view follows the vehicle they are riding. Walkers
  // instead store their yaw in world coordinates, even on a curved track.
  get look(): Look {
    if (this.walker) return this.walker
    const views = (this.crew.views ??= {})
    const facing = this.g.solo ? this.g.s.cabEnd : this.g.s.dir
    return (views[this.crew.active] ??= { yaw: facing === 1 ? Math.PI : 0, pitch: -0.18 })
  }
  private heading() {
    const g = this.g
    return this.driver ? cabBody(g).yaw : bodyPose(g, g.unit(assignment(g).id)).yaw
  }
  changeCab() {
    const g = this.g
    if (!g.solo) return 'This engine has one cab.'
    if (this.walker) return 'Board at either cab ladder first.'
    if (g.free) return g.free
    g.s.cabEnd = g.s.cabEnd === 1 ? -1 : 1
    this.faceDesk()
    return ''
  }
  private faceDesk() {
    delete this.crew.window
    this.look.yaw = this.g.s.cabEnd === 1 ? Math.PI : 0
    this.look.pitch = -0.18
  }
  // Window sides stay in vehicle coordinates for the flagman and ladders.
  // Both desks face local -Z, with the driving seat on their right.
  get seatX() {
    return this.crew.window ? -this.g.s.cabEnd * this.crew.window * 2.02 : deskX
  }
  lean(dir: number) {
    if (!this.driver || this.walker) return
    if (!dir) return this.faceDesk()
    const side = dir * (Math.cos(this.look.yaw) < 0 ? -1 : 1)
    this.crew.window = this.crew.window === -side ? undefined : (side as Side)
  }
  select(role: Role) {
    if (this.g.solo && role === 'flagman') return
    this.moving = false
    this.picked = undefined
    if (role === 'driver') {
      delete this.crew.signal
      delete this.crew.signalDir
    } else if (!this.crew.flagman && !this.crew.perch) {
      // The driver can reverse without moving the player to a different step.
      this.crew.perch = assignment(this.g)
    }
    this.crew.active = role
  }
  returnTo(): Aim {
    return this.driver ? { kind: 'cab', id: this.g.engine.id } : { kind: 'step', id: assignment(this.g).id }
  }
  private canUseStep(id: string) {
    return !this.g.train.includes(id) || canStep(this.g.s.v)
  }
  private cabPosition(side: number, end = this.g.s.cabEnd) {
    const g = this.g
    const door = g.engine.kind === 'passenger' ? end * 4.91 : g.solo ? end * 4.592 : stepZ
    return beside(cabBody(g, end), side, door)
  }
  get canDismount() {
    if (this.g.automatic) return false
    return this.driver ? !this.g.s.v : this.canUseStep(assignment(this.g).id)
  }
  dismount(side: Side = this.crew.window ?? -1, walking?: Point) {
    if (this.g.automatic) return this.g.free
    const g = this.g,
      s = g.s
    if (!this.canDismount) return this.driver ? 'Stop before climbing down.' : stepWarning
    if (this.walker) return ''
    const { id, end } = assignment(g)
    const u = this.driver ? g.engine : g.unit(id)
    const x = footX * (this.driver ? side : s.side)
    const at = this.driver ? this.cabPosition(x) : walking || beside(bodyPose(g, u), x, end * stepAlong(size(u)))
    if (!this.driver && this.obstacles()(at)) return 'Move the step clear of the obstruction.'
    if (!s.v) g.brake()
    const guidance = g.guidance(),
      [obstacle, key] = guidance.ahead.stop.split(' ')
    const held = g.held(g.train)
    let aim = this.returnTo()
    if (held) aim = { kind: 'brake', id: held }
    else if (guidance.point) aim = { kind: 'point', id: guidance.point }
    else if (obstacle === 'Road') aim = { kind: 'road', id: key }
    else if (obstacle === 'Gate') aim = { kind: 'gate', id: key }
    this.crew[this.crew.active] = {
      x: at.x,
      z: at.z,
      yaw: this.heading() + this.look.yaw,
      pitch: this.look.pitch,
      aim,
    }
    return this.role + ' · On foot'
  }
  steer(dx: number, dy: number) {
    if (dx || dy) this.picked = undefined
    const view = this.look
    view.yaw += dx
    view.pitch = clamp(view.pitch + dy, -1.38, 1.24)
  }
  walk(dt: number, forward: number, right: number, fast = false) {
    const w = this.walker
    this.moving = false
    if (!w || !(forward || right)) return
    const v = (fast ? 5.6 : 2.85) * dt
    const steps = Math.ceil(v / 0.1)
    if (!steps) return
    const step = v / (steps * Math.hypot(forward, right))
    const dx = (right * Math.cos(w.yaw) - forward * Math.sin(w.yaw)) * step
    const dz = (-right * Math.sin(w.yaw) - forward * Math.cos(w.yaw)) * step
    const blocked = this.obstacles(w)
    const { x, z } = w
    for (let i = 0; i < steps; i++) {
      if (!blocked({ x: w.x + dx, z: w.z + dz })) {
        w.x += dx
        w.z += dz
      } else if (!blocked({ x: w.x + dx, z: w.z })) w.x += dx
      else if (!blocked({ x: w.x, z: w.z + dz })) w.z += dz
    }
    this.moving = distance({ x, z }, w) > 0.001
    if (this.moving) this.picked = undefined
  }
  private obstacles(w?: Point) {
    const g = this.g
    const bodies = g.s.stock.flatMap((u) =>
      u.kind === 'passenger'
        ? [-8.8, 8.8].map((d) => ({ p: bodyPose(g, u, d), len: 17.6 }))
        : [{ p: bodyPose(g, u), len: size(u) }],
    )
    const gates = (g.map.gates ?? [])
      .filter((p) => !g.s.openGates.includes(p.id))
      .map((a) => ({ t: get(g.map.tracks, a.rail), x: a.x, width: a.shed ? gatePost : gateRadius(g.map, a) }))
    const l = this.limits
    return (p: Point) =>
      p.x < l.left ||
      p.x > l.right ||
      p.z < l.low ||
      p.z > l.high ||
      // Allow walking back out if a saved position overlaps a new post.
      (this.masts &&
        this.masts.distance(p.z, -p.x) < 0 &&
        (!w || this.masts.distance(p.z, -p.x) <= this.masts.distance(w.z, -w.x))) ||
      this.posts.some((a) => distance(a, p) < a.radius && (!w || distance(a, p) <= distance(a, w))) ||
      g.map.fences?.some((f) => {
        const dx = f.x2 - f.x,
          dy = f.y2 - f.y
        const t = clamp(((p.z - f.x) * dx + (-p.x - f.y) * dy) / (dx * dx + dy * dy), 0, 1)
        return Math.hypot(p.z - f.x - t * dx, p.x + f.y + t * dy) < 0.34
      }) ||
      bodies.some((a) => inside(p, a.p, a.len)) ||
      this.lots.some((l) => Math.abs(p.x + l.y) < l.h / 2 + 0.24 && Math.abs(p.z - l.x) < l.w / 2 + 0.24) ||
      gates.some((a) => {
        const q = local(a.t, { x: p.z, y: -p.x })
        return Math.abs(q.y - a.t.y) < a.width - 0.05 && Math.abs(q.x - a.x) < 0.34
      })
  }
  private places(w: Walker): Place[] {
    const g = this.g,
      s = g.s,
      places = equipment(g)
    for (const cut of s.cuts) {
      const contact = (dir: Side) => {
        const edge = g.net.limit(s.stock, cut, s.points, g.protectedRoads, dir, s.openGates)
        return edge.distance <= 0.02 ? edge.contact : ''
      }
      const front = contact(1),
        rear = contact(-1)
      for (const [i, id] of cut.entries()) {
        const u = g.unit(id),
          p = bodyPose(g, u)
        const next = cut[i + 1] ?? front
        // One socket, reachable from either walkway or directly behind
        // the buffers. Only the walking waypoint depends on our side.
        for (const end of signs) {
          if (end === -1 ? i !== 0 : i !== cut.length - 1) continue
          const fitted = g.boardAt({ car: id, end })
          const passenger = u.kind === 'passenger'
          const body = passenger ? bodyPose(g, u, end * 8.8) : p
          const { x, z } = tailSocket(passenger ? 8.8 : size(u) / 2, end)
          const a = beside(body, -1.83, z)
          const b = beside(body, 1.83, z)
          places.push({
            kind: 'board',
            id,
            end,
            label: (fitted ? 'Pick up' : hasTailLights(u) ? 'Fit optional' : 'Fit') + ' tail board · ' + id,
            ...(distance(w, a) <= distance(w, b) ? a : b),
            sight: { ...beside(body, x, z), height: fitted ? 1.89 : 1.35 },
          })
        }
        for (const side of signs) {
          if (this.driver && u === g.engine)
            for (const end of g.solo ? signs : [s.cabEnd])
              places.push({ kind: 'cab', id, side, end, label: 'Board cab', ...this.cabPosition(side * 1.62, end) })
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
          if (u.kind !== 'passenger')
            places.push({
              kind: 'brake',
              id,
              side,
              label: (s.handbrakes.includes(id) ? 'Release ' : 'Apply ') + id + ' brake',
              ...beside(p, side * 1.55, u.kind === 'electric' || u.kind === 'diesel' ? dieselBrakeZ : wagonBrakeZ),
            })
          // Two cuts may meet with both rear ends facing the joint.
          for (const end of signs) {
            const other = end === 1 ? next : i === 0 ? rear : ''
            if (!other) continue
            places.push({
              kind: 'joint',
              id,
              side,
              end,
              label: (end === 1 && cut[i + 1] ? 'Uncouple ' : 'Couple ') + id + ' / ' + other,
              ...beside(p, side * 1.98, (end * size(u)) / 2),
              sight: beside(p, side * 0.88, (end * size(u)) / 2),
            })
          }
        }
      }
    }
    return places
  }
  choices() {
    const w = this.walker
    if (!w) return {}
    const list: Choice[] = this.places(w)
      .map((p) => {
        const d = distance(p, w)
        return { ...p, distance: p.kind === 'board' && p.sight ? Math.min(d, distance(p.sight, w)) : d }
      })
      .sort((a, b) => a.distance - b.distance)
    const aim = w.aim ?? this.returnTo()
    const matches = (a: Choice, mark?: Aim) =>
      a.kind === mark?.kind && a.id === mark.id && (mark.end === undefined || a.end === mark.end)
    const target = list.find((a) => matches(a, aim))
    const nearby = list.filter((p) => p.distance <= (p.kind === 'brake' ? 2.35 : p.kind === 'joint' ? 1.85 : 2.1))
    // A ladder or step always belongs to G. It cannot take priority
    // over a wheel or coupling under the cursor when pressing E.
    const boarding = (p: Choice) => p.kind === 'step' || p.kind === 'cab'
    const board = nearby.find(boarding)
    const fittings = nearby.filter((p) => !boarding(p))
    // Favour the fitting under the dot. When looking away, keep E on
    // the marked task or a wheel or joint before offering a board.
    let primary =
      fittings.find((p) => p === target) ??
      fittings.find((p) => p.kind !== 'board') ??
      (this.g.map.signals?.length ? fittings.at(0) : undefined)
    let best = 0.67
    for (const p of fittings) {
      const { yaw, pitch } = lookAt(w, p)
      const dot = Math.cos(w.yaw - yaw) * Math.cos(w.pitch) * Math.cos(pitch) + Math.sin(w.pitch) * Math.sin(pitch)
      const score = dot + (p === target ? 0.014 : 0) - 0.008 * p.distance
      if (score > best) {
        best = score
        primary = p
      }
    }
    // At a joint the wheel can be less than a metre from the coupling.
    // A deliberate choice lasts until the player walks or looks elsewhere.
    primary = fittings.find((a) => matches(a, this.picked)) ?? primary
    const plate = primary?.kind === 'board' ? primary : fittings.find((p) => p.kind === 'board')
    return { primary, board, plate, target, fittings }
  }
  cycleFitting(step = 1) {
    const { primary, fittings } = this.choices()
    if (!fittings?.length) return
    this.picked = primary
      ? fittings[(fittings.indexOf(primary) + step + fittings.length) % fittings.length]
      : fittings[0]
  }
  face() {
    const w = this.walker
    const { target: t, fittings } = this.choices()
    if (!w || !t) return
    this.picked = t
    // Approach along the clear walking strip. Once within reach, sight
    // the actual joint inside the buffer beam.
    Object.assign(w, lookAt(w, t.distance > 1.85 && !fittings?.includes(t) ? { ...t, sight: undefined } : t))
  }
  aim(kind: Kind, id: string, end?: Side) {
    const w = this.walker
    if (!w) return ''
    if (kind === 'point') id = this.g.net.leverId(id)
    w.aim = { kind, id, end }
    const { target: t, fittings } = this.choices()
    this.picked = t && fittings?.includes(t) ? t : undefined
    if (!t) {
      w.aim = this.returnTo()
      return 'No nearby connection.'
    }
    return t.label + ' · Q to face'
  }
  use(key: 'primary' | 'board' | 'plate' = 'primary') {
    const w = this.walker,
      g = this.g
    if (!w) return ''
    const p = this.choices()[key]
    if (!p) {
      if (key === 'board') return this.driver ? 'Move closer to a cab ladder.' : 'Move closer to a corner step.'
      return 'Move closer to the equipment.'
    }
    if (p.kind === 'step' && !this.canUseStep(p.id)) return stepWarning
    const wayside = p.kind === 'point' || p.kind === 'road'
    if (g.s.v && !wayside && p.kind !== 'step') return 'Stop the train first.'
    if (p.kind === 'cab' || p.kind === 'step') {
      if (!g.s.v) g.brake()
      if (p.kind === 'step') {
        this.crew.perch = { id: p.id, end: p.end! }
        g.s.side = p.side!
      } else {
        g.s.cabEnd = p.end!
        delete this.crew.window
      }
      delete this.crew[this.crew.active]
      this.picked = undefined
      this.look.yaw = w.yaw - this.heading()
      this.look.pitch = w.pitch
      this.moving = false
      return this.role + ' · Aboard ' + p.id
    }
    if (!wayside && g.free) return g.free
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
        case 'board':
          return g.s.boards.some((b) => b.car === id && b.end === p.end)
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
      result = p.end === -1 ? g.join(-1, cut) : i < cut.length ? g.split(i, cut) : g.join(1, cut)
    } else if (kind === 'board') result = g.workTailBoard(id, p.end!)
    else if (kind === 'brake') result = g.handbrake(id)
    else if (kind === 'road') result = g.road(id, 'local')
    else if (kind === 'point') result = g.points(id, 'local')
    else if (kind === 'gate') result = g.gate(id)
    if (w.aim?.kind === kind && w.aim.id === id && changed() !== before) w.aim = this.returnTo()
    return result
  }
}
