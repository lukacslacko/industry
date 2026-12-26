import { fitTrackWire } from './trackWires'
import {
  diagonal,
  wireRuns,
  ends,
  geometry,
  heading,
  isTurn,
  fromPort,
  toPort,
  nextName,
  allParts,
  joins,
  junctions,
  runningRails,
  type Layout,
  type Rail,
  type Side,
} from './layout'

const back = (dir: Side) => -dir as Side

// Two tracks drawn in opposite directions still have the same physical
// gauge. All arms at a switch must agree on chainage. Curves and lines
// accept either end so reversal stops there, preserving other sidings.
export function align(m: Layout, t: Rail, h: number, anchor?: Rail) {
  if (heading(t) === h) return
  const group = new Set([t.id])
  let previous = 0
  while (previous < group.size) {
    previous = group.size
    for (const j of m.switches)
      if (!isTurn(j) && (group.has(j.from) || group.has(j.to))) {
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
      if (r.wireBreaks) {
        if (r.wireBreaks.length % 2) r.wired = !r.wired
        r.wireBreaks = r.wireBreaks.map((x) => -x).reverse()
      }
      ;[r.start, r.end] = [-r.end, -r.start]
      if (diagonal(r)) {
        r.origin = -r.origin
        if (r.sections) r.sections = r.sections.map((s) => ({ ...s, start: -s.end, end: -s.start })).reverse()
      }
    }
  for (const p of m.switches) {
    if (group.has(p.from)) {
      p.at = -p.at
      p.dir = back(p.dir)
    }
    if (isTurn(p) && group.has(p.to)) p.turnEnd = back(p.turnEnd)
  }
  for (const c of m.curves ?? []) {
    if (group.has(c.from)) c.fromEnd = back(c.fromEnd ?? 1)
    if (group.has(c.to)) c.toEnd = back(c.toEnd ?? -1)
  }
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

// Join collinear rails once their headings agree. Keep the outside ends
// and transfer all attached items before discarding redundant records.
export function joinRails(m: Layout, keep: Rail, matches: Rail[], lo = keep.start, hi = keep.end) {
  lo = Math.min(lo, ...matches.map((t) => t.start))
  hi = Math.max(hi, ...matches.map((t) => t.end))
  const joined = matches.filter((t) => t !== keep)
  for (const t of matches) {
    const bound = joins(m)
      .filter((p) => p.from === t.id || p.to === t.id)
      .flatMap((p) =>
        ends(m, p)
          .filter((e) => e.rail === t && e.stub)
          .map((e) => ({ p, e })),
      )
    for (const { p, e } of bound) {
      if (e.dir === 1 ? hi <= e.x : lo >= e.x) continue
      if ('at' in p && !isTurn(p)) continue
      if (isTurn(p) || p.line || !geometry(m, p).quarter || t.start === t.end)
        throw Error('A curve uses this end of ' + t.id + '.')
      // Drawing straight on through the start of an existing bend makes
      // exactly the same switch as starting a new turn on a straight.
      const exit = p.from === t.id ? toPort(p) : fromPort(p)
      m.curves = m.curves!.filter((c) => c !== p)
      m.switches.push({
        id: nextName(allParts(m), 'P'),
        from: t.id,
        to: exit.rail,
        dir: e.dir,
        at: e.x,
        turnEnd: exit.end,
        wired: p.wired,
      })
    }
    if (joined.length && m.signals)
      m.signals = m.signals.filter((s) => s.rail !== t.id || (s.end === 1 ? hi === t.end : lo === t.start))
    for (const g of m.gates ?? [])
      if (g.rail === t.id && g.shed && (g.shed === 1 ? lo < t.start : hi > t.end))
        throw Error(g.id + ' uses this end of ' + t.id + '.')
  }
  const runs = joined.length ? matches.filter((t) => t.start < t.end).flatMap(wireRuns) : []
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
    keep.through ||= t.through
    m.tracks.splice(m.tracks.indexOf(t), 1)
  }
  if (runs.length && runs.some((r) => r.wired)) fitTrackWire(m, keep, runs)
}
