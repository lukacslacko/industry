import { fitTrackWires } from './trackWires'
import { align, joinRails } from './align'
import { addSlip, connectionType } from './ladder'
import {
  allParts,
  boundary,
  diagonalSections,
  ends,
  get,
  heading,
  intersection,
  joins,
  junctions,
  lineAt,
  local,
  nextName,
  plan,
  pruneTips,
  rotate,
  minCentres,
  slipSlope,
  slipToe,
  trackGrid,
  type Diagonal,
  type Junction,
  type Layout,
  type MainSignal,
  type Point,
  type Rail,
  type Section,
  type Side,
} from './layout'

const sides = [-1, 1] as const
const eps = 1e-5
const pointLead = 15
export const diagonalReach = (slope: number) => 3.2 * (1 + Math.abs(slope))
const close = (x: number, y: number) => Math.abs(x - y) < eps
const other = (i: Side) => -i as Side
const field = (dir: Side) => (dir === 1 ? 'end' : 'start')
const snap = (x: number, grid: boolean) => (grid ? Math.round(x / trackGrid) * trackGrid : Math.round(x * 10) / 10)
export const rowsOn = (m: Layout, d: Diagonal) =>
  junctions(m)
    .filter((j) => j.d === d)
    .sort((a, b) => a.s - b.s)

type Settings = Pick<Section, 'wired' | 'through'>
function sections(m: Layout, d: Diagonal, ignore?: Rail) {
  const rows = rowsOn(m, d).filter((j) => j.h !== ignore)
  return diagonalSections(m, d, rows).map(({ start, end, auto, wired, through }): Section => ({
    start,
    end,
    wired: auto ? undefined : wired,
    through: through || undefined,
  }))
}

function storeSections(d: Diagonal, pieces: Section[]) {
  delete d.wired
  delete d.through
  const changed = pieces.filter((s) => s.wired !== undefined || s.through)
  if (changed.length) d.sections = changed
  else delete d.sections
}

export function setSection(m: Layout, d: Diagonal, index: number | 'all', changes: Settings) {
  const pieces = sections(m, d)
  if (index !== 'all' && !pieces[index]) throw Error('Choose a section of the diagonal.')
  const rows = rowsOn(m, d)
  for (const [i, piece] of pieces.entries()) {
    if (i !== index && index !== 'all') continue
    Object.assign(piece, changes)
    if ('wired' in changes) {
      // Old layouts allowed overrides on individual curves. An explicit
      // edit replaces these only on the two ends of the chosen piece.
      for (const p of rows[i].arms) if (p.dir === 1) delete p.wired
      for (const p of rows[i + 1].arms) if (p.dir === -1) delete p.wired
    }
  }
  storeSections(d, pieces)
}

export function nextRow(j: Junction, dir: Side, centres = minCentres, m?: Layout) {
  const across = dir * Math.sign(j.d.slope) * centres
  const q = { x: j.x + j.d.slope * across, y: j.h.y + across }
  // The green handle and a stroke through it must snap to the same rail.
  const y = (m && targetRow(m, j.h, j.x, dir, q)?.y) ?? q.y
  return plan(j.h, j.x + j.d.slope * (y - j.h.y), y)
}
export function rowLabel(m: Layout, j: Junction) {
  if (!j.arms.length) return 'Diamond'
  const type = connectionType(m, j.arms[0], j)
  return j.d.automatic && type === 'Turnout' ? 'Switch' : type
}

// Draw between the *intersections* of the straight centrelines. The
// blade tips on the physical curves lie a few metres either side. Both
// the visible point and the end of a clipped rail snap back to its centre.
export function diagonalAnchor(t: Rail, at: number, rows: Junction[], grid: boolean) {
  const row = rows.find((j) => j.h === t && Math.abs(j.x - at) <= j.toe + 3)
  const x = row?.x ?? (Math.abs(t.start - at) < 2.1 ? t.start : Math.abs(t.end - at) < 2.1 ? t.end : snap(at, grid))
  return { row, x }
}

