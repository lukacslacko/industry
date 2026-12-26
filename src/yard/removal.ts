import { cutDiagonal, detachRow } from './diagonal'
import { openEnds, lineChoice } from './district'
import { removeBlock } from './blocks'
import { trimEnd } from './trackEnds'
import {
  allParts,
  boundary,
  ends,
  fromPort,
  get,
  isTurn,
  joins,
  lineAt,
  problems,
  pruneTips,
  samePort,
  siteLength,
  size,
  toPort,
  type Curve,
  type Layout,
  type Side,
} from './layout'

// Retract a boundary carried around a bend back to the remaining track.
// Refit a connected line if possible. Any lost link is listed before the
// edit is applied, and the signal at the other station stays in place.
function restoreBoundary(original: Layout, m: Layout, bend: Curve) {
  const a = fromPort(bend),
    b = toPort(bend)
  for (const [lost, next] of [
    [a, b],
    [b, a],
  ]) {
    if (m.tracks.some((t) => t.id === lost.rail) || !openEnds(m).some((p) => samePort(p, next))) continue
    const signal = original.signals?.find((s) => s.rail === lost.rail && s.end === -lost.end)
    if (!signal || m.signals?.some((s) => samePort(s, next))) continue
    ;(m.signals ??= []).push({ ...signal, ...next })
    const line = lineAt(original, signal)
    if (!line) continue
    const other = samePort(fromPort(line), signal) ? toPort(line) : fromPort(line)
    if (!m.signals?.some((s) => samePort(s, other))) continue
    const route = lineChoice(m, next, other)
    if (!route.reason) (m.curves ??= []).push({ ...route.c, id: line.id, wired: line.wired, shunting: line.shunting })
  }
}

// Dry-run the complete edit. The inspector can list the actual consequences
// in every task before anything is changed in the draft or undo history.
export function removal(original: Layout, id: string, section?: number) {
  const m = structuredClone(original)
  const affected: string[] = []
  const station = m.stations?.some((s) => s.id === id)
  const tracks = new Set(m.tracks.filter((t) => t.id === id || (station && t.station === id)).map((t) => t.id))
  const track = m.tracks.find((t) => t.id === id)
  const attached = joins(m).filter((j) => tracks.has(j.from) || tracks.has(j.to))
  const sites = new Set(m.sites.filter((s) => s.id === id || tracks.has(s.rail)).map((s) => s.id))
  const signals = (m.signals ?? []).filter((s) => s.id === id || tracks.has(s.rail))
  const lines = signals.map((s) => lineAt(m, s))
  const gates = m.gates?.filter((g) => tracks.has(g.rail)) ?? []
  // Deleting just the exit straight of a curve leaves its tangent port.
  if (
    track &&
    track.end > track.start &&
    attached.length === 1 &&
    (!('at' in attached[0]) || (isTurn(attached[0]) && attached[0].to === id)) &&
    !attached[0].line &&
    !sites.size &&
    !lines.some(Boolean) &&
    !m.shunts?.some((p) => tracks.has(p.rail)) &&
    !gates.length &&
    !m.tasks.some((t) => [...t.stock, ...t.goals].some((p) => p.rail === id))
  ) {
    const tip = ends(m, attached[0]).find((e) => e.rail === track)!
    track.start = track.end = tip.x
    return { map: m, affected }
  }
  if (m.switches.some((p) => p.id === id) || m.diagonals?.some((d) => d.id === id)) {
    let focus = ''
    if (section !== undefined) focus = cutDiagonal(m, get(m.diagonals!, id), section)
    else removeBlock(m, id)
    const lost = [
      ...(original.signals ?? []).filter((s) => !m.signals?.some((q) => q.id === s.id)),
      ...(original.curves ?? []).filter((c) => c.line && !m.curves?.some((q) => q.id === c.id)),
    ]
    if (lost.length) affected.push('Layout · ' + lost.map((p) => p.id).join(', '))
    return { map: m, affected, focus }
  }
  for (const p of [...m.switches]) {
    if (!m.switches.includes(p) || !attached.includes(p)) continue
    const run = m.diagonals?.find((d) => d.id === p.to && d.automatic)
    if (run && track) detachRow(m, run, track)
    else removeBlock(m, p.id)
  }
  m.curves = m.curves?.filter((c) => c.id !== id && !attached.includes(c) && !lines.includes(c))
  m.gates = m.gates?.filter((g) => g.id !== id && !tracks.has(g.rail))
  m.shunts = m.shunts?.filter((p) => p.id !== id && !tracks.has(p.rail))
  m.signals = m.signals?.filter((s) => !signals.includes(s))
  m.sites = m.sites.filter((s) => !sites.has(s.id))
  m.tracks = m.tracks.filter((t) => !tracks.has(t.id))
  pruneTips(m)
  const bend = original.curves?.find((c) => c.id === id && !c.line)
  if (bend) restoreBoundary(original, m, bend)
  m.stations = m.stations?.filter((s) => s.id !== id)
  m.terrain = m.terrain?.filter((t) => t.id !== id)
  const stay = (p: { id: string; station?: string }) => p.id !== id && p.station !== id
  m.town = m.town?.filter(stay)
  m.fences = m.fences?.filter(stay)
  m.roads = m.roads.filter(stay)
  cleanTasks(m, sites, affected, (rail) => tracks.has(rail))
  const remaining = new Set(allParts(m).map((p) => p.id))
  const dropped = allParts(original).filter(
    (p) => p.id !== id && !remaining.has(p.id) && !('start' in p && p.start === p.end),
  )
  if (dropped.length) affected.unshift('Layout · ' + dropped.map((p) => p.id).join(', '))
  return { map: m, affected }
}

