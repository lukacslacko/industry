import { fitTrackWire, fitTrackWires, moveWireBreak } from './trackWires'
import { align, joinRails } from './align'
import { diagonalReach, fitDiagonal } from './diagonal'
// The editor treats a switch and its tangent approaches as one movable part.
// The simulation still runs on ordinary tracks, point blades and slip arcs.
import {
  addSlip,
  combineTurnout,
  compactTurnout,
  extendDiagonal,
  layLadder,
  nextDiagonalRow,
  splitTurnout,
} from './ladder'
import {
  allParts,
  boundary,
  diagonal,
  ends,
  extendApproach,
  get,
  heading,
  incline,
  isTurn,
  intersection,
  joins,
  junctions,
  lineAt,
  local,
  minCentres,
  nextName,
  outwardGrid,
  plan,
  pointLead,
  pruneTips,
  rotate,
  rowGap,
  siding,
  spacing,
  size,
  siteLength,
  switchSpan,
  slipToe,
  trackGrid,
  turnoutShape,
  wireRuns,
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
export const isCrossing = (shape: Shape): shape is 'diamond' | 'single' | 'double' =>
  ['diamond', 'single', 'double'].includes(shape)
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
  for (const e of ends(m, p)) if (!e.stub) straight(m, e.rail, e.x, e.dir, 6, pointLead(m, p), grid, p)
}

// Stop a separate rail clear of the curve's 6 m envelope. For a fitted
// turnout the same limit tells us which approach to join back up.
function clearEnd(m: Layout, p: Switch, t: Rail, grid: boolean) {
  const path = turnoutShape(m, p)
  const toe = ends(m, p).find((e) => e.rail === t)!
  let a = 0,
    b = path.length
  for (let i = 0; i < 16; i++) {
    const mid = (a + b) / 2
    if (Math.abs(path.at(mid).x) < 6) a = mid
    else b = mid
  }
  const x = toe.x + toe.dir * (path.at(b).z + 6)
  return grid ? outwardGrid(x, toe.dir) : (Math.ceil(x * toe.dir * 10) * toe.dir) / 10
}
// A loose block can land on a pre-existing straight, even when the
// pointer itself is beyond its end. Join the full footprint, keeping the
// drawn rail's ID, equipment and tasks. A pair of small supports stays
// temporary until the player draws rail of their own.
function fitRails(m: Layout, rows: Rail[], grid: boolean, refit?: Switch) {
  for (const t of rows) {
    if (!m.tracks.includes(t)) continue
    const gap = t.support ? trackGrid * 2 : 2
    let left = t.start - gap,
      right = t.end + gap
    for (const p of m.switches) {
      if (isTurn(p)) continue
      if (!t.support && !close(t.start, t.end) && p !== refit) continue
      if (p.from !== t.id && p.to !== t.id) continue
      const d = incline(m, p)
      if (!d) {
        // A branch cut with Snap on must still reconnect with Snap off.
        const limit = clearEnd(m, p, t, grid || p === refit)
        left = Math.min(left, limit)
        right = Math.max(right, limit)
        continue
      }
      const x = intersection(t, d).x
      const reach = diagonalReach(d.slope) + (p === refit ? trackGrid : 0)
      left = Math.min(left, x - reach)
      right = Math.max(right, x + reach)
    }
    let start = t.start,
      end = t.end,
      attach = false,
      loose = t.support
    for (const q of m.tracks) {
      if (q === t || q.station !== t.station || heading(q) % 2 !== heading(t) % 2) continue
      const a = local(t, plan(q, q.start)),
        b = local(t, plan(q, q.end))
      if (!close(a.y, t.y) || Math.min(a.x, b.x) > right || Math.max(a.x, b.x) < left) continue
      start = Math.min(start, a.x, b.x)
      end = Math.max(end, a.x, b.x)
      attach = true
      loose &&= q.support
    }
    if (attach) {
      const id = drawStraight(m, plan(t, start), plan(t, end), t.station, t, grid)
      if (loose) get(m.tracks, id).support = true
    }
  }
}
export function addThrough(m: Layout, p: Switch, rail: Rail, grid: boolean) {
  const d = incline(m, p)
  // Reconnect an existing approach before extending the short lead
  // over the switch, so its original wire boundary survives the join.
  fitRails(m, [rail], grid, p)
  if (!m.tracks.includes(rail) || !ends(m, p).some((e) => e.rail === rail && e.stub)) return d?.id ?? p.id
  if (d) {
    const j = intersection(rail, d)
    const room = Math.max(15, j.toe + 6)
    straight(m, rail, j.x, 1, room, room, grid, p)
    const q = intersection(rail, d)
    p.at = q.x - p.dir * q.toe
  } else {
    const e = ends(m, p).find((a) => a.rail === rail)!
    straight(m, rail, e.x, e.dir, 6, 19, grid, p)
  }
  fitRails(m, [rail], grid, p)
  if (d?.automatic) fitDiagonal(m, d)
  return d?.id ?? p.id
}

