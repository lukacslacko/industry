import { moveWireBreak } from './trackWires'
import { leverAlong, slipLeverOffset, leverOffset } from '../gauge'
import {
  directionArrow,
  world,
  type Junction,
  allParts,
  get,
  heading,
  intersection,
  junctions,
  local,
  nextName,
  plan,
  slipSlope,
  spacing,
  rowGap,
  tangent,
  ends,
  extendApproach,
  outwardGrid,
  slipToe,
  switchSpan,
  trackGrid,
  turnoutShape,
  boundary,
  wired,
  trackWire,
  type Diagonal,
  type Layout,
  type Rail,
  type Side,
  type Switch,
} from './layout'

export type Arm = 'out' | 'in' | 'through' | 'throughIn' | 'throughOut'

// A crossing needs no route table. Each optional arc joins a particular end
// of the horizontal track to the opposite end of the oblique track.
export function addSlip(m: Layout, h: Rail, d: Diagonal, dir: Side) {
  const { x, toe } = intersection(h, d)
  if (m.switches.some((p) => p.from === h.id && p.to === d.id && p.dir === dir))
    throw Error('This connection already exists.')
  const p: Switch = { id: nextName(allParts(m), 'P'), from: h.id, to: d.id, dir, at: x - dir * toe }
  // Extending a local turnout to a double slip retains its one hand lever.
  if (m.switches.some((a) => a.from === h.id && a.to === d.id && a.remote === false)) p.remote = false
  m.switches.push(p)
  return p
}

export function nextDiagonalRow(d: Diagonal, dir: Side) {
  const pitch = Math.hypot(d.slope, 1) * spacing
  const toe = slipToe(d)
  // A steep converted crossover may need two rows to leave room for
  // opposing arcs. Compute the next centre from the end of the tangent.
  const step = Math.max(1, Math.ceil((2 * toe - 1e-6) / pitch))
  const n = Math.round((boundary(d, dir) + dir * toe) / pitch) + dir * step
  return {
    x: d.origin + n * spacing * Math.abs(d.slope),
    y: d.y + n * spacing * Math.sign(d.slope),
    s: n * pitch,
    pitch,
    toe,
  }
}

export function extendDiagonal(m: Layout, d: Diagonal, dir: Side, arm: Arm, length: number, grid = !!d.grid) {
  const { x, y, s, pitch, toe } = nextDiagonalRow(d, dir)
  const approach = arm === 'in' || arm === 'throughIn' ? -dir as Side : dir
  const joint = x + approach * toe
  const reach = (side: Side) => grid ? outwardGrid(x + side * (length + toe), side) : x + side * (length + toe)
  const back = arm === 'out' ? x + dir * toe : reach(-dir as Side),
    front = arm === 'in' ? x - dir * toe : reach(dir)
  const start = Math.min(back, front),
    end = Math.max(back, front)
  const rows = m.tracks.filter(
    (r) =>
      r.station === d.station &&
      heading(r) === heading(d) &&
      Math.abs(r.y - y) < 1e-6 &&
      r.start <= x + toe + trackGrid &&
      r.end >= x - toe - trackGrid,
  )
  let t = rows.find((r) => r.start <= x && r.end >= x) ??
    rows.find((r) => (boundary(r, approach) - joint) * approach >= 0) ??
    rows[0]
  if (!t) {
    t = { id: nextName(allParts(m), 'T'), y, start, end, heading: d.heading, station: d.station }
    m.tracks.push(t)
  } else if (arm.startsWith('through') || (t.start < x && x < t.end)) {
    // Keep room for the common crossings if the diagonal is extended again.
    const clearance = Math.max(toe + 6, Math.min(15, pitch / 2 - 0.18))
    for (const end of [-1, 1] as const) {
      const limit = x + end * clearance
      extendApproach(m, t, end, grid ? outwardGrid(limit, end) : limit)
    }
  } else {
    if ((boundary(t, approach) - joint) * approach < 0)
      throw Error(t.id + ' needs an approach beyond the connection to ' + d.id + '.')
    extendApproach(m, t, -approach as Side, joint)
  }
  // Start with a bent end. Extending again turns the previous bend into
  // a turnout, without moving that row or renumbering its existing lever.
  if (dir > 0) d.end = s - toe
  else d.start = s + toe
  for (const p of m.switches.filter((p) => p.to === d.id)) {
    const q = intersection(get(m.tracks, p.from), d)
    p.at = q.x - p.dir * q.toe
  }
  const arms = []
  if (arm !== 'in' && arm !== 'throughIn') arms.push(addSlip(m, t, d, -dir as Side))
  if (arm === 'in' || arm === 'throughIn') arms.push(addSlip(m, t, d, dir))
  return arms
}

