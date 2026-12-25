import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { unitPaint, vehicle } from '../src/yard/drawing'
import { Scene, Vector3 } from 'three'
import { blank, get, problems, type Facility, type Cargo, type Layout } from '../src/yard/layout'
import { readLayout, output } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { hatchOffset } from '../src/sim'
import { scenery } from '../src/yard/scenery'
import { berths, cargoOf, sites, worksKey, type Store } from '../src/yard/industries'

function factoryMap() {
  const m = blank()
  const t = m.tasks[0]
  m.tracks = [{ id: 'T1', y: 0, start: -250, end: 500 }]
  const add = (kind: Facility, id = String(kind), berth?: Cargo, plant?: string) =>
    m.sites.push({ kind, id, rail: 'T1', x: m.sites.length * 24, side: -1, berth, plant })
  for (const kind of Object.keys(sites) as Facility[])
    if (!['platform', 'chemical'].includes(kind)) add(kind)
  add('chemical', 'Pipe', 'crude')
  add('chemical', 'Bin', 'plastic')
  add('chemical', 'Spare', 'cable')
  add('chemical', 'Other', 'plastic', 'South')
  for (const [i, kind] of (['diesel', 'hopper', 'tank', 'flat', 'box'] as const).entries())
    t.stock.push({ id: kind, kind, rail: 'T1', x: -210 + 22 * i, loaded: false })
  return m
}

function shift() {
  const m = readLayout(output(factoryMap()))
  const t = m.tasks[0]
  let g = new Shift(m, t)
  function spot(car: string, id: string, hatch?: number) {
    for (const c of g.s.stock) c.x = get(t.stock, c.id).x
    g.unit(car).x = get(m.sites, id).x - (hatch === undefined ? 0 : hatchOffset(hatch))
  }
  function work(car: string, id: string, hatch?: number) {
    spot(car, id, hatch)
    const n = g.s.history.length
    const reply = g.start()
    assert.ok(g.s.service, reply)
    for (let i = 0; i < 80; i++) g.tick()
    g = new Shift(m, t, JSON.stringify(g.s))
    while (g.s.service) g.tick()
    assert.equal(g.s.history.length, n + Number(g.s.half[car] === undefined))
    return cargoOf(g.unit(car))
  }
  const store = (id: string): Store => g.s.inventory[g.production.key(id)] ?? {}
  return { m, game: () => g, spot, work, store }
}

test('grain, flour and vegetable oil supply repeated food batches in either delivery order', () => {
  const { work, store, game, spot } = shift()
  spot('box', 'mill')
  assert.match(game().start(), /Needs grain/)
  for (const first of [true, false]) {
    const oil = () => {
      assert.equal(work('tank', 'oil'), 'oil')
      assert.equal(work('tank', 'food'), undefined)
    }
    if (first) oil()
    work('hopper', 'grain', 1)
    assert.equal(work('hopper', 'grain', 0), 'grain')
    assert.equal(work('hopper', 'mill'), undefined)
    assert.equal(work('box', 'mill'), 'flour')
    spot('box', 'warehouse')
    assert.match(game().start(), /goods/)
    assert.equal(work('box', 'food'), undefined)
    assert.equal(store('mill').grain, 0)
    if (!first) oil()
  }
  assert.deepEqual(store('food'), { flour: 0, oil: 0, batches: 2 })
})

test('logs are processed at a sawmill before delivery to furniture works', () => {
  const { work, game, spot, store } = shift()
  assert.equal(work('flat', 'logging'), 'logs')
  spot('flat', 'furniture')
  assert.match(game().start(), /sawn timber/)
  work('flat', 'sawmill')
  assert.equal(work('flat', 'sawmill'), 'boards')
  work('flat', 'furniture')
  assert.equal(store('furniture').batches, 1)
})

