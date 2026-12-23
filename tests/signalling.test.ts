import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { blank, get, size, problems, shuntIssue, type Layout, type Side } from '../src/yard/layout'
import { readLayout, output, saveId } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { groupYard, moveStation, stationFile, copyStation, stationView } from '../src/yard/district'
import { yardMark } from '../src/track'
import { removal } from '../src/yard/removal'
import { drawStraight, initialBlock, placeBlock } from '../src/yard/blocks'
import { drawDiagonal } from '../src/yard/diagonal'

function stations() {
  const m = readLayout(readFileSync('yards/district.json', 'utf8'))
  m.sites = []
  m.tasks = [{ name: 'Entry', stock: m.tasks[0].stock, goals: [] }]
  m.tracks.push({ id: 'B2', start: 585, end: 725, station: 'ST2', y: -27, wired: true })
  m.switches.push({ id: 'P1', from: 'B1', to: 'B2', dir: 1, at: 540, span: 45 })
  return m
}
const drive = (m: Layout) => {
  assert.deepEqual(problems(m, m.tasks[0]), [])
  const g = new Shift(m, m.tasks[0])
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
  return g
}
const stock = (m: Layout, rail: string, x: number) =>
  m.tasks[0].stock.push({ id: 'W', kind: 'box', loaded: false, rail, x })
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))
test('a passenger departure needs the trailing switch lined but no board on its lit rear', () => {
  const m = stations()
  m.tasks[0].stock = [{ id: 'M1', kind: 'passenger', rail: 'B2', x: 650, loaded: false }]
  assert.deepEqual(problems(m, m.tasks[0]), [])
  const g = new Shift(m, m.tasks[0])
  const exit = get(m.signals!, 'S2')
  g.reverse()
  const points = [...g.s.points]
  assert.match(g.request(), /Set P1 diverging/)
  assert.deepEqual(g.s.points, points)
  assert.equal(g.s.authority, undefined)
  g.points('P1')
  assert.equal(g.clearSignal(exit), false)
  assert.match(g.request(), /Clear to Gömöri on L1/)
  assert.equal(g.clearSignal(exit), true)
  assert.deepEqual(g.s.boards, [])
  assert.equal(resume(g).clearSignal(exit), true)
})
test('a lone diesel still needs the indicated tail socket before it can depart', () => {
  const m = stations()
  m.tasks[0].stock = [{ id: 'D1', kind: 'diesel', rail: 'B1', x: 650, loaded: false }]
  const g = new Shift(m, m.tasks[0])
  g.reverse()
  assert.match(g.request(), /tail board.*D1 \(→\).*Find rear.*E/)
  assert.equal(g.s.authority, undefined)
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
  assert.match(g.request(), /Clear to Gömöri on L1/)
})
test('departure advice distinguishes an exit behind, a trailing switch and locked points', () => {
  const m = stations()
  m.tasks[0].stock = [{ id: 'M1', kind: 'passenger', rail: 'B1', x: 650, loaded: false }]
  const g = new Shift(m, m.tasks[0])
  assert.match(g.request(), /S2 OUT is behind.*X/)
  g.reverse()
  g.points('P1')
  assert.match(g.request(), /Set P1 straight/)
  g.s.stock.push({ id: 'W', kind: 'box', rail: 'B1', x: 540, loaded: false })
  assert.match(g.request(), /W axles must clear P1/)
  assert.equal(g.s.authority, undefined)
})
test('departure requests require a free line, including overhanging buffers, and reverse cancels', () => {
  const m = stations()
  stock(m, 'B2', 650)
  const g = drive(m)
  const w = g.unit('W')
  const s = m.signals![0]
  assert.equal(g.clearSignal(s), false)
  Object.assign(w, { rail: 'B1', x: 503 })
  assert.match(g.request(), /L1 occupied by W/)
  Object.assign(w, { rail: 'L1', x: 230 })
  assert.match(g.request(), /L1 occupied by W/)
  assert.equal(g.s.authority, undefined)
  Object.assign(w, { rail: 'B2', x: 650 })
  assert.match(g.request(), /Clear/)
  assert.equal(g.clearSignal(s), true)
  g.reverse()
  assert.equal(g.clearSignal(s), false)
  assert.equal(g.s.authority, undefined)
})
test('entry reads the selected road, its first partition and clear space between interference markers', () => {
  const m = stations()
  stock(m, 'B1', 641)
  const g = drive(m)
  assert.deepEqual(g.indications(), [])
  assert.match(g.request(), /Clear/)
  assert.equal(g.clearSignal(m.signals![0]), true)
  assert.equal(g.limit().stop, 'Entry S2')
  const entry = () => g.indications().find((a) => a.kind === 'Entry')!
  assert.match(entry().reason, /W/)
  assert.match(g.points('P1'), /Diverging/)
  assert.equal(entry().clear, true)
  assert.equal(entry().track, 'B2')
  assert.equal(entry().available, 140)
  assert.equal(
    entry().required,
    g.s.stock.filter((c) => c.id !== 'W').reduce((n, c) => n + size(c), 0),
  )
  assert.equal(resume(g).indications()[0].clear, true)
  g.points('P1')
  assert.equal(entry().clear, false)
  m.shunts = [{ id: 'H1', rail: 'B1', x: 618, facing: 0 }]
  const h = drive(m)
  h.request()
  const [arrival, signal] = h.indications()
  assert.equal(arrival.clear, true)
  assert.equal(arrival.end, 'H1')
  assert.ok(Math.abs(arrival.available - (618 - 1 - 540 - yardMark.straight)) < 0.00001)
  assert.equal(signal.clear, false)
  assert.equal(h.limit().stop, 'Shunt H1')
  h.unit('W').x = 623
  assert.equal(h.limit().stop, 'Entry S2', 'a buffer projects across the shunt head')
  m.shunts[0].x = 595
  const k = drive(m)
  k.request()
  assert.equal(k.limit().stop, 'Entry S2')
  assert.match(k.indications()[0].reason, /too short/)
})
test('entry cannot use a long approach or the track beyond the exit throat to fit the train', () => {
  const m = stations()
  const t = get(m.tracks, 'B2')
  t.end = 605
  let g = drive(m)
  g.points('P1')
  g.request()
  assert.equal(g.indications()[0].available, 20)
  assert.match(g.indications()[0].reason, /too short/)
  assert.equal(g.limit().stop, 'Entry S2')
  t.end = 750
  m.tracks.push({ id: 'B3', station: 'ST2', start: 470, end: 575, y: -45, wired: true })
  m.switches.push({ id: 'P2', from: 'B1', to: 'B3', dir: -1, at: 620, span: 45 })
  g = drive(m)
  g.request()
  assert.ok(Math.abs(g.indications()[0].available - (80 - 2 * yardMark.straight)) < 0.001)
  assert.equal(g.limit().stop, 'Entry S2')
})
test('a facing double slip measures from its far bar and an open exit has no receiving length', () => {
  const m = stations()
  m.tracks.pop()
  m.switches = []
  placeBlock(m, { x: 660, y: -36 }, { ...initialBlock, shape: 'double', station: 'ST2' })
  let g = drive(m)
  g.request()
  const j = g.net.junctions.find((j) => j.through)!
  assert.equal(g.indications()[0].available, 700 - j.zones[0].end)
  assert.equal(g.limit().stop, 'Entry S2')
  const lever = j.arms[0].id
  g.points(lever)
  const tip = get(m.tracks, g.indications()[0].track)
  assert.equal(tip.start, tip.end)
  assert.equal(g.indications()[0].available, 0)
  assert.equal(g.limit().stop, 'Entry S2')
  drawStraight(m, { x: tip.end, y: tip.y }, { x: 798, y: tip.y }, tip.station, tip)
  tip.wired = true
  g = drive(m)
  g.request()
  g.points(lever)
  assert.equal(g.lights().entry, undefined)
  assert.match(g.indications()[0].reason, /Wire ends/)
  m.diagonals![0].wired = true
  g = drive(m)
  g.request()
  g.points(lever)
  assert.equal(g.lights().entry, 'S2')
  assert.ok(Math.abs(g.indications()[0].available - 87) < 1e-6)
})
test('an exit turnout set against the arrival still leaves a usable berth up to its bar', () => {
  const m = stations()
  m.tracks.push({ id: 'B3', station: 'ST2', start: 470, end: 630, y: -45, wired: true })
  m.switches.push({ id: 'P2', from: 'B1', to: 'B3', dir: -1, at: 675, span: 45 })
  const g = drive(m)
  g.request()
  for (let i = 0; i < 2; i++) {
    const [entry] = g.indications()
    assert.equal(entry.clear, true)
    assert.equal(entry.end, 'P2 clearance')
    assert.ok(Math.abs(entry.available - (135 - 2 * yardMark.straight)) < 1e-6)
    assert.deepEqual(
      entry.locks.map((l) => l.id),
      ['P1'],
    )
    g.points('P2')
  }
})
test('a red entry stops the first buffer on the line. Relining the points releases it and locks the route under the train', () => {
  const m = stations()
  stock(m, 'B1', 648)
  let g = drive(m)
  g.request()
  g.throttle(5)
  for (let i = 0; i < 6000 && !g.s.penalty; i++) g.tick()
  assert.equal(g.s.penalty, 30)
  assert.equal(g.s.block, 'L1')
  assert.ok(g.limit().distance < 1e-6)
  assert.equal(g.engine.rail, 'L1')
  assert.equal(g.clearSignal(m.signals![0]), false)
  assert.match(g.points('P1'), /Diverging/)
  assert.ok(g.indications()[0].clear)
  g.throttle(4)
  for (let i = 0; i < 500 && g.indications().length; i++) g.tick()
  assert.equal(g.indications().length, 0)
  assert.equal(g.s.block, 'L1')
  assert.match(g.points('P1'), /locked by Entry S2/)
  g = resume(g)
  assert.match(g.points('P1'), /locked/)
  for (let i = 0; i < 4000 && g.engine.rail !== 'B2'; i++) g.tick()
  assert.equal(g.engine.rail, 'B2')
  assert.equal(g.s.block, undefined)
})

