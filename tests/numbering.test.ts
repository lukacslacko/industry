import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { drawStraight } from '../src/yard/blocks'
import { drawDiagonal } from '../src/yard/diagonal'
import { placeStation, stationFile, copyStation } from '../src/yard/district'
import { diagram } from '../src/yard/drawing'
import { output, readLayout, saveId } from '../src/yard/files'
import { blank, get, plan, rotate, problems, type Layout } from '../src/yard/layout'
import { listedTracks, numberTracks, renameParts } from '../src/yard/numbering'
import { stationOffices } from '../src/yard/offices'
import { receivingRoads, lineArrival } from '../src/yard/reception'
import { Shift } from '../src/yard/shift'
import { setTrackWire, trackSections } from '../src/yard/trackWires'

const ids = (m: Layout) => listedTracks(m).map((t) => t.id)
const roundTrip = (m: Layout) => readLayout(output(m))

test('the nearest parallel gets the first number on either side of a station, in any orientation', () => {
  for (const h of [0, 1, 2, 3])
    for (const side of [1, -1]) {
      const m = blank()
      const station = placeStation(m, { x: 0, y: 0 }, h)
      assert.equal(m.stations![0].numbering, 'building')
      const at = (x: number, y: number) => rotate(h, x, y)
      // The short row is inserted last and ends well before the office.
      drawStraight(m, at(-81, 18), at(81, 18), station)
      drawStraight(m, at(81, 9), at(39, 9), station)
      drawStraight(m, at(-81, 27), at(81, 27), station)
      const building = at(0, side === 1 ? -12 : 39)
      const rows = [m.tracks[0], m.tracks[2], m.tracks[1], m.tracks[3]]
      if (side < 0) rows.reverse()
      numberTracks(m, station, building)
      assert.deepEqual(
        rows.map((t) => t.id),
        ['T1', 'T2', 'T3', 'T4'],
      )
      assert.deepEqual(ids(roundTrip(m)), ['T1', 'T2', 'T3', 'T4'])
      assert.equal(numberTracks(m, station, building).size, 0)
    }
})

test('inserting a siding swaps track numbers, keeping the slip, its wire break and every reference in place', () => {
  const m = blank()
  const st = placeStation(m, { x: 0, y: 0 })
  const [first] = m.tracks
  Object.assign(first, { start: -135, end: 144, wired: true })
  const row = (y: number, x = -135) => drawStraight(m, { x, y }, { x: 144, y }, st)
  const long = get(m.tracks, row(18))
  long.wired = true
  drawDiagonal(m, plan(first, -90), plan(long, 0), st)
  const short = get(m.tracks, row(9, -45))
  short.wired = short.through = true
  const last = get(m.tracks, row(27))
  drawDiagonal(m, plan(long, 0), plan(last, 45), st)
  setTrackWire(m, long, 0, false)
  assert.deepEqual([short.id, long.id], ['T3', 'T2'])
  const lever = trackSections(m, long)[0].label
  const office = stationOffices(m)[0]
  assert.ok(office.lot.y < 0)
  m.gates = [{ id: 'G', rail: long.id, x: 78 }]
  m.signals = [{ id: 'S', rail: short.id, end: 1 }]
  m.shunts = [{ id: 'H', rail: long.id, x: -90, facing: 0 }]
  m.sites.push({ id: 'Store', rail: short.id, kind: 'warehouse', x: 112, side: 1 })
  m.tasks[0].stock.push({ id: 'T2', kind: 'box', loaded: false, rail: short.id, x: 33 })
  m.tasks[0].goals.push({ car: 'T2', rail: long.id, x: 100, work: [{ site: 'Store', action: 'load' }] })
  m.tasks.push(structuredClone(m.tasks[0]))
  const changed = numberTracks(m, st, office.lot)
  assert.equal(changed.get('T2'), 'T3')
  assert.equal(changed.get('T3'), 'T2')
  const after = roundTrip(m)
  assert.deepEqual(ids(after), ['T1', 'T2', 'T3', 'T4'])
  assert.deepEqual(get(after.tracks, 'T3').wireBreaks, [0])
  assert.equal(get(after.tracks, 'T2').through, true)
  assert.equal(trackSections(after, get(after.tracks, 'T3'))[0].label, lever)
  assert.equal(after.switches.filter((p) => p.from === 'T3').length, 2)
  assert.equal(after.signals![0].rail, 'T2')
  assert.equal(after.shunts![0].rail, 'T3')
  assert.equal(after.gates![0].rail, 'T3')
  assert.equal(after.sites[0].rail, 'T2')
  for (const task of after.tasks) {
    assert.equal(task.stock[0].rail, 'T2')
    assert.equal(task.goals[0].rail, 'T3')
    assert.equal(task.goals[0].car, 'T2')
    assert.equal(task.goals[0].work[0].site, 'Store')
  }
  const svg = diagram(after, after.tasks[0])
  const labels = [...svg.matchAll(/data-piece="T\d+" ><g transform="translate\(([^ ]+) ([^)]*)\)"/g)]
  assert.equal(labels.length, 4)
  assert.equal(new Set(labels.map((tag) => tag[1])).size, 1)
  assert.ok(Number(labels[0][1]) > first.end)
})

