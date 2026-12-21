// The editor treats a switch and its tangent approaches as one movable part.
// The simulation still runs on ordinary tracks, point blades and slip arcs.
import { addSlip, extendDiagonal, layLadder } from './ladder'
import {
  allParts,
  boundary,
  diagonal,
  ends,
  extendApproach,
  get,
  heading,
  incline,
  intersection,
  joins,
  junctions,
  local,
  nextName,
  outwardGrid,
  plan,
  rotate,
  runningRails,
  siding,
  spacing,
  switchSpan,
  slipToe,
  trackGrid,
  type Diagonal,
  type Junction,
  type Layout,
  type Point,
  type Rail,
  type Side,
  type Switch,
} from './layout'

export const shapes = {
  turnout: 'Turnout',
  crossover: 'Crossover',
  ladder: 'Ladder',
  diamond: 'Diamond',
  single: 'Single slip',
  double: 'Double slip',
}
export type Shape = keyof typeof shapes
export type Block = {
  shape: Shape
  dx: Side
  dy: Side
  vertical: boolean
  gap: number
  grid: boolean
  station?: string
}

export const initialBlock: Block = { shape: 'turnout', dx: 1, dy: -1, vertical: false, gap: spacing, grid: true }
export const isCrossing = (shape: Shape) => ['diamond', 'single', 'double'].includes(shape)
const signs = [-1, 1] as const
const back = (dir: Side) => -dir as Side
const close = (a: number, b: number) => Math.abs(a - b) < 1e-5
const snap = (x: number, grid: boolean) => (grid ? Math.round(x / trackGrid) * trackGrid : Number(x.toFixed(1)))
const touches = (t: Rail, x: number, margin = 0) => x >= t.start - margin && x <= t.end + margin

function equipment(m: Layout, id: string) {
  return (
    m.gates?.some((g) => g.rail === id) ||
    m.sites.some((s) => s.rail === id) ||
    m.signals?.some((s) => s.rail === id) ||
    m.shunts?.some((s) => s.rail === id) ||
    m.tasks.some((t) => t.stock.some((u) => u.rail === id) || t.goals.some((g) => g.rail === id))
  )
}

