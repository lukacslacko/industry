import { allParts, heading, joins, local, plan, type Layout, type Point, type Rail } from './layout'

// Track IDs are unique across the network. A simultaneous rename keeps
// the two sides of a swap distinct, including in tasks at other stations.
export function renameParts(m: Layout, names: Map<string, string>) {
  if (!names.size) return
  const rename = (id: string) => names.get(id) ?? id
  for (const part of allParts(m)) part.id = rename(part.id)
  for (const p of joins(m)) {
    p.from = rename(p.from)
    p.to = rename(p.to)
  }
  for (const a of [...m.sites, ...(m.gates ?? []), ...(m.signals ?? []), ...(m.shunts ?? [])])
    a.rail = rename(a.rail)
  for (const t of m.tasks) {
    for (const c of t.stock) {
      c.rail = rename(c.rail)
      for (const call of c.timetable?.calls ?? []) call.site = rename(call.site)
    }
    for (const g of t.goals) {
      if (g.rail) g.rail = rename(g.rail)
      for (const a of g.work) a.site = rename(a.site)
    }
  }
}

export const numbered = (id: string) => /^T[1-9]\d*$/.test(id)

function row(t: Rail, building: Point) {
  const pos = local(t, building)
  const across = Math.abs(pos.y - t.y)
  const along = Math.max(0, t.start - pos.x, pos.x - t.end)
  const distance = Math.hypot(across, along)
  return {
    t,
    across,
    along,
    distance,
    axis: heading(t) % 2,
    tip: Number(t.start === t.end),
    ...plan(t, (t.start + t.end) / 2),
  }
}

export function numberTracks(m: Layout, station: string, building: Point) {
  const rows = m.tracks.filter((t) => t.station === station).map((t) => row(t, building))
  // Use the nearest real rail to establish the station's orientation.
  // Sort parallel rows by lateral offset, even short sidings. Compare
  // a perpendicular branch by distance to the actual rail.
  const nearest = rows.filter((r) => !r.tip).sort((a, b) => a.distance - b.distance)[0]
  const order = rows
    .filter((r) => numbered(r.t.id))
    .map((r) => ({
      ...r,
      rank: r.axis === nearest?.axis ? r.across : r.distance,
    }))
    .sort((a, b) => a.tip - b.tip || a.rank - b.rank || a.along - b.along || a.y - b.y || a.x - b.x)
  const reserved = new Set(allParts(m).map((p) => p.id))
  for (const { t } of order) reserved.delete(t.id)
  const names = new Map<string, string>()
  let next = 1
  for (const { t } of order) {
    while (reserved.has('T' + next)) next++
    const id = 'T' + next++
    if (t.id !== id) names.set(t.id, id)
  }
  renameParts(m, names)
  return names
}

// Keep the editor, destination menus and desk in number order without
// changing the order used to build the railway or find the office site.
export function listedTracks(m: Layout) {
  const groups = new Map<string, Rail[]>()
  for (const s of m.stations ?? []) if (s.numbering === 'building') groups.set(s.id, [])
  if (!groups.size) return m.tracks
  const group = (t: Rail) => (t.station && numbered(t.id) ? groups.get(t.station) : undefined)
  for (const t of m.tracks) group(t)?.push(t)
  for (const rows of groups.values()) rows.sort((a, b) => Number(b.id.slice(1)) - Number(a.id.slice(1)))
  return m.tracks.map((t) => group(t)?.pop() ?? t)
}