function local(dir: Side = 1) {
  const m = blank()
  m.tracks = [{ id: 'A', start: 0, end: 320, y: 0 }]
  m.tasks[0].stock = [{ id: 'D', kind: 'diesel', rail: 'A', x: dir === 1 ? 35 : 285, loaded: false }]
  return m
}
test('H-P6 reads the ladder from T3 to T1 independently of the reverser and selected engine', () => {
  const m = blank()
  m.tracks = [
    { id: 'T1', start: -189, end: 189, y: 0, wired: true, through: true },
    { id: 'T2', start: -105, end: 105, y: 9, through: true },
    { id: 'T3', start: -189, end: 189, y: 18 },
  ]
  for (const d of [-1, 1]) drawDiagonal(m, { x: 150 * d, y: 0 }, { x: 105 * d, y: 9 })
  for (const d of [-1, 1]) drawDiagonal(m, { x: 105 * d, y: 9 }, { x: 60 * d, y: 18 })
  m.tasks[0].stock = [
    { id: 'D1', kind: 'diesel', rail: 'T3', x: 36, loaded: false },
    { id: 'V1', kind: 'electric', rail: 'T1', x: 93, loaded: false },
    { id: 'H5', kind: 'box', rail: 'T2', x: -39, loaded: false },
  ]
  const g = drive(m)
  const h = get(g.signalling.heads, 'H-P6')
  g.reverse()
  for (const id of ['P2', 'P5', 'P6']) g.points(id)
  assert.equal(g.indications()[0].id, 'H-P5')
  assert.equal(g.lights().low(h), 'Red')
  assert.equal(g.lights().reading(h).blockedPoint, 'P3')
  g.points('P3')
  assert.equal(g.lights().reading(h).track, 'T1')
  assert.equal(g.lights().low(h), 'White')
  const white = g.lights().shunts
  assert.equal(g.reverse(), '')
  assert.equal(g.indications()[0].head, h)
  assert.equal(g.indications()[0].clear, true)
  assert.deepEqual(g.lights().shunts, white)
  g.handbrake('D1')
  assert.equal(g.takeOver('V1'), '')
  assert.deepEqual(g.lights().shunts, white)
  g.unit('V1').x = 174
  assert.equal(g.lights().low(h), 'Red')
  assert.equal(g.lights().reading(h).occupiedBy, 'V1', 'the selected engine occupies its own track')
})
test('paired subdivisions give one physical approach priority even when both engines face away', () => {
  const m = local()
  m.tasks[0].stock.push({ id: 'E', kind: 'diesel', rail: 'A', x: 265, loaded: false })
  m.shunts = [105, 215].map((x, i) => ({ id: 'H' + i, rail: 'A', x, facing: 0 }))
  const g = drive(m)
  const white = (g: Shift) => [...g.lights().shunts].map((h) => [h.id, h.dir])
  assert.deepEqual(white(g), [['H1', -1]])
  assert.equal(g.limit().stop, 'Shunt H0')
  g.reverse()
  assert.deepEqual(white(g), [['H1', -1]])
  assert.deepEqual(white(resume(g)), [['H1', -1]])
  g.unit('E').x = 300
  assert.deepEqual(white(g), [['H0', 1]])
  g.unit('D').x = 103
  assert.deepEqual(white(g), [], 'buffers overlapping the post occupy both sections')
})
test('one-way signals read their own sections even in a preview with no driver', () => {
  const m = local()
  m.tasks[0].stock = []
  m.shunts = [95, 205].map((x, i) => ({ id: 'H' + i, rail: 'A', x, facing: 1 }))
  stock(m, 'A', 155)
  const g = new Shift(m, m.tasks[0])
  const [first, second] = g.signalling.heads
  assert.deepEqual(g.indications(), [])
  assert.equal(g.lights().low(first), 'Red')
  assert.equal(g.lights().low(second), 'White')
  g.unit('W').x = 250
  assert.equal(g.lights().low(first), 'White')
  assert.equal(g.lights().low(second), 'Red')
})
test('ordinary yard tracks are on sight until subdivided, and a pair never clears against itself', () => {
  for (const dir of [1, -1] as Side[]) {
    const m = local(dir)
    stock(m, 'A', dir === 1 ? 225 : 95)
    function start() {
      const g = drive(m)
      if (dir === -1) g.reverse()
      return g
    }
    const a = start()
    assert.equal(a.indications().length, 0)
    assert.equal(a.limit().contact, 'W')
    m.shunts = [
      { id: 'H1', rail: 'A', x: 105, facing: 0 },
      { id: 'H2', rail: 'A', x: 215, facing: 0 },
    ]
    const g = start()
    const before = dir === 1 ? 'H1' : 'H2',
      after = dir === 1 ? 'H2' : 'H1'
    assert.deepEqual(
      g.indications().map((i) => [i.id, i.clear]),
      [
        [before, true],
        [after, false],
      ],
    )
    assert.deepEqual(
      [...g.lights().shunts].map((h) => [h.id, h.dir]),
      [[before, dir]],
    )
    assert.equal(g.limit().stop, 'Shunt ' + after)
    g.unit('W').x = 161
    assert.match(g.indications()[0].reason, /W/)
    assert.equal(g.lights().shunts.size, 0)
    assert.equal(g.limit().stop, 'Shunt ' + before)
    for (const h of m.shunts) h.facing = -dir as Side
    assert.equal(start().limit().contact, 'W')
  }
})
test('one shunt request lights only the facing head up to the nearest buffers and can be withdrawn', () => {
  for (const dir of [1, -1] as Side[]) {
    const m = local(dir)
    m.shunts = [95, 225].map((x, i) => ({ id: 'H' + i, rail: 'A', x, facing: 0 }))
    stock(m, 'A', 160)
    let g = drive(m)
    if (dir < 0) g.reverse()
    const [red, beyond] = g.indications()
    assert.equal(g.lights().low(red.head!), 'Red')
    assert.match(g.requestShunt(), /permitted to W/)
    assert.equal(g.limit().contact, 'W')
    assert.equal(g.lights().low(red.head!), 'RedWhite')
    assert.equal(g.lights().low(beyond.head!), 'Red')
    assert.ok(g.signalling.heads.filter((h) => h.dir === -dir).every((h) => g.lights().low(h) === 'Red'))
    assert.match(g.request(), /cancel the shunt/)
    g = resume(g)
    assert.equal(g.indications()[0].callOn, 'W')
    assert.match(g.cancelShunt(), /cancelled/)
    assert.match(g.limit().stop, /Shunt H/)
    assert.equal(g.throttle(2), '')
    assert.match(g.requestShunt(), /Stop/)
    g.brake()
    assert.match(g.requestShunt(), /permitted/)
    assert.equal(g.reverse(), '')
    assert.equal(g.s.shunt, undefined)
    assert.ok(g.signalling.heads.every((h) => g.lights().low(h) === 'Red'))
  }
})

