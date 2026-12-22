import { alignments } from './alignment'
import { bypass } from './bypass'
import {
  type Curve,
  type Port,
  lineAnchors,
  centreline,
  cutsBox,
  fromPort,
  toPort,
  lineCheck,
  samePort,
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

export function port(m: Layout, s: Port) {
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
  ;(m.stations ??= []).push({ id, name: 'Station ' + id.slice(2), numbering: 'building', ...p })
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
  return id
}
export function moveStation(m: Layout, s: Station, p: Point) {
  const dx = p.x - s.x,
    dy = p.y - s.y
  for (const t of m.tracks.filter((r) => r.station === s.id)) {
    const delta = rotate(-heading(t), dx, dy)
    if (t.wireBreaks) t.wireBreaks = t.wireBreaks.map((x) => x + delta.x)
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
  for (const c of m.curves ?? []) {
    if (!c.line || !c.alignment || !('via' in c.alignment)) continue
    if ([c.from, c.to].every((id) => get(m.tracks, id).station === s.id))
      for (const p of c.alignment.via ?? []) {
        p.x += dx
        p.y += dy
      }
  }
  s.x = p.x
  s.y = p.y
  refitLines(m, s.id)
}
// A signal marks a station boundary. In the network, every unconnected
// track end can become a boundary in the same click that lays a line.
// The temporary ID is for the editor only and is never saved as a signal.
export function freeEnds(m: Layout) {
  const result: MainSignal[] = []
  const joinsAt = joins(m)
    .filter((c) => !c.line)
    .flatMap((c) => ends(m, c))
  for (const t of m.tracks) {
    if (!t.station) continue
    for (const end of [-1, 1] as const) {
      const p = { rail: t.id, end }
      if (lineAt(m, p) || m.gates?.some((g) => g.rail === t.id && g.shed === -end)) continue
      if (joinsAt.some((e) => e.rail === t && (e.stub ? e.dir === end : Math.abs(e.x - boundary(t, end)) < 22)))
        continue
      result.push(m.signals?.find((s) => samePort(s, p)) ?? { ...p, id: '~' + t.id + (end > 0 ? '~b' : '~a') })
    }
  }
  return result
}

// Prefer the original straight, paired arcs or quarter turn where they
// fit. Otherwise try tangent curves around obstructions in either direction.
function* options(m: Layout, c: Curve) {
  const { a, b } = lineAnchors(m, c)
  const direct = geometry(m, c)
  if (!direct.reason) yield { c, length: direct.length }
  for (const { alignment, shape } of alignments(a, b)) yield { c: { ...c, alignment }, length: shape.length }
}
// Leave room for future lines at free ends, even before signals are placed.
// A busy station can still use the shortest route when space is tight.
function approaches(m: Layout, c: Curve) {
  const { a, b } = lineAnchors(m, c)
  // Allow for a future 130 m lead and a 50 m bend plus a 4 m margin.
  const lead = 130,
    width = 2 * (50 + 4)
  const reserve = freeEnds(m)
    .filter((s) => !samePort(fromPort(c), s) && !samePort(toPort(c), s))
    .map((s) => {
      const t = get(m.tracks, s.rail)
      const p = plan(t, boundary(t, s.end) + (s.end * lead) / 2)
      return { ...p, w: heading(t) % 2 ? width : lead + width, h: heading(t) % 2 ? lead + width : width }
    })
  return reserve.some((box) =>
    [a, b].some((p) => Math.abs(p.x - box.x) < box.w / 2 && Math.abs(p.y - box.y) < box.h / 2),
  )
    ? []
    : reserve
}
function selectRoute(m: Layout, c: Curve, check: ReturnType<typeof lineCheck>) {
  let blocked = ''
  const exits = approaches(m, c)
  let fallback: { c: Curve; length: number; reason: string } | undefined
  let attempts = 0
  for (const option of options(m, c)) {
    if (fallback && ++attempts > 25) break
    if (fallback && option.length > fallback.length * 1.65 + 60) continue
    const error = check(option.c)
    if (!error) {
      const current = { ...option, reason: '' }
      if (!exits.length) return current
      const path = centreline(geometry(m, option.c))
      const crossed = path.some(
        (p, i) =>
          i > 0 &&
          exits.some((box) => cutsBox({ id: '', x2: p.x, y2: p.y, x: path[i - 1].x, y: path[i - 1].y }, box, 0)),
      )
      if (!crossed) return current
      fallback ??= current
    }
    blocked ||= error
  }
  if (fallback) return fallback
  const previous = c.id ? m.curves?.find((p) => p.id === c.id) : undefined
  for (const alignment of bypass(m, c, previous)) {
    const candidate = { ...c, alignment }
    const shape = geometry(m, candidate)
    if (!shape.reason && !check(candidate)) return { c: candidate, length: shape.length, reason: '' }
  }
  return { c, length: 0, reason: blocked || 'Leave more room for the line.' }
}

// Preview and placement use exactly the same endpoint and clearance checks.
export function lineChoice(m: Layout, a: Port, b: Port, check?: ReturnType<typeof lineCheck>) {
  const [out, back] = a.end > b.end || (a.end === b.end && a.rail < b.rail) ? [a, b] : [b, a]
  const c: Curve = { id: '', from: out.rail, to: back.rail, line: true }
  if (out.end === -1) c.fromEnd = -1
  if (back.end === 1) c.toEnd = 1
  if (samePort(a, b)) return { c, length: 0, reason: 'Choose a second track end.' }
  if (lineAt(m, a) || lineAt(m, b))
    return { c, length: 0, reason: 'Each track end can serve one line. Choose a free end.' }
  if (![a, b].every((p) => get(m.tracks, p.rail).station))
    return { c, length: 0, reason: 'Choose two station track ends.' }
  return selectRoute(m, c, check ?? lineCheck(m))
}

// For a line change only the route being replaced is available. Preview
// and validation share that plan without disconnecting the live draft.
export function withoutLine(m: Layout, previous?: Curve): Layout {
  return previous ? { ...m, curves: m.curves?.filter((c) => c !== previous) } : m
}
export function linkStations(m: Layout, a: Port, b: Port, previous?: Curve) {
  if (previous && (!previous.line || lineAt(m, a) !== previous || !freeEnds(m).some((e) => samePort(e, b))))
    throw Error('Keep one end of the line and choose a free track end.')
  const { c, reason } = lineChoice(withoutLine(m, previous), a, b)
  if (reason) throw Error(reason)
  return install(m, a, b, c, previous)
}
function install(m: Layout, a: Port, b: Port, c: Curve, previous?: Curve) {
  for (const end of [a, b])
    if (!m.signals?.some((s) => samePort(s, end))) mainSignal(m, get(m.tracks, end.rail), end.end)
  if (previous) {
    c.id = previous.id
    if (previous.wired !== undefined) c.wired = previous.wired
    m.curves![m.curves!.indexOf(previous)] = c
  } else {
    c.id = nextName(allParts(m), 'L')
    ;(m.curves ??= []).push(c)
  }
  return c.id
}

export type LineChange = { map: Layout; moved: Curve; link: Curve }
// Only invoked on a blocked click. Keep the existing layout intact and
// offer a change to one line, keeping its original endpoints and wiring.
// Yield between attempts so the editor can pan, cancel or pick another end.
export function* reroutes(
  m: Layout,
  a: Port,
  b: Port,
  previous?: Curve,
  reason = '',
): Generator<LineChange | undefined> {
  const base = withoutLine(m, previous)
  const free = freeEnds(base)
  if (samePort(a, b) || ![a, b].every((p) => free.some((q) => samePort(p, q)))) return
  const priority = (p: Curve) =>
    Number(reason.includes(p.id + '.')) * 2 + Number([a.rail, b.rail].some((t) => p.from === t || p.to === t))
  const lines =
    base.curves
      ?.filter((c) => c.line)
      .reverse()
      .sort((a, b) => priority(b) - priority(a))
      .slice(0, 4) ?? []
  function offer(moved: Curve, link: Curve) {
    const map = {
      ...m,
      signals: m.signals?.slice(),
      curves: m.curves!.map((c) => (c.id === moved.id ? moved : c)),
    }
    install(map, a, b, link, previous)
    return structuredClone({ map, link, moved })
  }
  // Lay the new connection first, then see if the old one fits around it.
  for (const old of lines) {
    const spare = withoutLine(base, old)
    const next = lineChoice(spare, a, b)
    if (!next.reason) {
      spare.curves!.push(next.c)
      const move = selectRoute(spare, { ...old, alignment: undefined }, lineCheck(spare))
      if (!move.reason) {
        yield offer(move.c, next.c)
        return
      }
    }
    yield
  }
  // Or keep the other line on a different tangent, then fit the new one.
  for (const old of lines) {
    const check = lineCheck(base, old)
    let remaining = 8
    for (const { c } of options(base, { ...old, alignment: undefined })) {
      if (check(c) || JSON.stringify(c.alignment) === JSON.stringify(old.alignment)) continue
      const trial = { ...base, curves: base.curves!.map((q) => (q === old ? c : q)) }
      const next = lineChoice(trial, a, b)
      if (!next.reason) {
        yield offer(c, next.c)
        return
      }
      yield
      if (--remaining === 0) break
    }
  }
}

function refitLines(m: Layout, station: string) {
  const tracks = new Set(m.tracks.filter((t) => t.station === station).map((t) => t.id))
  for (const c of m.curves ?? []) {
    if (!c.line || (!tracks.has(c.from) && !tracks.has(c.to))) continue
    const check = lineCheck(m, c)
    if (!geometry(m, c).reason && !check(c)) continue
    const fresh = selectRoute(m, { ...c, alignment: undefined }, check)
    if (!fresh.reason) c.alignment = fresh.c.alignment
  }
}

// A different clear path between the same two ends. Keep the line,
// signals and both stations intact when putting a loop on the other side.
export function alternative(m: Layout, c: Curve) {
  const check = lineCheck(m, c)
  const current = geometry(m, c)
  const at = current.at(current.length / 2)
  const { a, b } = lineAnchors(m, c)
  const side = (x: number, y: number) => (x - a.x) * (b.y - a.y) - (y - a.y) * (b.x - a.x)
  let fallback: Curve | undefined
  for (const option of options(m, { ...c, alignment: undefined })) {
    const shape = geometry(m, option.c)
    const q = shape.at(shape.length / 2)
    if (Math.hypot(q.z - at.z, q.x - at.x) < 10 || check(option.c)) continue
    if (side(q.z, -q.x) * side(at.z, -at.x) <= 0) return option.c
    fallback ??= option.c
  }
  return fallback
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
