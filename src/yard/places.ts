import { clamp } from '../track'
import { allParts, ends, get, lineBox, plan, powered, project, type Layout, type Point, type Task } from './layout'
import { port } from './district'
import { riverPath } from './landform'
import { type TownPiece } from './lots'
type Viewpoint = Point & { distance?: number; yaw?: number; pitch?: number; height?: number }
type Target = { name: string; view: Viewpoint }

export function partView(m: Layout, p: ReturnType<typeof allParts>[number]): Viewpoint {
  if ('building' in p) return { ...p, distance: 36, height: 3, yaw: 1.04 - (Math.PI * p.heading) / 2 }
  if ('x2' in p) {
    const box = lineBox(p)
    const centre = 'kind' in p && p.kind === 'river' ? riverPath(p) : []
    return {
      ...box,
      ...centre[Math.floor(centre.length / 2)],
      distance: clamp(Math.max(box.w, box.h) * 1.12, 38, 190),
      pitch: 'kind' in p && p.kind === 'hill' ? 0.26 : 0.57,
    }
  }
  if ('rail' in p) {
    if ('end' in p) return { ...port(m, p), distance: 31 }
    const at = project(m, p)
    return { ...at, yaw: at.yaw - 2.46, distance: 40 }
  }
  if ('start' in p) return { ...plan(p, (p.start + p.end) / 2), distance: 82 }
  if ('from' in p) return { ...project(m, { rail: p.id, x: ends(m, p)[0].length / 2 }), distance: 48 }
  return { ...p, distance: 115 }
}

export function viewpoints(
  m: Layout,
  task: Task,
  focus: Point,
  owner: string | undefined,
  part: string,
  selected: string,
  proposal: TownPiece[],
  preferCentre = false,
): Target[] {
  const targets: Target[] = []
  const selection = allParts(m).find((p) => p.id === part)
  if (selection) targets.push({ name: 'Selection · ' + part, view: partView(m, selection) })
  if (proposal.length)
    targets.push({ name: 'Proposed street', view: { ...proposal[0], distance: 68, pitch: 0.6 } })
  const vehicles = [...task.stock].sort((a, b) => Number(powered(b)) - Number(powered(a)))
  let local = false
  for (const u of vehicles) {
    const t = get(m.tracks, u.rail)
    const lead = powered(u) && u.id !== selected
    const target = {
      name: 'Vehicle · ' + u.id,
      view: {
        ...plan(t, u.x + (lead ? 17 : 0), t.y + (lead ? 3.1 : 0)),
        pitch: 0.225,
        yaw: (lead ? -2.927 : -2.38) - ((t.heading ?? 0) * Math.PI) / 2,
        distance: lead ? 52 : 35,
      },
    }
    if (
      selected === u.id ||
      (!selected && !part && !proposal.length && t.station === owner && powered(u) && !local)
    ) {
      targets.unshift(target)
      local = true
    } else targets.push(target)
  }
  const centre = { name: 'Plan centre', view: { ...focus, distance: 100, pitch: 0.56 } }
  if (!part && !selected && !proposal.length && (!local || preferCentre)) targets.unshift(centre)
  else targets.push(centre)
  for (const s of m.stations ?? [])
    targets.push({ name: s.name + ' · ' + s.id, view: { ...s, distance: 115, pitch: 0.51 } })
  for (const a of m.terrain ?? []) targets.push({ name: a.id + ' · ' + a.kind, view: partView(m, a) })
  for (const r of m.roads) targets.push({ name: 'Road · ' + r.id, view: partView(m, r) })

  return targets
}