test('a diverging turnout limits unsignalled moves in either direction until the last buffer passes', () => {
  for (const dir of [1, -1] as Side[]) {
    const m = local()
    m.tracks.push({ id: 'B', start: 210, end: 440, y: 9 })
    m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 165, span: 45 })
    if (dir < 0) Object.assign(m.tasks[0].stock[0], { rail: 'B', x: 345 })
    const g = drive(m)
    if (dir < 0) g.reverse()
    if (dir > 0) assert.equal(g.speedLimit(), undefined, 'straight road')
    else assert.equal(g.limit().stop, 'P', 'the trailing approach ends at the closed blades')
    g.points('P')
    assert.deepEqual(g.indications(), [])
    const turn = g.net.trace(g.engine, dir, g.s.points).spans.find((s) => s.rail === 'P')!
    const from = turn.offset - size(g.engine) / 2
    const until = turn.offset + turn.length + size(g.engine) / 2
    assert.deepEqual(g.speedLimit(), { kmh: 30, at: 'P', distance: from })
    g.throttle(5)
    let before = 0, during = 0
    for (let n = 0; n < 8000 && Math.abs(g.s.travel) < until + 50; n++) {
      g.tick()
      const speed = Math.abs(g.s.v) * 3.6
      const d = Math.abs(g.s.travel)
      if (d < from) before = Math.max(before, speed)
      else if (d < until) {
        assert.ok(speed <= 30 + 1e-6)
        assert.equal(g.speedLimit()?.distance, 0)
        during++
      }
    }
    assert.ok(before > 35 && during > 300)
    assert.ok(Math.abs(g.s.v) * 3.6 > 35)
    assert.equal(g.speedLimit(), undefined)
    assert.equal(g.s.penalty, 0)
  }
})