// Keep the end beyond the points as a separate editable straight. Only
// the rail inside the clearance envelope is trimmed. An unused short
// support can return to a bare tip without leaving a stray buffer stop.
export function endBranch(m: Layout, p: Switch, rail: Rail, grid: boolean) {
  const d = incline(m, p)
  if (d && !d.automatic) throw Error('Choose a crossover.')
  const e = ends(m, p).find((n) => n.rail === rail)
  if (!e || e.stub) return p.id
  if (!d && rail.support && free(m, rail, [p])) {
    rail.start = rail.end = e.x
    return p.id
  }
  const { dir, x } = e
  const limit = d
    ? outwardGrid(intersection(rail, d).x + dir * diagonalReach(d.slope), dir)
    : clearEnd(m, p, rail, grid)
  const beyond = (boundary(rail, dir) - limit) * dir >= 14 - 1e-6
  const next = nextName(allParts(m), 'T')
  const far = (at: number, id: string, margin = 0) => {
    if ((at - x) * dir + margin <= 1e-6) return false
    if (!beyond || (at - limit) * dir < margin - 1e-6)
      throw Error(rail.id + ' needs the through connection here for ' + id + '. Try the other end.')
    return true
  }
  const changes: Array<() => void> = []
  function move(a: { rail: string; x: number; id: string }, margin: number) {
    if (a.rail === rail.id && far(a.x, a.id, margin))
      changes.push(() => {
        a.rail = next
      })
  }
  for (const s of m.sites) move(s, siteLength(s) / 2)
  for (const g of m.gates ?? []) move(g, 4)
  for (const h of m.shunts ?? []) move(h, 4)
  for (const task of m.tasks) {
    for (const car of task.stock) move(car, size(car) / 2)
    for (const g of task.goals) {
      if (g.rail !== rail.id) continue
      const car = get(task.stock, g.car)
      const at = g.x ?? (car.rail === rail.id ? car.x : undefined)
      if (at !== undefined && far(at, car.id, size(car) / 2))
        changes.push(() => {
          g.rail = next
        })
    }
  }
  for (const s of m.signals ?? [])
    if (s.rail === rail.id && s.end === dir) {
      if (d && !beyond && !lineAt(m, s))
        changes.push(() => {
          m.signals = m.signals!.filter((q) => q !== s)
        })
      else if (far(boundary(rail, dir), s.id))
        changes.push(() => {
          s.rail = next
        })
    }
  for (const link of joins(m)) {
    if ((d && link.to === d.id) || link === p || (link.from !== rail.id && link.to !== rail.id)) continue
    for (const [i, end] of ends(m, link).entries()) {
      if (end.rail !== rail || !far(end.x, link.id)) continue
      const key = link.line ? (i === 0 ? 'from' : 'to') : link.from === rail.id ? 'from' : 'to'
      changes.push(() => {
        link[key] = next
      })
    }
  }
  const wires = rail.wireBreaks && wireRuns(rail)
  let rest
  if (beyond) {
    rest = { ...rail, id: next }
    rest[dir === 1 ? 'start' : 'end'] = limit
    m.tracks.push(rest)
  }
  for (const change of changes) change()
  rail[dir === 1 ? 'end' : 'start'] = x
  if (rail.end - rail.start < 14)
    extendApproach(m, rail, back(dir), grid ? outwardGrid(x - dir * 14, back(dir)) : x - dir * 14)
  if (d) fitDiagonal(m, d)
  if (wires) {
    fitTrackWire(m, rail, wires)
    if (rest) fitTrackWire(m, rest, wires)
  }
  return p.id
}
// A rail which already projects past the tangent becomes a through row.
// Match the whole shared bed so a gap of a few metres never leaves an
// isolated port beside a rail that would overlap the diagonal.
function fitExit(
  m: Layout,
  axis: Rail,
  x: number,
  y: number,
  dir: Side,
  toe: number,
  slope: number,
  through: boolean,
  grid: boolean,
) {
  const t = matchRow(m, axis, x, y, diagonalReach(slope))
  if (!t) return
  const joint = x + dir * toe
  const past = (boundary(t, back(dir)) - joint) * -dir
  if (through || past > 1e-5 || (boundary(t, dir) - joint) * dir < -1e-5) straight(m, t, x, dir, 15, 15, grid)
  else extendApproach(m, t, back(dir), joint)
  return t
}