// Two tracks drawn in opposite directions still have the same physical
// gauge. Reverse chainage across a whole connected group, keeping all
// objects and line ends in their exact world positions.
function align(m: Layout, t: Rail, h: number, anchor?: Rail) {
  if (heading(t) === h) return
  const group = new Set([t.id])
  let previous = 0
  while (previous < group.size) {
    previous = group.size
    for (const j of joins(m))
      if (group.has(j.from) || group.has(j.to)) {
        group.add(j.from)
        group.add(j.to)
      }
    for (const j of junctions(m))
      if (group.has(j.h.id) || group.has(j.d.id)) {
        group.add(j.h.id)
        group.add(j.d.id)
      }
  }
  if (anchor && group.has(anchor.id)) throw Error('These tracks face opposite ways around the same loop.')
  for (const r of runningRails(m))
    if (group.has(r.id)) {
      r.heading = (heading(r) + 2) % 4
      r.y = -r.y
      ;[r.start, r.end] = [-r.end, -r.start]
      if (diagonal(r)) r.origin = -r.origin
    }
  for (const p of m.switches)
    if (group.has(p.from)) {
      p.at = -p.at
      p.dir = back(p.dir)
    }
  for (const c of m.curves ?? []) if (group.has(c.from)) [c.from, c.to] = [c.to, c.from]
  for (const s of m.shunts ?? [])
    if (group.has(s.rail)) {
      s.x = -s.x
      if (s.facing) s.facing = back(s.facing)
    }
  for (const s of m.signals ?? []) if (group.has(s.rail)) s.end = back(s.end)
  for (const g of m.gates ?? [])
    if (group.has(g.rail)) {
      g.x = -g.x
      if (g.shed) g.shed = back(g.shed)
    }
  for (const s of m.sites)
    if (group.has(s.rail)) {
      s.x = -s.x
      s.side = back(s.side)
    }
  for (const task of m.tasks) {
    for (const car of task.stock) if (group.has(car.rail)) car.x = -car.x
    for (const goal of task.goals) if (goal.rail && group.has(goal.rail) && goal.x !== undefined) goal.x = -goal.x
  }
}
function matchRow(m: Layout, host: Rail, x: number, y: number, margin: number) {
  const pos = plan(host, x, y)
  const t = m.tracks.find((r) => {
    if (r.station !== host.station || heading(host) % 2 !== heading(r) % 2) return false
    const a = local(r, pos)
    return close(a.y, r.y) && touches(r, a.x, margin)
  })
  if (t) align(m, t, heading(host), host)
  return t
}
function straight(
  m: Layout,
  r: Rail,
  x: number,
  dir: Side,
  before: number,
  after: number,
  grid: boolean,
  ignore?: Switch,
) {
  const yard = ignore ? { ...m, switches: m.switches.filter((p) => p !== ignore) } : m
  for (const s of signs) {
    const limit = x + s * (s === dir ? after : before)
    if ((boundary(r, s) - limit) * s >= -1e-6) continue
    extendApproach(yard, r, s, grid ? outwardGrid(limit, s) : limit)
  }
}
function ensureBlades(m: Layout, p: Switch, grid: boolean) {
  for (const e of ends(m, p)) if (!e.stub) straight(m, e.rail, e.x, e.dir, 6, 19, grid, p)
}
export function addThrough(m: Layout, p: Switch, rail: Rail, grid: boolean) {
  const d = incline(m, p)
  if (d) {
    const j = intersection(rail, d)
    straight(m, rail, j.x, 1, 15, 15, grid, p)
  } else {
    const e = ends(m, p).find((a) => a.rail === rail)!
    straight(m, rail, e.x, e.dir, 6, 19, grid, p)
  }
  return d?.id ?? p.id
}
function diagonalExit(m: Layout, d: Diagonal, dir: Side, through: boolean, grid: boolean) {
  const pitch = spacing * Math.hypot(d.slope, 1)
  const n = Math.round(boundary(d, dir) / pitch) + dir
  const x = d.origin + n * spacing * Math.abs(d.slope)
  const y = d.y + n * spacing * Math.sign(d.slope)
  // The axis is the parallel rail, not diagonal chainage. An older
  // imported diagonal can have a non-grid tangent. Its tip must be exact.
  const axis: Rail = { id: '', start: 0, end: 0, y: d.y, heading: d.heading, station: d.station }
  const t = matchRow(m, axis, x, y, slipToe(d) + trackGrid)
  if (t && (through || (boundary(t, dir) - x) * dir < slipToe(d) - 1e-5)) straight(m, t, x, dir, 15, 15, grid)
  const ids = new Set(m.tracks.map((t) => t.id))
  const added = extendDiagonal(m, d, dir, through ? 'through' : 'out', through ? 9 : 0, through && grid)
  for (const t of m.tracks) if (!ids.has(t.id)) t.support = true
  return added[0]
}

export function grow(m: Layout, d: Diagonal, dir: Side, through: boolean, grid: boolean) {
  // A former loose port now holds a set of blades on the diagonal.
  const prev = junctions(m).find((j) => j.d === d && close(j.s - dir * j.toe, boundary(d, dir)))
  if (prev && prev.h.start === prev.h.end) {
    const x = prev.h.start + dir * 15
    extendApproach(m, prev.h, dir, grid ? outwardGrid(x, dir) : x)
  }
  diagonalExit(m, d, dir, through, grid)
  return d.id
}
export type Routes = 'diamond' | 'plus' | 'minus' | 'double'
export const routes = (j: Junction): Routes =>
  j.arms.length === 2 ? 'double' : j.arms.length === 0 ? 'diamond' : j.arms[0].dir === 1 ? 'plus' : 'minus'
export function changeRoutes(m: Layout, j: Junction, mode: Routes) {
  if (!j.through) throw Error('Continue both tracks across the crossing first.')
  const want = signs.filter((i) => mode === 'double' || mode === (i === 1 ? 'plus' : 'minus'))
  const spare = j.arms.filter((p) => !want.includes(p.dir))
  for (const dir of want)
    if (!j.arms.some((p) => p.dir === dir)) {
      const p = spare.shift()
      if (p) {
        p.dir = dir
        p.at = j.x - dir * j.toe
      } else addSlip(m, j.h, j.d, dir)
    }
  m.switches = m.switches.filter((p) => !spare.includes(p))
  return j.d.id
}