export function layLadder(m: Layout, from: Rail, at: number, dir: Side, side: Side, arms: Arm[], length: number, grid = false) {
  if (!arms.length || !['out', 'through'].includes(arms.at(-1)!))
    throw Error('End with an exit or a through track.')
  const slope = slipSlope * side * dir,
    toe = slipToe({ slope, grid: grid || undefined })
  const d: Diagonal = {
    id: nextName(allParts(m), 'X'),
    heading: from.heading,
    station: from.station,
    origin: at + dir * toe,
    y: from.y,
    slope,
    start: dir * toe,
    end: dir * toe,
  }
  if (grid) d.grid = true
  ;(m.diagonals ??= []).push(d)
  const parts = [addSlip(m, from, d, dir)]
  let prev: Rail | undefined
  for (const [i, arm] of arms.entries()) {
    if (i && arms[i - 1] === 'through' && prev) parts.push(addSlip(m, prev, d, dir))
    const added = extendDiagonal(m, d, dir, arm, length)
    parts.push(...added)
    prev = get(m.tracks, added[0].from)
  }
  return parts
}

// The same placement is used for the pointer preview and the edit. Pick
// the nearer horizontal arm at an existing intersection, even off grid.
export function laySlip(m: Layout, h: Rail, x: number, dir: Side, side: Side, arms: Arm[], length: number, grid = false) {
  const at = junctions(m).find((j) => j.h === h && Math.abs(x - j.x) < j.toe + 5)
  if (!at) {
    // A click on the next aligned track continues the existing diagonal.
    // Extend only one row even if the new-ladder tool is set to several rows.
    for (const d of m.diagonals ?? []) {
      if (d.station !== h.station || heading(d) !== heading(h)) continue
      for (const sense of [dir, -dir as Side]) {
        const row = nextDiagonalRow(d, sense)
        if (Math.abs(h.y - row.y) < 1e-6 && Math.abs(x - row.x) < row.toe + 5) {
          const group = extendDiagonal(m, d, sense, arms[0] === 'through' ? 'through' : 'out', length, grid)
          return { group, focus: d.id, line: d }
        }
      }
    }
    const group = layLadder(m, h, x, dir, side, arms, length, grid)
    return { group, focus: group[0].to, line: m.diagonals!.at(-1) }
  }
  const { d } = at
  const to: Side = x < at.x ? 1 : -1
  const existing = at.arms.find((p) => p.dir === to)
  if (existing) return { group: [existing], focus: existing.id }
  const group: Switch[] = []
  // At a terminal turnout only one diagonal arm exists. Adding the
  // opposite slip continues the tangent into the next row.
  const extend = to > 0 ? d.end < at.s : d.start > at.s
  if (extend) group.push(...extendDiagonal(m, d, to, arms[0] === 'through' ? 'through' : 'out', length, grid))
  const p = addSlip(m, h, d, to)
  group.push(p)
  return { group, focus: p.id, line: extend ? d : undefined }
}

// Expose the tangent straight in a paired-arc switch so each end can be
// edited independently. The approaches and the original toes stay put.
export function splitTurnout(m: Layout, p: Switch) {
  const { middle, theta } = turnoutShape(m, p)
  if (middle < 1e-6) throw Error(p.id + ' has no straight between its curves. Use a longer switch.')
  const h = get(m.tracks, p.from)
  const t = get(m.tracks, p.to)
  const slope = p.dir * Math.sign(t.y - h.y) / Math.tan(theta)
  if (Math.abs(slope) > 6) throw Error(p.id + ' is too shallow for a slip connection.')
  const toe = tangent(slope)
  const d: Diagonal = {
    id: nextName(allParts(m), 'X'),
    heading: h.heading,
    station: h.station,
    y: h.y,
    origin: p.at + p.dir * toe,
    slope,
    start: p.dir * toe + (p.dir < 0 ? -middle : 0),
    end: p.dir * toe + (p.dir > 0 ? middle : 0),
    wired: wired(m, p.id),
    through: p.through,
  }
  const first: Switch = { id: p.id, from: h.id, to: d.id, at: p.at, dir: p.dir, wired: p.wired }
  ;(m.diagonals ??= []).push(d)
  m.switches.splice(m.switches.indexOf(p), 1, first)
  const last = addSlip(m, t, d, -p.dir as Side)
  if (p.remote === false) first.remote = last.remote = false
  last.wired = p.wired
  moveWireBreak(h, first.at, intersection(h, d).x)
  moveWireBreak(t, last.at, intersection(t, d).x)
  return d.id
}