function diagonalExit(m: Layout, d: Diagonal, dir: Side, through: boolean, grid: boolean) {
  const { x, y } = nextDiagonalRow(d, dir)
  // The axis is the parallel rail, not diagonal chainage. An older
  // imported diagonal can have a non-grid tangent. Its tip must be exact.
  const axis: Rail = { id: '', start: 0, end: 0, y: d.y, heading: d.heading, station: d.station }
  fitExit(m, axis, x, y, dir, slipToe(d), d.slope, through, grid)
  const ids = new Set(m.tracks.map((t) => t.id))
  const added = extendDiagonal(m, d, dir, through ? 'through' : 'out', through ? 9 : 0, through && grid)
  for (const t of m.tracks) if (!ids.has(t.id)) t.support = true
  fitRails(m, [get(m.tracks, added[0].from)], grid)
  return added[0]
}

export function grow(m: Layout, d: Diagonal, dir: Side, through: boolean, grid: boolean) {
  // A former loose port now holds a set of blades on the diagonal.
  const prev = junctions(m).find((j) => j.d === d && close(j.s - dir * j.toe, boundary(d, dir)))
  if (prev && prev.h.start === prev.h.end) {
    const x = prev.h.start + dir * 15
    extendApproach(m, prev.h, dir, grid ? outwardGrid(x, dir) : x)
  }
  // Extending behind the first point turns a 12 m half-approach into
  // a complete diamond. Its long timbers need room on both sides.
  if (prev && prev.h.start < prev.x && prev.x < prev.h.end)
    straight(m, prev.h, prev.x, dir, prev.cut, prev.cut, grid)
  diagonalExit(m, d, dir, through, grid)
  if (prev) fitRails(m, [prev.h], grid)
  return d.id
}
export type Routes = 'diamond' | 'plus' | 'minus' | 'double'
export const routes = (j: Junction): Routes =>
  j.arms.length === 2 ? 'double' : j.arms.length === 0 ? 'diamond' : j.arms[0].dir === 1 ? 'plus' : 'minus'
export const terminal = (j: Junction): Side | undefined => (j.s <= j.d.start ? -1 : j.s >= j.d.end ? 1 : undefined)
export function changeRoutes(m: Layout, j: Junction, mode: Routes, grid = !!j.d.grid) {
  if (!j.through) {
    // Completing a terminal row in place needs both continuations. Lay
    // only the missing straight and one new diagonal tip in the same edit.
    const { d, h } = j
    const end = terminal(j)
    if (!(h.start < j.x && j.x < h.end) && j.arms.length) addThrough(m, j.arms[0], h, grid)
    if (end) grow(m, d, end, false, grid)
    const row = junctions(m).find((k) => k.d === d && close(k.h.y, h.y))
    if (!row?.through) throw Error('No room for a crossing at ' + h.id + '.')
    j = row
  }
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
    const existing = junctions(m).find((j) => j.h === host && Math.abs(j.x - at) <= j.toe + 4)
    const mode = shape === 'double' ? 'double' : shape === 'diamond' ? 'diamond' : dir > 0 ? 'plus' : 'minus'
    if (existing) return changeRoutes(m, existing, mode, grid)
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
    const center = changeRoutes(
      m,
      junctions(m).find((j) => j.d === d && j.h === host)!,
      mode,
    )
    fitRails(m, [host], grid)
    return center
  }
  if (shape === 'ladder') {
    straight(m, host, at, dir, 6, 18, grid)
    const toe = slipToe({ slope: 5, grid: grid || undefined })
    const mid = at + dir * (45 + toe)
    fitExit(m, host, mid, y + side * spacing, dir, toe, 5, false, grid)
    const ids = new Set(m.tracks.map((t) => t.id))
    const [arm] = layLadder(m, host, at, dir, side, ['out'], 0, grid)
    for (const t of m.tracks) if (!ids.has(t.id)) t.support = true
    fitRails(
      m,
      m.tracks.filter((t) => t === host || !ids.has(t.id)),
      grid,
    )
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
  fitRails(m, [host, get(m.tracks, p.to)], grid)
  return id
}