export function anchorAt(m: Layout, point: Point, b: Block) {
  const candidates = m.tracks
    .filter((t) => t.station === b.station)
    .map((t) => {
      const p = local(t, point)
      return { t, p, distance: Math.hypot(Math.max(t.start - p.x, 0, p.x - t.end), p.y - t.y) }
    })
  const hit = candidates.filter((r) => r.distance <= 4.4).sort((a, b) => a.distance - b.distance)[0]
  const h = hit ? heading(hit.t) : b.vertical ? 1 : 0
  const { x, y } = rotate(-h, point.x, point.y)
  const aimed = rotate(-h, b.dx, b.dy)
  return {
    rail: hit?.t,
    h,
    at: snap(x, b.grid),
    y: hit?.t.y ?? snap(y, b.grid),
    dir: aimed.x as Side,
    side: aimed.y as Side,
  }
}

export function placeBlock(m: Layout, point: Point, b: Block) {
  const { rail, h, at, y, dir, side } = anchorAt(m, point, b)
  const { grid, shape, gap } = b
  const host: Rail = rail ?? {
    id: nextName(allParts(m), 'T'),
    heading: h || undefined,
    station: b.station,
    y,
    start: at,
    end: at,
    support: true,
  }
  if (!rail) m.tracks.push(host)
  if (isCrossing(shape)) {
    const existing = junctions(m).find((j) => j.h === host && j.through && Math.abs(j.x - at) <= j.toe + 4)
    const mode = shape === 'double' ? 'double' : shape === 'diamond' ? 'diamond' : dir > 0 ? 'plus' : 'minus'
    if (existing) return changeRoutes(m, existing, mode)
    straight(m, host, at, dir, 15, 15, grid)
    // Anchor a crossing at its centre. Both diagonal ends terminate at
    // exact tangent noses, ready to meet a rail or to draw from.
    const d: Diagonal = {
      id: nextName(allParts(m), 'X'),
      heading: host.heading,
      station: host.station,
      origin: at,
      y,
      slope: 5 * dir * side,
      start: 0,
      end: 0,
      grid: grid || undefined,
    }
    ;(m.diagonals ??= []).push(d)
    for (const sign of signs) diagonalExit(m, d, sign, false, grid)
    return changeRoutes(
      m,
      junctions(m).find((j) => j.d === d && j.h === host)!,
      mode,
    )
  }
  if (shape === 'ladder') {
    straight(m, host, at, dir, 6, 18, grid)
    const mid = at + dir * (45 + slipToe({ slope: 5, grid: grid || undefined }))
    const target = matchRow(m, host, mid, y + side * spacing, 9)
    if (target && (boundary(target, dir) - mid) * dir < 6) straight(m, target, mid, dir, 15, 15, grid)
    const ids = new Set(m.tracks.map((t) => t.id))
    const [arm] = layLadder(m, host, at, dir, side, ['out'], 0, grid)
    for (const t of m.tracks) if (!ids.has(t.id)) t.support = true
    return arm.to
  }
  straight(m, host, at, dir, 6, 19, grid)
  const far = at + dir * switchSpan(gap, grid)
  const target = matchRow(m, host, far, y + side * gap, shape === 'crossover' ? 21 : 6)
  if (target && !touches(target, far)) {
    const sense = target.start > far ? -1 : 1
    const legacy = close(boundary(target, sense), at + dir * switchSpan(gap, false))
    if (!legacy) extendApproach(m, target, sense, far)
  }
  const ids = new Set(m.tracks.map((t) => t.id))
  const id = siding(m, host, at, dir, side, 0, gap, grid)
  const p = get(m.switches, id)
  const to = get(m.tracks, p.to)
  if (!ids.has(to.id)) to.support = true
  if (shape === 'crossover') addThrough(m, p, to, grid)
  ensureBlades(m, p, grid)
  return id
}

