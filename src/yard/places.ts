import { clamp } from '../track'
import {
  allParts,
  ends,
  get,
  lineBox,
  plan,
  powered,
  project,
  footprint,
  shedBox,
  type Box,
  type Layout,
  type Point,
  type Task,
} from './layout'
import { port } from './district'
import { riverPath } from './landform'
import { lotBox, skyline, type TownPiece } from './lots'
type Viewpoint = Point & { distance?: number; yaw?: number; pitch?: number; height?: number }
type Target = { name: string; view: Viewpoint }

// Start on the front of the lot. Try either side before lifting the camera
// above neighbouring buildings, including working sheds and platforms.
function lotView(m: Layout, p: TownPiece): Viewpoint {
  const b = lotBox(p)
  const h = skyline(p)
  const height = h * 0.47
  const distance = Math.max(10, Math.max(b.w, b.h) * 1.44, h * 1.78)
  const obstacles: (Box & { top: number })[] = []
  for (const q of m.town ?? []) {
    if (q === p || Math.hypot(q.x - p.x, q.y - p.y) > 1.8 * distance + 24) continue
    obstacles.push({ ...lotBox(q), top: skyline(q) })
  }
  for (const s of m.sites) {
    const top = { platform: 6, warehouse: 10, oil: 12, cable: 10, grain: 20, timber: 8 }[s.kind]
    obstacles.push({ ...footprint(m, s), top })
  }
  for (const g of m.gates ?? []) if (g.shed) obstacles.push({ ...shedBox(m, g), top: 7 })
  let best = Infinity,
    yaw = 0,
    pitch = 0
  for (const [i, angle] of [1.04, 2.1, 1.57, 0.51, 2.63, -0.54, 3.68].entries()) {
    const direction = angle - (Math.PI * p.heading) / 2
    const dx = Math.cos(direction),
      dy = -Math.sin(direction)
    let lift = 0.29
    for (const q of obstacles) {
      // Intersect a plan ray with the lot, then clear the near eave.
      const u = (q.x - p.x) / dx,
        v = (q.y - p.y) / dy
      const w = (q.w * 0.5) / Math.abs(dx),
        d = (q.h * 0.5) / Math.abs(dy)
      const near = Math.max(0, u - w, v - d)
      if (near >= 1.8 * distance || near > Math.min(u + w, v + d)) continue
      lift = Math.max(lift, Math.atan2(q.top + 1 - height, near))
    }
    const score = lift + i * 0.047
    if (score < best) {
      best = score
      yaw = direction
      pitch = Math.min(1.16, lift)
    }
    if (score === 0.29) break
  }
  return { x: p.x, y: p.y, distance, height, yaw, pitch }
}

export function partView(m: Layout, p: ReturnType<typeof allParts>[number]): Viewpoint {
  if ('building' in p) return lotView(m, p)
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
