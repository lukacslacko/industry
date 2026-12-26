import { clamp } from '../track'
import { stationOffices } from './offices'
import {
  allParts,
  sites,
  angle,
  diagonal,
  ends,
  get,
  isTurn,
  junctions,
  lineBox,
  nearEnd,
  plan,
  powered,
  project,
  footprint,
  shedBox,
  shedFront,
  stationOf,
  turnSide,
  type Box,
  type Layout,
  type Point,
  type Task,
  type Unit,
} from './layout'
import { boundaryName, mainPosition, signalPost } from './signalling'
import { rowLabel } from './diagonal'
import { riverPath } from './landform'
import { lotBox, skyline, type TownPiece } from './lots'
type Viewpoint = Point & { distance?: number; yaw?: number; pitch?: number; height?: number }
type Target = { name: string; view: Viewpoint }

type Roof = Box & { top: number }

function buildings(m: Layout, focus: Point, radius: number, extra: TownPiece[] = []) {
  const obstacles: Roof[] = []
  for (const p of [...(m.town ?? []), ...extra]) {
    if (p === focus || Math.abs(p.x - focus.x) > radius + 24 || Math.abs(p.y - focus.y) > radius + 24) continue
    obstacles.push({ ...lotBox(p), top: skyline(p) })
  }
  for (const s of m.sites) {
    const top = { platform: 6, warehouse: 10, oil: 12, cable: 16, grain: 20, timber: 9,
      chemical: 17, port: 15, mill: 15, foundry: 20, mine: 17, furniture: 11,
      logging: 10, sawmill: 12, food: 12 }[s.kind]
    obstacles.push({ ...footprint(m, s), top })
  }
  for (const g of m.gates ?? []) if (g.shed) obstacles.push({ ...shedBox(m, g), top: 7 })
  return obstacles
}

// Distance to the near eave along a unit sight line on the plan.
function eave(p: Point, dx: number, dy: number, q: Roof) {
  const u = (q.x - p.x) / (dx || 1e-12),
    v = (q.y - p.y) / (dy || 1e-12)
  const w = (q.w * 0.5) / Math.abs(dx || 1e-12),
    h = (q.h * 0.5) / Math.abs(dy || 1e-12)
  const near = Math.max(0, u - w, v - h)
  return near <= Math.min(u + w, v + h) ? near : Infinity
}

// Choose a clear side only when opening the outside camera. Sampling
// the ends too keeps both passenger cars visible behind a long canopy.
// User orbit and zoom stay entirely manual while the train is moving.
export function trainAngle(
  m: Layout,
  extra: TownPiece[],
  centre: Point,
  axis: number,
  distance: number,
  half: number,
  preferred: number,
) {
  const roofs = buildings(m, centre, distance + half, extra)
  let best = { yaw: axis + preferred, pitch: 0.31 },
    score = Infinity
  const samples = [-half, -half / 2, 0, half / 2, half].map((d) => ({
    x: centre.x + d * Math.cos(axis),
    y: centre.y - d * Math.sin(axis),
  }))
  const angles = [preferred, -preferred, Math.PI - preferred, Math.PI + preferred, 0.52, -0.52, 2.62, -2.62]
  for (const [i, angle] of angles.entries()) {
    const yaw = axis + angle
    let pitch = 0.31
    for (const p of samples) {
      const vx = centre.x + Math.cos(yaw) * distance - p.x,
        vy = centre.y - Math.sin(yaw) * distance - p.y
      const length = Math.hypot(vx, vy)
      for (const q of roofs) {
        const near = eave(p, vx / length, vy / length, q)
        if (near >= length || near < 1e-6) continue
        const rise = ((q.top + 0.65 - 1.48) * length) / near
        pitch = Math.max(pitch, Math.atan2(rise + 1.48, distance))
      }
    }
    const cost = pitch + i * 0.045
    if (cost < score) {
      score = cost
      best = { yaw, pitch: Math.min(1.16, pitch) }
    }
    if (i === 0 && pitch === 0.31) break
  }
  return best
}

