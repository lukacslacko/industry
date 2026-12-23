import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout, restoreDraft, output, saveId } from '../src/yard/files'
import { problems, project, siding, type Layout } from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { Network } from '../src/yard/network'
import { diagram } from '../src/yard/drawing'
import { curveEnd, dieselAxle, wagonAxle, yardMark } from '../src/track'
import { switchEnd } from '../src/points'
import { initial, tick, type Sim } from '../src/sim'
const json = readFileSync(new URL('../yards/sajo.json', import.meta.url), 'utf8')
const yard = () => readLayout(json)
test('the editor and live plan show the same clearance bars and the live plan tracks individual brakes', () => {
  const m = yard(),
    t = m.tasks[0],
    g = new Shift(m, t)
  const plan = () => diagram(m, t, '', '', g)
  for (const p of m.switches) {
    const mark = '<title>Clearance · ' + p.id + '</title>'
    assert.ok(diagram(m, t).includes(mark))
    assert.ok(plan().includes(mark))
  }
  const applied = () => plan().match(/<title>Handbrake on<\/title>/g)?.length ?? 0
  assert.equal(applied(), 0)
  g.handbrake('H3')
  assert.equal(applied(), 1)
  g.handbrake('D07')
  assert.equal(applied(), 2)
  g.handbrake('H3')
  assert.equal(applied(), 1)
  g.handbrake('D07')
  assert.equal(applied(), 0)
})

test('power off coasts in either direction in both modes, with service braking still effective', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0])
  g.road('R3')
  const start = g.engine.x
  const free = { brake: 0, pressure: 0, power: 0 }
  Object.assign(g.s, free, { v: 10 / 3.6 })
  const q: Sim = {
    ...initial('grain'),
    ...free,
    phase: 'clearI2',
    s: 150,
    car: 162,
    coupled: true,
    handbrake: false,
    dir: -1,
    v: -10 / 3.6,
  }
  for (let i = 0; i < 600; i++) {
    g.tick()
    tick(q)
  }
  assert.ok(g.s.v * 3.6 > 8.95 && g.s.v * 3.6 < 9.2)
  assert.ok(g.engine.x - start > 26 && 150 - q.s > 26)
  assert.equal(q.v, -g.s.v)
  g.brake()
  q.brake = 1
  for (let i = 0; i < 360; i++) {
    g.tick()
    tick(q)
  }
  assert.equal(g.s.v, 0)
  assert.equal(q.v, 0)
  assert.equal(g.s.penalty, 0)
})

