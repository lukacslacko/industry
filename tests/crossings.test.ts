import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { blank, problems, type Layout } from '../src/yard/layout'
import { crossingUnits, advanceRoad, roadOccupied } from '../src/yard/crossings'
import { Shift } from '../src/yard/shift'
import { equipment, Ground } from '../src/yard/ground'
import { townProblems } from '../src/yard/town'
import { scenery } from '../src/yard/scenery'
import { diagram } from '../src/yard/drawing'
import { initial } from '../src/sim'
import { stationTick, railGreen, stationCrossing } from '../src/service'
import { entrance, onCrossing } from '../src/levelCrossing'
import { STEP } from '../src/track'

function parallel(vertical = false, split = false) {
  const m = blank()
  m.tracks = [-18, 0, 9].map((y, i) => ({
    id: 'T' + i,
    start: -120,
    end: 120,
    y: i === 1 ? -y : y,
    heading: (vertical ? 1 : 0) + (i === 1 ? 2 : 0),
  }))
  const road = (id: string, a: number, b: number) =>
    vertical ? { id, x: a, y: 0, x2: b, y2: 0 } : { id, x: 0, y: a, x2: 0, y2: b }
  m.roads = split ? [road('R', 5, -60), road('S', 66, 5)] : [road('R', 66, -60)]
  m.tasks[0].stock = [{ id: 'D', kind: 'diesel', rail: 'T0', x: -65, loaded: false }]
  assert.deepEqual(problems(m, m.tasks[0]), [])
  return m
}
const start = (m: Layout) => new Shift(m, m.tasks[0])
test('one continuous road has two outer lights, two cabinets, one plan control and repeaters for each track', () => {
  for (const rotated of [true, false]) {
    const m = parallel(rotated, true)
    const g = start(m)
    const unit = g.net.roads[0]
    assert.equal(g.net.roads.length, 1)
    assert.equal(g.net.crossings.length, 3)
    const cabs = equipment(g).filter((p) => p.kind === 'road')
    assert.equal(cabs.length, 2)
    assert.ok(cabs.every((p) => p.id === 'R'))
    const scene = new Scene()
    scenery(scene, g)()
    scene.updateMatrixWorld()
    const posts = (name: string) => scene.getObjectsByProperty('name', name)
    assert.equal(posts('Rail repeater').length, 6)
    assert.equal(posts('R cabinet').length, 2)
    assert.equal(posts('Road signal').length, 2)
    assert.equal(posts('Road vehicle R').length, 2)
    for (const name of ['R cabinet', 'Road signal']) {
      const at = posts(name)
        .map((p) => p.getWorldPosition(new Vector3()))
        .map((v) => (rotated ? v.z : -v.x))
      assert.ok(at.some((d) => d < unit.first - 3.8))
      assert.ok(at.some((d) => d > unit.last + 3.8))
    }
    const svg = diagram(m, m.tasks[0])
    assert.equal((svg.match(/>R<\/text>/g) ?? []).length, 1)
    assert.match(g.road('S'), /R · Road held/)
    assert.equal(g.roadClear('R'), true)
    g.engine.rail = 'T2'
    g.engine.x = 1
    assert.match(g.road('R'), /Clear the whole crossing/)
    g.engine.x = 60
    assert.match(g.road('S'), /Road open/)
  }
})
test('a local cabinet protects every joined road segment and either outside post can operate it', () => {
  for (const vertical of [false, true]) {
    const m = parallel(vertical, true)
    m.roads[1].remote = false
    const g = start(m)
    assert.equal(g.net.roads[0].remote, false)
    assert.match(g.road('S'), /R · Local only/)
    assert.match(g.road('R'), /outside cabinet/)
    assert.deepEqual(g.s.closed, [])
    const feet = new Ground(g)
    feet.dismount()
    const cabinets = equipment(g).filter((p) => p.kind === 'road')
    assert.equal(cabinets.length, 2)
    for (const post of cabinets) {
      Object.assign(feet.walker!, { x: post.x, z: post.z + 1 })
      feet.aim('road', 'R')
      assert.match(feet.use(), /R · Road held/)
      assert.match(g.road('S'), /Local only/)
      assert.equal(g.roadClear('R'), true)
      const before = g.engine.x
      g.engine.x = 0
      assert.match(feet.use(), /Clear the whole crossing first/)
      g.engine.x = before
      assert.match(feet.use(), /R · Road open/)
    }
  }
})
test('motorists committed from either side clear before rail green, including after reload', () => {
  const m = parallel()
  let g = start(m)
  assert.equal(g.net.lanes.length, 2)
  for (const [i, lane] of g.net.lanes.entries()) {
    g.s.traffic[i].at = entrance(lane.unit, lane.dir) - lane.dir * (lane.length / 2 - 0.1)
  }
  assert.match(g.road('R'), /Wait for traffic/)
  assert.equal(g.limit().stop, 'Road R')
  for (let i = 0; i < 800; i++) {
    if (i === 150) g = new Shift(m, m.tasks[0], JSON.stringify(g.s))
    if (i < 220) assert.equal(g.roadClear('R'), false)
    for (const [j, lane] of g.net.lanes.entries()) {
      const c = g.s.traffic[j]
      if (onCrossing(lane.unit, c.at, lane.length, lane.dir)) {
        assert.ok(c.speed > 0)
        assert.equal(g.roadClear('R'), false)
      }
    }
    g.tick()
  }
  assert.equal(g.roadClear('R'), true)
  assert.notEqual(g.limit().stop, 'Road R')
  for (let i = 0; i < 1500; i++) g.tick()
  for (const [i, lane] of g.net.lanes.entries()) {
    const car = g.s.traffic[i]
    assert.equal(car.speed, 0)
    assert.ok(Math.abs(car.at + (lane.dir * lane.length) / 2 - entrance(lane.unit, lane.dir)) < 1e-5)
  }
  g.road('R')
  for (let i = 0; i < 120; i++) g.tick()
  assert.ok(roadOccupied(g.net.lanes, g.s.traffic, 'R'))
})
test('a late hold never stops the front or rear of a road vehicle over a rail', () => {
  const g = start(parallel())
  for (const lane of g.net.lanes)
    for (let initial = -40; initial <= 40; initial += 0.5) {
      const c = { at: initial, speed: lane.speed }
      for (let i = 0; i < 540; i++) {
        advanceRoad(lane, c, true, STEP)
        if (onCrossing(lane.unit, c.at, lane.length, lane.dir)) assert.ok(c.speed > 0)
      }
      assert.ok(!onCrossing(lane.unit, c.at, lane.length, lane.dir))
    }
})
test('the whole road deck stays free of parked vehicles even between widely spaced rails', () => {
  const m = parallel()
  m.tracks[0].y = -33
  m.town = [{ id: 'Bus', x: 1.9, y: -16, heading: 2, variant: 0, building: 'coach' }]
  assert.match(townProblems(m).join(' '), /railway crossing/)
  m.town[0].y = 30
  assert.deepEqual(townProblems(m), [])
  m.roads.push({ id: 'B', x: 50, x2: 50, y: -40, y2: 55 })
  assert.equal(crossingUnits(m).length, 2)
})
test('works and station requests protect all five numbered tracks from both directions without trapping a vehicle', () => {
  const s = initial()
  s.traffic = [-19, 13, -63]
  s.heldRoad = true
  s.timer = 5
  for (let i = 0; i < 1200; i++) {
    const [bus, truck] = s.traffic
    const inside = onCrossing(stationCrossing, bus, 10.4, 1) || onCrossing(stationCrossing, truck, 6.4, -1)
    if (inside) assert.ok(!railGreen(s))
    stationTick(s)
    if (onCrossing(stationCrossing, bus, 10.4, 1)) assert.ok(s.traffic[0] > bus)
    if (onCrossing(stationCrossing, truck, 6.4, -1)) assert.ok(s.traffic[1] < truck)
    assert.ok(s.traffic[2] <= entrance(stationCrossing, 1) - 2.3 + 1e-5)
  }
  assert.ok(railGreen(s))
  s.heldRoad = false
  s.phase = 'arrival'
  s.tail = 155
  s.traffic = [-63, 50, -95]
  for (let i = 0; i < 500; i++) stationTick(s)
  assert.ok(s.traffic[0] < -29 && s.traffic[1] > stationCrossing.last + 9)
  assert.ok(railGreen(s, true) && !railGreen(s))
})