export function compactTurnout(m: Layout, d: Diagonal) {
  const crossings = junctions(m).filter((j) => j.d === d)
  const arms = m.switches.filter((p) => p.to === d.id)
  if (crossings.length !== 2 || arms.length !== 2) return
  const [a, b] = arms
  const h = get(m.tracks, a.from)
  const t = get(m.tracks, b.from)
  const gap = rowGap(h, t)
  const span = (b.at - a.at) * a.dir
  if (a.dir === b.dir || ![spacing, 18].includes(gap) || span < switchSpan(gap, false) - 1e-6 || span > 120) return
  if (arms.some((p) => !ends(m, p).some((e) => e.rail === d && e.stub))) return
  const p: Switch = { id: a.id, from: a.from, to: b.from, at: a.at, dir: a.dir }
  if (arms.some((a) => a.remote === false)) p.remote = false
  if (Math.abs(span - switchSpan(gap, false)) > 1e-6) p.span = Number(span.toFixed(8))
  const powered = arms.every((p) => wired(m, p.id)) && wired(m, d.id)
  if (d.through || d.sections?.some((s) => s.through)) p.through = true
  const auto = trackWire(h, a.at) && trackWire(t, b.at)
  if (a.wired !== undefined || b.wired !== undefined || powered !== auto) p.wired = powered
  return p
}

export function combineTurnout(m: Layout, d: Diagonal) {
  const p = compactTurnout(m, d)
  if (!p) throw Error('A switch needs one diagonal with just two end connections.')
  for (const { rail, x } of ends(m, p)) moveWireBreak(rail, intersection(rail, d).x, x)
  m.switches = m.switches.flatMap((s) => (s.id === p.id ? [p] : s.to === d.id ? [] : [s]))
  m.diagonals = m.diagonals!.filter((s) => s !== d)
  return p.id
}

// Convert the old list of complete routes once, retaining the original
// pitch, station coordinates and track identifiers in imported yards.
export function convertLadders(m: Layout) {
  type Legacy = Switch & { ladder?: string }
  const old = m.switches as Legacy[]
  const codes = new Set(old.map((p) => p.ladder).filter(Boolean))
  if (!codes.size) return
  m.switches = old.filter((p) => !p.ladder)
  for (const code of codes) {
    const paths = old.filter((p) => p.ladder === code)
    const span = (p: Switch) => Math.abs(get(m.tracks, p.to).y - get(m.tracks, p.from).y)
    const base = paths.reduce((a, b) => (span(a) > span(b) ? a : b))
    const t = get(m.tracks, base.from),
      sign = Math.sign(get(m.tracks, base.to).y - t.y),
      dir = base.dir
    const toe = tangent(3),
      end = dir * (span(base) * Math.hypot(3, 1) - toe)
    const d: Diagonal = {
      id: nextName(allParts(m), 'X'),
      heading: t.heading,
      station: t.station,
      origin: base.at + dir * toe,
      y: t.y,
      slope: 3 * dir * sign,
      start: Math.min(dir * toe, end),
      end: Math.max(dir * toe, end),
    }
    ;(m.diagonals ??= []).push(d)
    const rows = new Map<number, Rail>()
    const pairs = new Set<string>()
    const count = span(base) / spacing
    if (count < 2 || count > 5) throw Error('Invalid ladder ' + code + '.')
    for (const p of paths) {
      const pair = p.from + '/' + p.to
      if (pairs.has(pair)) throw Error('Invalid ladder ' + code + '.')
      pairs.add(pair)
      const h = get(m.tracks, p.from),
        k = get(m.tracks, p.to)
      if (p.dir !== dir || sign * (k.y - h.y) <= 0 || Math.abs(p.at - intersection(h, d).x + dir * toe) > 1e-6)
        throw Error('Invalid ladder ' + code + '.')
      for (const r of [h, k]) {
        const n = ((r.y - t.y) * sign) / spacing
        if (
          !Number.isInteger(n) ||
          n < 0 ||
          n > count ||
          r.station !== t.station ||
          heading(r) !== heading(t) ||
          (rows.has(n) && rows.get(n) !== r)
        )
          throw Error('Invalid ladder ' + code + '.')
        rows.set(n, r)
      }
    }
    if (rows.size !== 1 + count) throw Error('Invalid ladder ' + code + '.')
    const powered = (p: Switch) => p.wired ?? (get(m.tracks, p.from).wired && get(m.tracks, p.to).wired)
    d.wired = paths.some(powered)
    for (const [, r] of [...rows].sort(([a], [b]) => a - b)) {
      for (const side of [-dir, dir] as Side[]) {
        const list = paths.filter((p) => (side === dir ? p.from : p.to) === r.id)
        if (list.length) {
          const sw = addSlip(m, r, d, side)
          if (list.some((p) => p.wired !== undefined)) sw.wired = list.some(powered)
        }
      }
    }
  }
}

