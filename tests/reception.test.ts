import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout } from '../src/yard/files'
import { get, parkingSections, size } from '../src/yard/layout'
import { lineArrival, receivingRoads } from '../src/yard/reception'
import { Shift } from '../src/yard/shift'
import { setTrackWire } from '../src/yard/trackWires'
import { diagram } from '../src/yard/drawing'

const yard = (name = 'freight') => readLayout(readFileSync('yards/' + name + '.json', 'utf8'))
function shift(m = yard(), i = 0) {
  return new Shift(m, m.tasks[i])
}
function board(g: Shift) {
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
}
function east(g: Shift) {
  return receivingRoads(g, get(g.map.signals!, 'S2'))
}
const forRoad = (g: Shift, id: string) => east(g).find((r) => r.track.id === id)!

test('station previews respect the actual cut, occupancy and individual wires without moving anything', () => {
  const g = shift()
  const before = JSON.stringify(g.s)
  const rows = east(g)
  assert.deepEqual(
    rows.map((r) => r.track.id),
    ['T1', 'T2', 'T3', 'T4'],
  )
  assert.match(rows[0].issue, /occupied.*M1/)
  assert.equal(rows[1].issue, '')
  const freight = rows[2]
  assert.equal(!!freight.track.through, false)
  assert.equal(freight.track.wired, true)
  assert.equal(freight.aspect.required, 39.4)
  assert.deepEqual(freight.changes, ['P1', 'P4'])
  assert.deepEqual(
    freight.aspect.locks.map((p) => p.id),
    ['P1', 'P2', 'P4'],
  )
  assert.match(rows[3].issue, /Wire ends · X1 · T3–T4/)
  assert.match(lineArrival(g, 'S2', 'T4'), /Wire ends/)
  assert.match(lineArrival(g, 'S2', 'A1'), /No direct route/)
  assert.equal(JSON.stringify(g.s), before)
  assert.match(lineArrival(g, 'S2', 'T3'), /Set for T3/)
  assert.equal(g.lights().entry, undefined, 'Setting points cannot grant line authority')
  assert.match(g.request(), /tail board/)
  board(g)
  assert.match(g.request(), /Clear to East Yard/)
  assert.equal(g.lights().entry, 'S2')
  assert.deepEqual(forRoad(g, 'T3').changes, [])
  assert.match(lineArrival(g, 'S2', 'T2'), /Set for T2/)
  assert.deepEqual(g.s.points.sort(), ['L1', 'P1', 'P2', 'P4'], 'leave unrelated levers as they were')
  assert.equal(g.indications()[0].track, 'T2')
  assert.equal(g.lights().entry, 'S2')
})
test('a distant mirrors the actual entry, never cuts a section or independently stops the train', () => {
  const g = shift()
  board(g)
  g.request()
  const [approach] = g.indications()
  assert.ok(approach.advance! > 0 && approach.advance! < approach.distance)
  assert.equal(g.signalling.distants.length, 2)
  assert.equal(g.lights().main('S2'), 'Red')
  assert.equal(g.lights().distant('S2'), 'ExpectStop')
  assert.equal(g.limit().stop, 'Entry S2')
  assert.ok(Math.abs(g.limit().distance + 1 - approach.distance) < 1e-6)
  Object.assign(g.unit('M1'), { rail: 'T4', x: 144 })
  assert.equal(g.lights().main('S2'), 'Green')
  assert.equal(g.lights().distant('S2'), 'ExpectClear')
  assert.equal(g.lights().distant('S1'), 'ExpectStop')
  assert.equal(g.speedLimit(), undefined)
  lineArrival(g, 'S2', 'T3')
  assert.equal(g.lights().main('S2'), 'Yellow')
  assert.equal(g.lights().distant('S2'), 'ExpectSlow')
  const plan = diagram(g.map, g.task, '', '', g)
  assert.match(plan, /data-head="S2" data-kind="Distant"[^>]+data-aspect="ExpectSlow"/)
  assert.match(plan, /data-head="S2" data-kind="Entry"[^>]+data-aspect="Yellow"/)
  g.holdEntry('S2')
  assert.equal(g.lights().distant('S2'), 'ExpectStop')
  assert.equal(g.speedLimit(), undefined, 'the red head intervenes before the switch')
  g.holdEntry('S2')
  assert.equal(g.lights().distant('S2'), 'ExpectSlow')
})

test('a slow entry brakes to 30 at the first buffer and releases only after the rear clears the ladder', () => {
  let g = shift()
  board(g)
  g.request()
  lineArrival(g, 'S2', 'T3')
  const entry = g.indications()[0]
  assert.deepEqual(g.speedLimit(), { kmh: 30, at: 'S2 IN', distance: entry.distance })
  g.throttle(5)
  let approach = 0,
    under = 0,
    reloaded = false
  for (let i = 0; i < 6000; i++) {
    g.tick()
    const speed = g.s.v * 3.6
    if (g.s.travel < entry.distance) {
      approach = Math.max(approach, speed)
      continue
    }
    const last = g.unit('F1')
    if (last.rail !== 'T3' || !g.net.parked(last)) {
      assert.ok(speed <= 30 + 1e-6, 'over 30 while entering the station')
      assert.equal(g.speedLimit()?.distance, 0)
      if (g.engine.rail === 'T3') under++
    }
    if (!reloaded && g.engine.rail === 'T1') {
      g = new Shift(g.map, g.task, JSON.stringify(g.s))
      reloaded = true
    }
    if (g.engine.rail === 'T3' && g.engine.x > 145) break
  }
  assert.ok(approach > 36 && reloaded && under > 100)
  assert.equal(g.speedLimit(), undefined)
  assert.ok(g.s.v * 3.6 > 32)
  assert.equal(g.s.penalty, 0)
})