function free(m: Layout, t: Rail, ignore: Switch[]) {
  return (
    !equipment(m, t.id) &&
    !joins(m).some((p) => !ignore.includes(p as Switch) && (p.from === t.id || p.to === t.id)) &&
    !junctions(m).some((j) => j.h === t && !ignore.some((p) => p.to === j.d.id))
  )
}
function clean(m: Layout, ids: Set<string>) {
  m.tracks = m.tracks.filter((t) => !(ids.has(t.id) && (t.support || t.start === t.end) && free(m, t, [])))
}
export function removeBlock(m: Layout, id: string) {
  const sw = m.switches.find((p) => p.id === id)
  const d = sw ? incline(m, sw) : m.diagonals?.find((d) => d.id === id)
  if (!sw && !d) throw Error('Choose a switch.')
  const removed = m.switches.filter((p) => (d ? p.to === d.id : p === sw))
  const ids = new Set(removed.flatMap((p) => [p.from, p.to]))
  if (d) {
    for (const j of junctions(m)) if (j.d === d) ids.add(j.h.id)
    m.diagonals = m.diagonals!.filter((q) => q !== d)
  }
  m.switches = m.switches.filter((p) => !removed.includes(p))
  clean(m, ids)
}
export function removeRow(m: Layout, d: Diagonal, dir: Side) {
  const rows = junctions(m)
    .filter((j) => j.d === d)
    .sort((a, b) => dir * (b.s - a.s))
  if (rows.length < 3) throw Error('Remove the switch to delete the last connection.')
  const [last, prev] = rows
  const retained = prev.arms.find((p) => p.dir === -dir) ?? addSlip(m, prev.h, d, back(dir))
  m.switches = m.switches.filter((p) => !last.arms.includes(p) && (!prev.arms.includes(p) || p === retained))
  if (dir > 0) d.end = prev.s - prev.toe
  else d.start = prev.s + prev.toe
  retained.at = prev.x - retained.dir * intersection(prev.h, d).toe
  clean(m, new Set([last.h.id]))
  return d.id
}

export function moveBlock(m: Layout, id: string, dx: number, grid: boolean) {
  if (!dx) return id
  const sw = m.switches.find((p) => p.id === id)
  const d = sw ? incline(m, sw) : m.diagonals?.find((d) => d.id === id)
  const arms = m.switches.filter((p) => (d ? p.to === d.id : p === sw))
  const rows = d ? junctions(m).filter((j) => j.d === d) : []
  const tracks = d ? rows.map((j) => j.h) : ends(m, sw!).map((e) => e.rail)
  const fixed = tracks.filter((t) => !((t.support || t.start === t.end) && free(m, t, arms)))
  const original = arms.flatMap((p) => ends(m, p)).filter((e) => !diagonal(e.rail))
  for (const t of tracks)
    if (!fixed.includes(t)) {
      t.start += dx
      t.end += dx
    }
  for (const e of original)
    if (e.stub && fixed.includes(e.rail)) {
      if (e.dir === 1) e.rail.end += dx
      else e.rail.start += dx
    }
  if (d) d.origin += dx
  for (const p of arms) p.at += dx
  if (d) {
    for (const j of rows)
      if (j.h.start !== j.h.end) {
        const arm = j.arms.find((p) => original.some((e) => e.rail === j.h && e.stub && e.dir === p.dir))
        if (!arm) straight(m, j.h, j.x + dx, 1, 15, 15, grid)
      }
  } else ensureBlades(m, sw!, grid)
  return id
}

