import { leverAlong, leverOffset } from '../gauge'
import {
  directionArrow,
  world,
  type Junction,
  allParts,
  get,
  heading,
  intersection,
  junctions,
  nextName,
  slipSlope,
  spacing,
  tangent,
  ends,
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
  m.switches.push(p)
  return p
}

export function extendDiagonal(m: Layout, d: Diagonal, dir: Side, arm: Arm, length: number) {
  const pitch = Math.hypot(d.slope, 1) * spacing
  const n = Math.round((dir > 0 ? d.end : d.start) / pitch) + dir
  const y = d.y + n * spacing * Math.sign(d.slope)
  const x = d.origin + n * spacing * Math.abs(d.slope)
  const toe = tangent(d.slope)
  const back = x - dir * (arm === 'out' ? -toe : length + toe),
    front = x + dir * (arm === 'in' ? -toe : length + toe)
  const start = Math.min(back, front),
    end = Math.max(back, front)
  let t = m.tracks.find(
    (r) =>
      r.station === d.station &&
      heading(r) === heading(d) &&
      Math.abs(r.y - y) < 1e-6 &&
      r.start <= end &&
      r.end >= start,
  )
  if (!t) {
    t = { id: nextName(allParts(m), 'T'), y, start, end, heading: d.heading, station: d.station }
    m.tracks.push(t)
  } else if (t.start > x - toe || t.end < x + toe) throw Error('Extend ' + t.id + ' past the crossing first.')
  // Start with a bent end. Extending again turns the previous bend into
  // a turnout, without moving that row or renumbering its existing lever.
  if (dir > 0) d.end = n * pitch - toe
  else d.start = n * pitch + toe
  for (const p of m.switches.filter((p) => p.to === d.id)) {
    const q = intersection(get(m.tracks, p.from), d)
    p.at = q.x - p.dir * q.toe
  }
  const arms = []
  if (arm !== 'in' && arm !== 'throughIn') arms.push(addSlip(m, t, d, -dir as Side))
  if (arm === 'in' || arm === 'throughIn') arms.push(addSlip(m, t, d, dir))
  return arms
}

export function layLadder(m: Layout, from: Rail, at: number, dir: Side, side: Side, arms: Arm[], length: number) {
  if (!arms.length || !['out', 'through'].includes(arms.at(-1)!))
    throw Error('End with an exit or a through track.')
  const slope = slipSlope * side * dir,
    toe = tangent(slope)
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
export function laySlip(m: Layout, h: Rail, x: number, dir: Side, side: Side, arms: Arm[], length: number) {
  const at = junctions(m).find((j) => j.h === h && Math.abs(x - j.x) < j.toe + 5)
  if (!at) {
    const group = layLadder(m, h, x, dir, side, arms, length)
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
  if (extend) group.push(...extendDiagonal(m, d, to, arms[0] === 'through' ? 'through' : 'out', length))
  const p = addSlip(m, h, d, to)
  group.push(p)
  return { group, focus: p.id, line: extend ? d : undefined }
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

export function leverSite(m: Layout, p: Switch, j: Junction) {
  if (doubleSlip(j)) {
    if (p !== j.arms[0]) return
    // Centre the stand on the common perpendicular, clear of both curves.
    const centre = world(m, { rail: j.h.id, x: j.x })
    return {
      ...centre,
      yaw: centre.yaw - (j.side * j.theta) / 2,
      dir: 1,
      flip: -j.side,
      offset: 4.5,
      along: 0,
    }
  }
  const n = ends(m, p).find((a) => !a.stub && (!j.through || a.rail === j.h))
  if (!n) return
  return {
    ...world(m, { rail: n.rail.id, x: n.x }),
    dir: n.dir,
    flip: j.side * p.dir,
    offset: j.through ? 5 : leverOffset,
    along: leverAlong,
  }
}
export function slipLabel(m: Layout, p: Switch) {
  const d = m.diagonals?.find((d) => d.id === p.to)
  if (!d) return p.from + ' / ' + p.to
  const arrow = directionArrow(m, { rail: p.from, x: p.at }, -p.dir)
  return arrow + ' ' + p.from + ' / ' + p.to
}
export function connectionType(m: Layout, p: Switch) {
  const q = junctions(m).find((q) => q.arms.includes(p))
  if (q?.through) return q.arms.length === 2 ? 'Double slip' : 'Single slip'
  return ends(m, p).every((e) => e.stub) ? 'Fixed curve' : 'Turnout'
}