// Use the very same operation for the ghost and the click. A drop on
// the hardware replaces that block. It never removes a multi-row ladder
// just because the pointer happened to be over one of its blades.
export function dropBlock(m: Layout, point: Point, b: Block, hit?: string) {
  const sw = hit && m.switches.find((p) => p.id === hit)
  const d = hit && (sw ? incline(m, sw) : m.diagonals?.find((d) => d.id === hit))
  if (d) {
    const rows = junctions(m).filter((j) => j.d === d)
    if (isCrossing(b.shape)) {
      const { x } = rotate(-heading(d), point.x, point.y)
      const j = rows.find((j) => (sw ? j.arms.includes(sw) : Math.abs(j.x - x) <= j.cut))
      if (j) {
        const dir = rotate(-heading(d), b.dx, b.dy).x
        return changeRoutes(m, j, b.shape === 'single' ? (dir > 0 ? 'plus' : 'minus') : b.shape, b.grid)
      }
    }
    if (b.shape === 'ladder' && !rows.some((j) => j.through)) return d.id
    if (rows.length > 3 || (rows.length === 3 && sw && !rows.some((j) => j.through && j.arms.includes(sw))))
      throw Error('Select the ladder to edit its rows.')
    return replaceBlock(m, hit!, b.shape, b.grid)
  }
  if (sw) {
    if (isTurn(sw)) throw Error('Remove the 90° branch before replacing this switch.')
    if (b.shape === 'crossover') {
      for (const e of ends(m, sw)) if (e.stub) addThrough(m, sw, e.rail, b.grid)
      return sw.id
    }
    if (b.shape === 'turnout') {
      const ab = ends(m, sw)
      if (ab.some((e) => e.stub)) return sw.id
      // The end you point to stays straight. Terminate the opposite
      // rail at the branch, just as when laying a new turnout.
      const [a, c] = ab.map((e) => ({ ...e, pos: plan(e.rail, e.x) }))
      const dist = (q: Point) => Math.hypot(point.x - q.x, point.y - q.y)
      const far = dist(a.pos) > dist(c.pos) ? a : c
      return endBranch(m, sw, far.rail, b.grid)
    }
    return replaceBlock(m, sw.id, b.shape, b.grid)
  }
  return placeBlock(m, point, b)
}

function free(m: Layout, t: Rail, ignore: Switch[]) {
  return (
    !equipment(m, t.id) &&
    !joins(m).some((p) => !ignore.includes(p as Switch) && (p.from === t.id || p.to === t.id)) &&
    !junctions(m).some((j) => j.h === t && !ignore.some((p) => p.to === j.d.id))
  )
}
function clean(m: Layout, ids: Set<string>) {
  pruneTips(m, ids)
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
  fitTrackWires(m)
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
  if (d.sections)
    d.sections = d.sections.filter((s) => (dir > 0 ? s.end <= prev.s + 1e-5 : s.start >= prev.s - 1e-5))
  retained.at = prev.x - retained.dir * intersection(prev.h, d).toe
  clean(m, new Set([last.h.id]))
  fitTrackWire(m, last.h)
  return d.id
}

