import { ENGINE, WAGON, track, yardMark } from '../track'

// Screen right is world +Z, screen down is -X, as on the order diagram.
// A link uses the same paired circular arcs as the works lead.
export const spacing = 18,
  run = 59
export type Side = 1 | -1
export type Rail = { id: string; start: number; end: number; y: number }
export type Position = { rail: string; x: number }
export type Switch = { id: string; from: string; to: string; at: number; dir: Side }
export type Road = { id: string; x: number; y: number; x2: number; y2: number }
export const sites = {
  grain: 'Grain elevator',
  warehouse: 'Warehouse',
  timber: 'Timber crane',
  oil: 'Oil depot',
  platform: 'Platform',
}
export const vehicles = {
  diesel: 'Diesel',
  hopper: 'Grain hopper',
  box: 'Boxcar',
  flat: 'Timber wagon',
  tank: 'Tank wagon',
}
export type Vehicle = keyof typeof vehicles
export type Facility = keyof typeof sites
export type Gate = Position & { id: string }
export type Site = Position & { id: string; kind: Facility; side: Side }
export const accepts: Record<Facility, Vehicle | null> = {
  grain: 'hopper',
  warehouse: 'box',
  timber: 'flat',
  oil: 'tank',
  platform: null,
}
export type Unit = Position & { id: string; kind: Vehicle; loaded: boolean }
export type Work = { site: string; action: 'load' | 'unload' }
export type Goal = { car: string; work: Work[]; rail?: string; x?: number; loaded?: boolean; group?: string }
export type Task = { name: string; stock: Unit[]; goals: Goal[] }
export type Layout = {
  version: 1
  name: string
  tracks: Rail[]
  switches: Switch[]
  roads: Road[]
  sites: Site[]
  gates?: Gate[]
  tasks: Task[]
}
export type Point = { x: number; y: number }
export const size = (u: Unit) => (u.kind === 'diesel' ? ENGINE : WAGON)
export function get<T extends { id: string }>(list: T[], id: string) {
  const o = list.find((item) => item.id === id)
  if (!o) throw Error('Unknown reference “' + id + '”.')
  return o
}
export function ends(m: Layout, p: Switch) {
  const a = get(m.tracks, p.from),
    b = get(m.tracks, p.to)
  const low = p.dir === 1
  return [
    { rail: low ? a : b, x: low ? p.at : p.at - run, dir: 1 as Side },
    { rail: low ? b : a, x: low ? p.at + run : p.at, dir: -1 as Side },
  ].map((e) => ({ ...e, stub: e.x === (e.dir === 1 ? e.rail.end : e.rail.start) }))
}
export function project(m: Layout, pos: Position) {
  const t = m.tracks.find((t) => t.id === pos.rail)
  if (t) return { x: pos.x, y: t.y, yaw: 0 }
  const [left, right] = ends(m, get(m.switches, pos.rail))
  const a = Math.sign(right.rail.y - left.rail.y),
    p = track(pos.x, true)
  return { x: left.x + p.z, y: left.rail.y - a * p.x, yaw: a * p.yaw }
}
export const world = (m: Layout, u: Position) => {
  const p = project(m, u)
  return { x: -p.y, z: p.x, yaw: p.yaw }
}
export function intersections(m: Layout) {
  return m.roads.flatMap((r) =>
    m.tracks
      .filter(
        (t) =>
          r.x === r.x2 && t.start < r.x && r.x < t.end && t.y >= Math.min(r.y, r.y2) && t.y <= Math.max(r.y, r.y2),
      )
      .map((t) => ({ rail: t.id, x: r.x, id: r.id })),
  )
}
export function nextName(items: { id: string }[], prefix: string) {
  let i = 1
  while (items.some((t) => t.id === prefix + i)) i++
  return prefix + i
}
export const allParts = (m: Layout): (Rail | Switch | Site | Gate | Road)[] => [
  ...m.tracks,
  ...m.switches,
  ...m.sites,
  ...m.roads,
  ...(m.gates ?? []),
]
export function blank(): Layout {
  return {
    version: 1,
    name: 'New yard',
    tracks: [],
    switches: [],
    roads: [],
    sites: [],
    tasks: [{ name: 'Open shift', stock: [], goals: [] }],
  }
}
export function siding(m: Layout, from: Rail, at: number, dir: Side, side: Side, length: number) {
  const y = from.y + side * spacing,
    x = at + dir * run
  let to = m.tracks.find((r) => r.y === y && x >= r.start && x <= r.end)
  if (!to) {
    to = {
      id: nextName(allParts(m), 'T'),
      start: Math.min(x, x + dir * length),
      end: Math.max(x, x + dir * length),
      y,
    }
    m.tracks.push(to)
  }
  const sw = { id: nextName(allParts(m), 'P'), from: from.id, to: to.id, at, dir }
  m.switches.push(sw)
  return sw.id
}
export function footprint(m: Layout, s: Site) {
  const y = get(m.tracks, s.rail).y
  const deep = s.kind === 'platform' ? 6 : 13
  return { x: s.x, y: y + s.side * (3 + deep / 2), w: s.kind === 'platform' ? 34 : 20, h: deep }
}
export const actions = (s: Site): Work['action'][] =>
  s.kind === 'platform' ? [] : s.kind === 'grain' ? ['load'] : ['load', 'unload']