test('a late change from a straight to a diverging road brakes over the remaining approach', () => {
  const m = local()
  m.tracks.push({ id: 'B', start: 210, end: 440, y: 9 })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 165, span: 45 })
  const g = drive(m)
  g.throttle(5)
  for (let n = 0; n < 1800 && g.engine.x < 130; n++) g.tick()
  const before = g.s.v
  assert.ok(before * 3.6 > 45)
  assert.match(g.points('P'), /Diverging/)
  g.tick()
  assert.ok(g.s.v < before && g.s.v > before - 0.1)
  for (let n = 0; n < 600 && g.speedLimit()?.distance; n++) g.tick()
  assert.equal(g.speedLimit()?.distance, 0)
  assert.ok(Math.abs(g.s.v * 3.6 - 30) < 1e-6)
})

test('full power cannot exceed 10 on a restricted approach and reversing keeps the passed route locked', () => {
  const m = local()
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9, through: true })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  stock(m, 'B', 201)
  const g = drive(m)
  g.points('P')
  assert.match(g.requestShunt(), /permitted to W/)
  assert.equal(g.throttle(5), '')
  for (let n = 0; n < 2200 && !g.s.shunt?.used; n++) {
    g.tick()
    assert.ok(g.s.v * 3.6 <= 10 + 1e-6)
  }
  assert.equal(g.s.shunt?.used, true)
  assert.ok(Math.abs(g.s.v * 3.6 - 10) < 1e-6)
  g.brake()
  for (let n = 0; n < 600 && !g.stopped; n++) g.tick()
  assert.equal(g.reverse(), '')
  assert.equal(g.s.shunt, undefined)
  assert.match(g.points('P'), /locked/)
  g.throttle(2)
  for (let n = 0; n < 1200 && g.s.locks.length; n++) g.tick()
  assert.equal(g.s.locks.length, 0)
  assert.match(g.points('P'), /Straight/)
})

