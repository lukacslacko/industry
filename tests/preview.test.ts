import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blank, problems } from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { viewpoints } from '../src/yard/places'
import { riverPath } from '../src/yard/landform'
import type { TownPiece } from '../src/yard/lots'

const centre = { x: 170, y: 40 }
test('preview frames the plan before adding trains without relaxing shift checks', () => {
  const map = blank(),
    task = map.tasks[0]
  assert.equal(new Shift(map, task).s.activeEngine, '')
  map.tracks.push({ id: 'A', start: 100, end: 280, y: 40 })
  task.stock.push({ id: 'T', kind: 'tank', rail: 'A', x: 210, loaded: false })
  assert.deepEqual(new Shift(map, task).s.cuts, [['T']])
  assert.ok(problems(map, task).length)
  const [first, second] = viewpoints(map, task, centre, undefined, '', '', [])
  assert.equal(first.name, 'Plan centre')
  assert.equal(first.view.x, 170)
  assert.equal(second.view.x, 210)
})
test('3D preview follows the active station and respects explicit selections and proposed lots', () => {
  const map = blank(),
    task = map.tasks[0]
  for (const [id, y] of [
    ['A', 0],
    ['B', 5500],
  ] as const) {
    map.tracks.push({ id, station: id, start: 0, end: 160, y })
    task.stock.push({ id: 'D' + id, kind: 'diesel', rail: id, x: 40, loaded: false })
  }
  map.terrain = [{ id: 'River', kind: 'river', x: -100, y: 300, x2: 110, y2: 340 }]
  const p: TownPiece = { id: 'Lot', building: 'shop', heading: 1, x: -100, y: 5510, variant: 0 }
  const before = structuredClone(map)
  const first = (part = '', id = '', lots: TownPiece[] = []) =>
    viewpoints(map, task, centre, 'B', part, id, lots)[0].view
  assert.equal(first().y, 5503.1)
  assert.equal(first().x, 57)
  assert.equal(first('', 'DA').x, 40)
  assert.equal(first('', 'DA').y, 0)
  assert.equal(first('B').x, 80)
  assert.equal(first('', '', [p]).x, p.x)
  assert.ok(riverPath(map.terrain[0]).some((q) => q.x === first('River').x && q.y === first('River').y))
  assert.deepEqual(map, before)
  map.town = [p]
  assert.equal(first('Lot').x, p.x)
})