// The two arcs keep their own track IDs and electrification. The first
// installed arc names the one lever operating the entire double slip.
export const doubleSlip = (j: Junction) => j.through && j.arms.length === 2

// Each pair of blade tips has a lever on one side and a drive box on
// the other. On close tracks two of these can occupy the same gap.
// Separate both cross-rods, keeping the lever and box on their own rod.
function rodPosition(m: Layout, t: Rail, x: number, dir: Side) {
  for (const p of m.switches) {
    if (p.from === t.id) continue
    const r = get(m.tracks, p.from)
    if (heading(r) % 2 !== heading(t) % 2) continue
    const q = local(t, plan(r, p.at + p.dir * leverAlong))
    const gap = Math.abs(q.y - t.y)
    if (gap < 1 || gap > 2 * leverOffset + 0.9) continue
    const delta = dir * (q.x - x) - leverAlong
    if (Math.abs(delta) >= 1.9) continue
    // At an exact tie, station coordinates give the same order even
    // if one of the two rails was drawn in the opposite direction.
    const side = Math.abs(delta) < 1e-6 ? dir * (q.y - t.y) : delta
    return leverAlong - (Math.sign(side) * (1.9 - Math.abs(delta))) / 2
  }
  return leverAlong
}

export function leverSite(m: Layout, p: Switch, j: Junction) {
  if (j.through) {
    if (p !== j.arms[0]) return
    // Both single and double slips have one stand at the diamond.
    const centre = world(m, { rail: j.h.id, x: j.x })
    return {
      ...centre,
      yaw: centre.yaw - (j.side * j.theta) / 2,
      dir: 1,
      flip: -j.side,
      offset: slipLeverOffset,
      along: 0,
    }
  }
  const n = ends(m, p).find((a) => !a.stub)
  if (!n) return
  return {
    ...world(m, { rail: n.rail.id, x: n.x }),
    dir: n.dir,
    flip: j.side * p.dir,
    offset: leverOffset,
    along: n.rail === j.h ? rodPosition(m, j.h, n.x, n.dir) : leverAlong,
  }
}
export function pointSymbol(slip: boolean, diverging: boolean) {
  return diverging ? (slip ? 'X' : '━') : '┃'
}
export function slipLabel(m: Layout, p: Switch) {
  const d = m.diagonals?.find((d) => d.id === p.to)
  if (!d) return p.from + ' / ' + p.to
  const arrow = directionArrow(m, { rail: p.from, x: p.at }, -p.dir)
  return arrow + ' ' + p.from + ' / ' + p.to
}
export function connectionType(m: Layout, p: Switch, q = junctions(m).find((q) => q.arms.includes(p))) {
  if (q?.through) return q.arms.length === 2 ? 'Double slip' : 'Single slip'
  return ends(m, p).every((e) => e.stub) ? 'Fixed curve' : 'Turnout'
}