test('a trailing movement unlocks at the last axle, with the buffer still over the tips', () => {
  for (const [kind, axle] of [
    ['diesel', dieselAxle],
    ['hopper', wagonAxle],
  ] as const) {
    const m = yard(),
      g = new Shift(m, m.tasks[0])
    const rear = kind === 'diesel' ? g.engine : g.unit('H4')
    const toe = m.switches[0].at
    // A light engine, or the hopper cut running back towards R3.
    if (kind === 'diesel') {
      g.s.stock = [rear]
      g.s.cuts = [[rear.id]]
    }
    const shift = toe - axle + 0.002 - rear.x
    for (const c of g.s.stock) c.x += shift
    g.road('R3')
    Object.assign(g.s, { dir: -1, v: -0.6, power: 0, pressure: 0, brake: 0 })
    assert.match(g.points('P1'), /axles must clear/)
    g.tick()
    assert.ok(rear.x + axle < toe && rear.x + 5.8 > toe)
    const before = g.net.offset(rear, axle, g.s.points)
    assert.match(g.points('P1'), /Diverging/)
    assert.deepEqual(g.net.offset(rear, axle, g.s.points), before)
    assert.ok(!g.net.parked(rear))
    const here = rear.x
    g.tick()
    assert.ok(rear.x < here && g.s.v < 0 && !g.s.penalty)
  }
})
test('a moving cut can restore either path behind it without pulling a wheel off the rail', () => {
  for (const curved of [true, false]) {
    const m = yard(),
      g = new Shift(m, m.tasks[0]),
      p = m.switches[0]
    g.s.stock = [g.engine]
    g.s.cuts = [[g.engine.id]]
    if (curved) g.points(p.id)
    const end = (curved ? 0 : p.at) + switchEnd(curved)
    Object.assign(g.engine, { rail: curved ? p.id : p.from, x: end + dieselAxle - 0.005 })
    Object.assign(g.s, { v: 0.72, pressure: 0, brake: 0 })
    assert.match(g.points(p.id), /axles must clear/)
    g.tick()
    const lastWheel = g.net.offset(g.engine, -dieselAxle, g.s.points)
    assert.ok(lastWheel.x > end)
    const clear = g.net.clearance(g.engine, p.id, 1, g.s.points)
    assert.ok(clear > 0 && Number.isFinite(clear))
    assert.match(g.points(p.id), curved ? /Straight/ : /Diverging/)
    assert.equal(g.net.clearance(g.engine, p.id, 1, g.s.points), clear)
    assert.deepEqual(g.net.offset(g.engine, -dieselAxle, g.s.points), lastWheel)
    assert.ok(!g.net.parked(g.engine))
    assert.equal(g.limit(-1).stop, p.id)
    assert.ok(Math.abs(g.limit(-1).distance - (lastWheel.x - end)) < 1e-5)
    const here = g.engine.x
    g.tick()
    assert.ok(g.engine.x > here)
    const mark = (curved ? 0 : p.at) + (curved ? yardMark.curved : yardMark.straight)
    g.engine.x = mark + 5.8 + 1
    assert.ok(Math.abs(g.limit(-1).distance - (g.engine.x - end - dieselAxle)) < 1e-5)
    if (!curved) assert.ok(g.net.parked(g.engine))
  }
})
test('a wagon can lead past the fouling bar on an unlined branch until its first axle reaches the switchwork', () => {
  for (const correctSwitch of [true, false]) {
    const m = yard(),
      g = new Shift(m, m.tasks[0]),
      wagon = g.unit('H4')
    Object.assign(wagon, { rail: 'B', x: 155 })
    Object.assign(g.engine, { rail: 'B', x: 167 })
    Object.assign(g.s, {
      stock: [wagon, g.engine],
      cuts: [[wagon.id, g.engine.id]],
      dir: -1,
      v: -2,
      brake: 0,
      pressure: 0,
    })

    for (let i = 0; i < 3600 && (wagon.rail !== 'P1' || wagon.x - wagonAxle >= yardMark.curved); i++) g.tick()
    const axle = () => g.net.offset(wagon, -wagonAxle, g.s.points)
    assert.equal(axle().rail, 'P1')
    assert.ok(axle().x < yardMark.curved && axle().x > switchEnd(true))
    assert.equal(g.s.penalty, 0)
    assert.ok(g.s.v < 0)

    if (correctSwitch) {
      g.brake()
      for (let i = 0; i < 360 && g.s.v; i++) g.tick()
      assert.ok(!g.s.v)
      assert.equal(g.s.penalty, 0)
      assert.match(g.points('P1'), /Diverging/)
      assert.notEqual(g.limit().stop, 'P1')
    } else {
      for (let i = 0; i < 3600 && g.s.v; i++) g.tick()
      assert.equal(g.s.v, 0)
      assert.equal(g.s.penalty, 30)
      assert.ok(Math.abs(axle().x - switchEnd(true)) < 1e-5)
      assert.match(g.points('P1'), /Diverging/)
    }
  }
})
test('a fouling wagon blocks the other route even after the lever unlocks', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[1])
  g.road('R3')
  const wagon = g.unit('B17')
  wagon.x = 86 + yardMark.straight + 6.2 - 0.1
  g.s.cuts = [[g.engine.id], [wagon.id]]
  assert.match(g.points('P1'), /Diverging/)
  assert.equal(g.limit().stop, 'B17 fouls P1')
  assert.equal(g.limit().contact, '')
  assert.ok(!g.net.parked(wagon))
  wagon.x += 0.2
  assert.ok(g.net.parked(wagon))
  assert.equal(g.limit().stop, 'Buffers · B')
})
test('a two-ended crossover locks each live end in its own direction', () => {
  const m = yard()
  m.tracks[1].start -= 60
  const g = new Shift(m, m.tasks[0])
  const p = m.switches[0],
    toe = m.tracks[1].start + 60
  Object.assign(g.engine, { rail: 'B', x: toe + dieselAxle - 0.01 })
  assert.match(g.points(p.id), /clear/)
  g.engine.x += 0.02
  assert.match(g.points(p.id), /Diverging/)
  Object.assign(g.engine, { rail: p.id, x: curveEnd - switchEnd(true) - dieselAxle + 0.01 })
  assert.match(g.points(p.id), /clear/)
  g.engine.x -= 0.02
  assert.match(g.points(p.id), /Straight/)
})
test('yard file round trip includes every order, rejects broken references and isolates shifts', () => {
  const m = yard()
  assert.deepEqual(readLayout(output(m)), m)
  assert.notEqual(saveId(m, 0), saveId(m, 1))
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  const bad = (fn: (m: Layout) => void) => {
    const m = yard()
    fn(m)
    assert.throws(() => readLayout(output(m)))
  }
  bad((m) => (m.tasks[1].goals[0].work[0].site = 'Missing'))
  bad((m) => (m.tasks[0].stock[0].id = 'H2'))
  bad((m) => (m.switches[0].from = 'C'))
  bad((m) => (m.sites[0].kind = 'constructor' as never))
  bad((m) => (m.tracks[0].end = 1e9))
  m.tasks[0].stock[1].x++
  assert.ok(problems(m, m.tasks[0]).some((p) => p.includes('overlaps')))
  m.tasks[0].goals[0].work[0].site = 'L'
  assert.ok(problems(m, m.tasks[0]).some((p) => p.includes('cannot load')))
})
test('drawing a turnout creates a usable branch and snapping a second one closes a loop', () => {
  const m = yard()
  m.tasks[0].goals = []
  m.sites = []
  m.roads = []
  m.tracks.splice(1)
  m.switches = []
  const p = siding(m, m.tracks[0], 90, 1, 1, 76, 18)
  const q = siding(m, m.tracks[0], 282, -1, 1, 56, 18)
  assert.equal(m.tracks.length, 2)
  m.tracks[0].end = 305
  m.tracks[1].end = 282 - 59
  assert.deepEqual(problems(m, m.tasks[0]), [])
  const net = new Network(m)
  const start = { rail: 'A', x: 14 }
  const a = net.offset(start, 76 + curveEnd + 12, [p, q])
  assert.equal(a.rail, m.tracks[1].id)
  const b = net.offset(a, 62 + curveEnd + 4, [p, q])
  assert.equal(b.rail, 'A')
  assert.ok(Math.abs(b.x - 286) < 1e-6)
  assert.ok(Math.abs(net.offset(b, -(76 + curveEnd * 2 + 74 + 4), [p, q]).x - start.x) < 1e-6)
  assert.equal(net.trace(start, 1, [p]).stop, q)
  for (const id of [p, q])
    for (const x of [0, curveEnd]) assert.ok(Math.abs(project(m, { rail: id, x }).yaw) < 1e-6)
})
function drive(g: Shift, to: string, rail: string, x: number) {
  const p = g.unit(to)
  const d = g.net.pathDistance(p, { rail, x }, g.s.points)
  assert.ok(isFinite(d), 'Route to ' + rail + ' from ' + JSON.stringify(p))
  if (g.s.dir * d < 0) assert.equal(g.reverse(), '')
  for (let i = 0; i < 20000; i++) {
    const delta = g.net.pathDistance(p, { rail, x }, g.s.points) * g.s.dir
    if (delta < 0.01) break
    assert.ok(g.limit().distance > 0.001, 'Stopped at ' + JSON.stringify(g.limit()))
    g.s.v = g.s.dir * Math.min(delta < 0.2 ? 0.45 : 3, delta * 60)
    g.tick()
  }
  for (let i = 0; i < 180 && g.s.buffer; i++) g.tick()
  assert.ok(!g.s.buffer)
  g.s.v = 0
  assert.equal(p.rail, rail)
  assert.ok(Math.abs(p.x - x) < 0.015, to + ' reached ' + p.x + ' instead of ' + x)
}
function processCar(g: Shift, id: string) {
  const op = g.available().find((a) => a.car === id)
  assert.ok(op)
  g.start(op)
  assert.ok(g.throttle(1))
  for (let i = 0; i < 370; i++) g.tick()
  assert.ok(!g.s.service)
}
function fillHopper(g: Shift, id: string) {
  drive(g, id, 'M', 231.25)
  processCar(g, id)
  assert.equal(g.s.half[id], 0)
  assert.equal(g.unit(id).loaded, false)
  assert.equal(g.available().length, 0)
  drive(g, id, 'M', 236.75)
  assert.ok(g.limit().distance > 2)
  processCar(g, id)
  assert.equal(g.unit(id).loaded, true)
  assert.equal(g.s.history.filter((h) => h.car === id).length, 1)
}
test('the longer M keeps old example shifts and leaves custom yards untouched', () => {
  const previous = yard()
  previous.tracks[2].end = 254
  const saves = new Map([[saveId(previous, 0), 'in progress']])
  const storage = {
    getItem: (k: string) => saves.get(k) ?? null,
    setItem: (k: string, v: string) => saves.set(k, v),
  }
  const result = restoreDraft(output(previous), yard(), storage)
  assert.equal(result.tracks[2].end, 258)
  assert.equal(saves.get(saveId(result, 0)), 'in progress')
  previous.tasks[0].name = 'Edited'
  assert.deepEqual(restoreDraft(output(previous), yard(), storage), previous)
})
test('the four hoppers can be worked in two cuts, saved mid-shift and made up in a different order', () => {
  const m = yard(),
    t = m.tasks[0]
  let g = new Shift(m, t)
  assert.equal(g.train.length, 5)
  assert.equal(g.limit().stop, 'Road R3')
  g.road('R3')
  drive(g, 'H4', 'A', 91)
  assert.match(g.points('P1'), /clear/)
  assert.match(g.road('R3'), /Clear/)
  drive(g, 'H3', 'A', 218)
  g.handbrake('H3')
  g.split(3)
  assert.deepEqual(g.train, ['D07', 'H1', 'H2'])
  drive(g, 'H2', 'A', 148)
  g.points('P2')
  fillHopper(g, 'H2')
  fillHopper(g, 'H1')
  assert.ok(Math.abs(g.limit().distance - 2.65) < 0.02)
  drive(g, 'H2', 'A', 77)
  g.points('P2')
  g.points('P1')
  drive(g, 'H2', 'B', 244)
  g.handbrake('H1')
  g.split(1)
  drive(g, 'D07', 'A', 59)
  g.points('P1')
  g = new Shift(m, t, JSON.stringify(g.s))
  assert.equal(g.s.history.length, 2)
  assert.ok(!g.complete)
  drive(g, 'D07', 'A', 206)
  assert.equal(g.limit().contact, 'H3')
  g.join()
  assert.match(g.throttle(1), /handbrake on H3/)
  g.handbrake('H3')
  drive(g, 'H4', 'A', 150)
  g.points('P2')
  fillHopper(g, 'H4')
  fillHopper(g, 'H3')
  drive(g, 'H4', 'A', 77)
  g.points('P2')
  g.points('P1')
  drive(g, 'H4', 'B', 219.2)
  g.join()
  g.handbrake('H1')
  assert.deepEqual(g.train, ['D07', 'H3', 'H4', 'H1', 'H2'])
  g.road('R3')
  assert.ok(!g.complete)
  g.handbrake('H3')
  g.split(1)
  assert.ok(g.complete)
  assert.equal(g.s.penalty, 0)
})

