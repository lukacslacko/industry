import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stationFile, stationView, copyStation } from '../src/yard/district'
import { readLayout, output } from '../src/yard/files'
import { designCurve } from '../src/yard/layout'
import { diagram } from '../src/yard/drawing'

const valley = () => readLayout(readFileSync('yards/district.json', 'utf8'))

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
  assert.doesNotMatch(svg, /data-piece="(S2|L1|C1|B1)"/)
  assert.ok(!designCurve(map, map.tracks[0], 1, { x: 500, y: -36 }, 0).existing)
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