test('independent berths share crude and cable orders only within a single plant and station', () => {
  const { m, work, game, spot, store } = shift()
  assert.equal(work('tank', 'port'), 'crude')
  spot('tank', 'oil')
  assert.match(game().start(), /vegetable oil/)
  work('tank', 'Pipe')
  spot('hopper', 'Other', 0)
  assert.match(game().start(), /Needs crude oil/)
  work('hopper', 'Bin', 0)
  assert.equal(store('Pipe').crude, 0)
  spot('hopper', 'mine', 1)
  assert.match(game().start(), /Finish loading at Bin/)
  assert.equal(work('hopper', 'Bin', 1), 'plastic')
  work('hopper', 'cable')
  work('hopper', 'mine', 1)
  assert.equal(work('hopper', 'mine', 0), 'ore')
  work('hopper', 'foundry')
  assert.equal(work('flat', 'foundry'), 'iron')
  work('flat', 'cable')
  assert.equal(work('flat', 'cable'), 'cable')
  work('flat', 'Spare')
  assert.equal(store('Pipe').nextReels, store('Spare').nextReels)
  const g = game()
  Object.assign(g.unit('flat'), { loaded: true, cargo: 'cable' })
  assert.match(g.start(), /Next cable delivery/)
  g.s.elapsed += 601
  assert.match(g.start(), /unload/)
  const site = get(m.sites, 'Pipe')
  m.tracks.push({ ...m.tracks[0], id: 'T2', station: 'South' })
  assert.notEqual(worksKey(m, site), worksKey(m, { ...site, rail: 'T2' }))
})

test('source stocks recover one load per minute and cap at four, including after a save', () => {
  const { game, work, store, spot } = shift()
  for (let i = 0; i < 4; i++) {
    work('tank', 'oil')
    work('tank', 'food')
  }
  spot('tank', 'oil')
  assert.match(game().start(), /Next load in/)
  const last = store('oil').nextSupply!
  game().s.elapsed = last
  work('tank', 'oil')
  assert.equal(store('oil').nextSupply, last + 60)
  work('tank', 'food')
  game().s.elapsed += 600
  work('tank', 'oil')
  assert.equal(store('oil').oil, 3)
})

test('the editor and file reader validate freight recipes, berth selections and vehicle loads', () => {
  const m = factoryMap(), t = m.tasks[0]
  t.goals = [{ car: 'flat', work: [
    { site: 'logging', action: 'load' }, { site: 'sawmill', action: 'unload' },
    { site: 'sawmill', action: 'load' }, { site: 'furniture', action: 'unload' },
  ] }]
  assert.deepEqual(problems(m, t), [])
  t.goals[0].work[1].site = 'furniture'
  assert.ok(problems(m, t).some(p => p.includes('wrong cargo')))
  const site = get(m.sites, 'Pipe')
  assert.deepEqual(berths(site.kind), ['crude', 'cable', 'plastic'])
  site.berth = 'oil'
  assert.throws(() => readLayout(output(m)), /Invalid site/)
  site.berth = 'crude'
  Object.assign(get(t.stock, 'tank'), { cargo: 'flour', loaded: true })
  assert.throws(() => readLayout(output(m)), /Invalid vehicle/)
})

test('a works diesel retains its own colours in the plan and saved shift', () => {
  const m = factoryMap(), diesel = m.tasks[0].stock[0]
  diesel.livery = 'green'
  const copy = readLayout(output(m))
  const g = new Shift(copy, copy.tasks[0])
  assert.equal(g.engine.livery, 'green')
  assert.ok(vehicle(m, diesel).includes(unitPaint(diesel)))
  assert.notEqual(unitPaint(diesel), unitPaint({ ...diesel, livery: 'teal' }))
  m.tasks[0].stock[1].livery = 'green'
  assert.throws(() => readLayout(output(m)), /Invalid vehicle/)
})

test('every new dock builds in 3D and only a liquid berth has a hose', () => {
  const m: Layout = factoryMap(), g = new Shift(m, m.tasks[0]), scene = new Scene()
  const update = scenery(scene, g)
  update()
  const mounts: number[] = []
  scene.traverse(o => {
    if (o.name === 'Pump nozzle') mounts.push(o.getWorldPosition(new Vector3()).z)
  })
  assert.equal(mounts.length, 4)
  for (const id of ['oil', 'food', 'port', 'Pipe'])
    assert.ok(mounts.some(z => Math.abs(z - get(m.sites, id).x) < 3), id)
})
