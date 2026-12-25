import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout } from '../src/yard/files'
import { blank, geometry, problems, size, wired, type Layout, type Side } from '../src/yard/layout'
import { linkStations, mainSignal, placeStation, stationView } from '../src/yard/district'
import { signalName, shuntLimit } from '../src/yard/signalling'
import { stationDiagram } from '../src/yard/stationDiagram'
import { Shift } from '../src/yard/shift'

function pair(x = 270, flip = false) {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x, y: 0 }, flip ? 2 : 0)
  mainSignal(m, m.tracks[0], 1)
  mainSignal(m, m.tracks[1], flip ? 1 : -1)
  linkStations(m, m.signals![0], m.signals![1])
  m.tasks[0].stock.push(
    { id: 'D', kind: 'diesel', rail: 'T1', x: 63, loaded: false },
    { id: 'M', kind: 'passenger', rail: 'T2', x: (x - 48) * (flip ? -1 : 1), loaded: false },
  )
  return m
}
const start = (m: Layout) => {
  assert.deepEqual(problems(m, m.tasks[0]), [])
  return new Shift(m, m.tasks[0])
}
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))
function until(g: Shift, done: () => boolean) {
  for (let i = 0; i < 14000 && !done(); i++) g.tick()
  assert.ok(done(), JSON.stringify([g.engine, g.limit(), g.message]))
}
function stop(g: Shift) {
  g.brake()
  until(g, () => g.stopped)
}
function take(g: Shift, id: string) {
  g.handbrake(g.engine.id)
  assert.equal(g.takeOver(id), '')
  g.handbrake(id)
}
function runToBoard(g: Shift) {
  assert.equal(g.throttle(4), '')
  until(g, () => {
    assert.ok(Math.abs(g.s.v) * 3.6 <= 10.001)
    return g.stopped
  })
  assert.equal(g.s.block, 'L1')
  assert.equal(g.limit().distance, 0)
  assert.ok(Math.abs(g.distanceToTH() - 1) < 1e-5)
  assert.match(g.message, /TH/)
}
function comeBack(g: Shift) {
  const p = g.lineShunt!
  const { signal } = p
  assert.equal(g.reverse(), '')
  assert.equal(g.lights().main(signal), 'RedWhite')
  assert.equal(g.lights().distant(signal), 'ExpectStop')
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.speedLimit()?.kmh, 10)
  assert.equal(g.throttle(2), '')
  until(g, () => g.engine.rail !== p.line)
  assert.equal(g.s.block, p.line, 'the trailing buffer still occupies the line')
  assert.equal(g.lights().main(signal), 'Red')
  assert.match(g.cancelShunt(), /brake/)
  until(g, () => !g.s.block)
  assert.equal(g.lineShunt, undefined)
  stop(g)
}

test('one boundary has B, K and E faces with distinct display names and a stable file ID', () => {
  for (const [kind, name] of [
    ['Entry', 'B'],
    ['Exit', 'K'],
    ['Distant', 'E'],
  ] as const) {
    assert.equal(signalName('S27', kind), name + '27')
    assert.equal(signalName('West', kind), name + '-West')
  }
  assert.equal(signalName('H-P6', 'Shunt'), 'H-P6')
})

