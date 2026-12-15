import { Vector3 } from 'three'
import { railGreen, roadZ, type Sim } from './sim'
import type { Player } from './player'

// Plan once per destination, then walk the result. The same collision
// checks apply to keyboard movement, returning to a step and changing sides.
export function footpath(person: Player, s: Sim, from: Vector3, to: Vector3) {
  if ((from.z - roadZ) * (to.z - roadZ) < 0 && !railGreen(s)) return null
  const sample = new Vector3()
  // Preserve clearance even when a diagonal clips a buffer corner between
  // two samples. The walk itself tests the exact footprint every tick.
  const margin = 0.045
  const clear = (a: Vector3, b: Vector3) => {
    const steps = Math.ceil(a.distanceTo(b) / 0.08)
    for (let i = 1; i <= steps; i++)
      if (!person.walkable(sample.lerpVectors(a, b, i / steps), s, margin)) return false
    return true
  }
  if (!person.walkable(to, s)) return null
  if (clear(from, to)) return [to]
  const cell = 0.42
  type Node = { p: Vector3; key: number; distance: number; score: number; prev?: Node }
  const start: Node = { p: from, key: 0, distance: 0, score: 0 }
  // Eight neighbours. The priority queue favours a direct walk over
  // exploring the whole yard whenever a corner blocks the sightline.
  const open = [start],
    best = new Map([[0, 0]])
  const dirs = [-1, 0, 1].flatMap((x) =>
    [-1, 0, 1].filter((z) => z || x).map((z) => ({ x, z, cost: Math.hypot(x, z) * cell })),
  )
  while (open.length && best.size < 14000) {
    let next = 0
    for (let i = 1; i < open.length; i++) if (open[i].score < open[next].score) next = i
    const node = open[next]
    open[next] = open[open.length - 1]
    open.pop()
    if (node.distance !== best.get(node.key)) continue
    if (node.p.distanceTo(to) < cell * 1.5 && clear(node.p, to)) {
      const path = [to]
      for (let at = node; at.prev; at = at.prev) {
        if (!clear(at.prev.p, path[0])) path.unshift(at.p)
      }
      return path
    }
    for (const d of dirs) {
      const key = node.key + d.x + 1024 * d.z
      const distance = node.distance + d.cost
      if ((best.get(key) ?? Infinity) <= distance + 1e-6) continue
      const p = node.p.clone()
      p.x += d.x * cell
      p.z += d.z * cell
      if (!person.walkable(p, s, margin) || !clear(node.p, p)) continue
      best.set(key, distance)
      open.push({ p, key, distance, score: distance + 1.14 * p.distanceTo(to), prev: node })
    }
  }
  return null
}