test('warehouse accepts a parked wagon, remembers a partial unload and requires the road open', () => {
  const m = yard()
  let g = new Shift(m, m.tasks[1])
  g.points('P1')
  g.road('R3')
  drive(g, 'B17', 'B', 239.6)
  assert.match(g.start(), /Align/)
  drive(g, 'B17', 'B', 241)
  g.handbrake('B17')
  g.split(1)
  assert.match(g.start(), /unload/)
  for (let i = 0; i < 120; i++) g.tick()
  g = new Shift(m, m.tasks[1], JSON.stringify(g.s))
  assert.equal(g.s.history.length, 0)
  for (let i = 0; i < 250; i++) g.tick()
  assert.equal(g.unit('B17').loaded, false)
  assert.equal(g.s.history.length, 1)
  assert.equal(g.complete, false)
  g.road('R3')
  assert.equal(g.complete, true)
})
test('timber and oil work may be interleaved, with both wagons returning as one group', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[2])
  g.road('R3')
  drive(g, 'T21', 'A', 209)
  processCar(g, 'T21')
  drive(g, 'G32', 'A', 254)
  processCar(g, 'G32')
  assert.equal(g.progress(g.task.goals[0]).count, 1)
  processCar(g, 'G32')
  drive(g, 'G32', 'A', 78)
  g.points('P1')
  drive(g, 'G32', 'B', 184)
  g.road('R3')
  assert.equal(g.complete, false)
  g.handbrake(g.train[1])
  g.split(1)
  assert.equal(g.complete, true)
  assert.deepEqual(
    g.s.history.map((h) => h.action),
    ['unload', 'unload', 'load'],
  )
})
test('clearance follows the rear buffer across the curve. A different instruction never moves a vehicle', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[1])
  g.road('R3')
  const before = structuredClone(g.s.stock)
  assert.equal(g.guidance().delta, Infinity)
  g.points('P1')
  const original = g.guidance().delta
  assert.ok(original > 215)
  g.s.command = { car: 'B17', target: 'track', id: 'B', x: 231 }
  assert.ok(Math.abs(g.guidance().delta - original + 10) < 1e-6)
  assert.deepEqual(g.s.stock, before)
  g.s.command = { car: 'D07', target: 'clear', id: 'P1' }
  assert.ok(Math.abs(g.guidance().delta - (86 - 14 + curveEnd + 6.6)) < 1e-6)
  drive(g, 'B17', 'P1', 17)
  assert.match(g.points('P1'), /clear/)
  drive(g, 'B17', 'B', 160)
  // The B end is a plain continuation. Clear still guides the whole
  // cut onto B, but the live end can already be set behind the diesel.
  const left = g.guidance().delta
  const wheel = g.net.offset(g.engine, -dieselAxle, g.s.points)
  assert.equal(wheel.rail, 'P1')
  assert.match(g.points('P1'), /Straight/)
  assert.deepEqual(g.net.offset(g.engine, -dieselAxle, g.s.points), wheel)
  assert.equal(g.guidance().delta, left)
  assert.match(g.points('P1'), /Diverging/)
  drive(g, 'D07', 'B', 152)
  assert.equal(g.guidance().flag, 'stop')
  g.reverse()
  assert.ok(g.guidance().delta < -75)
  drive(g, 'B17', 'A', 79)
  assert.equal(g.guidance().flag, 'stop')
  assert.match(g.points('P1'), /Straight/)
})
test('a diesel can collect at the other end, cut behind it and run without goals', () => {
  const m = yard(),
    t = m.tasks[1]
  t.goals = []
  t.stock[0].x = 50
  const g = new Shift(m, t)
  assert.deepEqual(g.train, ['D07'])
  g.reverse()
  g.s.command = { car: 'D07', target: 'couple', id: '' }
  assert.equal(g.guidance().delta, -12)
  drive(g, 'D07', 'A', 38)
  assert.match(g.join(), /Coupled/)
  assert.deepEqual(g.train, ['B17', 'D07'])
  g.split(1)
  assert.deepEqual(g.train, ['D07'])
  assert.equal(g.complete, false)
})
test('driver commands apply gradual brakes and the first closed crossing stops a movement', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0])
  g.throttle(5)
  g.tick()
  assert.ok(g.s.pressure > 0.9 && g.s.pressure < 1)
  assert.equal(g.s.v, 0)
  for (let i = 0; i < 620; i++) g.tick()
  assert.equal(g.s.v, 0)
  assert.equal(g.s.penalty, 40)
  assert.equal(g.s.brake, 1)
  assert.ok(g.limit().distance < 1e-7)
  g.road('R3')
  g.throttle(5)
  for (let i = 0; i < 620; i++) g.tick()
  assert.ok(g.s.v > 1)
  assert.match(g.split(1), /Stop/)
  assert.match(g.points('P1'), /Diverging/)
  g.brake(0.6)
  for (let i = 0; i < 900; i++) g.tick()
  assert.ok(g.stopped)
  assert.equal(g.s.pressure, 0.6)
})