export function problems(m: Layout, task: Task) {
  const errors: string[] = []
  const reject = (message: string) => {
    if (!errors.includes(message)) errors.push(message)
  }
  const cuts = m.switches.flatMap((sw) => ends(m, sw).map((e) => ({ ...e, sw })))
  if (!m.tracks.length) reject('Draw a track to begin.')
  for (const t of m.tracks) {
    if (t.end - t.start < 14) reject(t.id + ' needs at least 14 m of straight track.')
    for (const b of m.tracks)
      if (t !== b && Math.abs(t.y - b.y) < spacing && t.end >= b.start - 2 && b.end >= t.start - 2)
        reject(t.id + ' overlaps ' + b.id + '. Keep tracks one row apart.')
  }
  for (const sw of m.switches) {
    const [l, r] = ends(m, sw)
    if (Math.abs(l.rail.y - r.rail.y) !== spacing) reject(sw.id + ' connects adjacent rows only.')
    for (const b of m.tracks)
      if (
        b.y > Math.min(l.rail.y, r.rail.y) &&
        b.y < Math.max(l.rail.y, r.rail.y) &&
        b.end >= l.x &&
        b.start <= r.x
      )
        reject(b.id + ' fouls ' + sw.id + '.')
    for (const other of m.switches) {
      if (sw === other) continue
      const [a, b] = ends(m, other)
      if (Math.min(a.rail.y, b.rail.y) === Math.min(l.rail.y, r.rail.y) && a.x < r.x && b.x > l.x)
        reject(sw.id + ' overlaps ' + other.id + '.')
    }
  }
  for (const c of cuts) {
    const t = c.rail
    if (
      c.x < t.start ||
      c.x > t.end ||
      (c.dir === 1 ? c.x - t.start : t.end - c.x) < 6 ||
      (!c.stub && (c.dir === 1 ? t.end - c.x : c.x - t.start) < 19)
    )
      reject(c.sw.id + ' needs 6 m behind the points and 19 m ahead on ' + t.id + '.')
    for (const d of cuts)
      if (c !== d && t === d.rail && Math.abs(c.x - d.x) < (c.dir * (d.x - c.x) > 0 && d.dir !== c.dir ? 38 : 22))
        reject(c.sw.id + ' is too close to ' + d.sw.id + '.')
  }
  const band = (p: Position, r = 0, ahead = 22) =>
    cuts.some(
      (c) => c.rail.id === p.rail && !c.stub && (p.x - c.x) * c.dir >= -r - 2 && (p.x - c.x) * c.dir <= r + ahead,
    )
  const crossings = intersections(m)
  for (const r of m.roads) {
    if ((r.x !== r.x2 && r.y !== r.y2) || Math.hypot(r.x - r.x2, r.y - r.y2) < 4)
      reject(r.id + ' needs a straight road of at least 4 m.')
    if (
      r.y === r.y2 &&
      m.tracks.some((t) => Math.abs(t.y - r.y) < 6 && Math.max(r.x, r.x2) > t.start && Math.min(r.x, r.x2) < t.end)
    )
      reject(r.id + ' runs along a track.')
    for (const sw of m.switches) {
      const [a, b] = ends(m, sw)
      if (
        Math.max(r.x, r.x2) > a.x - 4 &&
        Math.min(r.x, r.x2) < b.x + 4 &&
        Math.max(r.y, r.y2) > Math.min(a.rail.y, b.rail.y) - 5 &&
        Math.min(r.y, r.y2) < Math.max(a.rail.y, b.rail.y) + 5
      )
        reject(r.id + ' crosses the curve at ' + sw.id + '.')
    }
  }
  for (const s of m.sites) {
    const t = get(m.tracks, s.rail),
      f = footprint(m, s)
    if (s.x - f.w / 2 < t.start || s.x + f.w / 2 > t.end || band(s, f.w / 2))
      reject(s.id + ' needs ' + f.w + ' m of clear straight track.')
    for (const a of m.sites)
      if (s !== a) {
        const g = footprint(m, a)
        if (Math.abs(f.x - g.x) < (f.w + g.w) / 2 + 1 && Math.abs(f.y - g.y) < (f.h + g.h) / 2 + 1)
          reject(s.id + ' overlaps ' + a.id + '.')
      }
    for (const sw of m.switches) {
      const [a, b] = ends(m, sw)
      if (
        f.y > Math.min(a.rail.y, b.rail.y) &&
        f.y < Math.max(a.rail.y, b.rail.y) &&
        f.x + f.w / 2 > a.x - 2 &&
        f.x - f.w / 2 < b.x + 2
      )
        reject(s.id + ' sits inside ' + sw.id + '. Flip its side.')
    }
    for (const r of m.roads)
      if (
        Math.max(r.x, r.x2) > f.x - f.w / 2 - 3 &&
        Math.min(r.x, r.x2) < f.x + f.w / 2 + 3 &&
        Math.min(r.y, r.y2) < f.y + f.h / 2 + 3 &&
        Math.max(r.y, r.y2) > f.y - f.h / 2 - 3
      )
        reject(s.id + ' overlaps road ' + r.id + '.')
  }
  for (const gate of m.gates ?? []) {
    const t = get(m.tracks, gate.rail)
    const close = (p: Position, d: number) => p.rail === gate.rail && Math.abs(p.x - gate.x) < d
    if (
      gate.x < t.start + 4 ||
      gate.x > t.end - 4 ||
      band(gate, 4) ||
      crossings.some((c) => close(c, 8)) ||
      m.sites.some((s) => close(s, footprint(m, s).w / 2 + 4)) ||
      m.gates!.some((a) => a !== gate && close(a, 8))
    )
      reject(gate.id + ' needs clear straight track away from points, roads, gates and sites.')
    for (const c of task.stock)
      if (close(c, size(c) / 2 + 1)) reject('Move ' + c.id + ' clear of gate ' + gate.id + '.')
  }
  const diesel = task.stock.filter((c) => c.kind === 'diesel')
  if (diesel.length !== 1) reject('Place one diesel for this task.')
  const reachable = new Set(diesel.map((u) => u.rail))
  for (let i = 0; i < m.switches.length; i++)
    for (const p of m.switches)
      if (reachable.has(p.from) || reachable.has(p.to)) {
        reachable.add(p.from)
        reachable.add(p.to)
      }
  for (const c of task.stock) {
    const t = get(m.tracks, c.rail)
    if (!reachable.has(t.id) && diesel.length) reject('Connect ' + c.rail + ' to the diesel.')
    if (
      c.x - size(c) / 2 < t.start ||
      c.x + size(c) / 2 > t.end ||
      band(c, size(c) / 2, yardMark.straight - 1e-7) ||
      crossings.some((p) => c.rail === p.rail && Math.abs(c.x - p.x) < size(c) / 2 + 4)
    )
      reject('Move ' + c.id + ' clear of track ends, crossings and points.')
    for (const u of task.stock)
      if (u !== c && u.rail === c.rail && Math.abs(u.x - c.x) < (size(c) + size(u)) / 2 - 0.001)
        reject(c.id + ' overlaps ' + u.id + '.')
  }
  for (const g of task.goals) {
    const c = get(task.stock, g.car)
    let full = c.loaded
    // A load goal can deliberately leave the choice of industry to the driver.
    const canChange = (loaded: boolean) =>
      m.sites.some(
        (s) =>
          reachable.has(s.rail) && accepts[s.kind] === c.kind && actions(s).includes(loaded ? 'load' : 'unload'),
      )
    for (const op of g.work) {
      const s = get(m.sites, op.site)
      if (accepts[s.kind] !== c.kind || !actions(s).includes(op.action))
        reject(c.id + ' cannot ' + op.action + ' at ' + s.id + '.')
      if (full === (op.action === 'load') && !canChange(!full))
        reject(c.id + ' is already ' + (full ? 'loaded' : 'empty') + ' before ' + s.id + '.')
      full = op.action === 'load'
      if (!reachable.has(s.rail)) reject('Connect ' + s.id + ' to the diesel.')
    }
    if (g.rail && !reachable.has(g.rail)) reject('Connect destination ' + g.rail + ' to the diesel.')
    if (g.rail) {
      const r = get(m.tracks, g.rail)
      const required = task.goals
        .filter((goal) => goal.rail === r.id)
        .reduce((len, a) => len + size(get(task.stock, a.car)), 0)
      if (required > r.end - r.start + 0.001)
        reject('Final vehicles need ' + Math.round(required * 10) / 10 + ' m on ' + r.id + '.')
    }
    if (g.rail && g.x !== undefined) {
      const t = get(m.tracks, g.rail)
      if (g.x < t.start + size(c) / 2 || g.x > t.end - size(c) / 2)
        reject(c.id + ' cannot fit at its final position.')
    }
    if (g.loaded !== undefined && g.loaded !== full && !canChange(g.loaded))
      reject('Check the final load for ' + c.id + '.')
    if (c.kind === 'diesel' && g.group) reject('Only wagons can form a parked group.')
    if (g.group && task.goals.some((a) => a.group === g.group && a.rail && g.rail && a.rail !== g.rail))
      reject('Set the same track for group ' + g.group + '.')
  }
  return errors
}