test('a shunt reserves its exit before entering, never clears departure, and cancels while unused', () => {
  const m = pair()
  let g = start(m)
  const [a, b] = m.signals!
  assert.equal(g.marked, false)
  assert.match(g.requestShunt(), /K1 .*Red \+ white.*TH.*10 km\/h/)
  assert.match(g.requestShunt(), /already permitted/)
  assert.equal(g.s.lineShunts?.length, 1)
  assert.equal(g.s.authority, undefined)
  assert.equal(g.s.block, undefined)
  assert.equal(g.clearSignal(a), false)
  assert.equal(g.exitLamp(a), 'RedWhite')
  assert.equal(g.exitLamp(b), 'Red')
  assert.equal(g.lights().main(b.id), 'Red')
  assert.equal(g.indications().length, 0)
  assert.match(g.request(), /cancel the shunt/)
  const desk = stationDiagram(g, stationView(m, 'ST1'), false).html
  assert.match(desk, /data-act="cancelShunt:S1"/)
  assert.match(desk, /data-aspect="RedWhite"/)
  assert.match(desk, /limitBoard reserved/)
  assert.match(desk, /K1/)
  assert.match(desk, /B1/)
  assert.match(desk, /E1/)
  assert.doesNotMatch(desk, /S1 (IN|OUT|ADV)/)
  g = resume(g)
  take(g, 'M')
  g.reverse()
  assert.match(g.request(), /L1 occupied by D.*K1/)
  assert.equal(g.limit().stop, 'Signal K2')
  assert.match(g.requestShunt(), /TH/)
  assert.equal(g.exitLamp(b), 'RedWhite')
  assert.match(g.cancelShunt(), /cancelled/)
  assert.equal(g.exitLamp(b), 'Red')
  assert.equal(g.exitLamp(a), 'RedWhite')
  take(g, 'D')
  g.reverse()
  assert.equal(g.s.lineShunts, undefined)
  assert.equal(g.exitLamp(a), 'Red')
  take(g, 'M')
  assert.match(g.request(), /Clear to/)
  assert.match(g.requestShunt(), /Cancel departure/)
})

test('two shunters stop short of separate TH boards, including on a reversed connection and across handovers', () => {
  for (const flip of [true, false]) {
    const m = pair(270, flip)
    let g = start(m)
    const [a, b] = m.signals!
    const length = geometry(m, m.curves![0]).length
    for (const h of g.signalling.distants) {
      const th = shuntLimit(h)
      assert.equal(th.x, h.x)
      assert.equal(th.dir, -h.dir)
      assert.equal(h.advance, length * 0.45)
    }
    assert.match(g.requestShunt(), /TH/)
    runToBoard(g)
    assert.match(g.cancelShunt(), /Return/)
    assert.equal(g.exitLamp(a), 'Red')
    assert.equal(g.lights().main(b.id), 'Red')
    take(g, 'M')
    if (!flip) g.reverse()
    assert.match(g.request(), /occupied/)
    assert.match(g.requestShunt(), /K2.*TH/)
    runToBoard(g)
    assert.equal(g.s.lineShunts?.length, 2)
    const gap = Math.abs(g.engine.x - g.unit('D').x) - (size(g.engine) + size(g.unit('D'))) / 2
    assert.ok(Math.abs(gap - (length * 0.1 + 2)) < 1e-5)
    g = resume(g)
    take(g, 'D')
    assert.equal(g.s.block, 'L1')
    assert.match(g.limit().stop, /TH/)
    comeBack(g)
    assert.equal(g.s.lineShunts?.length, 1)
    g.reverse()
    assert.match(g.request(), /occupied by M/)
    take(g, 'M')
    assert.equal(g.distanceToTH(), 1)
    comeBack(g)
    assert.equal(g.s.lineShunts, undefined)
    g.reverse()
    assert.match(g.request(), /Clear to/)
  }
})

test('a local shunter respects the home entry hold, cannot uncouple on the line and can reverse short of TH', () => {
  const m = pair(1380)
  const d = m.tasks[0].stock[0]
  m.tasks[0].stock.push({
    id: 'W',
    kind: 'box',
    rail: 'T1',
    x: d.x - (size(d) + size({ kind: 'box' })) / 2,
    loaded: false,
  })
  const g = start(m)
  assert.match(g.requestShunt(), /450 m/)
  g.throttle(2)
  until(g, () => g.unit('W').rail === 'L1' && g.unit('W').x > 12)
  stop(g)
  assert.equal(g.train.length, 2)
  assert.match(g.split(1), /Clear the line/)
  g.holdEntry('S1')
  g.reverse()
  assert.equal(g.lights().main('S1'), 'Red')
  assert.equal(g.limit().stop, 'Entry B1')
  assert.match(g.requestShunt(), /Held by station master/)
  g.holdEntry('S1')
  assert.equal(g.lights().main('S1'), 'RedWhite')
  g.reverse()
  assert.ok(g.distanceToTH() > 350)
  comeBack(g)
})

