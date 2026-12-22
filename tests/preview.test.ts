import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { blank, ends, plan, problems, project } from '../src/yard/layout'
import { readLayout } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { partView, trainAngle, viewpoints } from '../src/yard/places'
import { riverPath } from '../src/yard/landform'
import type { TownPiece } from '../src/yard/lots'

const centre = { x: 170, y: 40 }

test('outside views clear station buildings, platform canopies and automatic towers in every orientation', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const train = m.tasks[0].stock.find((u) => u.kind === 'passenger')!
  const preview = viewpoints(m, m.tasks[0], { x: 153, y: 0 }, 'ST2', '', train.id, [])[0].view
  assert.ok(preview.distance! > 35.2, 'the full passenger set fits in the selected view')
  for (const [x, y, half] of [
    [-469, -54, 17.3],
    [153, 0, 17.6],
  ]) {
    const view = trainAngle(m, [], { x, y }, 0, 33, half, 1.09)
    assert.ok(Math.sin(view.yaw) < 0, 'the near side is occupied by a platform')
    assert.equal(view.pitch, 0.31)
  }
  const blankYard = blank()
  for (const heading of [0, 1, 2, 3]) {
    const axis = (-heading * Math.PI) / 2,
      preferred = 1.09
    const focus = { x: 5100, y: -2022 }
    const lot: TownPiece = {
      id: 'O',
      heading,
      building: 'tower',
      variant: 0,
      x: focus.x + Math.cos(axis + preferred) * 15,
      y: focus.y - Math.sin(axis + preferred) * 15,
    }
    const normal = trainAngle(blankYard, [], focus, axis, 30, 12, preferred)
    assert.equal(normal.yaw, axis + preferred)
    const clear = trainAngle(blankYard, [lot], focus, axis, 30, 12, preferred)
    assert.equal(clear.yaw, axis - preferred)
  }
})
test('lot views face the frontage, clear obstructions and frame both cars and chimneys', () => {
  const m = blank()
  const p: TownPiece = { id: 'W', x: 6, y: 0, building: 'workshop', heading: 0, variant: 0 }
  const neighbour: TownPiece = { ...p, id: 'F', x: 23, y: -21, building: 'flats' }
  m.town = [p]
  const open = partView(m, p)
  assert.ok(Math.cos(open.yaw!) > 0 && Math.sin(open.yaw!) > 0)
  m.town.push(neighbour)
  const clear = partView(m, p)
  assert.ok(Math.cos(clear.yaw!) < 0 && Math.sin(clear.yaw!) > 0)
  assert.equal(clear.x, p.x)
  assert.equal(clear.y, p.y)
  m.town = []
  for (const heading of [0, 1, 2, 3]) {
    const view = partView(m, { ...p, heading })
    assert.ok(Math.abs(view.yaw! - open.yaw! + (heading * Math.PI) / 2) < 1e-6)
  }
  const car = partView(m, { ...p, building: 'car' })
  const stack = partView(m, { ...p, building: 'chimney', variant: 3 })
  assert.ok(car.distance! < 15 && car.height! < 1.5)
  assert.ok(stack.distance! > 65 && stack.height! > 20)
})

test('broad terrain views look across the long side and fit a whole ridge before zooming in', () => {
  const m = blank()
  const hill = { id: 'H', kind: 'hill' as const, x: -300, y: -90, x2: 300, y2: 90 }
  const across = partView(m, hill)
  const along = partView(m, { ...hill, x: -90, x2: 90, y: -300, y2: 300 })
  assert.equal(across.x, 0)
  assert.equal(across.y, 0)
  assert.ok(Math.abs(Math.cos(across.yaw!)) < 0.2 && Math.abs(Math.sin(along.yaw!)) < 0.2)
  assert.equal(across.distance, along.distance)
  const span = 2 * across.distance! * Math.tan((21 * Math.PI) / 180) * (16 / 9)
  assert.ok(span > 600)
  assert.ok(partView(m, { ...hill, kind: 'lake' }).pitch! > across.pitch!)
  assert.ok(partView(m, { ...hill, x2: 4500 }).distance! < 640)
  assert.ok(partView(m, { ...hill, x2: -240, y2: -60 }).distance! < 95)
})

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