test('a straight route stays green past unused points and a remote divergence beyond the berth', () => {
  const g = shift(yard('junction'))
  const left = get(g.map.signals!, 'S1')
  assert.equal(g.reception(left).slow, undefined)
  assert.match(g.points('P6'), /Diverging/)
  assert.equal(g.reception(left).slow, undefined)
  const fixed = g.net.trace({ rail: 'T4', x: 90 }, 1, g.s.points)
  assert.ok(fixed.spans.some((s) => s.rail === 'C1'))
  assert.equal(g.net.divergence(fixed), undefined)
})

test('holding an entry survives save and handback to automatic control never clears an occupied road', () => {
  let g = shift()
  board(g)
  g.request()
  lineArrival(g, 'S2', 'T3')
  assert.equal(g.lights().entry, 'S2')
  const white = g.lights().shunts
  assert.ok(white.size > 0)
  assert.match(g.holdEntry('S2'), /at red/)
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.limit().stop, 'Entry S2')
  assert.deepEqual(g.lights().shunts, white, 'an entry hold leaves the local shunting signals alone')
  g = new Shift(g.map, g.task, JSON.stringify(g.s))
  assert.equal(g.indications()[0].reason, 'Held by station master')
  assert.equal(g.lights().entry, undefined)
  g.points('P1')
  assert.match(g.holdEntry('S2'), /Automatic/)
  assert.match(g.indications()[0].reason, /occupied.*M1/)
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.s.authority, 'S1')
  lineArrival(g, 'S2', 'T3')
  assert.equal(g.lights().entry, 'S2')
  g.s.brake = 0
  assert.match(g.cancelDeparture(), /Stop/)
  assert.equal(g.s.authority, 'S1')
  g.s.brake = 1
  assert.match(g.cancelDeparture(), /cancelled/)
  assert.equal(g.s.authority, undefined)
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.marked, true)
  assert.match(g.request(), /Clear/)
})
test('the station master cannot partially set a route if any slip is occupied or locked', () => {
  const g = shift(),
    before = [...g.s.points]
  Object.assign(g.unit('M1'), { rail: 'T3', x: 30 })
  assert.equal(g.pointIssue('P1'), '')
  assert.match(g.throwPoints(['P1', 'P5']), /M1 axles must clear P4/)
  assert.deepEqual(g.s.points, before)
  assert.match(lineArrival(g, 'S2', 'T3'), /M1/)
  assert.deepEqual(g.s.points, before)
  Object.assign(g.unit('M1'), { rail: 'T1', x: 153 })
  g.s.locks.push({ id: 'P4', engine: 'M1', by: 'Shunt H1', dir: 1, progress: 1, release: 60, shunt: true })
  assert.match(lineArrival(g, 'S2', 'T3'), /P4 locked by M1/)
  assert.match(g.throwPoints(['P1', 'P4']), /locked/)
  assert.deepEqual(g.s.points, before)
  assert.equal(g.s.locks.length, 1)
  g.s.locks = []
  assert.equal(g.throwPoints(['P1', 'P4', 'P5']), '')
  assert.deepEqual(g.s.points, [...before, 'P1', 'P4'], 'two internal arms count as a single lever')
  board(g)
  g.request()
  assert.equal(g.lights().entry, 'S2')
  g.s.locks.push({ id: 'P2', engine: 'M1', by: 'Shunt H2', dir: 1, progress: 1, release: 80, shunt: true })
  assert.match(forRoad(g, 'T3').issue, /P2 reserved for M1/)
  assert.equal(g.lights().entry, undefined)
})
test('an entry to a siding needs only the clear section up to the first facing low signal', () => {
  const m = yard()
  m.shunts = [{ id: 'H1', rail: 'T3', x: 84, facing: 1 }]
  const passenger = m.tasks[0].stock.find((c) => c.id === 'M1')!
  Object.assign(passenger, { rail: 'T3', x: 156 })
  let g = shift(m)
  assert.match(forRoad(g, 'T3').issue, /too short/)
  m.shunts[0].x = 108
  g = shift(m)
  board(g)
  g.request()
  lineArrival(g, 'S2', 'T3')
  const route = forRoad(g, 'T3')
  assert.equal(route.issue, '')
  assert.equal(route.aspect.end, 'H1')
  assert.ok(route.aspect.available > 48 && route.aspect.available < 49)
  assert.equal(g.lights().entry, 'S2')
  assert.equal(g.limit().stop, 'Shunt H1')
  g.unit('M1').x = 120
  assert.equal(g.lights().entry, undefined, 'a buffer over the boundary fouls the berth')
  assert.match(g.indications()[0].reason, /M1/)
})
test('a facing wire end allows a berth before the switch without giving a second signal block', () => {
  const m = yard()
  const t = get(m.tracks, 'T1')
  setTrackWire(m, t, 1, false)
  const g = shift(m)
  board(g)
  g.request()
  assert.match(g.indications()[0].reason, /occupied.*M1/)
  Object.assign(g.unit('M1'), { rail: 'T4', x: 130 })
  const first = g.indications()[0]
  assert.equal(first.clear, true)
  assert.equal(first.track, t.id)
  assert.equal(first.available, parkingSections(m, t)[0][1] - t.start)
  assert.deepEqual(
    first.locks.map((p) => p.id),
    ['P1'],
  )
  assert.match(lineArrival(g, 'S2', 'T2'), /Set for T2/)
  assert.equal(g.lights().entry, 'S2')
  assert.equal(g.indications()[0].track, 'T2')
})

