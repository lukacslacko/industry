import {
  allParts,
  boundary,
  ends,
  geometry,
  get,
  heading,
  joins,
  lineAt,
  nextName,
  plan,
  rotate,
  runningRails,
  trackGrid,
  type Layout,
  type MainSignal,
  type Point,
  type Rail,
  type Side,
  type Station,
} from './layout'

// Adopt a legacy plan before opening it in the editor. Its original
// coordinates and shift identity are preserved.
export function groupYard(m: Layout) {
  if (m.stations?.length) return
  const ends = m.tracks.flatMap((r) => [plan(r, r.start), plan(r, r.end)])
  if (!ends.length) ends.push(...m.roads, ...(m.town ?? []), ...(m.fences ?? []))
  if (!ends.length) return
  const centre = (k: keyof Point) =>
    Math.round((Math.min(...ends.map((p) => p[k])) + Math.max(...ends.map((p) => p[k]))) / 2)
  const id = nextName(allParts(m), 'ST')
  m.stations = [{ id, name: m.name, x: centre('x'), y: centre('y') }]
  for (const a of [...runningRails(m), ...m.roads, ...(m.fences ?? []), ...(m.town ?? [])]) a.station = id
}

export function port(m: Layout, s: MainSignal) {
  const r = get(m.tracks, s.rail)
  return plan(r, boundary(r, s.end))
}
export function mainSignal(m: Layout, t: Rail, end: Side) {
  if (
    joins(m).some((c) => ends(m, c).some((e) => e.rail === t && e.stub && e.dir === end)) ||
    m.signals?.some((s) => s.rail === t.id && s.end === end) ||
    m.gates?.some((g) => g.rail === t.id && g.shed === -end)
  )
    throw Error('Choose a free end without a signal or shed.')
  groupYard(m)
  const id = nextName(allParts(m), 'S')
  ;(m.signals ??= []).push({ id, rail: t.id, end })
  return id
}

// The centre, the two ends and all intermediate 9 m rows share the grid.
export const stationHalf = 27 * trackGrid
export function placeStation(m: Layout, p: Point, h = 0) {
  groupYard(m)
  const id = nextName(allParts(m), 'ST')
  ;(m.stations ??= []).push({ id, name: 'Station ' + id.slice(2), ...p })
  const { x, y } = rotate(-h, p.x, p.y)
  const t = {
    id: nextName(allParts(m), 'T'),
    heading: h,
    start: x - stationHalf,
    end: x + stationHalf,
    y,
    station: id,
  }
  m.tracks.push(t)
  mainSignal(m, t, -1)
  mainSignal(m, t, 1)
  return id
}
export function moveStation(m: Layout, s: Station, p: Point) {
  const dx = p.x - s.x,
    dy = p.y - s.y
  for (const t of m.tracks.filter((r) => r.station === s.id)) {
    const delta = rotate(-heading(t), dx, dy)
    t.start += delta.x
    t.end += delta.x
    t.y += delta.y
    for (const a of [
      ...m.sites,
      ...(m.gates ?? []),
      ...(m.shunts ?? []),
      ...m.tasks.flatMap((t) => [...t.stock, ...t.goals]),
    ])
      if (a.rail === t.id && a.x !== undefined) a.x += delta.x
    for (const sw of m.switches) if (sw.from === t.id) sw.at += delta.x
  }
  for (const t of m.diagonals?.filter((t) => t.station === s.id) ?? []) {
    const delta = rotate(-heading(t), dx, dy)
    t.origin += delta.x
    t.y += delta.y
  }
  for (const r of [...m.roads, ...(m.fences ?? [])])
    if (r.station === s.id) {
      r.x += dx
      r.x2 += dx
      r.y += dy
      r.y2 += dy
    }
  for (const a of m.town ?? [])
    if (a.station === s.id) {
      a.x += dx
      a.y += dy
    }
  s.x = p.x
  s.y = p.y
}
// Preview and placement share the same end checks and alignment.
export function lineChoice(m: Layout, a: MainSignal, b: MainSignal) {
  const [out, back] = a.end === 1 ? [a, b] : [b, a]
  const c = { id: '', from: out.rail, to: back.rail, line: true as const }
  if (a.end === b.end || get(m.tracks, a.rail).station === get(m.tracks, b.rail).station)
    return { c, length: 0, reason: 'Connect a + end to a − end at another station.' }
  if (lineAt(m, a) || lineAt(m, b))
    return { c, length: 0, reason: 'Each main signal can serve one line. Choose a free end.' }
  const { reason, length } = geometry(m, c)
  return { c, length, reason }
}
export function linkStations(m: Layout, a: MainSignal, b: MainSignal) {
  const { c, reason } = lineChoice(m, a, b)
  if (reason) throw Error(reason)
  c.id = nextName(allParts(m), 'L')
  ;(m.curves ??= []).push(c)
  return c.id
}

