import { clamp, STEP } from '../track'
import { stoppingDistance, type Flag } from '../sim'
import { Network } from './network'
import {
  get,
  actions,
  accepts,
  size,
  project,
  type Layout,
  type Unit,
  type Side,
  type Goal,
  type Task,
  type Work,
  type Position,
} from './layout'
export const tolerance = 1.25
export type Instruction = { car: string; target: 'site' | 'track' | 'couple' | 'clear'; id: string; x?: number }
type Service = Work & { car: string }
type State = {
  stock: Unit[]
  cuts: string[][]
  points: string[]
  closed: string[]
  elapsed: number
  power: number
  brake: number
  pressure: number
  dir: Side
  v: number
  penalty: number
  travel: number
  history: Service[]
  service?: Service & { time: number }
  command: Instruction
  side: Side
  finished: boolean
}
function initial(t: Task): State {
  const stock = structuredClone(t.stock).sort((a, b) => a.rail.localeCompare(b.rail) || a.x - b.x)
  const cuts: string[][] = []
  let previous: Unit | undefined
  for (const c of stock) {
    if (
      previous &&
      previous.rail === c.rail &&
      Math.abs(c.x - previous.x - (size(c) + size(previous)) / 2) < 0.001
    )
      cuts.at(-1)!.push(c.id)
    else cuts.push([c.id])
    previous = c
  }
  const engine = stock.find((c) => c.kind === 'diesel')!
  const train = cuts.find((c) => c.includes(engine.id))!
  const next = t.goals.find((g) => g.work.length && train.includes(g.car))
  return {
    stock,
    cuts,
    points: [],
    closed: [],
    elapsed: 0,
    power: 0,
    brake: 1,
    pressure: 1,
    dir: 1,
    v: 0,
    penalty: 0,
    travel: 0,
    history: [],
    side: -1,
    finished: false,
    command: next
      ? { car: next.car, target: 'site', id: next.work[0].site }
      : { car: engine.id, target: 'couple', id: '' },
  }
}
export class Shift {
  readonly net: Network
  readonly s: State
  message = ''
  constructor(
    readonly map: Layout,
    readonly task: Task,
    saved?: string,
  ) {
    this.net = new Network(map)
    this.s = saved ? JSON.parse(saved) : initial(task)
    if (!saved) this.s.points = [...this.net.links]
    if (saved) {
      if (
        this.s.stock.length !== task.stock.length ||
        this.s.cuts.flat().length !== task.stock.length ||
        new Set(this.s.cuts.flat()).size !== task.stock.length
      )
        throw Error('Invalid save.')
      for (const u of task.stock) {
        project(map, this.unit(u.id))
        this.cut(u.id)
      }
      this.guidance()
    }
  }
  unit(id: string) {
    return get(this.s.stock, id)
  }
  cut(id: string) {
    const cut = this.s.cuts.find((c) => c.includes(id))
    if (!cut) throw Error('No consist for ' + id)
    return cut
  }
  get engine() {
    return this.s.stock.find((u) => u.kind === 'diesel')!
  }
  get train() {
    return this.cut(this.engine.id)
  }
  get stopped() {
    return !this.s.v && !this.s.power && this.s.pressure >= 0.49 && this.s.brake >= 0.5
  }
  get free() {
    if (!this.stopped) return 'Stop with power off and at least 50% brake.'
    return this.s.service ? 'Wait for the crew to finish.' : ''
  }
  limit(dir = this.s.dir) {
    const s = this.s
    return this.net.limit(s.stock, this.train, s.points, s.closed, dir)
  }
  points(id: string) {
    if (this.free) return this.free
    if (this.net.links.includes(id)) return id + ' joins two track ends. No switch to throw.'
    const s = this.s,
      p = get(this.map.switches, id)
    const locked = this.net.occupied(p, s.stock)
    if (locked) return locked.id + ' must clear ' + id + '.'
    s.points = s.points.includes(id) ? s.points.filter((a) => a !== id) : [...s.points, id]
    return id + ' · ' + (s.points.includes(id) ? 'Diverging' : 'Straight')
  }
  road(id: string) {
    if (this.free) return this.free
    const s = this.s
    if (s.closed.includes(id)) {
      const busy = this.net.crossings.some(
        (p) => p.id === id && s.stock.some((u) => u.rail === p.rail && Math.abs(u.x - p.x) < size(u) / 2 + 4.5),
      )
      if (busy) return 'Clear the whole crossing first.'
      s.closed = s.closed.filter((a) => a !== id)
      return id + ' · Road open'
    }
    s.closed.push(id)
    return id + ' · Road held'
  }
  split(index: number) {
    if (this.free) return this.free
    const train = this.train
    if (index <= 0 || index >= train.length) return 'Select a joint on the diesel consist.'
    const a = train[index - 1],
      b = train[index]
    this.s.cuts.push(train.splice(index))
    if (!this.train.includes(this.s.command.car))
      this.s.command = { car: this.engine.id, target: 'couple', id: '' }
    return 'Secured and split ' + a + ' / ' + b
  }
  join(dir = this.s.dir) {
    if (this.free) return this.free
    const { contact, distance } = this.limit(dir)
    if (!contact || distance > 0.02) return 'Bring the buffers into contact.'
    const other = this.cut(contact),
      train = this.train
    if (distance > 0) this.move(dir * distance)
    this.s.cuts = this.s.cuts.filter((c) => c !== other)
    if (dir === 1) train.push(...other)
    else train.unshift(...other)
    return 'Coupled ' + contact + ' · Handbrake off'
  }
  available() {
    const result: Service[] = []
    for (const c of this.s.stock)
      for (const site of this.map.sites) {
        if (c.rail !== site.rail || Math.abs(c.x - site.x) > tolerance || accepts[site.kind] !== c.kind) continue
        const action = c.loaded ? 'unload' : 'load'
        if (actions(site).includes(action)) result.push({ car: c.id, site: site.id, action })
      }
    return result
  }
  start(op?: Service) {
    if (this.free) return this.free
    const valid = this.available().find(
      (a) => !op || (op.site === a.site && op.car === a.car && op.action === a.action),
    )
    if (!valid) return 'Align a compatible wagon within 1.25 m of the site.'
    this.s.service = { ...valid, time: 0 }
    return valid.car + ' · ' + valid.action + ' at ' + valid.site
  }
  progress(g: Goal) {
    let count = 0
    for (const op of this.s.history) {
      const want = g.work[count]
      if (want && op.car === g.car && op.action === want.action && op.site === want.site) count++
    }
    const c = this.unit(g.car),
      cut = this.cut(c.id)
    const grouped =
      !g.group ||
      (this.task.goals.filter((goal) => goal.group === g.group).every((goal) => cut.includes(goal.car)) &&
        cut.every((car) => this.task.goals.some((goal) => goal.group === g.group && goal.car === car)))
    const load = g.loaded === undefined || g.loaded === c.loaded
    const detached = c.kind === 'diesel' || cut !== this.train
    const place =
      (!g.rail || (g.rail === c.rail && this.net.parked(c))) &&
      (g.x === undefined || Math.abs(g.x - c.x) <= tolerance)
    return {
      count,
      grouped,
      detached,
      load,
      place,
      done: place && detached && load && grouped && count === g.work.length,
    }
  }
  get complete() {
    return (
      !!this.task.goals.length &&
      !this.free &&
      !this.s.closed.length &&
      this.task.goals.every((g) => this.progress(g).done)
    )
  }
  // Driver intent is advisory. It has no effect on the physical route,
  // which cuts may be moved, the service history or the final checks.
  guidance() {
    const s = this.s,
      a = s.command,
      u = this.unit(a.car),
      dir = s.dir
    const ahead = this.limit()
    let delta = Infinity,
      label = a.id
    if (a.target === 'couple') {
      delta = ahead.contact ? ahead.distance * dir : Infinity
      label = 'Couple · ' + (ahead.contact || 'No wagon')
    } else if (a.target === 'clear') {
      const tail = this.unit(dir === 1 ? this.train[0] : this.train.at(-1)!)
      delta = this.net.clearance(tail, a.id, dir, s.points)
      label = 'Clear ' + a.id
    } else {
      const target: Position = a.target === 'site' ? get(this.map.sites, a.id) : { rail: a.id, x: a.x! }
      delta = this.net.pathDistance(u, target, s.points)
      label = u.id + ' → ' + a.id + (a.target === 'track' ? ' · ' + a.x + ' m' : '')
    }
    const gap = Number.isFinite(delta) ? delta * dir : Infinity
    const blocked = gap > ahead.distance + 0.04
    const d = blocked ? ahead.distance : gap
    const speed = Math.abs(s.v)
    const n = this.train.length - 1
    const stop =
      (a.target === 'couple' && !blocked ? 0.015 : 0.36) +
      speed * 0.24 +
      stoppingDistance(speed, 1.65 / (1 + 0.28 * n), s.pressure, 1.35 + 0.43 * n)
    const slow = stop + 6 + speed * 1.3
    const flag: Flag = d <= stop ? 'stop' : d <= slow ? 'slow' : 'approach'
    return {
      label,
      flag,
      delta,
      blocked,
      distance: d,
      reason: blocked ? ahead.stop : gap < -tolerance ? 'Reverse' : '',
      ahead,
    }
  }
  throttle(by: number) {
    if (this.s.service) return 'Wait for the crew to finish.'
    if (by > 0) this.s.brake = 0
    this.s.power = clamp(this.s.power + by, 0, 5)
    return ''
  }
  brake(n = 1) {
    this.s.brake = clamp(n, 0, 1)
    this.s.power = 0
  }
  reverse() {
    if (this.free) return this.free
    this.s.dir = this.s.dir === 1 ? -1 : 1
    return ''
  }
  private move(d: number) {
    const s = this.s
    for (const id of this.train) {
      const car = this.unit(id)
      Object.assign(car, this.net.offset(car, d, s.points))
    }
    s.travel += d
  }
  tick() {
    const s = this.s
    if (s.finished) return
    s.elapsed += STEP
    const n = this.train.length - 1
    const rate = STEP / (s.pressure < s.brake ? 1.35 + 0.43 * n : 1.9 + 0.58 * n)
    s.pressure += clamp(s.brake - s.pressure, -rate, rate)
    if (s.service) {
      s.service.time += STEP
      if (s.service.time >= 6) {
        const { car, action, site } = s.service
        this.unit(car).loaded = action === 'load'
        s.history.push({ car, action, site })
        this.message = car + ' · ' + (action === 'load' ? 'Loaded' : 'Unloaded') + ' at ' + site
        delete s.service
      }
      return
    }
    if (!s.v && !s.power) return
    const v = Math.abs(s.v)
    const traction = s.power === 1 ? 0.165 / (1 + v * 2.1) : (0.31 * Math.max(s.power - 1, 0)) / (1 + 0.36 * n)
    const drag = 0.049 + 0.009 * v + 0.008 * v * v + (s.pressure * 1.65) / (1 + 0.28 * n)
    const speed = Math.max(0, v + (traction - drag) * STEP)
    const limit = this.limit()
    const d = Math.min(speed * STEP, limit.distance)
    if (d) this.move(d * s.dir)
    s.v = speed * s.dir
    if (speed && speed * STEP >= limit.distance) {
      const points = limit.contact
        ? Math.ceil(Math.max(0, speed * 3.6 - 3)) * 2
        : limit.stop.startsWith('Road ')
          ? 40
          : 30
      s.penalty += points
      this.message = limit.stop + (points ? ' · −' + points + ' points' : ' · Buffers together')
      s.v = 0
      this.brake()
    }
  }
}