export function diagonalStart(m: Layout, p: Point, station?: string, grid = true) {
  const rows = junctions(m)
  const candidates = m.tracks
    .filter((t) => t.station === station)
    .flatMap((t) => {
      const q = local(t, p)
      const dy = Math.abs(q.y - t.y)
      if (dy > 4.5) return []
      const { row, x } = diagonalAnchor(t, q.x, rows, grid)
      const dx = Math.max(0, t.start - q.x, q.x - t.end)
      if (!row && Math.hypot(dx, dy) > 4.5) return []
      return [{ rail: t.id, at: x, point: plan(t, x), row, distance: dy + (row ? 0 : dx) }]
    })
  return candidates.sort((a, b) => a.distance - b.distance)[0]
}
type Start = NonNullable<ReturnType<typeof diagonalStart>>

// Express parallel straights in the host's local metres. The guide and
// the station-wide marks must agree on reversed tracks and short sidings.
export function parallelRows(m: Layout, host: Rail) {
  const h = heading(host)
  return m.tracks
    .filter((t) => t !== host && t.station === host.station && heading(t) % 2 === h % 2)
    .map((t) => {
      const sign = heading(t) === h ? 1 : -1
      const y = t.y * sign
      const lo = sign === 1 ? t.start : -t.end
      const hi = sign === 1 ? t.end : -t.start
      const run = slipSlope * Math.abs(y - host.y)
      const gap = (x: number) => Math.max(0, lo - x, x - hi)
      return { t, y, sign, lo, hi, run, gap }
    })
}
export const rowSnap = 20

function targetRow(m: Layout, host: Rail, at: number, dir: Side, q: Point) {
  return parallelRows(m, host)
    .map((r) => ({ ...r, gap: r.gap(at + dir * r.run), click: r.gap(q.x), dy: Math.abs(q.y - r.y) }))
    .filter(
      (r) =>
        r.dy <= minCentres / 2 &&
        (r.gap <= rowSnap || r.click <= 4.5) &&
        Math.abs(r.y - host.y) >= minCentres - eps,
    )
    .sort((a, b) => a.dy - b.dy || a.gap - b.gap)[0]
}

// Resolve the row first. The pointer picks a side, never a switch
// angle. Drawing from either end of a ladder uses precisely its old axis.
function diagonalPlan(m: Layout, a: Start, p: Point, grid = true) {
  const host = get(m.tracks, a.rail)
  const q = local(host, p)
  let dir: Side = q.x >= a.at ? 1 : -1
  const across: Side = q.y >= host.y ? 1 : -1
  const delta = Math.abs(q.y - host.y)
  const step = Math.max(minCentres, snap(delta, grid))
  const row = targetRow(m, host, a.at, dir, q)
  const y = row?.y ?? host.y + across * step
  let start = a.at
  const target = row?.t
  // If the user points at a short siding, slide the stroke on the
  // starting rail to meet it instead of leaving a disconnected stub.
  if (row && row.gap > 19) {
    const { lo, hi, run } = row
    const fit = (side: Side) => {
      const left = Math.max(host.start, lo - side * run),
        right = Math.min(host.end, hi - side * run)
      if (left > right + eps) return
      const at = Math.min(right, Math.max(left, start))
      if (a.row && !close(at, start)) return
      return at
    }
    let at = fit(dir)
    if (at === undefined && !a.row) {
      dir = other(dir)
      at = fit(dir)
    }
    if (at === undefined) throw Error('Leave ' + Math.round(run) + ' m along the tracks for this diagonal.')
    start = at
  }
  const slope = slipSlope * dir * Math.sign(y - host.y)
  // A stroke drawn towards an existing end can be a couple of metres
  // off its centre. Join exactly, without changing the existing slope.
  if (target && !a.row) {
    for (const j of junctions(m)) {
      if (j.h !== target || j.d.slope !== slope || j.through) continue
      const base = local(host, plan(j.h, j.x)).x - slope * (y - host.y)
      if (Math.abs(base - start) <= slipToe(j.d) + 1) start = base
    }
  }
  const x = start + slope * (y - host.y)
  return { host, dir, slope, start, x, y, target }
}