test('a diesel can lock the route out of B2, clear P1 and return to B1 under a restricted entry', () => {
  const m = readLayout(readFileSync('yards/signals.json', 'utf8'))
  const g = start(m)
  g.reverse()
  g.points('P1')
  assert.match(g.requestShunt(), /K2.*TH/)
  assert.match(g.points('P1'), /locked by D1 shunting to K2/)
  assert.equal(g.throttle(2), '')
  until(g, () => g.engine.rail === 'L1' && g.distanceToTH() < 95)
  stop(g)
  assert.equal(g.points('P1'), 'P1 · Straight')
  assert.equal(g.reverse(), '')
  assert.equal(g.lights().main('S2'), 'RedWhite')
  assert.equal(g.indications()[0].track, 'B1')
  assert.equal(g.limit().stop, 'Shunt H1')
  g.throttle(2)
  until(g, () => !g.s.block)
  stop(g)
  assert.equal(g.engine.rail, 'B1')
  assert.equal(g.s.lineShunts, undefined)
  assert.equal(g.s.penalty, 0)
})

test('a line shunt needs a connected exit, a clear approach and wire for an electric locomotive', () => {
  const m = pair()
  m.tracks[0].wired = true
  m.curves![0].wired = false
  m.tasks[0].stock[0].kind = 'electric'
  const g = start(m)
  assert.match(g.requestShunt(), /Wire ends/)
  assert.equal(g.lineShunt, undefined)
  g.reverse()
  assert.match(g.requestShunt(), /connected exit/)
  g.reverse()
  g.engine.kind = 'diesel'
  Object.assign(g.unit('M'), { rail: 'L1', x: 73 })
  assert.match(g.requestShunt(), /occupied by M/)
  Object.assign(g.unit('M'), { rail: 'T1', x: 75 })
  assert.doesNotMatch(g.requestShunt(), /Red \+ white/)
  assert.equal(g.lineShunt, undefined)
})

test('returning to parked wagons needs a separate permission which outlasts the line occupation', () => {
  const m = pair(350)
  m.tasks[0].stock.push({ id: 'W', kind: 'box', rail: 'T1', x: 15, loaded: false })
  const g = start(m)
  assert.match(g.requestShunt(), /K1.*TH/)
  g.throttle(2)
  until(g, () => g.engine.rail === 'L1' && g.engine.x > 30)
  stop(g)
  g.reverse()
  assert.equal(g.lights().main('S1'), 'Red')
  assert.equal(g.limit().stop, 'Entry B1')
  assert.match(g.requestShunt(), /Shunt permitted to W/)
  assert.equal(g.lights().main('S1'), 'RedWhite')
  assert.equal(g.lights().distant('S1'), 'ExpectStop')
  assert.equal(g.s.authority, undefined)
  g.throttle(1)
  until(g, () => !g.s.block)
  assert.equal(g.lineShunt, undefined)
  assert.equal(g.s.shunt?.target, 'W')
  assert.equal(g.speedLimit()?.kmh, 10)
  until(g, () => g.stopped)
  assert.equal(g.limit().contact, 'W')
  assert.equal(g.s.shunt, undefined)
  assert.equal(g.s.penalty, 0)
})

