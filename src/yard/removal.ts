import { detachRow } from './diagonal'
import { removeBlock } from './blocks'
import { allParts, joins, lineAt, openTip, type Layout } from './layout'

// Dry-run the complete edit. The inspector can list the actual consequences
// in every task before anything is changed in the draft or undo history.
export function removal(original: Layout, id: string) {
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
    !('at' in attached[0]) &&
    !attached[0].line &&
    !sites.size &&
    !signals.length &&
    !m.shunts?.some((p) => tracks.has(p.rail)) &&
    !gates.length &&
    !m.tasks.some((t) => [...t.stock, ...t.goals].some((p) => p.rail === id))
  ) {
    if (attached[0].from === id) track.start = track.end
    else track.end = track.start
    return { map: m, affected }
  }
  if (m.switches.some((p) => p.id === id) || m.diagonals?.some((d) => d.id === id)) {
    removeBlock(m, id)
    return { map: m, affected }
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
  m.tracks = m.tracks.filter((t) => t.start !== t.end || openTip(m, t))
  m.stations = m.stations?.filter((s) => s.id !== id)
  m.terrain = m.terrain?.filter((t) => t.id !== id)
  const stay = (p: { id: string; station?: string }) => p.id !== id && p.station !== id
  m.town = m.town?.filter(stay)
  m.fences = m.fences?.filter(stay)
  m.roads = m.roads.filter(stay)
  for (const task of m.tasks) {
    const removed = task.stock.filter((c) => tracks.has(c.rail)).map((c) => c.id)
    task.stock = task.stock.filter((c) => !removed.includes(c.id))
    task.goals = task.goals.filter((g) => !removed.includes(g.car))
    if (removed.length) affected.push(task.name + ' · Vehicles and goals · ' + removed.join(', '))
    for (const g of task.goals) {
      if (g.rail && tracks.has(g.rail)) {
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
  const remaining = new Set(allParts(m).map((p) => p.id))
  const dropped = allParts(original).filter(
    (p) => p.id !== id && !remaining.has(p.id) && !('start' in p && p.start === p.end),
  )
  if (dropped.length) affected.unshift('Layout · ' + dropped.map((p) => p.id).join(', '))
  return { map: m, affected }
}
