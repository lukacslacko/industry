import { diagonal, heading, joins, junctions, runningRails, type Layout, type Rail, type Side } from './layout'

const back = (dir: Side) => -dir as Side

// Two tracks drawn in opposite directions still have the same physical
// gauge. Reverse chainage across a whole connected group, keeping all
// objects and line ends in their exact world positions.
export function align(m: Layout, t: Rail, h: number, anchor?: Rail) {
  if (heading(t) === h) return
  const group = new Set([t.id])
  let previous = 0
  while (previous < group.size) {
    previous = group.size
    for (const j of joins(m))
      if (!j.line && (group.has(j.from) || group.has(j.to))) {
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
  for (const c of m.curves ?? []) {
    if (c.line) {
      if (group.has(c.from)) c.fromEnd = back(c.fromEnd ?? 1)
      if (group.has(c.to)) c.toEnd = back(c.toEnd ?? -1)
    } else if (group.has(c.from)) [c.from, c.to] = [c.to, c.from]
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