// A straight ends at the tangent if it comes in on just one side.
// At a through row leave room for the blade tips and shared timbers.
// Connected boundaries and other switches are never moved as a side effect.
function fitEnd(m: Layout, t: Rail, d: Diagonal, side: Side, x: number, internal = false) {
  const key = field(side)
  if (!close(t[key], x)) {
    if (
      joins(m).some(
        (p) =>
          p.to !== d.id &&
          (p.from === t.id || p.to === t.id) &&
          ends(m, p).some((e) => e.rail === t && e.dir === side && e.stub),
      ) ||
      m.gates?.some((g) => g.rail === t.id && g.shed === -side)
    )
      throw Error('Move the diagonal away from the connected end of ' + t.id + '.')
    t[key] = x
  }
  if (internal && m.signals)
    m.signals = m.signals.filter((s) => {
      if (s.rail !== t.id || s.end !== side) return true
      if (lineAt(m, s)) throw Error('Disconnect the line at ' + s.id + ' in Network first.')
      return false
    })
}

// A through row must fit the shared timbers and, at signed ends, the approach.
// The station marks use the same test to decide when to try a buffer move.
export function rowClearance(
  room: number,
  toe: number,
  side: Side,
  dirs: Side[],
  signal: boolean,
  grid?: boolean,
) {
  const minimum = signal ? Math.max(room, ...dirs.map((dir) => 22 - side * dir * toe)) : room
  return grid ? Math.ceil(minimum / trackGrid) * trackGrid : minimum
}

function fitRow(m: Layout, d: Diagonal, t: Rail) {
  const { x, s, toe, cut } = intersection(t, d)
  const horizontal = sides.filter((i) => (boundary(t, i) - x) * i > eps)
  if (!horizontal.length) throw Error('Extend ' + t.id + ' before connecting the diagonal.')
  // Both legs can arrive from the same side of a row while building
  // a ladder in stages. They converge at a turnout, not a hairpin.
  // Leave just the common lead beyond it until the next stroke arrives.
  for (const side of sides) {
    const distance = (boundary(d, side) - s) * side
    if (!close(distance, -toe) && !close(distance, pointLead)) continue
    const merge = horizontal.length === 1 && horizontal[0] === other(side)
    d[field(side)] = s + side * (merge ? pointLead : -toe)
  }
  const along = sides.filter((i) => (boundary(d, i) - s) * i > eps)
  const curved = along.filter((i) => horizontal.includes(other(i)))
  if (!curved.length) throw Error('Choose a different row for the diagonal.')
  if (horizontal.length === 1) {
    const side = horizontal[0]
    const joint = x + side * toe
    fitEnd(m, t, d, other(side), joint, true)
    if (t.end - t.start < 14 - eps && !t.support) fitEnd(m, t, d, side, joint + side * 15)
  } else {
    const room = along.length === 2 ? cut : toe + 6
    for (const side of sides) {
      const signal = m.signals?.some((s) => s.rail === t.id && s.end === side)
      const reach = rowClearance(room, toe, side, curved, !!signal, d.grid)
      if ((boundary(t, side) - x) * side < reach - eps) fitEnd(m, t, d, side, x + side * reach)
    }
  }
  const existing = m.switches.filter((a) => a.to === d.id && a.from === t.id)
  m.switches = m.switches.filter((a) => !existing.includes(a) || curved.includes(a.dir))
  for (const dir of curved) {
    const p = existing.find((p) => p.dir === dir) ?? addSlip(m, t, d, dir)
    p.at = x - dir * toe
  }
}