export function moveBlock(
  m: Layout,
  id: string,
  dx: number,
  grid: boolean,
  dy = 0,
  drag?: { from: Point; to: Point },
) {
  if (!dx && !dy) return id
  const sw = m.switches.find((p) => p.id === id)
  if (sw && isTurn(sw)) {
    const host = get(m.tracks, sw.from)
    const exit = get(m.tracks, sw.to)
    if (!dx) return id
    // Slide the toe, keeping the exit on its original axis. A bare
    // tangent moves as a unit. A laid exit keeps its outer end fixed.
    const delta = sw.turnEnd * sw.dir * dx
    if (exit.start === exit.end) {
      if (joins(m).some((j) => j !== sw && (j.from === exit.id || j.to === exit.id)))
        throw Error('The next curve fixes this turn in place.')
      exit.start += delta
      exit.end += delta
    } else {
      exit[sw.turnEnd === 1 ? 'end' : 'start'] += delta
      if (exit.end - exit.start < 14) throw Error('Leave 14 m on ' + exit.id + ' beyond the turn.')
    }
    moveWireBreak(host, sw.at, sw.at + dx)
    sw.at += dx
    return id
  }
  const d = sw ? incline(m, sw) : m.diagonals?.find((d) => d.id === id)
  const arms = m.switches.filter((p) => (d ? p.to === d.id : p === sw))
  const rows = d ? junctions(m).filter((j) => j.d === d) : []
  const tracks = d ? rows.map((j) => j.h) : ends(m, sw!).map((e) => e.rail)
  const fixed = tracks.filter((t) => !((t.support || t.start === t.end) && free(m, t, arms)))
  if (fixed.length) {
    if (!dx) return id
    dy = 0
  } else if (drag || dy) {
    const ref = d ?? get(m.tracks, sw!.from)
    const targets = m.tracks.filter((q) => q.station === ref.station && !tracks.includes(q))
    let aimed = dy
    if (drag) {
      // The same nearest-rail rule as initial placement. Carry the
      // grabbed point around with the rigid block when its axis turns.
      const { rail } = anchorAt({ ...m, tracks: targets }, drag.to, {
        ...initialBlock,
        station: ref.station,
        grid,
      })
      const old = heading(ref)
      const next = rail && heading(rail) % 2 !== old % 2 ? heading(rail) : old
      const a = rotate(-old, drag.from.x, drag.from.y),
        b = rotate(-next, drag.to.x, drag.to.y)
      const origin = d?.origin ?? sw!.at
      aimed = b.y - a.y
      dx = snap(origin + b.x - a.x, grid) - origin
      dy = snap(ref.y + aimed, grid) - ref.y
      if (next !== old) {
        for (const t of tracks) t.heading = next
        if (d) d.heading = next
      }
    }
    // Imported yards and rails drawn with snap off need not lie on a
    // grid line. A matching row takes priority over the grid laterally.
    let best = 4.4,
      shift = dy
    for (const q of targets) {
      if (heading(q) % 2 !== heading(ref) % 2) continue
      const a = local(tracks[0], plan(q, q.start)),
        b = local(tracks[0], plan(q, q.end))
      for (const t of tracks) {
        if (t.start + dx > Math.max(a.x, b.x) + 6 || t.end + dx < Math.min(a.x, b.x) - 6) continue
        const error = Math.abs(a.y - t.y - aimed)
        if (error < best) {
          best = error
          shift = a.y - t.y
        }
      }
    }
    dy = shift
  }
  const original = arms.flatMap((p) => ends(m, p)).filter((e) => !diagonal(e.rail))
  if (d) for (const j of rows) moveWireBreak(j.h, j.x, j.x + dx)
  else for (const e of original) moveWireBreak(e.rail, e.x, e.x + dx)
  for (const t of tracks)
    if (!fixed.includes(t)) {
      t.start += dx
      t.end += dx
      t.y += dy
    }
  for (const e of original)
    if (e.stub && fixed.includes(e.rail)) {
      if (e.dir === 1) e.rail.end += dx
      else e.rail.start += dx
    }
  if (d) {
    d.origin += dx
    d.y += dy
  }
  for (const p of arms) p.at += dx
  if (d) {
    for (const j of rows)
      if (j.h.start !== j.h.end) {
        const arm = j.arms.find((p) => original.some((e) => e.rail === j.h && e.stub && e.dir === p.dir))
        const room = j.through ? j.cut : j.toe + 6
        if (!arm) straight(m, j.h, j.x + dx, 1, room, room, grid)
      }
  } else ensureBlades(m, sw!, grid)
  fitRails(m, tracks, grid)
  if (d?.automatic) fitDiagonal(m, d)
  return id
}