// Join pieces drawn from either end. Keep the more established track ID
// and transfer all attached items before discarding the redundant record.
export function drawStraight(m: Layout, a: Point, b: Point, station?: string, origin?: Rail, grid = true) {
  const h = origin ? heading(origin) : a.x === b.x ? (b.y > a.y ? 1 : 3) : b.x > a.x ? 0 : 2
  const p = rotate(-h, a.x, a.y),
    q = rotate(-h, b.x, b.y)
  let lo = Math.min(p.x, q.x),
    hi = Math.max(p.x, q.x)
  const matches = m.tracks.filter((t) => {
    if (t.station !== station || heading(t) % 2 !== h % 2) return false
    const start = local(t, a),
      end = local(t, b)
    return (
      close(start.y, t.y) && t.start <= Math.max(start.x, end.x) + 1e-6 && t.end >= Math.min(start.x, end.x) - 1e-6
    )
  })
  for (const t of matches) align(m, t, h, origin)
  const keep = matches.find((t) => !t.support && t.end > t.start) ?? matches[0]
  if (!keep) {
    const t = { id: nextName(allParts(m), 'T'), heading: h || undefined, start: lo, end: hi, y: p.y, station }
    m.tracks.push(t)
    return t.id
  }
  lo = Math.min(lo, ...matches.map((t) => t.start))
  hi = Math.max(hi, ...matches.map((t) => t.end))
  const joined = matches.filter((t) => t !== keep)
  for (const t of matches) {
    const bound = joins(m).flatMap((p) =>
      ends(m, p)
        .filter((e) => e.rail === t && e.stub)
        .map((e) => ({ p, e })),
    )
    for (const { p, e } of bound)
      if ((e.dir === 1 ? hi > e.x : lo < e.x) && !('at' in p))
        throw Error('A curve uses this end of ' + t.id + '.')
    for (const s of m.signals ?? [])
      if (s.rail === t.id && (s.end === 1 ? hi > t.end : lo < t.start))
        throw Error(s.id + ' uses this end of ' + t.id + '.')
    for (const g of m.gates ?? [])
      if (g.rail === t.id && g.shed && (g.shed === 1 ? lo < t.start : hi > t.end))
        throw Error(g.id + ' uses this end of ' + t.id + '.')
  }
  keep.start = lo
  keep.end = hi
  delete keep.support
  for (const t of joined) {
    for (const j of joins(m)) {
      if (j.from === t.id) j.from = keep.id
      if (j.to === t.id) j.to = keep.id
    }
    for (const a of [
      ...m.sites,
      ...(m.gates ?? []),
      ...(m.signals ?? []),
      ...(m.shunts ?? []),
      ...m.tasks.flatMap((t) => [...t.stock, ...t.goals]),
    ])
      if (a.rail === t.id) a.rail = keep.id
    keep.wired ||= t.wired
    keep.through ||= t.through
    m.tracks.splice(m.tracks.indexOf(t), 1)
  }
  for (const p of m.switches)
    if (p.from === keep.id || p.to === keep.id) {
      const d = incline(m, p)
      if (!d) ensureBlades(m, p, grid)
      else {
        const q = intersection(keep, d)
        if (!close(boundary(keep, p.dir), q.x - p.dir * q.toe)) straight(m, keep, q.x, 1, 15, 15, grid, p)
      }
    }
  return keep.id
}

// Replace in place, anchored to the same point or the selected crossing.
// A route change inside a ladder never removes its neighbouring rows.
export function replaceBlock(m: Layout, id: string, shape: Shape, grid: boolean, flip = false) {
  const branch = m.switches.find((p) => p.id === id)
  const d = branch ? incline(m, branch) : m.diagonals?.find((d) => d.id === id)
  const rows = junctions(m).filter((j) => j.d === d)
  const j = rows.find((j) => j.through && j.arms.includes(branch!)) ?? rows.find((j) => j.through)
  const arm = d ? (j?.arms[0] ?? m.switches.find((p) => p.to === d.id)) : branch
  const host = j?.h ?? get(m.tracks, arm!.from)
  let dir = arm?.dir ?? 1
  let at = j?.x ?? arm!.at
  const side = d ? Math.sign(d.slope) * dir : Math.sign(get(m.tracks, arm!.to).y - host.y)
  const gap = d ? spacing : Math.abs(get(m.tracks, arm!.to).y - host.y)
  if (j && isCrossing(shape) && !flip) {
    return changeRoutes(
      m,
      j,
      shape === 'single' ? (dir === 1 ? 'plus' : 'minus') : shape === 'double' ? 'double' : 'diamond',
    )
  }
  if (flip) {
    if (!d && ends(m, arm!).every((e) => !e.stub)) at += dir * (arm!.span ?? switchSpan(gap, false))
    dir = back(dir)
  }
  const v = rotate(heading(host), dir, side)
  const anchor = plan(host, at)
  const from = host.id,
    original = host.support
  // A standalone switch has a short support track. Keep that axis for
  // replacements even when the user has not drawn a longer rail yet.
  delete host.support
  removeBlock(m, id)
  if (original) host.support = original
  const focus = placeBlock(m, anchor, {
    shape,
    dx: v.x as Side,
    dy: v.y as Side,
    grid,
    vertical: !!(heading(host) % 2),
    gap,
    station: host.station,
  })
  const sw = m.switches.find((p) => p.id === focus)
  if (sw && sw.from === from && arm?.wired !== undefined) sw.wired = arm.wired
  return focus
}