// The converging pairs determine all possible tangent arcs. Two
// approaches have one fixed curve, three have one movable point and
// four have both arcs operated by the same lever in Network.
export function fitDiagonal(m: Layout, d: Diagonal, only?: Rail, ignore?: Rail) {
  const h = heading(d),
    toe = slipToe(d)
  if (only && (only.station !== d.station || heading(only) % 2 !== h % 2)) return
  const y = only && (heading(only) === h ? only.y : -only.y)
  const reach = diagonalReach(d.slope)
  const rows: Rail[][] = []
  for (const t of m.tracks) {
    if (t === ignore || t.station !== d.station || heading(t) % 2 !== h % 2) continue
    const sign = heading(t) === h ? 1 : -1
    if (y !== undefined && !close(t.y * sign, y)) continue
    const { s, x } = intersection({ ...t, y: t.y * sign }, d)
    if (s < d.start - toe - eps || s > d.end + toe + eps) continue
    if (x * sign < t.start - reach || x * sign > t.end + reach) continue
    // Two separately drawn straights may both reach the same joint.
    // Count their legs together so a double slip has just one lever.
    const row = rows.find(([a]) => close(heading(a) === h ? a.y : -a.y, t.y * sign))
    if (row) row.push(t)
    else rows.push([t])
  }
  const connected = new Set<number>()
  const advancing = new Map<Side, MainSignal>()
  for (const row of rows) {
    if (only && !row.includes(only)) continue
    for (const t of row) align(m, t, h, d)
    const t = only ?? row.find((a) => !a.support && a.start !== a.end) ?? row[0]
    if (row.length > 1) joinRails(m, t, row)
    const { s } = intersection(t, d)
    if (t.support && t.start === t.end && s > d.start && s < d.end) {
      const signal = m.signals?.find((p) => p.rail === t.id)
      if (signal && lineAt(m, signal)) throw Error('A line already starts at ' + signal.id + '.')
      m.switches = m.switches.filter((p) => p.from !== t.id || p.to !== d.id)
      if (!joins(m).some((p) => p.from === t.id || p.to === t.id)) {
        if (signal) {
          advancing.set(signal.end, signal)
          m.signals = m.signals!.filter((p) => p !== signal)
        }
        m.tracks.splice(m.tracks.indexOf(t), 1)
        continue
      }
    }
    for (const dir of sides) {
      const delta = (boundary(d, other(dir)) - s) * dir
      if (close(delta, toe) || close(delta, -pointLead)) connected.add(dir)
    }
    if (t.support && t.start === t.end && m.switches.some((p) => p.from === t.id && p.to === d.id)) continue
    fitRow(m, d, t)
  }
  if (!only)
    for (const dir of sides) {
      if (connected.has(dir)) continue
      const s = boundary(d, other(dir)) - dir * toe
      const p = rotate(-h, plan(d, s).x, plan(d, s).y)
      const x = Number((p.x - dir * toe).toFixed(8))
      const t: Rail = {
        id: nextName(allParts(m), 'T'),
        heading: d.heading,
        station: d.station,
        start: x,
        end: x,
        y: Number(p.y.toFixed(8)),
        support: true,
      }
      m.tracks.push(t)
      addSlip(m, t, d, dir)
      const signal = advancing.get(other(dir))
      if (signal) m.signals!.push({ ...signal, rail: t.id })
    }
  if (d.sections) storeSections(d, sections(m, d, ignore))
}

