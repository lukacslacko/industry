import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  stationFile,
  stationView,
  copyStation,
  mainSignal,
  placeStation,
  port,
  linkStations,
} from '../src/yard/district'
import { readLayout, output, openNetwork, saveId } from '../src/yard/files'
import { drawStraight } from '../src/yard/blocks'
import { blank, connectCurve, designCurve, geometry, problems } from '../src/yard/layout'
import { diagram, linePath } from '../src/yard/drawing'
import { LineTool } from '../src/yard/lineTool'
import { matches, places } from '../src/yard/find'

const valley = () => readLayout(readFileSync('yards/district.json', 'utf8'))

test('Find resolves IDs, station names, town pieces and vehicles in different tasks', () => {
  const map = readLayout(readFileSync('yards/riverside.json', 'utf8'))
  const index = places(map, 1)
  assert.equal(matches(index, 'Bld2')[0].id, 'Bld2')
  assert.equal(matches(index, 'Bld2')[0].group, 'town')
  assert.equal(matches(index, 'chimney terminal')[0].owner, 'ST2')
  assert.equal(matches(index, 'S2')[0].owner, 'ST2')
  for (const name of ['K2', 'B2', 'E2']) assert.ok(matches(index, name).some((m) => m.id === 'S2'))
  assert.equal(matches(index, 'oil terminal')[0].group, 'station')
  assert.equal(matches(index, 'street R1')[0].id, 'R1')
  assert.equal(matches(index, 'river1')[0].group, 'terrain')
  assert.equal(matches(index, 'L1')[0].group, 'network')
  assert.deepEqual(
    matches(index, 'D07').map((p) => p.task),
    [1, 0, 2],
  )
  assert.equal(matches(index, 'warehouse boxcar')[0].task, 2)
  assert.equal(matches(places(valley(), 0), 'gomori')[0].group, 'station')
  assert.equal(matches(index, 'no matching object').length, 0)
})

test('station plan contains only local equipment and stock, preserving network references', () => {
  const map = valley()
  const west = stationView(map, 'ST1')
  const east = stationView(map, 'ST2')
  assert.equal(west.tracks[0], map.tracks[0])
  assert.equal(east.tasks[0].stock.length, 0)
  assert.equal(west.tasks[0].stock.length, 3)
  assert.equal(west.tasks[0].goals[0].work[0].site, 'C1')
  const svg = diagram(west, west.tasks[0], '', '', undefined, false, map)
  assert.match(svg, /data-piece="S1"/)
  assert.match(svg, /pointer-events="none" data-line-context="L1"/)
  assert.match(svg, />K1</)
  assert.match(svg, />B1</)
  assert.match(svg, />E1</)
  assert.match(svg, />TH</)
  assert.doesNotMatch(svg, /data-piece="(S2|L1|C1|B1)"/)
  assert.ok(!designCurve(map, map.tracks[0], 1, { x: 500, y: -36 }, 0).existing)
})

test('the network marks only signalled ends and only free K markers can start or receive a line', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x: 390, y: 120 })
  const network = () => diagram(m, m.tasks[0], '', '', undefined, true)
  assert.doesNotMatch(network(), /data-signal=/)
  const a = mainSignal(m, m.tracks[0], 1)
  const b = mainSignal(m, m.tracks[1], -1)
  const c = mainSignal(m, m.tracks[1], 1)
  assert.equal((network().match(/data-free="true"/g) ?? []).length, 3)
  const connections = new LineTool(m, a)
  assert.equal(connections.nearest({ x: -81, y: 0 }, 0.2), undefined)
  assert.equal(connections.nearest({ x: 81, y: 6 }, 1, 'T2'), undefined)
  assert.equal(connections.nearest({ x: 81, y: 0 }, 1, 'T1')?.id, a)
  assert.match(connections.controls(), /K1 · T1/)
  linkStations(m, m.signals![0], m.signals![1])
  const html = network()
  assert.match(html, /data-signal="K1" data-free="false"/)
  assert.match(html, /data-signal="K2" data-free="false"/)
  assert.match(html, /data-signal="K3" data-free="true"/)
  const tool = new LineTool(m, b)
  assert.deepEqual(
    tool.ends.map((s) => s.id),
    [c],
  )
  assert.equal(tool.nearest(port(m, m.signals![1]), 1, b), undefined)
  assert.equal((tool.handles(1).match(/data-endpoint=/g) ?? []).length, 1)
  const local = stationView(m, 'ST1')
  const svg = diagram(local, local.tasks[0], '', '', undefined, false, m)
  assert.ok(svg.includes(linePath(geometry(m, m.curves![0]))))
  assert.match(svg, /L1 · Station 2/)
  assert.doesNotMatch(svg, /data-piece="L1"|data-piece="T2"/)
})