// Start on the front of the lot. Try either side before lifting the camera
// above neighbouring buildings, including working sheds and platforms.
function lotView(m: Layout, p: TownPiece): Viewpoint {
  const b = lotBox(p)
  const h = skyline(p)
  const cabin = p.building === 'hut' || p.building === 'tower'
  const height = h * (p.building === 'tower' ? 0.55 : 0.47)
  const distance = Math.max(10, Math.max(b.w, b.h) * 1.44, h * 1.78)
  const obstacles = buildings(m, p, 1.8 * distance)
  let best = Infinity,
    yaw = 0,
    pitch = 0
  const angles = cabin ? [1.89, 1.26, 1.57, 0.64, 2.52] : [1.04, 2.1, 1.57, 0.51, 2.63, -0.54, 3.68]
  const pitchMin = cabin ? 0.148 : p.building === 'station' ? 0.204 : 0.29
  for (const [i, angle] of angles.entries()) {
    const direction = angle - (Math.PI * p.heading) / 2
    const dx = Math.cos(direction),
      dy = -Math.sin(direction)
    let lift = pitchMin
    for (const q of obstacles) {
      const near = eave(p, dx, dy, q)
      if (near >= 1.8 * distance) continue
      lift = Math.max(lift, Math.atan2(q.top + 1 - height, near))
    }
    const score = lift + i * 0.047
    if (score < best) {
      best = score
      yaw = direction
      pitch = Math.min(1.16, lift)
    }
    if (score === pitchMin) break
  }
  return { x: p.x, y: p.y, distance, height, yaw, pitch }
}

export function partView(m: Layout, p: ReturnType<typeof allParts>[number]): Viewpoint {
  if ('building' in p) return lotView(m, p)
  if ('x2' in p) {
    const box = lineBox(p)
    if ('kind' in p && p.kind !== 'river') {
      // Start on the long side to show the full ridge or shoreline.
      const length = Math.max(box.w, box.h)
      const width = Math.min(box.w, box.h)
      return {
        ...box,
        yaw: (box.w > box.h ? -Math.PI / 2 : 0) - 0.18,
        pitch: p.kind === 'hill' ? 0.65 : 0.86,
        distance: clamp(length * 0.87 + width * 0.36, 48, 615),
      }
    }
    const centre = 'kind' in p && p.kind === 'river' ? riverPath(p) : []
    return {
      ...box,
      ...centre[Math.floor(centre.length / 2)],
      distance: clamp(Math.max(box.w, box.h) * 1.12, 38, 190),
      pitch: 0.57,
    }
  }
  if ('rail' in p) {
    if ('end' in p || 'facing' in p) {
      const tall = 'end' in p
      const post = signalPost(m, tall ? mainPosition(m, p) : p, tall ? p.end : p.facing || 1)
      return {
        x: post.z,
        y: -post.x,
        yaw: post.yaw - 0.31,
        height: tall ? 2.45 : 0.93,
        pitch: 0.135,
        distance: tall ? 16 : 9,
      }
    }
    const at = project(m, p)
    if ('side' in p && p.kind !== 'platform')
      return { ...footprint(m, p), yaw: at.yaw + p.side * 2.46, height: 4, pitch: 0.41, distance: 41 }
    return { ...at, yaw: at.yaw - 2.46, distance: 40 }
  }
  if ('start' in p) {
    const at = plan(p, (p.start + p.end) / 2)
    if (diagonal(p))
      return { ...at, distance: clamp(p.end - p.start + 32, 66, 535), yaw: -1.84 - angle(p), pitch: 0.66 }
    return { ...at, distance: 82 }
  }
  if ('from' in p) {
    const length = ends(m, p)[0].length
    if (isTurn(p)) {
      // Keep the blades and lever in frame even on a wide-radius branch.
      const rail = get(m.tracks, p.from)
      const at = plan(rail, p.at + p.dir * 11, rail.y + turnSide(m, p) * 2)
      const yaw = -angle(rail) + (p.dir < 0 ? 0 : Math.PI) - p.dir * turnSide(m, p) * 0.6
      return { ...at, yaw, pitch: 0.45, distance: 33 }
    }
    const at = project(m, { rail: p.id, x: length / 2 })
    if ('line' in p && p.line)
      return { ...at, distance: clamp(0.32 * length + 45, 75, 245), yaw: at.yaw - 2.27, pitch: 0.6 }
    if ('at' in p) return { ...at, yaw: at.yaw - 2.58, pitch: 0.51, distance: clamp(length + 22, 34, 81) }
    return { ...at, distance: 48 }
  }
  return { ...p, distance: 115 }
}