// Preview the same consequences as a whole-track deletion, limited to
// objects that would overhang the new buffer or lose their track.
export function shortenTrack(original: Layout, id: string, dir: Side, x: number) {
  const m = structuredClone(original)
  const t = get(m.tracks, id)
  trimEnd(m, t, dir, x)
  const edge = boundary(t, dir)
  const lost = (rail: string, at: number | undefined, half: number) =>
    rail === id && at !== undefined && (at - edge) * dir + half > 1e-6
  const sites = new Set(m.sites.filter((s) => lost(s.rail, s.x, siteLength(s) / 2)).map((s) => s.id))
  m.sites = m.sites.filter((s) => !sites.has(s.id))
  m.gates = m.gates?.filter((g) => g.shed || !lost(g.rail, g.x, 4))
  m.shunts = m.shunts?.filter((s) => !lost(s.rail, s.x, 4))
  const remaining = new Set(allParts(m).map((p) => p.id))
  const dropped = [
    ...original.sites,
    ...(original.gates ?? []),
    ...(original.shunts ?? []),
    ...(original.signals ?? []),
  ].filter((p) => !remaining.has(p.id))
  const affected = dropped.length ? ['Layout · ' + dropped.map((p) => p.id).join(', ')] : []
  cleanTasks(m, sites, affected, lost)
  // Removing the last engine can legitimately leave an unfinished task.
  // The shortened track must still fit the rest of the layout.
  if (affected.length) {
    const empty = { name: '', stock: [], goals: [] }
    const before = new Set(problems(original, empty))
    const conflict = problems(m, empty).find((p) => !before.has(p))
    if (conflict) throw Error(conflict)
  }
  return { map: m, affected }
}

function cleanTasks(
  m: Layout,
  sites: Set<string>,
  affected: string[],
  lost: (rail: string, x: number | undefined, half: number) => boolean,
) {
  for (const task of m.tasks) {
    const removed = task.stock.filter((c) => lost(c.rail, c.x, size(c) / 2)).map((c) => c.id)
    task.stock = task.stock.filter((c) => !removed.includes(c.id))
    task.goals = task.goals.filter((g) => !removed.includes(g.car))
    if (removed.length) affected.push(task.name + ' · Vehicles and goals · ' + removed.join(', '))
    for (const c of task.stock) {
      const t = c.timetable
      if (!t || !t.calls.some(a => sites.has(a.site))) continue
      const lost = t.calls.filter(a => sites.has(a.site)).map(a => a.site)
      affected.push(task.name + ' · ' + c.id + ' · Timetable calls at ' + lost.join(', '))
      t.calls = t.calls.filter(a => !sites.has(a.site))
    }
    for (const g of task.goals) {
      if (g.rail && lost(g.rail, g.x, size(get(task.stock, g.car)) / 2)) {
        affected.push(task.name + ' · ' + g.car + ' · Destination ' + g.rail)
        delete g.rail
        delete g.x
      }
      if (g.work.some((op) => sites.has(op.site))) {
        affected.push(
          task.name +
            ' · ' +
            g.car +
            ' · Work at ' +
            g.work
              .filter((op) => sites.has(op.site))
              .map((op) => op.site)
              .join(', '),
        )
        g.work = g.work.filter((op) => !sites.has(op.site))
      }
    }
  }
}