test('a station loop has one read-only route with TH and E at both ends', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  for (const side of [-1, 1] as const) mainSignal(m, m.tracks[0], side)
  linkStations(m, m.signals![0], m.signals![1])
  const local = stationView(m, 'ST1')
  const svg = diagram(local, local.tasks[0], '', '', undefined, false, m)
  assert.equal((svg.match(/data-line-context=/g) ?? []).length, 1)
  assert.equal((svg.match(/data-th=/g) ?? []).length, 2)
  assert.match(svg, />E1</)
  assert.match(svg, />E2</)
  assert.doesNotMatch(svg, /data-piece="L1"/)
})
test('station export rebases a copy and imports without external lines or task dependencies', () => {
  const map = valley()
  const before = output(map)
  const east = readLayout(output(stationFile(map, 'ST2')))
  assert.equal(output(map), before)
  assert.equal(east.tracks[0].start, -100)
  assert.equal(east.tracks[0].y, 0)
  assert.equal(east.tasks[0].goals.length, 0)
  assert.equal(east.curves?.length, 0)
  assert.equal(east.terrain, undefined)
  const id = copyStation(map, east, 'ST2', { x: -500, y: 20 })
  const copy = stationView(readLayout(output(map)), id)
  assert.equal(copy.signals?.length, 1)
  assert.equal(copy.sites.length, 2)
  assert.equal(copy.tracks[0].start, -600)
})

test('older stand-alone drafts become one editable station and keep their shift with terrain', () => {
  const draft = readLayout(readFileSync('yards/sajo.json', 'utf8'))
  draft.terrain = [{ id: 'Hill', kind: 'hill', x: -400, y: -800, x2: 0, y2: -390 }]
  const key = saveId(draft, 0)
  const records = new Map([[key, 'progress']])
  const m = openNetwork(draft, {
    getItem: (id) => records.get(id) ?? null,
    setItem: (id, v) => {
      records.set(id, v)
    },
  })
  assert.equal(m.stations?.length, 1)
  assert.ok([...m.tracks, ...m.roads, ...(m.town ?? [])].every((t) => t.station === m.stations![0].id))
  assert.equal(records.get(saveId(m, 0)), 'progress')
  assert.equal(records.get(key), 'progress')
  assert.equal(openNetwork(blank()).stations, undefined)
})

test('extend the starter straight and bend its boundary onto the grid without replacing its signals', () => {
  const m = blank()
  const owner = placeStation(m, { x: 0, y: 0 })
  mainSignal(m, m.tracks[0], -1)
  mainSignal(m, m.tracks[0], 1)
  const [a, b] = m.signals!
  drawStraight(m, port(m, b), { x: 132, y: 0 }, owner, m.tracks[0])
  assert.deepEqual(port(m, b), { x: 132, y: 0 })
  connectCurve(m, m.tracks[0], 1, { x: 195, y: 66 }, 0, true, true)
  const tip = m.tracks[1]
  assert.equal(b.rail, tip.id)
  assert.equal(tip.start, tip.end)
  assert.ok([tip.start, tip.y].every((x) => x % 3 === 0))
  assert.equal(problems(m, m.tasks[0]).length, 1)
  drawStraight(m, port(m, b), { x: 198, y: 180 }, owner, tip)
  assert.deepEqual(port(m, b), { x: 198, y: 180 })
  assert.deepEqual(port(m, a), { x: -81, y: 0 })
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [
    'Place a diesel, electric locomotive or passenger train for this task.',
  ])
})