// Use plan directions (above/left or below/right), independent of how
// the source was drawn. Skip occupied rows without changing their length.
// A loose end on a diagonal is a place to attach the new rail.
export function parallelRow(m: Layout, source: Rail, side: Side, centres = minCentres) {
  const h = heading(source)
  const sense = h === 1 || h === 2 ? -side : side
  const rows: { distance: number; tip: boolean }[] = []
  for (const t of m.tracks) {
    if (t.station !== source.station || heading(t) % 2 !== h % 2 || t === source) continue
    const a = local(source, plan(t, t.start)),
      b = local(source, plan(t, t.end))
    if (Math.max(a.x, b.x) < source.start - 2 || Math.min(a.x, b.x) > source.end + 2) continue
    const distance = sense * (a.y - source.y)
    if (distance > 0) rows.push({ distance, tip: !!t.support && t.start === t.end })
  }
  // Mixed spacings are common around platforms. Continue from the last
  // occupied row instead of requiring a multiple of the first row's pitch.
  let offset = centres
  for (const { distance, tip } of rows.sort((a, b) => a.distance - b.distance)) {
    if (Math.abs(distance - offset) >= minCentres - 1e-6) continue
    if (tip && Math.abs(distance - offset) <= trackGrid) {
      offset = distance
      continue
    }
    offset = outwardGrid(distance + centres, 1)
  }
  const y = source.y + offset * sense
  return { a: plan(source, source.start, y), b: plan(source, source.end, y), offset }
}

// Join pieces drawn from either end. Keep the more established track ID
// and transfer all attached items before discarding the redundant record.
export function drawStraight(m: Layout, a: Point, b: Point, station?: string, origin?: Rail, grid = true) {
  const axis = origin ? heading(origin) : a.x === b.x ? (b.y > a.y ? 1 : 3) : b.x > a.x ? 0 : 2
  const matches = m.tracks.filter((t) => {
    if (t.station !== station || heading(t) % 2 !== axis % 2) return false
    const start = local(t, a),
      end = local(t, b)
    if (!close(start.y, t.y)) return false
    const left = Math.min(start.x, end.x),
      right = Math.max(start.x, end.x)
    if (t.start <= right + 1e-6 && t.end >= left - 1e-6) return true
    // The logical end of a siding is at the crossing centre. Drawing
    // from it must meet the existing tangent even across the 6 m cut.
    return m.switches.some((p) => {
      if (p.from !== t.id) return false
      const d = incline(m, p)
      if (!d?.automatic || !close(p.at, boundary(t, p.dir))) return false
      const { x } = intersection(t, d)
      const reach = diagonalReach(d.slope)
      return left <= x + reach && right >= x - reach
    })
  })
  const h = origin ? heading(origin) : matches.length ? heading(matches[0]) : axis
  const p = rotate(-h, a.x, a.y),
    q = rotate(-h, b.x, b.y)
  const lo = Math.min(p.x, q.x),
    hi = Math.max(p.x, q.x)
  for (const t of matches) align(m, t, h, origin)
  const keep = matches.find((t) => !t.support && t.end > t.start) ?? matches[0]
  if (!keep) {
    const t = { id: nextName(allParts(m), 'T'), heading: h || undefined, start: lo, end: hi, y: p.y, station }
    m.tracks.push(t)
    for (const d of m.diagonals ?? []) if (d.automatic) fitDiagonal(m, d, t)
    return t.id
  }
  joinRails(m, keep, matches, lo, hi)
  for (const p of m.switches)
    if (p.from === keep.id || p.to === keep.id) {
      const d = incline(m, p)
      if (!d) ensureBlades(m, p, grid)
      else {
        const q = intersection(keep, d)
        p.at = q.x - p.dir * q.toe
        const room = Math.max(15, q.toe + 6)
        if (!close(boundary(keep, p.dir), p.at)) straight(m, keep, q.x, 1, room, room, grid, p)
      }
    }
  for (const d of m.diagonals ?? []) if (d.automatic) fitDiagonal(m, d, keep)
  return keep.id
}