test('preview stays near a panned plan and chooses the nearest proposed frontage', () => {
  const m = blank()
  const t = m.tasks[0]
  m.tracks.push({ id: 'A', start: 0, end: 10000, y: 0 })
  t.stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: 90, loaded: false })
  const frame = { x: 8300, y: 38, w: 130, h: 88 }
  const first = (x: number, y: number, lots: TownPiece[] = [], selected = '') =>
    viewpoints(m, t, { ...frame, x, y }, undefined, '', selected, lots)[0]
  const empty = first(frame.x, frame.y)
  assert.equal(empty.name, 'Plan centre')
  assert.equal(empty.view.x, frame.x)
  assert.equal(empty.view.distance, frame.h)
  assert.equal(first(100, 105).name, 'Plan centre')
  assert.equal(first(100, 30).name, 'Vehicle · D')
  assert.equal(first(frame.x, frame.y, [], 'D').view.x, 90)
  const lot: TownPiece = { id: 'Lot', building: 'shop', heading: 1, x: 10, y: 50, variant: 0 }
  assert.equal(first(frame.x, frame.y, [lot, { ...lot, id: 'Close', x: 8294 }]).view.x, 8294)
})

test('opening views look along the stock and frame the approach of an occupied shed', () => {
  const m = blank()
  const t = m.tasks[0]
  m.tracks.push({ id: 'A', start: 0, end: 200, y: 0 })
  t.stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: 169, loaded: false })
  const look = () => viewpoints(m, t, centre, undefined, '', '', [])[0].view
  assert.ok(look().x < 169 && Math.cos(look().yaw!) > 0)
  t.stock.push({ id: 'H', kind: 'hopper', rail: 'A', x: 181, loaded: false })
  assert.ok(look().x > 169 && Math.cos(look().yaw!) < 0)
  m.sites.push({ id: 'P', kind: 'platform', rail: 'A', x: 167, side: 1 })
  assert.ok(Math.sin(look().yaw!) > 0)
  t.stock[0].x = 9
  m.gates = [{ id: 'Gate', rail: 'A', x: 19.9, shed: 1 }]
  assert.ok(look().x > 20 && look().pitch! > 0.4)
})

test('preview frames the ladder and return line and lists each double slip once', () => {
  const m = readLayout(readFileSync(new URL('../yards/junction.json', import.meta.url), 'utf8'))
  const targets = (part = '') => viewpoints(m, m.tasks[0], centre, 'ST1', part, '', [], true)
  const list = targets()
  const d = m.diagonals![0]
  const diagonal = list.find((t) => t.name === 'Diagonal · X1')!.view
  const p = plan(d, (d.start + d.end) / 2)
  assert.deepEqual({ x: diagonal.x, y: diagonal.y }, { x: p.x, y: p.y })
  assert.ok(diagonal.distance! > d.end - d.start)
  const line = m.curves!.find((c) => c.id === 'L4')!
  const mid = project(m, { rail: line.id, x: ends(m, line)[0].length / 2 })
  const view = list.find((t) => t.name === 'Line · L4 · West ↔ East')!.view
  assert.deepEqual({ x: view.x, y: view.y }, { x: mid.x, y: mid.y })
  const slip = list.find((t) => t.name === 'Double slip · P2 · T2')!
  assert.ok(slip.view.distance! < diagonal.distance!)
  assert.equal(
    list.some((t) => t.name.includes(' · P3 · ')),
    false,
  )
  const selected = targets('P3')
  assert.equal(selected[0].name, 'Selection · P3')
  assert.equal(
    selected.some((t) => t.name === slip.name),
    false,
  )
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