test('reversing a partly entered shunt releases only after the overhanging buffer clears, including on a loop', () => {
  for (const dir of [-1, 1] as Side[]) {
    const m = blank()
    placeStation(m, { x: 0, y: 0 })
    for (const end of [-1, 1] as const) mainSignal(m, m.tracks[0], end)
    linkStations(m, m.signals![0], m.signals![1])
    m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: 62 * dir, loaded: false })
    const g = start(m)
    if (dir < 0) g.reverse()
    assert.match(g.requestShunt(), /TH/)
    g.throttle(1)
    until(g, () => !!g.s.block)
    stop(g)
    assert.equal(g.engine.rail, 'T1')
    assert.equal(g.s.block, 'L1')
    assert.equal(g.indications().length, 0)
    g.reverse()
    assert.ok(g.distanceToClear() < size(g.engine) / 2)
    g.throttle(1)
    until(g, () => !g.s.block)
    assert.equal(g.s.lineShunts, undefined)
    assert.match(g.limit().stop, /Signal K/)
  }
})

test('a works line uses one token, no TH and restricted entry in either direction', () => {
  for (const flip of [true, false]) {
    const m = pair(330, flip)
    m.tasks[0].stock.pop()
    m.curves![0].shunting = true
    let g = start(readLayout(JSON.stringify(m)))
    assert.equal(wired(m, 'L1'), false)
    assert.equal(g.signalling.distants.length, 0)
    const desk = stationDiagram(g, stationView(g.map, 'ST1'), false).html
    assert.doesNotMatch(desk, /limitBoard|\bTH\b|\bE1\b/)
    assert.match(desk, /Shunting line/)
    const [a, b] = m.signals!
    for (const [from, to] of [[a, b], [b, a]]) {
      assert.equal(g.marked, false)
      g.holdEntry(to.id)
      assert.match(g.request(), /Red \+ white.*over L1.*10 km\/h/)
      assert.equal(g.clearSignal(from), false)
      assert.equal(g.exitLamp(from), 'RedWhite')
      assert.equal(g.distanceToTH(), Infinity)
      assert.equal(g.lights().main(to.id), 'Red')
      assert.match(g.limit().stop, /Entry B/)
      assert.equal(g.throttle(5), '')
      until(g, () => g.s.block === 'L1')
      assert.equal(g.exitLamp(from), 'Red')
      g = resume(g)
      until(g, () => {
        assert.ok(Math.abs(g.s.v) * 3.6 <= 10.001)
        return g.stopped
      })
      assert.match(g.cancelShunt(), /either station/)
      assert.match(g.limit().stop, /Entry B/)
      g.holdEntry(to.id)
      assert.equal(g.lights().main(to.id), 'RedWhite')
      assert.equal(g.throttle(1), '')
      until(g, () => g.engine.rail === to.rail)
      assert.equal(g.s.block, 'L1')
      until(g, () => !g.s.block)
      assert.equal(g.lineShunt, undefined)
      stop(g)
      assert.equal(g.reverse(), '')
    }
  }
})

test('no simultaneous shunt from the other end of a works line, even before entry', () => {
  const m = pair()
  m.curves![0].shunting = true
  const g = start(m)
  assert.match(g.requestShunt(), /over L1/)
  take(g, 'M')
  g.reverse()
  assert.match(g.request(), /reserved for D/)
  assert.match(g.requestShunt(), /reserved for D/)
  assert.equal(g.exitLamp(m.signals![1]), 'Red')
  take(g, 'D')
  assert.match(g.cancelShunt(), /cancelled/)
  take(g, 'M')
  assert.match(g.request(), /over L1/)
})

test('a works line defaults to bare, permits wires and retains its mode after changing ends', () => {
  const m = pair()
  m.tasks[0].stock.pop()
  m.tasks[0].stock[0].kind = 'electric'
  m.tracks.forEach(t => t.wired = true)
  const link = m.curves![0]
  link.shunting = true
  assert.match(start(m).request(), /Wire ends/)
  link.wired = true
  assert.match(start(m).request(), /over L1/)
  placeStation(m, { x: 700, y: 120 })
  mainSignal(m, m.tracks[2], -1)
  linkStations(m, m.signals![0], m.signals![2], link)
  assert.ok(m.curves![0].shunting)
  assert.ok(wired(m, 'L1'))
  assert.throws(() => readLayout(JSON.stringify({ ...m, curves: [{ ...m.curves![0], shunting: 'yes' }] })), /Invalid curve/)
})