function vehicleView(m: Layout, task: Task, u: Unit, selected: boolean): Viewpoint {
  const rail = get(m.tracks, u.rail)
  const axis = angle(rail)
  const platform = m.sites.find((s) => s.kind === 'platform' && s.rail === u.rail && Math.abs(s.x - u.x) < 70)
  const side = platform?.side ?? -1
  if (!powered(u) || selected)
    return {
      ...plan(rail, u.x),
      pitch: 0.225,
      yaw: side * 2.38 - axis,
      distance: u.kind === 'passenger' ? 47 : 35,
    }

  // Look along the consist, from the opposite side to a platform canopy.
  // An isolated locomotive near a stop looks back into its own yard.
  const neighbour = task.stock
    .filter((c) => c !== u && c.rail === u.rail && Math.abs(c.x - u.x) < 40)
    .sort((a, b) => Math.abs(a.x - u.x) - Math.abs(b.x - u.x))[0]
  const dir = neighbour ? (neighbour.x > u.x ? 1 : -1) : nearEnd(rail, u.x)
  const shed = m.gates?.find((g) => g.shed && g.rail === u.rail && Math.abs(u.x - (g.x - g.shed * shedFront)) < 11)
  if (shed?.shed) {
    // See the shed, its approach and the first siding from above the roof.
    const span = Math.min(48, (rail.end - rail.start) * 0.47)
    return {
      ...plan(rail, u.x + span * shed.shed, rail.y + span * 0.22 * shed.shed),
      pitch: 0.46,
      yaw: (shed.shed === 1 ? -2.63 : 0.51) - axis,
      distance: 40 + span * 1.33,
    }
  }
  return {
    ...plan(rail, u.x + dir * 17, rail.y - side * 3.1),
    pitch: 0.225,
    yaw: side * (dir === 1 ? 2.927 : Math.PI - 2.927) - axis,
    distance: u.kind === 'passenger' ? 63 : 52,
  }
}

export function viewpoints(
  m: Layout,
  task: Task,
  focus: Point | Box,
  owner: string | undefined,
  part: string,
  selected: string,
  proposal: TownPiece[],
  preferCentre = false,
): Target[] {
  const targets: Target[] = []
  const offices = stationOffices(m)
  const selection = allParts(m).find((p) => p.id === part)
  if (selection)
    targets.push({
      name: 'Selection · ' + ('rail' in selection && 'end' in selection ? boundaryName(m, selection) : part),
      view: partView(m, offices.find((o) => o.station.id === selection.id)?.lot ?? selection),
    })
  if (proposal.length) {
    const distance = (p: Point) => Math.hypot(p.x - focus.x, p.y - focus.y)
    const nearest = proposal.reduce((a, b) => (distance(a) <= distance(b) ? a : b))
    targets.push({ name: 'Proposed street', view: { ...nearest, distance: 68, pitch: 0.6 } })
  }
  const vehicles = [...task.stock].sort((a, b) => Number(powered(b)) - Number(powered(a)))
  let local = false
  for (const u of vehicles) {
    const t = get(m.tracks, u.rail)
    const at = plan(t, u.x)
    const visible =
      !('w' in focus) || (Math.abs(at.x - focus.x) <= focus.w / 2 && Math.abs(at.y - focus.y) <= focus.h / 2)
    const target = {
      name: 'Vehicle · ' + u.id,
      view: vehicleView(m, task, u, u.id === selected),
    }
    if (
      selected === u.id ||
      (!selected && !part && !proposal.length && t.station === owner && powered(u) && visible && !local)
    ) {
      targets.unshift(target)
      local = true
    } else targets.push(target)
  }
  const distance = 'h' in focus ? clamp(focus.h, 27, 178) : 100
  const centre = { name: 'Plan centre', view: { ...focus, distance, pitch: 0.56 } }
  if (!part && !selected && !proposal.length && (!local || preferCentre)) targets.unshift(centre)
  else targets.push(centre)
  for (const s of m.stations ?? [])
    targets.push({ name: s.name + ' · ' + s.id, view: { ...s, distance: 115, pitch: 0.51 } })
  for (const o of offices) targets.push({ name: 'Station master · ' + o.station.name, view: lotView(m, o.lot) })
  for (const c of m.curves ?? [])
    if (c.line && c !== selection) {
      const name = (id: string) => stationOf(m, id)?.name ?? id
      targets.push({ name: 'Line · ' + c.id + ' · ' + name(c.from) + ' ↔ ' + name(c.to), view: partView(m, c) })
    }
  for (const site of m.sites) {
    if (site === selection) continue
    targets.push({ name: sites[site.kind] + ' · ' + site.id, view: partView(m, site) })
  }
  for (const p of m.switches)
    if (isTurn(p) && p !== selection)
      targets.push({ name: '90° switch · ' + p.id + ' · ' + p.from, view: partView(m, p) })
  const rows = junctions(m)
  for (const d of m.diagonals ?? []) {
    if (d !== selection) targets.push({ name: 'Diagonal · ' + d.id, view: partView(m, d) })
    // Both arms of a double slip share the same stand and viewpoint.
    for (const j of rows.filter((j) => j.d === d).sort((a, b) => a.s - b.s)) {
      const lever = j.arms[0]
      if (!lever || j.arms.some((p) => p === selection)) continue
      targets.push({ name: rowLabel(m, j) + ' · ' + lever.id + ' · ' + j.h.id, view: partView(m, lever) })
    }
  }
  for (const a of m.terrain ?? []) targets.push({ name: a.id + ' · ' + a.kind, view: partView(m, a) })
  for (const r of m.roads) targets.push({ name: 'Road · ' + r.id, view: partView(m, r) })

  return targets
}