test('a restricted move reserves the open gate and the held road, and stops at bare wire', () => {
  const m = local()
  m.tracks[0].wired = true
  m.tasks[0].stock[0].kind = 'electric'
  m.shunts = [{ id: 'H', rail: 'A', x: 65, facing: 1 }]
  m.gates = [{ id: 'G', rail: 'A', x: 155 }]
  m.roads = [{ id: 'R', x: 110, y: -70, x2: 110, y2: 70 }]
  stock(m, 'A', 255)
  const g = drive(m)
  assert.match(g.requestShunt(), /Road R/)
  g.road('R')
  assert.match(g.requestShunt(), /Gate G/)
  g.gate('G')
  assert.match(g.requestShunt(), /permitted/)
  assert.match(g.road('R'), /reserved/)
  assert.match(g.gate('G'), /reserved/)
  g.cancelShunt()
  assert.match(g.road('R'), /open/)
  assert.match(g.gate('G'), /closed/)
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9 })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  m.gates = []
  m.roads = []
  m.tasks[0].stock[1].rail = 'B'
  const h = drive(m)
  h.points('P')
  assert.match(h.requestShunt(), /Wire ends/)
  assert.equal(h.s.shunt, undefined)
  assert.equal(h.lights().low(h.indications()[0].head!), 'Red')
})