export function drawDiagonal(m: Layout, from: Point, to: Point, station?: string, grid = true) {
  const a = diagonalStart(m, from, station, grid)
  if (!a) throw Error('Start on a straight track or the end of a diagonal.')
  const { host, dir, slope, start, x, y, target } = diagonalPlan(m, a, to, grid)
  const h = heading(host)
  if (Math.abs(local(host, to).y - host.y) < minCentres / 2) throw Error('Choose a different row.')
  // Use one tangent when the stroke touches a previous stroke. Align
  // any opposite chainage before comparing their longitudinal distances.
  if (target) align(m, target, h, host)
  let lo = Math.min(start, x),
    hi = Math.max(start, x)
  const run = (d: Diagonal, s: number) => d.origin + s / Math.hypot(1, 1 / d.slope)
  const joined = (m.diagonals ?? []).filter((d) => {
    if (d.station !== station || heading(d) !== h || d.slope !== slope || !close(intersection(host, d).x, start))
      return false
    return run(d, d.start - slipToe(d)) <= hi + eps && run(d, d.end + slipToe(d)) >= lo - eps
  })
  const d: Diagonal = joined[0] ?? {
    id: nextName(allParts(m), 'X'),
    heading: host.heading,
    station,
    origin: start,
    y: host.y,
    slope,
    grid: true,
    start: 0,
    end: 0,
  }
  if (!joined.length) (m.diagonals ??= []).push(d)
  // Strokes drawn in either order share a tangent. Translate the old
  // section limits into the surviving diagonal's local coordinates.
  const scale = Math.hypot(1, 1 / d.slope)
  const keep = joined.flatMap((old) => {
    const delta = (old.origin - d.origin) * scale
    return sections(m, old).map((s) => ({ ...s, start: s.start + delta, end: s.end + delta }))
  })
  d.automatic = true
  for (const old of joined) {
    lo = Math.min(lo, run(old, old.start - slipToe(old)))
    hi = Math.max(hi, run(old, old.end + slipToe(old)))
    if (old === d) continue
    for (const p of m.switches) if (p.to === old.id) p.to = d.id
    m.diagonals!.splice(m.diagonals!.indexOf(old), 1)
  }
  storeSections(d, keep)
  d.start = (lo - d.origin) * scale + slipToe(d)
  d.end = (hi - d.origin) * scale - slipToe(d)
  fitDiagonal(m, d)
  return { id: d.id, end: dir, point: plan(host, x, y) }
}

// Retain the untouched legs as independent runs. A new endpoint needs a
// curve onto the remaining straight.
function keepRuns(m: Layout, d: Diagonal, runs: Junction[][], ignore?: Rail) {
  const groups = runs.filter((r) => r.length >= 2)
  const original = m.switches.filter((p) => p.to === d.id)
  const template = { ...d }
  m.switches = m.switches.filter((p) => !original.includes(p))
  if (!groups.length) m.diagonals = m.diagonals!.filter((q) => q !== d)
  const active = []
  for (const [i, rows] of groups.entries()) {
    const a = rows[0],
      b = rows.at(-1)!
    const run = i ? { ...template, id: nextName(allParts(m), 'X') } : d
    if (i) m.diagonals!.push(run)
    run.start = a.s + a.toe
    run.end = b.s - b.toe
    for (const j of rows)
      for (const p of j.arms) {
        if ((j === a && p.dir === -1) || (j === b && p.dir === 1)) continue
        p.to = run.id
        m.switches.push(p)
      }
    active.push(run)
  }
  for (const q of active) fitDiagonal(m, q, undefined, ignore)
  pruneTips(m, new Set(original.map((p) => p.from)))
  fitTrackWires(m)
  return active[0]?.id ?? ''
}

export function cutDiagonal(m: Layout, d: Diagonal, index: number) {
  const rows = rowsOn(m, d)
  if (index < 0 || index >= rows.length - 1) throw Error('Choose a section of the diagonal.')
  return keepRuns(m, d, [rows.slice(0, index + 1), rows.slice(index + 1)])
}

// Removing an intermediate straight removes its pointwork. The diagonal
// itself still joins every other row, including when a whole row is skipped.
export function detachRow(m: Layout, d: Diagonal, t: Rail) {
  const rows = rowsOn(m, d).filter((j) => j.h !== t)
  return keepRuns(m, d, [rows], t)
}