// Bring across only the permanent way and equipment. A copied yard cannot
// silently add a second engine or change the current service's objectives.
export function copyStation(m: Layout, source: Layout, station: string, at: Point) {
  groupYard(m)
  const src = structuredClone(source)
  const base = get(src.stations ?? [], station)
  const id = nextName(allParts(m), 'ST')
  const s = { ...base, id }
  ;(m.stations ??= []).push(s)
  const used = new Set(allParts(m).map((v) => v.id))
  const counters = new Map<string, number>()
  const unique = (old: string, prefix: string) => {
    let candidate = old
    if (used.has(candidate)) {
      let i = counters.get(prefix) ?? 1
      while (used.has(prefix + i)) i++
      counters.set(prefix, i + 1)
      candidate = prefix + i
    }
    used.add(candidate)
    return candidate
  }
  const names = new Map<string, string>()
  for (const t of src.tracks.filter((t) => t.station === station)) {
    const rail = unique(t.id, 'T')
    names.set(t.id, rail)
    m.tracks.push({ ...t, id: rail, station: id })
  }
  if (!names.size) throw Error('Choose a station with tracks.')
  for (const d of src.diagonals?.filter((r) => r.station === station) ?? []) {
    const key = unique(d.id, 'X')
    names.set(d.id, key)
    ;(m.diagonals ??= []).push({ ...d, id: key, station: id })
  }
  for (const p of src.switches)
    if (names.has(p.from) && names.has(p.to))
      m.switches.push({ ...p, id: unique(p.id, 'P'), from: names.get(p.from)!, to: names.get(p.to)! })
  for (const c of src.curves ?? [])
    if (!c.line && names.has(c.from) && names.has(c.to))
      (m.curves ??= []).push({ ...c, id: unique(c.id, 'C'), from: names.get(c.from)!, to: names.get(c.to)! })
  for (const a of src.sites)
    if (names.has(a.rail)) m.sites.push({ ...a, id: unique(a.id, 'I'), rail: names.get(a.rail)! })
  for (const a of src.gates ?? [])
    if (names.has(a.rail)) (m.gates ??= []).push({ ...a, id: unique(a.id, 'K'), rail: names.get(a.rail)! })
  for (const a of src.shunts ?? [])
    if (names.has(a.rail)) (m.shunts ??= []).push({ ...a, id: unique(a.id, 'H'), rail: names.get(a.rail)! })
  for (const a of src.signals ?? [])
    if (names.has(a.rail)) (m.signals ??= []).push({ ...a, id: unique(a.id, 'S'), rail: names.get(a.rail)! })
  for (const a of src.roads) if (a.station === station) m.roads.push({ ...a, id: unique(a.id, 'R'), station: id })
  for (const a of src.fences ?? [])
    if (a.station === station) (m.fences ??= []).push({ ...a, id: unique(a.id, 'F'), station: id })
  for (const a of src.town ?? [])
    if (a.station === station) (m.town ??= []).push({ ...a, id: unique(a.id, 'Bld'), station: id })
  moveStation(m, s, at)
  return id
}

// A station view is a projection for drawing and hit testing. Keep references
// to the originals so drags update the network and IDs remain global.
export function stationView(m: Layout, owner?: string): Layout {
  if (!owner) return m
  const here = (part: { station?: string }) => part.station === owner
  const ids = new Set(
    runningRails(m)
      .filter(here)
      .map((r) => r.id),
  )
  const attached = (part: { rail: string }) => ids.has(part.rail)
  const internal = (part: { from: string; to: string }) => ids.has(part.from) && ids.has(part.to)
  return {
    ...m,
    stations: m.stations?.filter((s) => s.id === owner),
    tracks: m.tracks.filter(here),
    diagonals: m.diagonals?.filter(here),
    roads: m.roads.filter(here),
    town: m.town?.filter(here),
    fences: m.fences?.filter(here),
    gates: m.gates?.filter(attached),
    sites: m.sites.filter(attached),
    signals: m.signals?.filter(attached),
    shunts: m.shunts?.filter(attached),
    switches: m.switches.filter(internal),
    curves: m.curves?.filter((c) => !c.line && internal(c)),
    tasks: m.tasks.map((t) => ({ ...t, stock: t.stock.filter(attached) })),
  }
}

// Export a reusable, self-contained station. Network services and geography
// stay with the district. Rebase the copy without moving the open yard.
export function stationFile(m: Layout, owner: string): Layout {
  const view = structuredClone(stationView(m, owner))
  const station = get(view.stations!, owner)
  view.name = station.name
  view.tasks = [{ name: 'Open shift', stock: [], goals: [] }]
  delete view.terrain
  moveStation(view, station, { x: 0, y: 0 })
  return view
}