test('numbering skips other stations, custom names and reserved IDs, with open tips last', () => {
  const m = blank()
  const a = placeStation(m, { x: -600, y: 0 })
  const b = placeStation(m, { x: 0, y: 0 })
  m.roads.push({ id: 'T3', station: a, x: -605, y: -45, x2: -590, y2: -45 })
  drawDiagonal(m, { x: -45, y: 0 }, { x: 0, y: 9 }, b)
  const tip = m.tracks.find((t) => t.start === t.end)!
  assert.equal(tip.id, 'T4')
  drawStraight(m, { x: -81, y: 18 }, { x: 81, y: 18 }, b)
  m.tracks.push({ id: 'Goods', start: -54, end: 81, y: 27, station: b })
  const old = stationFile(m, a)
  numberTracks(m, b, { x: 0, y: -15 })
  assert.equal(get(m.tracks, 'T4').y, 18)
  assert.equal(tip.id, 'T5')
  assert.equal(get(m.tracks, 'Goods').y, 27)
  assert.deepEqual(stationFile(m, a), old)
  const file = stationFile(m, b)
  assert.equal(file.stations![0].numbering, 'building')
  const copy = copyStation(m, file, b, { x: 600, y: 0 })
  const after = roundTrip(m)
  assert.equal(get(after.stations!, copy).numbering, 'building')
  assert.equal(get(after.tracks, 'T1').station, a)
})

test('the desk and the network line follow a complete reversal of numbers without moving the freight', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const t = get(m.tracks, 'T2')
  const st = get(m.stations!, t.station!)
  assert.equal(st.numbering, undefined)
  const old = saveId(m, 0)
  st.numbering = 'building'
  assert.equal(saveId(m, 0), old)
  setTrackWire(m, t, 0, false)
  const crew = m.tasks[0].stock.map((c) => [c.id, get(m.tracks, c.rail), c.x])
  numberTracks(m, st.id, { x: 0, y: 55 })
  assert.equal(t.id, 'T3')
  assert.deepEqual(
    m.tasks[0].stock.map((c) => [c.id, get(m.tracks, c.rail), c.x]),
    crew,
  )
  assert.equal(get(m.signals!, 'S2').rail, 'T4')
  assert.ok(m.curves!.some((c) => c.line && (c.from === 'T4' || c.to === 'T4')))
  const after = roundTrip(m)
  for (const task of after.tasks) assert.deepEqual(problems(after, task), [])
  const g = new Shift(after, after.tasks[0])
  const roads = receivingRoads(g, get(after.signals!, 'S2'))
  assert.deepEqual(
    roads.map((r) => r.track.id),
    ['T1', 'T2', 'T3', 'T4'],
  )
  assert.match(roads[3].issue, /occupied.*M1/)
  assert.match(lineArrival(g, 'S2', 'T3'), /Set for T3/)
  assert.deepEqual(roads[2].changes, ['P1', 'P2'])
})

test('a remote perpendicular track cannot claim T1 by projecting through the station', () => {
  const m = blank()
  const station = placeStation(m, { x: 0, y: 0 })
  m.tracks.push({ id: 'T7', start: 300, end: 400, y: 0, heading: 1, station })
  numberTracks(m, station, { x: 0, y: -12 })
  assert.equal(m.tracks[0].id, 'T1')
  renameParts(m, new Map([['T2', 'Depot']]))
  numberTracks(m, station, { x: 0, y: -12 })
  assert.equal(m.tracks[1].id, 'Depot')
  Object.assign(m.stations![0], { numbering: 'bad' })
  assert.throws(() => roundTrip(m), /numbering/)
})
