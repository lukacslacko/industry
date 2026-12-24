import { entrance, onCrossing, stopGap } from '../levelCrossing'
import { get, intersections, plan, type Layout, type Box, type Side, type Road } from './layout'
import { lotBox, parked } from './lots'

type RoadSpan = {
  id: string
  roads: string[]
  along: boolean
  at: number
  start: number
  end: number
}
export type CrossingPoint = { id: string; rail: string; x: number; at: number; right: number }
export type Crossing = RoadSpan & {
  remote: boolean
  first: number
  last: number
  tracks: CrossingPoint[]
}
const axis = (r: Road) => r.y === r.y2
const roadSpan = (r: Road): RoadSpan => {
  const along = axis(r)
  const a = along ? r.x : r.y,
    b = along ? r.x2 : r.y2
  return { id: r.id, roads: [r.id], along, at: along ? r.y : r.x, start: Math.min(a, b), end: Math.max(a, b) }
}
// Joined street segments can be drawn separately and in either direction.
// Keep the original road IDs for editing and for saved cabinet selections.
export function crossingUnits(m: Layout): Crossing[] {
  const hits = intersections(m)
  if (!hits.length) return []
  const runs: RoadSpan[] = []
  for (const r of m.roads) {
    const row = roadSpan(r)
    for (let i = runs.length - 1; i >= 0; i--) {
      const prev = runs[i]
      if (
        prev.along !== row.along ||
        prev.at !== row.at ||
        prev.start > row.end + 1e-6 ||
        prev.end < row.start - 1e-6
      )
        continue
      row.start = Math.min(row.start, prev.start)
      row.end = Math.max(row.end, prev.end)
      row.roads.unshift(...prev.roads)
      runs.splice(i, 1)
    }
    runs.push(row)
  }
  return runs.flatMap((row) => {
    const over = hits.filter((p) => row.roads.includes(p.id))
    if (!over.length) return []
    const id = over[0].id
    const tracks: CrossingPoint[] = []
    for (const p of over) {
      if (tracks.some((t) => t.rail === p.rail)) continue
      const t = get(m.tracks, p.rail),
        q = plan(t, p.x),
        positive = plan(t, p.x, t.y - 1)
      const at = row.along ? q.x : q.y
      tracks.push({ ...p, id, at, right: (row.along ? positive.x : positive.y) - at })
    }
    tracks.sort((a, b) => a.at - b.at)
    // Joining another piece of street must never bypass a local cabinet.
    const remote = !m.roads.some((r) => r.remote === false && row.roads.includes(r.id))
    return [{ ...row, id, remote, tracks, first: tracks[0].at, last: tracks.at(-1)!.at }]
  })
}
export function outer(unit: Crossing, c: CrossingPoint, side: number) {
  return c.right * side > 0 ? c.at === unit.last : c.at === unit.first
}
export function crossingBox(c: Crossing): Box {
  const mid = (c.first + c.last) / 2,
    length = entrance(c, -1) - entrance(c, 1)
  return c.along ? { x: mid, y: c.at, w: length, h: 8 } : { x: c.at, y: mid, w: 8, h: length }
}
export const overlapsCrossing = (box: Box, span: Box) =>
  Math.abs(box.x - span.x) < (box.w + span.w) / 2 && Math.abs(box.y - span.y) < (box.h + span.h) / 2

export type Lane = {
  unit: Crossing
  dir: Side
  offset: number
  start: number
  finish: number
  type: number
  length: number
  speed: number
}
export type Motorist = { at: number; speed: number }
export function crossingLanes(map: Layout, units: Crossing[]): Lane[] {
  const parkedVehicles = (map.town ?? []).filter((p) => parked(p.building)).map(lotBox)
  const lanes: Lane[] = []
  for (const [i, unit] of units.entries())
    for (const dir of [-1, 1] as const) {
      const { along, first, last } = unit
      const offset = unit.at + (along ? 1 : -1) * dir * 1.89
      let low = unit.start,
        high = unit.end
      // A parked vehicle shortens the usable lane. Never spawn on top of
      // parked stock, or send a driver across without an empty exit.
      for (const box of parkedVehicles) {
        if (Math.abs((along ? box.y : box.x) - offset) > (along ? box.h : box.w) / 2 + 1.4) continue
        const centre = along ? box.x : box.y,
          half = (along ? box.w : box.h) / 2
        if (centre < first) low = Math.max(low, centre + half + 2)
        else high = Math.min(high, centre - half - 2)
      }
      const room = Math.min(first - low, high - last)
      const type = room > 25 ? (i + (dir === 1 ? 0 : 1)) % 3 : 2
      const length = [10.4, 6.4, 4.6][type]
      if (room < length + 9) continue
      const start = dir === 1 ? low + length / 2 : high - length / 2
      const finish = dir === 1 ? high - length / 2 : low + length / 2
      lanes.push({ unit, dir, offset, start, finish, type, length, speed: [6.75, 7.3, 8.2][type] })
    }
  return lanes
}
export const roadOccupied = (lanes: Lane[], cars: Motorist[], id: string) =>
  lanes.some((l, i) => l.unit.id === id && onCrossing(l.unit, cars[i].at, l.length, l.dir))
export function advanceRoad(lane: Lane, car: Motorist, held: boolean, dt: number) {
  const { dir, unit, length, speed } = lane
  const gap = held ? stopGap(unit, car.at, length, dir) : Infinity
  const target = Math.min(speed, Math.sqrt(4.4 * gap))
  car.speed = Math.min(target, car.speed + dt * 2.15)
  car.at += dir * Math.min(gap, car.speed * dt)
  if ((car.at - lane.finish) * dir > 0) {
    car.at = lane.start
    car.speed = speed
  }
}
