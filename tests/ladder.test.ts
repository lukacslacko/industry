import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout, output, restoreDraft, saveId } from '../src/yard/files'
import {
  blank,
  problems,
  connectCurve,
  geometry,
  plan,
  world,
  ends,
  siding,
  turnoutShape,
  wired,
  get,
  type Side,
} from '../src/yard/layout'
import { layLadder } from '../src/yard/ladder'
import { Shift } from '../src/yard/shift'
import { follow, Network } from '../src/yard/network'
import { equipment, Ground } from '../src/yard/ground'
import { groupYard, copyStation } from '../src/yard/district'
const example = (name = 'ladder') => readLayout(readFileSync('yards/' + name + '.json', 'utf8'))
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))
test('departure board belongs to the actual rear in either direction and travels in the save', () => {
  const m = example('district')
  for (const t of m.tasks) {
    let g = new Shift(m, t)
    assert.match(g.request(), /tail board/)
    assert.ok(!g.s.authority)
    const initial = g.tail
    assert.match(g.board(), /fitted/)
    assert.match(g.request(), /Clear/)
    g = resume(g)
    assert.ok(g.marked && g.s.authority)
    g.reverse()
    assert.ok(!g.marked && !g.s.authority)
    assert.equal(g.tail.end, -initial.end)
    assert.match(g.board(), /fitted/)
    assert.deepEqual(g.s.boards, [g.tail])
    g.reverse()
    g.board()
    g.request()
    g.board()
    assert.ok(!g.s.authority && !g.marked)
    g.throttle(2)
    assert.doesNotMatch(g.board(), /fitted/)
  }
})
test('diesel and V43 have separate consists, brakes, crews and directions on handover', () => {
  const m = example()
  let g = new Shift(m, m.tasks[0])
  assert.deepEqual(problems(m, g.task), [])
  assert.equal(g.solo, false)
  assert.match(g.takeOver('V43'), /handbrake/)
  g.reverse()
  g.handbrake('D07')
  assert.equal(g.takeOver('V43'), '')
  g = resume(g)
  assert.equal(g.solo, true)
  assert.equal(g.engine.id, 'V43')
  assert.equal(g.s.dir, 1)
  assert.match(g.throttle(2), /handbrake/)
  g.handbrake('V43')
  g.reverse()
  g.points('P4')
  assert.match(g.limit().stop, /Wire ends/)
  g.handbrake('V43')
  assert.equal(g.takeOver('D07'), '')
  assert.equal(g.s.dir, -1)
  assert.equal(g.solo, false)
  assert.deepEqual(g.train, ['D07'])
})
test('station rails default to bare, interstation lines to wired, with overrides on individual routes', () => {
  const m = example('district')
  const l = m.curves!.find((l) => l.line)!
  assert.equal(wired(m, l.id), true)
  l.wired = false
  const g = new Shift(m, m.tasks[0])
  g.board()
  g.request()
  assert.match(g.limit().stop, /Wire ends/)
  delete m.tracks.find((r) => r.id === g.engine.rail)!.wired
  assert.ok(problems(m, m.tasks[0]).some((e) => e.includes(g.engine.id) || e.includes('Electrify')))
  const a = example()
  assert.equal(wired(a, 'T1'), false)
  assert.equal(wired(a, 'P2'), true)
  assert.equal(wired(a, 'P1'), false)
  a.switches[0].wired = true
  assert.equal(wired(readLayout(output(a)), 'P1'), true)
})
test('two quarter circles make a continuous 180° return with no straight at the joint', () => {
  for (const dir of [-1, 1] as Side[])
    for (const side of [-1, 1] as Side[]) {
      const m = blank()
      m.tracks.push({ id: 'A', start: 0, end: 90, y: 0 })
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: 45, loaded: false })
      const x = dir > 0 ? 90 : 0
      connectCurve(m, m.tracks[0], dir, { x: x + dir * 60, y: side * 60 }, 0, true)
      const b = m.tracks[1]
      assert.equal(b.start, b.end)
      connectCurve(m, b, dir, { x, y: side * 120 }, 90, true)
      m.tracks[0].wired = m.tracks[2].wired = true
      assert.ok(m.curves!.every((p) => wired(m, p.id)))
      const draft = readLayout(output(m))
      assert.deepEqual(problems(draft, draft.tasks[0]), [])
      assert.ok(m.curves!.every((c) => Math.abs(geometry(m, c).length - 30 * Math.PI) < 1e-6))
      const net = new Network(m)
      const q = net.offset(m.tasks[0].stock[0], dir * (60 * Math.PI + 90), net.links)
      assert.equal(q.rail, m.tracks[2].id)
      const dest = plan(m.tracks[2], q.x)
      assert.ok(Math.abs(dest.x - 45) < 1e-6 && Math.abs(dest.y - 120 * side) < 1e-6)
    }
})
test('the 9 m branch preserves turnout radius, tangent and both endpoint positions', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: 0, end: 180, y: 0 })
  siding(m, m.tracks[0], 45, 1, 1, 90)
  assert.equal(m.tracks[1].y, 9)
  const p = m.switches[0],
    d = turnoutShape(m, p)
  assert.equal(d.dx, 43)
  for (const q of ends(m, p)) {
    const a = world(m, { rail: q.rail.id, x: q.x }),
      b = world(m, { rail: p.id, x: q.dir === 1 ? 0 : q.length })
    assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 1e-6 && a.yaw === b.yaw)
  }
})
test('each slip pair runs both ways without intervening S bends, including mirrored and rotated ladders', () => {
  for (const dir of [-1, 1] as Side[])
    for (const side of [-1, 1] as Side[]) {
      const m = blank()
      m.tracks.push({ id: 'A', start: -230, end: 230, y: 0, heading: side > 0 ? 1 : 0 })
      layLadder(m, m.tracks[0], 0, dir, side, ['out', 'in', 'through', 'out'], 90)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: dir * -80, loaded: false })
      assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
      const net = new Network(m)
      assert.equal(m.switches.length, 6)
      for (const p of m.switches) {
        for (const q of ends(m, p)) {
          const start = { ...m.tasks[0].stock[0], rail: q.rail.id, x: q.x - q.dir * 32 }
          const dest = ends(m, p).find((a) => a.dir !== q.dir)!
          const target = { rail: dest.rail.id, x: dest.x + q.dir * 32 }
          const choice = net.nextChange(start, target, q.dir, [])
          assert.equal(choice?.id, p.id)
          assert.equal(net.nextChange(start, target, q.dir, [p.id]), undefined)
          const route = net.trace(start, q.dir, [p.id])
          const result = follow(route, 64 + q.length)
          assert.equal(result.rail, target.rail)
          assert.ok(Math.abs(result.x - target.x) < 1e-6)
          const shape = turnoutShape(m, p)
          for (let d = shape.arc; d < shape.length - shape.arc; d += 2)
            assert.ok(Math.abs(Math.abs(shape.at(d).yaw) - Math.atan(1 / 3)) < 1e-6)
        }
      }
    }
})
test('one selected path, shared interlocking, real driving through a diamond to a buffered wagon', () => {
  const m = example()
  let g = new Shift(m, m.tasks[0])
  assert.equal(equipment(g).filter((p) => p.kind === 'point').length, 4)
  g.reverse()
  g.points('P1')
  g.points('P3')
  assert.deepEqual(g.s.points, ['P3'])
  assert.equal(g.limit().contact, 'B1')
  assert.equal(g.throttle(4), '')
  for (let i = 0; i < 6000 && g.engine.rail === 'A'; i++) g.tick()
  assert.equal(g.engine.rail, 'P3')
  g = resume(g)
  assert.match(g.points('P4'), /clear/)
  for (let i = 0; i < 6000 && g.s.v; i++) g.tick()
  assert.equal(g.engine.rail, 'T3')
  assert.ok(Math.abs(g.engine.x - 144) < 1e-6)
  for (let i = 0; i < 180; i++) g.tick()
  assert.match(g.join(), /Coupled B1/)
  g.handbrake('B1')
  g.reverse()
  g.throttle(5)
  for (let i = 0; i < 7000 && g.engine.x < 310; i++) g.tick()
  g.brake()
  for (let i = 0; i < 900; i++) g.tick()
  assert.equal(g.unit('B1').rail, 'A')
  assert.ok(g.unit('B1').x > 278)
  g.points('P1')
  assert.deepEqual(g.s.points, ['P1'])
  g.reverse()
  g.throttle(3)
  for (let i = 0; i < 6500 && g.unit('B1').rail !== 'T1'; i++) g.tick()
  assert.equal(g.unit('B1').rail, 'T1')
  for (let i = 0; i < 1200 && g.unit('B1').x > 190; i++) g.tick()
  g.brake()
  for (let i = 0; i < 600; i++) g.tick()
  g.handbrake('B1')
  assert.match(g.split(1), /Uncoupled/)
  assert.ok(g.complete)
})
test('station copies keep independent ladders and imported routes must share the same diagonal', () => {
  const m = example()
  groupYard(m)
  copyStation(m, m, m.stations![0].id, { x: 200, y: 160 })
  assert.notEqual(m.switches[0].ladder, m.switches[4].ladder)
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  get(m.switches, 'P4').at += 4
  assert.throws(() => readLayout(output(m)), /ladder/)
})
test('the diesel can mark a freight by hand on foot, then clear the same signal as an electric', () => {
  const m = example('district')
  const t = m.tasks[0]
  t.stock.find((u) => u.kind === 'electric')!.kind = 'diesel'
  // Close the 1.5 m gap left by the shorter engine.
  const engine = t.stock.find((u) => u.kind === 'diesel')!
  engine.x -= 1.5
  const g = new Shift(m, t),
    w = new Ground(g)
  assert.equal(g.tail.car, 'F1')
  w.select('flagman')
  w.dismount()
  w.aim('board', 'F1')
  const target = w.choices().target!
  assert.equal(target.kind, 'board')
  Object.assign(w.walker!, { x: target.x, z: target.z })
  w.face()
  assert.match(w.use(), /fitted/)
  assert.ok(g.marked)
  assert.match(g.request(), /Clear/)
  assert.match(w.use(), /removed/)
  assert.ok(!g.s.authority)
})
test('unmodified previous valley template keeps progress and gains its two wired station tracks', () => {
  const sample = example('district'),
    draft = example('district')
  for (const t of draft.tracks) delete t.wired
  const progress = new Map([[saveId(draft, 0), 'shift']])
  const storage = {
    getItem: (key: string) => progress.get(key) ?? null,
    setItem: (key: string, save: string) => {
      progress.set(key, save)
    },
  }
  assert.deepEqual(restoreDraft(output(draft), example('sajo'), storage, sample), sample)
  assert.equal(progress.get(saveId(sample, 0)), 'shift')
  draft.name = 'Modified valley'
  assert.deepEqual(restoreDraft(output(draft), example('sajo'), storage, sample), draft)
})
test('single slips keep the straight through road but omit the unwanted diagonal connection', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: 0, end: 320, y: 0 })
  layLadder(m, m.tracks[0], 60, 1, -1, ['throughIn', 'throughOut', 'out'], 100)
  assert.deepEqual(
    m.switches.map((p) => [p.from, p.to]),
    [
      ['A', 'T2'],
      ['A', 'T3'],
      ['T1', 'T2'],
      ['T1', 'T3'],
    ],
  )
  const net = new Network(readLayout(output(m)))
  for (const t of m.tracks.slice(1, 3)) {
    const path = net.trace({ rail: t.id, x: t.start }, 1, [])
    assert.equal(path.distance, t.end - t.start)
  }
})
test('the clearance bar protects a wagon on an intermediate stub as well as a through slip', () => {
  const m = example(),
    g = new Shift(m, m.tasks[0])
  const b = g.unit('B1'),
    p = m.switches[2]
  for (const id of ['T1', 'T2']) {
    const z = g.net.zones.find((q) => q.rail.id === id)!
    assert.equal(z.marks.length, id === 'T1' ? 1 : 2)
    assert.ok(z.marks.some((q) => q.x === z.start))
    b.rail = id
    b.x = z.start - 6.1
    assert.equal(g.net.parked(b), false)
    assert.equal(g.net.occupied(p, g.s.stock)?.id, 'B1')
    b.x -= 0.2
    assert.equal(g.net.parked(b), true)
    assert.equal(g.net.occupied(p, g.s.stock), undefined)
  }
})