test('a final load can be requested without prescribing a site. Parked groups must fit', () => {
  const m = yard(),
    t = m.tasks[0]
  for (const g of t.goals) g.work = []
  assert.deepEqual(problems(m, t), [])
  for (const g of t.goals) g.rail = 'M'
  assert.ok(problems(m, t).some((e) => e.includes('49.6 m on M')))
  m.sites = m.sites.filter((s) => s.kind !== 'grain')
  assert.ok(problems(m, t).some((e) => e.includes('final load')))
})
test('a curve joining two dead ends is a continuous path with no hidden switch', () => {
  const m = yard(),
    t = m.tasks[1]
  m.switches.splice(1)
  m.tracks.splice(2)
  m.tracks[0].end = 86
  m.sites = m.sites.filter((s) => s.id === 'W')
  m.roads = []
  assert.deepEqual(problems(m, t), [])
  const g = new Shift(m, t)
  assert.match(g.points('P1'), /No switch/)
  drive(g, 'B17', 'B', 241)
  drive(g, 'B17', 'A', 26)
})

test('H4 to the elevator calls the road, then slow and stop short of P2, then the spout', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0])
  g.s.command = { car: 'H4', target: 'site', id: 'G' }
  assert.equal(g.guidance().reason, 'Road R3')
  g.road('R3')
  assert.equal(g.guidance().reason, 'Set P2 diverging')
  assert.equal(g.guidance().flag, 'fast')
  assert.ok(Math.abs(g.guidance().distance - 94.8) < 0.001)
  // A different wagon on the same train must still stop its leading buffers here.
  g.s.command.car = 'H1'
  assert.ok(Math.abs(g.guidance().distance - 94.8) < 0.001)
  g.s.command.car = 'H4'
  drive(g, 'H4', 'A', 153)
  assert.equal(g.guidance().flag, 'slow')
  g.s.v = 4
  assert.equal(g.guidance().flag, 'stop')
  g.s.v = 0
  drive(g, 'H4', 'A', 157.95)
  const h = g.guidance()
  assert.equal(h.flag, 'stop')
  assert.equal(h.point, 'P2')
  assert.ok(h.distance < 0.1)
  assert.equal(h.ahead.stop, 'Buffers · A')
  assert.ok(h.ahead.distance > 100)
  assert.deepEqual(g.s.points, [])
  assert.match(g.points('P2'), /Diverging/)
  assert.equal(g.guidance().flag, 'fast')
  assert.equal(g.guidance().blocked, false)
  drive(g, 'H4', 'M', 231.25)
  assert.equal(g.guidance().flag, 'stop')
  assert.ok(Math.abs(g.guidance().delta) < 0.02)
  assert.match(g.guidance().label, /Hatch 1/)
  processCar(g, 'H4')
  assert.match(g.guidance().label, /Hatch 2/)
  assert.ok(Math.abs(g.guidance().delta - 5.5) < 0.02)
})
test('flag advice distinguishes facing, trailing, reverse and unreachable routes', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0])
  g.road('R3')
  g.points('P1')
  g.s.command = { car: 'H4', target: 'track', id: 'M', x: 234 }
  assert.equal(g.guidance().reason, 'Set P1 straight')
  g.points('P1')
  assert.equal(g.guidance().reason, 'Set P2 diverging')
  drive(g, 'H4', 'A', 171)
  assert.equal(g.guidance().flag, 'stop')
  assert.equal(g.guidance().reason, 'Check route')
  g.s.command = { car: 'D07', target: 'track', id: 'A', x: 14 }
  assert.equal(g.guidance().reason, 'Reverse')
  g.reverse()
  g.points('P1')
  const h = g.guidance()
  assert.equal(h.reason, 'Set P1 straight')
  assert.ok(Math.abs(h.distance - (g.engine.x - dieselAxle - 86 - switchEnd(false))) < 0.001)
  g.s.command.x = 96
  assert.equal(g.guidance().reason, 'Set P1 straight')
  const branch = { ...g.unit('H4'), rail: 'M', x: 245 }
  const change = g.net.nextChange(branch, { rail: 'A', x: 120 }, -1, [])
  assert.equal(change?.id, 'P2')
  assert.ok(change?.diverging)
  assert.ok(Math.abs(change.distance - (245 - 224 + curveEnd - switchEnd(true) - wagonAxle)) < 0.001)
})

test('no approach signal towards an empty buffer stop or an unreachable clearance point', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0])
  g.road('R3')
  g.s.command = { car: 'D07', target: 'couple', id: '' }
  assert.equal(g.guidance().flag, 'stop')
  assert.equal(g.guidance().reason, 'No wagon ahead')
  g.points('P1')
  g.s.command = { car: 'H4', target: 'clear', id: 'P2' }
  assert.equal(g.guidance().flag, 'stop')
  assert.equal(g.guidance().reason, 'Check route')
})