test('the bare end of a ladder blocks electric reception even if the destination has wire', () => {
  const m = yard()
  get(m.tracks, 'T4').wired = true
  const g = shift(m)
  board(g)
  g.request()
  assert.match(forRoad(g, 'T4').issue, /Wire ends · X1/)
  g.throwPoints(['P1', 'P6'])
  assert.match(g.indications()[0].reason, /Wire ends · X1/)
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.limit().stop, 'Entry S2')
  const diesel = shift(m, 3)
  board(diesel)
  diesel.request()
  assert.match(lineArrival(diesel, 'S2', 'T4'), /Set for T4/)
  assert.equal(diesel.lights().entry, 'S2')
  const passenger = shift(m, 1)
  assert.match(lineArrival(passenger, 'S2', 'T3'), /Set for T3/)
  assert.match(forRoad(passenger, 'T4').issue, /D07/)
  passenger.unit('D07').rail = 'T1'
  assert.equal(forRoad(passenger, 'T4').issue, '')
})
test('an unwired turn points the driver to the editable diagonal section', () => {
  const m = yard()
  m.diagonals![0].sections![0].wired = false
  const g = shift(m)
  assert.equal(forRoad(g, 'T2').issue, 'Wire ends · X1 · T1–T2')
  assert.equal(forRoad(g, 'T3').issue, 'Wire ends · X1 · T1–T2')
  m.diagonals![0].sections![0].wired = true
  get(m.tracks, 'T3').wired = false
  assert.equal(forRoad(g, 'T3').issue, 'Wire ends · T3')
})
test('two opposing ladders leave the far slip and exit ladder free from either approach', () => {
  const m = yard('junction'),
    g = shift(m)
  const left = get(m.signals!, 'S1'),
    right = get(m.signals!, 'S2')
  for (const id of ['T2', 'T3']) {
    const a = receivingRoads(g, left).find((o) => o.track.id === id)!
    const b = receivingRoads(g, right).find((o) => o.track.id === id)!
    assert.equal(a.issue, '')
    assert.equal(b.issue, '')
    const section = parkingSections(m, a.track).find(([start, end]) => start <= 30 && end >= 30)!
    assert.ok(Math.abs(a.aspect.available - (section[1] - section[0])) < 1e-6)
    assert.ok(Math.abs(b.aspect.available - a.aspect.available) < 1e-6)
    assert.ok(a.aspect.locks.every((l) => !['P6', 'P7'].includes(l.id)))
    assert.ok(b.aspect.locks.every((l) => !['P1', 'P2', 'P4'].includes(l.id)))
  }
  assert.match(lineArrival(g, 'S1', 'T3'), /Set for T3/)
  const berth = g.reception(left)
  g.points('P6')
  assert.deepEqual(g.reception(left), berth)
  assert.equal(g.reception(left).track, 'T3')
  assert.deepEqual(receivingRoads(g, get(m.signals!, 'S7')), [], 'an unlinked end has no incoming line')
})
test('a parked passenger set has its own brakes, driver and platform calls, and cannot couple', () => {
  const g = shift()
  board(g)
  g.request()
  assert.match(g.takeOver('M1'), /handbrake/)
  g.handbrake('V43')
  assert.equal(g.takeOver('M1'), '')
  assert.equal(g.s.authority, undefined)
  assert.equal(g.engine.kind, 'passenger')
  assert.deepEqual(g.train, ['M1'])
  assert.ok(g.marked && g.redTailLights)
  assert.equal(g.boardAt(g.tail), undefined)
  assert.match(g.handbrake('M1'), /released/)
  assert.match(g.start(), /M1 · stop at East1/)
  assert.match(g.takeOver('V43'), /Wait/)
  const h = shift()
  const other = h.unit('M1')
  Object.assign(other, { rail: h.engine.rail, x: h.engine.x + (size(h.engine) + size(other)) / 2 })
  assert.match(h.join(), /Keep passenger sets separate/)
  assert.deepEqual(h.train, ['F1', 'B17', 'V43'])
})