test('a fouled road, another train’s lock and a station hold can never be called past', () => {
  const m = stations()
  stock(m, 'B1', 665)
  m.tasks[0].stock.push({ id: 'F', kind: 'flat', rail: 'B2', x: 644, loaded: false })
  const g = drive(m)
  g.request()
  assert.match(g.requestShunt(), /Cancel departure/)
  g.throttle(3)
  for (let i = 0; i < 5000 && !g.s.block; i++) g.tick()
  assert.equal(g.s.block, 'L1')
  g.brake()
  for (let i = 0; i < 2000 && !g.stopped; i++) g.tick()
  g.holdEntry('S2')
  assert.match(g.requestShunt(), /Held by station master/)
  g.holdEntry('S2')
  const lock = { id: 'P1', engine: 'E', dir: 1 as const, by: 'Shunt H', shunt: true, progress: 5, release: 50 }
  g.s.locks.push(lock)
  assert.match(g.requestShunt(), /reserved for E/)
  g.s.locks = []
  const f = g.unit('F')
  Object.assign(f, { rail: 'P1', x: 10 })
  assert.match(g.requestShunt(), /foul|No clear path/)
  assert.equal(g.s.shunt, undefined)
  Object.assign(f, { rail: 'B2', x: 644 })
  assert.match(g.requestShunt(), /permitted to W/)
  g.holdEntry('S2')
  assert.equal(g.s.shunt, undefined)
  assert.equal(g.limit().stop, 'Entry S2')
  g.holdEntry('S2')
  assert.equal(g.lights().main('S2'), 'Red')
})