// Change a two-row connection in place. A fresh ladder would use a
// different pitch and could leave an existing siding just out of reach.
function asLadder(m: Layout, p: Switch, grid: boolean) {
  const shape = turnoutShape(m, p)
  if (shape.middle < 1e-6) {
    // The old 59 m wide switch has no tangent between its two arcs.
    // Give it one metre at the live end and keep its siding attached.
    const ab = ends(m, p)
    if (ab.every((e) => e.stub)) throw Error('Add through track at one end first.')
    if (ab.some((e) => e.stub && e.rail.id === p.to)) p.at -= p.dir
    p.span = shape.dx + 1
  }
  const id = splitTurnout(m, p)
  const tracks: Rail[] = []
  for (const j of junctions(m).filter((j) => j.d.id === id)) {
    const a = j.arms[0]
    if (!a) continue
    const e = ends(m, a).find((e) => e.rail === j.h)!
    if (!e.stub) straight(m, j.h, j.x, 1, j.toe + 6, j.toe + 6, grid, a)
    tracks.push(j.h)
  }
  fitRails(m, tracks, grid)
  return id
}

export function collapseLadder(m: Layout, d: Diagonal, grid: boolean) {
  const id = combineTurnout(m, d)
  const p = get(m.switches, id)
  ensureBlades(m, p, grid)
  fitRails(
    m,
    ends(m, p).map((e) => e.rail),
    grid,
  )
  return id
}

// Replace in place, anchored to the same point or the selected crossing.
// A route change inside a ladder never removes its neighbouring rows.
export function replaceBlock(m: Layout, id: string, shape: Shape, grid: boolean, flip = false) {
  const branch = m.switches.find((p) => p.id === id)
  if (branch && isTurn(branch)) throw Error('Remove the 90° branch before replacing this switch.')
  const d = branch ? incline(m, branch) : m.diagonals?.find((d) => d.id === id)
  const rows = junctions(m).filter((j) => j.d === d)
  const j = rows.find((j) => j.through && j.arms.includes(branch!)) ?? rows.find((j) => j.through)
  const arm = d ? (j?.arms[0] ?? m.switches.find((p) => p.to === d.id)) : branch
  const host = j?.h ?? get(m.tracks, arm!.from)
  let dir = arm?.dir ?? 1
  let at = j?.x ?? arm!.at
  const side = d ? Math.sign(d.slope) * dir : Math.sign(get(m.tracks, arm!.to).y - host.y)
  const gap = d ? spacing : rowGap(get(m.tracks, arm!.to), host)
  if (!flip) {
    if (!d && shape === 'ladder') return asLadder(m, arm!, grid)
    if (d && (shape === 'turnout' || shape === 'crossover') && compactTurnout(m, d)) {
      const joint = collapseLadder(m, d, grid)
      const p = get(m.switches, joint)
      if (shape === 'crossover') {
        for (const e of ends(m, p)) if (e.stub) addThrough(m, p, e.rail, grid)
      } else if (ends(m, p).every((e) => !e.stub)) {
        return endBranch(m, p, get(m.tracks, p.to), grid)
      }
      return joint
    }
  }
  if (!d && !flip && shape === 'turnout' && ends(m, arm!).every((e) => !e.stub))
    return endBranch(m, arm!, get(m.tracks, arm!.to), grid)
  if (j && isCrossing(shape) && !flip) {
    return changeRoutes(
      m,
      j,
      shape === 'single' ? (dir === 1 ? 'plus' : 'minus') : shape === 'double' ? 'double' : 'diamond',
    )
  }
  if (flip) {
    if (!d && ends(m, arm!).every((e) => !e.stub)) {
      const p = arm!
      const far = p.at + p.dir * (p.span ?? switchSpan(gap, false))
      // Mirror both loose approaches in place. Keep existing rails
      // pinned and extend just the missing length under the new points.
      for (const { rail, x } of ends(m, p)) {
        moveWireBreak(rail, x, p.at + far - x)
        if (rail.support && free(m, rail, [p])) {
          const sum = p.at + far
          ;[rail.start, rail.end] = [sum - rail.end, sum - rail.start]
        }
      }
      p.at = far
      p.dir = back(p.dir)
      const approaches = ends(m, p)
      for (const e of approaches) straight(m, e.rail, e.x, e.dir, 6, 19, grid, p)
      fitRails(
        m,
        approaches.map((e) => e.rail),
        grid,
      )
      return p.id
    }
    dir = back(dir)
  }
  const v = rotate(heading(host), dir, side)
  const anchor = plan(host, at)
  removeBlock(m, id)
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
  if (sw && arm?.wired !== undefined) sw.wired = arm.wired
  if (sw && !d && !allParts(m).some((p) => p.id === id)) {
    sw.id = id
    return id
  }
  return focus
}
