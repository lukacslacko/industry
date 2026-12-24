import { listedTracks } from './numbering'
import { stationView } from './district'
import { get, lineAt, parkingSections, stationOf, type MainSignal, type Rail, type Side } from './layout'
import { Network } from './network'
import { mainPosition, signalName, type Aspect } from './signalling'
import type { Shift } from './shift'

export type Reception = { track: Rail; aspect: Aspect; changes: string[]; issue: string }

// Search within the receiving station only. Work on a copy of the
// current alignment, asking the same directional pathfinder used by
// the flagman for one change at a time. Check the resulting route on
// the actual network, with the same train, signals and occupancy.
export function receivingRoads(g: Shift, entry: MainSignal): Reception[] {
  const m = g.map,
    station = stationOf(m, entry.rail)
  if (!station || !lineAt(m, entry)) return []
  const local = stationView(m, station.id)
  const net = new Network(local)
  const at = mainPosition(m, entry),
    dir = -entry.end as Side
  const choices: Reception[] = []
  const current = g.reception(entry)
  for (const track of listedTracks(local)) {
    if (track.end <= track.start) continue
    if (current.track === track.id && current.available > 0 && !current.blockedPoint) {
      choices.push({ track, aspect: current, changes: [], issue: current.reason })
      continue
    }
    let best: Reception | undefined
    for (const [a, b] of parkingSections(local, track)) {
      const target = { rail: track.id, x: (a + b) / 2 }
      let points = [...g.s.points]
      const touched = new Set<string>()
      for (;;) {
        const step = net.nextChange(at, target, dir, points)
        if (!step || touched.has(step.id) || !net.levers.some((p) => p.id === step.id)) break
        touched.add(step.id)
        points = step.diverging ? [...points, step.id] : points.filter((id) => id !== step.id)
      }
      if (!touched.size) continue
      let aspect = g.reception(entry, points)
      if (aspect.track !== track.id || aspect.blockedPoint) continue
      // Do not move points beyond the first stop signal or far bar, even
      // if the sample parking location was beyond that signal.
      let changes = [...touched]
      if (aspect.clear) {
        changes = changes.filter((id) => aspect.locks.some((l) => l.id === id))
        if (changes.length !== touched.size) {
          points = g.s.points
            .filter((id) => !changes.includes(id))
            .concat(changes.filter((id) => !g.s.points.includes(id)))
          aspect = g.reception(entry, points)
          if (aspect.track !== track.id) continue
        }
      }
      const issue = changes.map((id) => g.pointIssue(id)).find(Boolean) || aspect.reason
      if (
        !best ||
        (best.issue && !issue) ||
        (Boolean(best.issue) === Boolean(issue) && changes.length < best.changes.length)
      )
        best = { track, aspect, changes, issue }
    }
    if (best) choices.push(best)
  }
  return choices
}

export function lineArrival(g: Shift, entryId: string, trackId: string) {
  const signal = get(g.map.signals ?? [], entryId)
  const route = receivingRoads(g, signal).find((o) => o.track.id === trackId)
  if (!route) return 'No direct route to ' + trackId + '.'
  if (route.issue) return route.issue
  return g.throwPoints(route.changes) || signalName(entryId, 'Entry') + ' · Set for ' + trackId
}