test('a facing switch protects the through road, with an on-sight route past it', () => {
  const m = local()
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9, through: true })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  stock(m, 'B', 201)
  let g = drive(m)
  const [head] = g.signalling.heads
  assert.deepEqual(head.routes, [{ approach: 'P', via: 'P', target: 'B' }])
  assert.equal(head.rail, 'A')
  assert.ok(head.x < 90)
  assert.equal(g.indications()[0].reason, 'On sight')
  assert.ok(g.lights().shunts.has(head))
  assert.equal(g.indications()[0].locks[0].id, 'P')
  g.points('P')
  assert.equal(g.lights().shunts.size, 0)
  assert.equal(g.limit().stop, 'Shunt H-P')
  assert.match(g.indications()[0].reason, /W/)
  m.shunts = [{ id: 'H2', rail: 'B', x: 180, facing: 1 }]
  g = drive(m)
  g.points('P')
  assert.equal(g.indications()[0].end, 'H2')
  assert.equal(g.indications()[0].clear, true)
  assert.equal(g.limit().stop, 'Shunt H2')
  g.throttle(2)
  for (let i = 0; i < 3000 && !g.routeLock('P'); i++) g.tick()
  assert.match(g.points('P'), /locked by Shunt H-P/)
  for (let i = 0; i < 3000 && !g.s.penalty; i++) g.tick()
  assert.equal(g.routeLock('P'), undefined)
  assert.equal(g.s.penalty, 30)
  assert.ok(Math.abs(g.engine.x + size(g.engine) / 2 - 179) < 0.001)
})
test('a siding signal stays red from the first passing buffer until the whole cut clears its points', () => {
  for (const side of [-1, 1]) {
    const m = local()
    m.tracks.push({ id: 'B', start: 135, end: 340, y: 9, through: true })
    m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
    stock(m, 'A', 0)
    const [diesel, wagon] = m.tasks[0].stock
    wagon.x = diesel.x + (side * (size(diesel) + size(wagon))) / 2
    const g = drive(m)
    const [h] = g.signalling.heads
    assert.equal(g.lights().low(h), 'White')
    g.throttle(2)
    for (let i = 0; i < 3000 && !g.routeLock('P'); i++) g.tick()
    assert.equal(g.routeLock('P'), 'Shunt H-P')
    for (let i = 0; i < 3000 && g.routeLock('P'); i++) {
      assert.equal(g.lights().low(h), 'Red')
      g.tick()
    }
    assert.equal(g.routeLock('P'), undefined)
    assert.ok(Math.min(g.engine.x, g.unit('W').x) > 90 + yardMark.straight)
    assert.equal(g.lights().low(h), 'White')
  }
})
test('a shunt off a siding cannot pass a wrongly set trailing switch or enter a fouled main track', () => {
  const m = local()
  m.tracks[0].through = true
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9 })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  Object.assign(m.tasks[0].stock[0], { rail: 'B', x: 230 })
  stock(m, 'A', 140)
  const g = drive(m)
  g.reverse()
  assert.match(g.indications()[0].reason, /Set P/)
  g.points('P')
  assert.equal(g.indications()[0].clear, true, 'stock beyond the fork does not obstruct the main')
  g.unit('W').x = 90 + yardMark.straight
  assert.match(g.indications()[0].reason, /W/)
  g.unit('W').x = 55
  assert.equal(g.limit().stop, 'Shunt H-P')
})
test('one approach signal protects all selected roads through a tight ladder, including both slip arcs', () => {
  const m = readLayout(readFileSync('yards/ladder.json', 'utf8'))
  for (const t of m.tracks) t.through = true
  stock(m, 'T1', 135)
  let g = drive(m)
  g.reverse()
  assert.ok(g.signalling.heads.every((h) => h.rail !== 'X1'))
  const [approach] = g.signalling.heads.filter((h) => h.rail === 'A')
  assert.deepEqual(
    approach.routes.map((r) => r.target),
    ['T1', 'T2', 'T3'],
  )
  assert.ok(approach.x > get(m.switches, 'P1').at)
  g.points('P1')
  assert.equal(g.indications().length, 1)
  assert.equal(g.limit().stop, 'Shunt H-P1')
  assert.match(g.indications()[0].reason, /B1/)
  g.points('P2')
  assert.match(g.indications()[0].reason, /W/)
  g.points('P2')
  g.points('P3')
  assert.ok(g.lights().shunts.has(approach))
  assert.equal(g.indications()[0].track, 'T2')
  assert.deepEqual(
    g.indications()[0].locks.map((l) => l.id),
    ['P1', 'P2', 'P3'],
  )
  // From T3 in the other direction the far side of the same double
  // slip leads to the electric, not the clear half of T2.
  m.tasks[0].goals = []
  m.tasks[0].stock = m.tasks[0].stock.filter((c) => c.id !== 'B1')
  Object.assign(get(m.tasks[0].stock, 'D07'), { rail: 'T3', x: 30 })
  g = drive(m)
  assert.match(g.indications()[0].reason, /Set P1/)
  g.points('P1')
  assert.ok(g.indications()[0].clear)
  g.points('P3')
  assert.match(g.indications()[0].reason, /V43/)
  assert.equal(g.limit().stop, 'Shunt H-P5')
})
test('a bypassed turnout cannot shorten a manually protected section', () => {
  const m = local()
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9, through: true })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  m.shunts = [
    { id: 'H1', rail: 'A', x: 55, facing: 0 },
    { id: 'H2', rail: 'A', x: 250, facing: 0 },
  ]
  stock(m, 'A', 203)
  const g = drive(m)
  assert.equal(g.indications()[0].end, 'H2')
  assert.match(g.indications()[0].reason, /W/)
  assert.equal(g.limit().stop, 'Shunt H1')
  g.points('P')
  assert.equal(g.indications()[0].end, 'H-P')
  assert.equal(g.lights().shunts.size, 2)
})
test('signal posts avoid platforms, road lights and gates on horizontal and rotated approaches', () => {
  for (const heading of [0, 1, 2, 3]) {
    const m = local()
    m.tracks[0].heading = heading
    m.tracks.push({ id: 'B', heading, start: 135, end: 340, y: 9, through: true })
    m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
    m.sites.push({ id: 'S', kind: 'platform', x: 64, rail: 'A', side: 1 })
    const h = { id: 'H1', x: 64, rail: 'A', facing: 1 as Side }
    assert.match(shuntIssue(m, h)!, /away from S/)
    assert.match(shuntIssue(m, { ...h, facing: 0 })!, /away from S/)
    assert.equal(shuntIssue(m, { ...h, facing: -1 }), undefined)
    m.gates = [{ id: 'G', rail: 'A', x: 169 }]
    assert.match(shuntIssue(m, { ...h, x: 171 })!, /away from G/)
    assert.match(shuntIssue(m, { ...h, x: 93 })!, /away from P/)
    const auto = drive(m).signalling.heads[0]
    assert.ok(auto.x > 81 && auto.x < 87)
    assert.equal(shuntIssue(m, { ...auto, facing: auto.dir }), undefined)
  }
  const m = local()
  m.roads.push({ id: 'R', x: 159, y: -42, x2: 159, y2: 42 })
  assert.match(shuntIssue(m, { id: 'H', x: 162, rail: 'A', facing: 0 })!, /away from R/)
})
test('braking, reloading or handing over just beyond white keeps the route locked until the original train backs clear', () => {
  const m = local()
  m.tracks.push({ id: 'B', start: 135, end: 340, y: 9, through: true })
  m.switches.push({ id: 'P', from: 'A', to: 'B', dir: 1, at: 90, span: 45 })
  stock(m, 'B', 203)
  m.tasks[0].stock.push({ id: 'E', kind: 'diesel', rail: 'A', x: 13, loaded: false })
  let g = drive(m)
  g.throttle(1)
  for (let i = 0; i < 6000 && !g.routeLock('P'); i++) g.tick()
  g.brake()
  for (let i = 0; i < 1000 && !g.stopped; i++) g.tick()
  assert.ok(g.stopped && g.net.parked(g.engine))
  g = resume(g)
  assert.match(g.points('P'), /locked by Shunt H-P/)
  const saved = g.s.locks[0].progress
  g.handbrake('D')
  assert.equal(g.takeOver('E'), '')
  assert.match(g.points('P'), /locked by D/)
  assert.equal(g.indications()[0].clear, false)
  assert.match(g.indications()[0].reason, /reserved for D/)
  g.handbrake('E')
  g.throttle(2)
  for (let i = 0; i < 240; i++) g.tick()
  g.brake()
  for (let i = 0; i < 1000 && !g.stopped; i++) g.tick()
  assert.ok(g.engine.x > 13)
  assert.equal(g.s.locks[0].progress, saved)
  g.handbrake('E')
  g = resume(g)
  assert.equal(g.takeOver('D'), '')
  g.handbrake('D')
  assert.match(g.points('P'), /locked by Shunt H-P/)
  assert.equal(g.reverse(), '')
  g.throttle(1)
  for (let i = 0; i < 1000 && g.routeLock('P'); i++) g.tick()
  assert.match(g.points('P'), /Diverging/)
  assert.equal(g.limit(1).stop, 'Shunt H-P')
})
test('entry also protects a train returning on an occupied line in reverse', () => {
  const m = stations()
  stock(m, 'A1', 36)
  const g = drive(m)
  g.request()
  assert.equal(g.lights().entry, 'S2')
  g.throttle(4)
  for (let i = 0; i < 4000 && g.unit('F1').rail !== 'L1'; i++) g.tick()
  g.brake()
  for (let i = 0; i < 2000 && !g.stopped; i++) g.tick()
  assert.equal(g.reverse(), '')
  assert.equal(g.s.block, 'L1')
  assert.equal(g.limit().stop, 'Entry S1')
  assert.equal(g.lights().entry, undefined)
  assert.match(g.indications()[0].reason, /W/)
})
test('station moves, copies, rail removal, file checks and shift identity include low heads', () => {
  const m = local()
  const original = saveId(m, 0)
  groupYard(m)
  assert.equal(saveId(m, 0), original)
  m.shunts = [{ id: 'H1', rail: 'A', x: 95, facing: -1 }]
  const key = saveId(m, 0)
  assert.notEqual(key, original)
  m.tracks[0].through = true
  assert.notEqual(saveId(m, 0), key)
  const restored = readLayout(output(m))
  assert.equal(restored.tracks[0].through, true)
  assert.deepEqual(restored.shunts, m.shunts)
  const station = m.stations![0]
  moveStation(m, station, { x: 300, y: -54 })
  assert.equal(m.shunts[0].x, 235)
  const file = stationFile(m, station.id)
  assert.equal(file.shunts![0].x, -65)
  const second = copyStation(m, file, station.id, { x: 900, y: -27 })
  const copy = stationView(m, second)
  assert.equal(copy.shunts!.length, 1)
  assert.equal(copy.shunts![0].x, 835)
  assert.equal(copy.shunts![0].facing, -1)
  assert.equal(copy.shunts![0].rail, copy.tracks[0].id)
  assert.equal(copy.tracks[0].through, true)
  assert.equal(removal(m, copy.tracks[0].id).map.shunts!.length, 1)
  assert.equal(removal(m, 'H1').map.shunts!.length, 1)
  assert.equal(m.shunts.length, 2)
  assert.throws(
    () => readLayout(JSON.stringify({ ...m, shunts: [{ ...m.shunts![0], facing: 2 }] })),
    /Invalid shunting/,
  )
  assert.throws(() => readLayout(JSON.stringify({ ...m, shunts: [{ ...m.shunts![0], rail: 'B' }] })))
  assert.throws(() => readLayout(JSON.stringify({ ...m, tracks: [{ ...m.tracks[0], through: 'no' }] })))
  m.shunts[0].x = m.tracks[0].start + 2
  assert.ok(problems(m, m.tasks[0]).some((s) => s.includes('H1 needs clear track')))
})
