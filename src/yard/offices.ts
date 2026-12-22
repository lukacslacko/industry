import { Land } from './landform'
import {
  allParts,
  heading,
  local,
  nextName,
  plan,
  type Layout,
  type Point,
  type Rail,
  type Station,
} from './layout'
import { lotBox, lots, officeKinds, type OfficeKind, type TownPiece } from './lots'
import { lotIssue } from './town'

export type Office = { station: Station; lot: TownPiece; placed: boolean }
export const isOffice = (p: TownPiece) => officeKinds.some((k) => k === p.building)

// The first eligible lot at the station houses the office. Swap only the
// two lots to preserve the choice in existing yard files and station copies.
export function staffOffice(m: Layout, target: TownPiece) {
  const lots = m.town
  if (!lots?.includes(target) || !isOffice(target)) return
  const i = lots.findIndex((p) => p.station === target.station && isOffice(p))
  if (i < 0 || lots[i] === target) return
  lots[lots.indexOf(target)] = lots[i]
  lots[i] = target
}
const snap = (x: number) => Math.round(x / 3) * 3

// A manually placed station building is staffed in place. Otherwise reserve
// a free parcel each time the layout changes. No extra object or migration
// is needed in an old save, and extending a yard can never displace a track.
export function stationOffices(m: Layout): Office[] {
  const implicit = !m.stations?.length
  const first = m.tracks[0]
  if (implicit && !first) return []
  const stations = implicit
    ? ([
        { ...plan(first, (first.start + first.end) / 2), name: m.name, id: nextName(allParts(m), 'ST') },
      ] as Station[])
    : m.stations!
  const result: Office[] = []
  let land: Land | undefined
  for (const station of stations) {
    const here = (item: { station?: string }) => implicit || item.station === station.id
    const placed = m.town?.find((p) => here(p) && isOffice(p))
    if (placed) {
      result.push({ station, lot: placed, placed: true })
      continue
    }
    const rails = m.tracks.filter((t) => here(t) && t.end > t.start)
    const platforms = m.sites.filter((p) => p.kind === 'platform' && rails.some((t) => t.id === p.rail))
    const kind =
      station.office ??
      (platforms.length ? 'station' : rails.length >= 4 ? 'tower' : rails.length >= 3 ? 'station' : 'hut')
    land ??= new Land(m)
    const lot = findSite(land, station, rails, platforms, kind)
    land.hard.box(lotBox(lot))
    result.push({ station, lot, placed: false })
  }
  return result
}

function findSite(
  land: Land,
  st: Station,
  rails: Rail[],
  platforms: Layout['sites'],
  building: OfficeKind,
): TownPiece {
  function tryAt(p: Point, h: number) {
    const lot = { ...p, building, heading: h, variant: 0, station: st.id, id: st.id }
    if (!lotIssue(land, lot)) return lot
  }
  const face = (t: Rail, side: number) => (heading(t) + (side < 0 ? 2 : 0)) % 4
  const depth = lots[building].h / 2
  for (const p of platforms) {
    const t = rails.find((t) => t.id === p.rail)!
    const lot = tryAt(plan(t, p.x, t.y + p.side * (11 + depth)), face(t, p.side))
    if (lot) return lot
  }
  // Face the nearest running road, looking on both sides and past
  // platforms, crossings and neighbouring parcels.
  const rows = rails
    .map((t) => {
      const at = local(t, st)
      const x = snap(Math.max(t.start, Math.min(t.end, at.x)))
      return { t, x, distance: Math.hypot(x - at.x, t.y - at.y) }
    })
    .sort((a, b) => a.distance - b.distance)
  for (const distance of [Math.ceil((7 + depth) / 3) * 3, 21, 30, 42]) {
    for (const { t, x } of rows) {
      for (const dx of [0, 12, -12, 24, -24, 36, -36, 54, -54, 72, -72]) {
        if (x + dx < t.start - 1.5 || x + dx > t.end + 1.5) continue
        for (const side of [-1, 1]) {
          const lot = tryAt(plan(t, x + dx, t.y + side * distance), face(t, side))
          if (lot) return lot
        }
      }
    }
  }
  // Also cover empty stations, large bodies of water and very dense blocks.
  // Search in expanding rings, always within the same editable map.
  for (let r = 1; r <= 1600; r++) {
    for (let i = -r; i < r; i++)
      for (const [x, y, h] of [
        [i, -r, 2],
        [r, i, 3],
        [-i, r, 0],
        [-r, -i, 1],
      ]) {
        const lot = tryAt({ x: snap(st.x) + 33 * x, y: snap(st.y) + 33 * y }, h)
        if (lot) return lot
      }
  }
  throw Error('No clear site for the station building at ' + st.name + '.')
}
