import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { clearShift, readLayout, output, restoreDraft, saveId, shiftStatus } from '../src/yard/files'
import {
  blank,
  problems,
  connectCurve,
  geometry,
  plan,
  size,
  world,
  ends,
  siding,
  turnoutShape,
  wired,
  get,
  project,
  type Side,
} from '../src/yard/layout'
import { tangent } from '../src/yard/layout'
import { beside } from '../src/sight'
import {
  addSlip, extendDiagonal, connectionType, laySlip, layLadder, slipLabel, splitTurnout, combineTurnout,
} from '../src/yard/ladder'
import { Shift } from '../src/yard/shift'
import { follow, Network } from '../src/yard/network'
import { bodyPose, equipment, Ground } from '../src/yard/ground'
import { footX, tailSocket, wagonBrakeZ } from '../src/steps'
import { groupYard, copyStation } from '../src/yard/district'
const example = (name = 'ladder') => readLayout(readFileSync('yards/' + name + '.json', 'utf8'))
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))
function atBuffer(feet: Ground, { car, end }: Shift['tail']) {
  feet.aim('board', car, end)
  const place = feet.choices().target!
  Object.assign(feet.walker!, place)
  feet.face()
  assert.equal(feet.choices().primary?.kind, 'board')
  assert.equal(feet.choices().primary?.end, end)
}

test('fit the board over the wagon buffer while the electric still faces the shunting direction', () => {
  const m = example('district')
  const g = new Shift(m, m.tasks[0])
  g.reverse()
  assert.equal(g.head.car, 'F1')
  const feet = new Ground(g)
  feet.dismount()
  const wagon = g.unit('F1')
  const pose = bodyPose(g, wagon)
  const socket = tailSocket(size(wagon) / 2, -1)
  const w = feet.walker!
  Object.assign(w, beside(pose, -footX, socket.z))
  const aim = (x: number, y: number, z: number) => {
    const p = beside(pose, x, z)
    w.yaw = Math.atan2(w.x - p.x, w.z - p.z)
    w.pitch = Math.atan2(y - 1.69, Math.hypot(w.x - p.x, w.z - p.z))
  }
  aim(socket.x, 1.35, socket.z)
  assert.equal(feet.choices().primary?.kind, 'board')
  assert.ok(feet.choices().fittings!.some((p) => p.kind === 'brake'))
  assert.match(feet.use(), /fitted.*X/)
  assert.deepEqual(g.s.handbrakes, [])
  assert.equal(g.s.dir, -1)
  assert.equal(g.marked, false)
  aim(-1.55, 1.04, wagonBrakeZ)
  assert.equal(feet.choices().primary?.kind, 'brake')
  assert.match(feet.use('plate'), /picked up/)
  assert.match(feet.use('plate'), /fitted/)
  assert.deepEqual(g.s.handbrakes, [])
  delete g.s.crew.driver
  const saved = resume(g)
  assert.match(saved.request(), /No main signal.*front.*X/)
  assert.equal(saved.s.authority, undefined)
  saved.reverse()
  assert.equal(saved.marked, true)
  assert.match(saved.request(), /Clear/)
  assert.deepEqual(saved.s.boards, [{ car: 'F1', end: -1, engine: g.engine.id }])
})
test('a single tail board is in reach from behind the buffer beam as well as either side', () => {
  const m = example('district')
  const g = new Shift(m, m.tasks[0])
  const feet = new Ground(g)
  feet.dismount()
  const wagon = g.unit('F1')
  const after = (metres: number) => {
    Object.assign(feet.walker!, beside(bodyPose(g, wagon), 0, -size(wagon) / 2 - metres))
    feet.aim('board', wagon.id, -1)
    feet.face()
  }
  after(2.5)
  assert.equal(feet.choices().plate, undefined)
  assert.match(feet.use('plate'), /Move closer/)
  after(1.1)
  assert.equal(feet.choices().primary?.kind, 'board')
  assert.match(feet.use(), /fitted/)
  after(0.5)
  assert.equal(feet.choices().fittings!.filter((p) => p.kind === 'board').length, 1)
  assert.match(feet.use(), /picked up/)
  for (const side of [-1, 1]) {
    Object.assign(feet.walker!, beside(bodyPose(g, wagon), side * footX, -size(wagon) / 2))
    assert.match(feet.use('plate'), /fitted/)
    assert.match(feet.use('plate'), /picked up/)
  }
})

test('mark a detached group before coupling it, but never fit a board between coupled wagons', () => {
  const m = example('district')
  const g = new Shift(m, m.tasks[0])
  g.handbrake('H1')
  assert.match(g.split(2), /Uncoupled/)
  const feet = new Ground(g)
  feet.dismount()
  assert.match(g.workTailBoard('H1', -1), /free buffer/)
  assert.match(g.workTailBoard('F1', 1), /free buffer/)
  feet.aim('board', 'F1', 1)
  assert.notEqual(feet.choices().target?.kind, 'board')
  atBuffer(feet, { car: 'F1', end: -1 })
  assert.match(feet.use(), /fitted/)
  assert.ok(g.marked && g.redTailLights)
  assert.equal(g.boardAt(g.tail), undefined)
  assert.match(g.join(-1), /Coupled/)
  assert.equal(g.redTailLights, false)
  assert.equal(g.marked, true)
  assert.deepEqual(g.boardAt(g.tail), { car: 'F1', end: -1, engine: g.engine.id })
})
test('a manually fitted passenger board still has to come off the front even with red lights at the rear', () => {
  const m = example('district')
  for (const dir of [-1, 1] as const) {
    const g = new Shift(m, m.tasks[1])
    if (dir < 0) g.reverse()
    const feet = new Ground(g)
    feet.dismount()
    atBuffer(feet, g.head)
    assert.match(feet.use(), /fitted/)
    assert.equal(g.marked, false)
    assert.equal(g.s.dir, dir)
    const saved = resume(g)
    delete saved.s.crew.driver
    assert.match(saved.request(), dir > 0 ? /front.*Red lights/ : /front.*X/)
    assert.ok(!saved.s.authority)
    assert.equal(g.reverse(), '')
    assert.equal(g.marked, true)
    atBuffer(feet, g.tail)
    assert.match(feet.use(), /picked up/)
    assert.ok(g.marked)
  }
})

test('departure board belongs to the actual rear in either direction and travels in the save', () => {
  const m = example('district')
  for (const t of m.tasks) {
    let g = new Shift(m, t)
    if (g.engine.kind === 'passenger') {
      assert.match(g.request(), /Clear/)
      g.cancelDeparture()
    } else assert.match(g.request(), /tail board/)
    assert.ok(!g.s.authority)
    const initial = g.tail
    const feet = new Ground(g)
    assert.match(g.workTailBoard(initial.car, initial.end), /Climb down/)
    feet.dismount()
    feet.aim('board', initial.car, initial.end)
    assert.ok(feet.choices().target!.distance > 2.1)
    feet.use()
    assert.equal(g.marked, g.engine.kind === 'passenger')
    atBuffer(feet, initial)
    assert.match(feet.use(), /fitted/)
    assert.match(g.request(), /Board the cab/)
    delete g.s.crew.driver
    assert.match(g.request(), /Clear/)
    g = resume(g)
    assert.ok(g.marked && g.s.authority)
    g.reverse()
    assert.ok(!g.marked && !g.s.authority)
    assert.equal(g.tail.end, -initial.end)
    const walk = new Ground(g)
    walk.dismount()
    atBuffer(walk, g.tail)
    assert.match(walk.use(), /Pick up the tail board on/)
    assert.equal(g.fittedBoard?.end, initial.end)
    atBuffer(walk, initial)
    assert.match(walk.use(), /picked up/)
    assert.equal(g.boardCarrier, 'driver')
    assert.equal(g.s.boards.length, 0)
    g = resume(g)
    const carrying = new Ground(g)
    assert.equal(g.boardCarrier, 'driver')
    atBuffer(carrying, g.tail)
    assert.match(carrying.use(), /fitted/)
    assert.deepEqual(g.s.boards, [{ ...g.tail, engine: g.engine.id }])
    assert.equal(g.boardCarrier, undefined)
  }
})

test('a detached tail board stays on its wagon until the crew walks over to retrieve it', () => {
  const m = example('district')
  const before = new Shift(m, m.tasks[0])
  const old = before.tail
  before.s.boards.push(old)
  assert.match(before.request(), /Clear/)
  before.handbrake(old.car)
  assert.match(before.split(1), /Uncoupled/)
  const legacy = JSON.stringify(before.s, (key, value) => (key === 'boardCarriers' ? undefined : value))
  const g = new Shift(m, m.tasks[0], legacy)
  const feet = new Ground(g)
  assert.ok(!g.train.includes(old.car))
  assert.deepEqual(g.s.boards, [{ ...old, engine: g.engine.id }])
  assert.match(g.request(), /tail board/)
  feet.dismount()
  atBuffer(feet, g.tail)
  assert.match(feet.use(), /Pick up the tail board on/)
  atBuffer(feet, old)
  assert.match(feet.use(), /picked up/)
  atBuffer(feet, g.tail)
  assert.match(feet.use(), /fitted/)
  assert.match(g.join(-1), /Remove the tail board at this joint first/)
  assert.match(feet.use(), /picked up/)
  assert.match(g.join(-1), /Coupled/)
  atBuffer(feet, g.tail)
  assert.match(feet.use(), /fitted/)
  assert.equal(g.boardCarrier, undefined)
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
  assert.match(g.limit().stop, /Wire ends · P5/)
  m.diagonals![0].wired = false
  assert.match(g.limit().stop, /Wire ends · P4/)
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
  g.s.boards.push({ ...g.tail, engine: g.engine.id })
  assert.match(g.request(), /Wire ends · L1/)
  assert.equal(g.s.authority, undefined)
  assert.match(g.limit().stop, /Wire ends/)
  delete m.tracks.find((r) => r.id === g.engine.rail)!.wired
  assert.ok(problems(m, m.tasks[0]).some((e) => e.includes(g.engine.id) || e.includes('Electrify')))
  const a = example()
  assert.equal(wired(a, 'T1'), false)
  assert.equal(wired(a, 'P1'), true)
  assert.equal(wired(a, 'P2'), false)
  a.switches[1].wired = true
  assert.equal(wired(readLayout(output(a)), 'P2'), true)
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
test('single connections share a tangent and meet each rail exactly after rotation and reflection', () => {
  for (const dir of [-1, 1] as Side[])
    for (const side of [-1, 1] as Side[])
      for (const heading of [0, 1, 2, 3]) {
        const m = blank()
        m.tracks.push({ id: 'A', start: -230, end: 230, y: 0, heading })
        layLadder(m, m.tracks[0], 0, dir, side, ['out', 'in', 'through', 'out'], 90)
        m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: -dir * 80, loaded: false })
        const map = readLayout(output(m))
        assert.deepEqual(problems(map, map.tasks[0]), [])
        const net = new Network(map)
        assert.equal(net.rails.length, 6)
        assert.equal(net.links.length, 1)
        for (const p of map.switches) {
          const nodes = ends(map, p)
          for (const n of nodes) {
            const road = world(map, { rail: n.rail.id, x: n.x })
            const curve = world(map, { rail: p.id, x: n.dir === 1 ? 0 : n.length })
            for (const delta of [-0.752, 0.752]) {
              const a = beside(road, delta, 0),
                b = beside(curve, delta, 0)
              assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 1e-8 && Math.abs(road.yaw - curve.yaw) < 1e-9)
            }
            const start = { rail: n.rail.id, x: n.x - n.dir * 9 }
            const exit = nodes.find((q) => q !== n)!
            const target = { rail: exit.rail.id, x: exit.x + n.dir * 9 }
            const path = net.trace(start, n.dir, [...net.links, net.leverId(p.id)])
            const end = follow(path, 18 + n.length)
            assert.equal(end.rail, target.rail, p.id + ' from ' + n.rail.id)
            assert.ok(Math.abs(end.x - target.x) < 1e-7)
          }
        }
      }
})
test('real driving across independently set points, a save mid-curve and a complete transfer', () => {
  const m = example()
  let g = new Shift(m, m.tasks[0])
  assert.equal(equipment(g).filter((p) => p.kind === 'point').length, 3)
  assert.deepEqual(g.net.links, ['P5'])
  g.reverse()
  const next = () => g.net.nextChange(g.engine, g.unit('B1'), -1, g.s.points)
  assert.equal(next()?.id, 'P1')
  g.points('P1')
  assert.equal(next(), undefined)
  assert.equal(g.limit().contact, 'B1')
  assert.equal(g.throttle(4), '')
  for (let i = 0; i < 6000 && g.engine.rail === 'A'; i++) g.tick()
  assert.equal(g.engine.rail, 'P1')
  g = resume(g)
  assert.match(g.points('P1'), /clear/)
  assert.match(g.points('P2'), /Diverging/)
  assert.equal(next()?.id, 'P2')
  g.points('P2')
  for (let i = 0; i < 5000 && g.engine.rail !== 'X1'; i++) g.tick()
  assert.equal(g.engine.rail, 'X1')
  g = resume(g)
  for (let i = 0; i < 6000 && g.s.v; i++) g.tick()
  assert.equal(g.engine.rail, 'T3')
  assert.ok(Math.abs(g.engine.x - 96) < 1e-6)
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
  g.points('P2')
  assert.deepEqual(g.s.points, ['P5', 'P1', 'P2'])
  g.reverse()
  g.throttle(3)
  for (let i = 0; i < 6500 && g.unit('B1').rail !== 'T1'; i++) g.tick()
  assert.equal(g.unit('B1').rail, 'T1')
  for (let i = 0; i < 1200 && g.unit('B1').x > 166; i++) g.tick()
  g.brake()
  for (let i = 0; i < 600; i++) g.tick()
  g.handbrake('B1')
  assert.match(g.split(1), /Uncoupled/)
  assert.ok(g.complete)
})
test('station copies keep separate diagonals, without moving the rail joints', () => {
  const m = example()
  groupYard(m)
  copyStation(m, m, m.stations![0].id, { x: 200, y: 160 })
  assert.notEqual(m.switches[0].to, m.switches[5].to)
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  get(m.switches, 'P4').at += 4
  assert.throws(() => readLayout(output(m)), /slip/)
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
  assert.match(w.use(), /picked up/)
  assert.ok(!g.s.authority)
  w.select('driver')
  w.dismount()
  atBuffer(w, g.tail)
  assert.match(w.use(), /The flagman is carrying the tail board/)
  assert.ok(!g.marked)
  w.select('flagman')
  atBuffer(w, g.tail)
  assert.match(w.use(), /fitted/)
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
test('one lever lines the T2 / X1 double slip from every approach and guides the flagman', () => {
  const m = example(),
    g = new Shift(m, m.tasks[0]),
    net = g.net
  const j = net.junctions.find((q) => q.h.id === 'T2')!
  assert.deepEqual(
    net.levers.map((p) => p.id),
    ['P1', 'P2', 'P3'],
  )
  assert.deepEqual(
    j.arms.map((a) => slipLabel(m, a)),
    ['← T2 / X1', '→ T2 / X1'],
  )
  const rules = readFileSync('design/rules.md', 'utf8')
  const settings = rules.match(/^P3 (Straight|Diverging)(?=\.)/gm)
  assert.deepEqual(settings, ['P3 Straight', 'P3 Diverging'])
  assert.match(rules, /^P3 Straight\. A vertical white bar/m)
  assert.match(rules, /^P3 Diverging\. A white X/m)
  for (const curve of [false, true]) {
    if (curve) assert.equal(g.points('P3'), 'P3 · Diverging')
    for (const z of j.zones)
      for (const dir of [1, -1] as const) {
        const start = { ...g.engine, rail: z.rail.id, x: z.mid - dir * 18 }
        const path = net.trace(start, dir, g.s.points)
        const exit = j.zones.find((q) => (q !== z) === curve)!
        assert.ok(path.distance >= 36)
        assert.equal(follow(path, 36).rail, exit.rail.id)
        assert.ok(dir * net.clearance(start, 'P3', dir, g.s.points) > 40)
        const other = j.zones.find((q) => q !== exit)!
        const change = net.nextChange(start, { rail: other.rail.id, x: other.mid + dir * 18 }, dir, g.s.points)
        assert.equal(change?.id, 'P3')
        assert.equal(change?.diverging, !curve)
      }
  }
  assert.equal(g.points('P4'), 'P3 · Straight')
  assert.deepEqual(g.s.points, net.links)
})

test('adjacent double slips have independent stands even when mirrored or rotated', () => {
  for (const side of [-1, 1] as const)
    for (const heading of [0, 1, 2, 3]) {
      const m = blank()
      m.tracks.push({ id: 'A', start: -230, end: 230, y: 0, heading })
      layLadder(m, m.tracks[0], 0, 1, side, ['through', 'through', 'out'], 90)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: -80, loaded: false })
      const g = new Shift(m, m.tasks[0])
      const slips = g.net.junctions.filter((j) => j.through)
      assert.equal(slips.length, 2)
      const stands = equipment(g).filter((p) => p.kind === 'point')
      for (const j of slips) {
        const [a, b] = j.arms
        const center = world(m, { rail: j.h.id, x: j.x })
        const stand = stands.find((p) => p.id === a.id)!
        assert.ok(Math.abs(Math.hypot(center.x - stand.x, center.z - stand.z) - 3.25) < 1e-6)
        assert.ok(!stands.some((p) => p.id === b.id))
        assert.equal(g.net.leverId(b.id), a.id)
      }
      const [first, second] = slips
      g.points(first.arms[0].id)
      const restored = resume(g)
      for (const j of slips)
        for (const p of j.arms) assert.equal(restored.net.isDiverging(restored.s.points, p.id), j === first)
      assert.equal(restored.points(second.arms[0].id), second.arms[0].id + ' · Diverging')
      for (const j of slips) for (const p of j.arms) assert.ok(restored.net.isDiverging(restored.s.points, p.id))
    }
})

test('old slip settings, walking markers and clear orders resolve to the common lever on resume', () => {
  const m = example()
  for (const old of [[], ['P3'], ['P4'], ['P3', 'P4']]) {
    const source = new Shift(m, m.tasks[0])
    source.s.points.push(...old)
    source.s.command = { car: source.engine.id, target: 'clear', id: 'P4' }
    const stand = equipment(source).find((p) => p.id === 'P3')!
    source.s.crew.driver = { x: stand.x - 1, z: stand.z, yaw: 0, pitch: 0, aim: { kind: 'point', id: 'P4' } }
    const g = resume(source),
      foot = new Ground(g)
    assert.equal(g.s.command.id, 'P3')
    assert.deepEqual(g.s.points, old.length ? ['P5', 'P3'] : ['P5'])
    assert.equal(foot.choices().target?.id, 'P3')
    assert.match(foot.aim('point', 'P4'), /P3 · Double slip/)
    assert.equal(foot.use(), old.length ? 'P3 · Straight' : 'P3 · Diverging')
    assert.deepEqual(resume(g).s.points, g.s.points)
  }
  for (const id of ['P3', 'P4']) {
    const source = new Shift(m, m.tasks[0])
    source.s.points.push(id)
    Object.assign(source.engine, { rail: id, x: 4 })
    const g = resume(source)
    assert.equal(g.engine.rail, id)
    for (const p of ['P3', 'P4']) assert.match(g.points(p), /axles must clear P3/)
    assert.equal(g.net.offset(g.engine, 14, g.s.points).rail, id === 'P3' ? 'X1' : 'T2')
  }
})

test('removing each connection separately leaves a single slip, then a plain diamond', () => {
  const m = example()
  for (const count of [2, 1, 0]) {
    const net = new Network(readLayout(output(m)))
    const j = net.junctions.find((j) => j.through)!
    assert.equal(j.arms.length, count)
    assert.equal(net.levers.filter((p) => j.arms.includes(p)).length, count ? 1 : 0)
    if (count === 1) {
      const shift = new Shift(net.map, net.map.tasks[0])
      assert.equal(equipment(shift).filter((p) => p.kind === 'point' && p.id === j.arms[0].id).length, 1)
      assert.match(shift.points(j.arms[0].id), /Diverging/)
      assert.deepEqual(shift.s.points, [...net.links, j.arms[0].id])
    }
    for (const z of j.zones)
      for (const dir of [-1, 1] as Side[]) {
        const start = { rail: z.rail.id, x: z.mid - dir * 18 }
        const pass = follow(net.trace(start, dir, []), 36)
        assert.equal(pass.rail, z.rail.id)
        const linked = j.arms.find((a) => a.dir === (z.rail === j.h ? dir : -dir))
        const fork = net.trace(
          start,
          dir,
          j.arms.map((a) => a.id),
        )
        if (linked) assert.equal(follow(fork, 36).rail, z.rail === j.h ? j.d.id : j.h.id)
        else if (count) assert.equal(fork.stop, j.arms[0].id)
      }
    if (count) m.switches = m.switches.filter((p) => p.id !== j.arms[0].id)
  }
})
test('the clearance bar protects a parked wagon. Only the occupied junction locks', () => {
  const m = example(),
    g = new Shift(m, m.tasks[0]),
    b = g.unit('B1')
  for (const id of ['T1', 'T2']) {
    const j = g.net.junctions.find((q) => q.h.id === id)!
    assert.equal(j.marks.length, id === 'T1' ? 1 : 2)
    const z = j.zones[0]
    b.rail = id
    b.x = z.start - 6.1
    assert.equal(g.net.parked(b), false)
    b.x -= 0.2
    assert.equal(g.net.parked(b), true)
    b.x = id === 'T2' ? j.x : j.x - j.toe - 1
    for (const p of j.arms) assert.match(g.points(p.id), /B1/)
    assert.equal(g.net.occupied(m.switches[0], g.s.stock), undefined)
  }
})
test('add one row, carry the diagonal through a second, add the other slip and wire it', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: 0, end: 230, y: 0 })
  layLadder(m, m.tracks[0], 42, 1, -1, ['through'], 80)
  const d = m.diagonals![0]
  const original = get(m.switches, 'P2')
  extendDiagonal(m, d, 1, 'out', 70)
  assert.equal(connectionType(m, original), 'Single slip')
  const arm = addSlip(m, m.tracks[1], d, 1)
  assert.equal(connectionType(m, original), 'Double slip')
  assert.equal(connectionType(m, m.switches[2]), 'Fixed curve')
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', loaded: false, rail: 'A', x: 10 })
  d.wired = arm.wired = true
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  assert.equal(wired(m, arm.id), true)
  assert.throws(() => addSlip(m, m.tracks[1], d, 1), /already/)
})
const oldLadder = readFileSync('tests/fixtures/ladder-routes.json', 'utf8')
function shiftStore() {
  const entries = new Map<string, string>()
  return {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => entries.set(key, value),
    removeItem: (key: string) => entries.delete(key),
  }
}

test('a previously converted public Ladder recognises the old route save without applying P3', () => {
  const storage = shiftStore()
  const original = saveId(JSON.parse(oldLadder), 0)
  const draft = readLayout(oldLadder)
  const key = saveId(draft, 0)
  assert.equal(original, 'industry/yard/v1/shift/u999zt')
  assert.equal(key, 'industry/yard/v1/shift/1tangm5')
  assert.deepEqual(shiftStatus(draft, 0, storage), { saved: '', restart: false })
  const old = JSON.stringify({ points: ['P3'], finished: false })
  storage.setItem(original, old)
  const status = shiftStatus(draft, 0, storage)
  assert.deepEqual(status, { saved: '', restart: true })
  assert.equal(shiftStatus(example(), 0, storage).restart, false)
  assert.equal(storage.getItem(key), null)
  const fresh = new Shift(draft, draft.tasks[0], status.saved)
  assert.deepEqual(fresh.s.points, ['P5'])
  const saved = JSON.stringify(fresh.s)
  storage.setItem(key, saved)
  assert.deepEqual(shiftStatus(draft, 0, storage), { saved, restart: false })
  clearShift(key, storage)
  assert.deepEqual(shiftStatus(readLayout(oldLadder, storage), 0, storage), { saved: '', restart: false })
  assert.equal(storage.getItem(original), old)
})

test('custom ladder notices follow the exact converted task through import, draft reload and edits', () => {
  const raw = JSON.parse(oldLadder)
  raw.tasks.push({ ...raw.tasks[0], name: 'Another transfer' })
  const original = saveId(raw, 1)
  for (const load of [
    readLayout,
    (data: string, s: ReturnType<typeof shiftStore>) => restoreDraft(data, example('sajo'), s),
  ]) {
    const storage = shiftStore()
    const old = JSON.stringify({ points: ['P3'], elapsed: 72 })
    storage.setItem(original, old)
    const draft = load(output(raw), storage)
    assert.equal(output(draft), output(readLayout(output(raw))))
    assert.equal(shiftStatus(draft, 0, storage).restart, false)
    assert.deepEqual(shiftStatus(draft, 1, storage), { saved: '', restart: true })
    assert.equal(storage.getItem(saveId(draft, 1)), null)
    const converted = restoreDraft(output(draft), example('sajo'), storage)
    assert.equal(shiftStatus(converted, 1, storage).restart, true)
    converted.tasks[1].name += ' (edited)'
    assert.equal(shiftStatus(converted, 1, storage).restart, false)
    assert.equal(storage.getItem(original), old)
    storage.removeItem(original)
    assert.equal(shiftStatus(draft, 1, storage).restart, false)
  }
})

test('storage restrictions cannot block an old layout import', () => {
  const blocked = () => {
    throw Error('Storage disabled')
  }
  assert.deepEqual(readLayout(oldLadder, { getItem: blocked, setItem: blocked }), readLayout(oldLadder))
})

test('legacy complete routes become individually lined connections without moving old sidings', () => {
  const m = example()
  const toe = tangent(3)
  const old = {
    ...m,
    diagonals: undefined,
    switches: [
      ['A', 'T1', 270],
      ['A', 'T2', 270],
      ['A', 'T3', 270],
      ['T2', 'T3', 216],
    ].map(([from, to, at], i) => ({ id: 'P' + (i + 1), from, to, at, ladder: 'LD1', dir: -1 })),
  }
  for (const i of [1, 3]) m.tracks[i].end = 270 - 27 * i - 2 * toe
  const converted = readLayout(output(old))
  assert.deepEqual(converted.tracks, m.tracks)
  assert.equal(converted.switches.length, 5)
  assert.deepEqual(problems(converted, converted.tasks[0]), [])
  const g = new Shift(converted, converted.tasks[0])
  g.points('P1')
  assert.equal(g.limit(-1).contact, 'B1')
  old.switches[1].at = 175
  assert.throws(() => readLayout(output(old)), /ladder/)
})

test('Slip snaps either side of an off-grid diamond and extends a terminal turnout along the same tangent', () => {
  const m = example(),
    d = m.diagonals![0]
  const h = get(m.tracks, 'T2')
  m.switches = m.switches.filter((p) => p.from !== h.id)
  const left = laySlip(m, h, 168, -1, 1, ['out'], 100)
  const right = laySlip(m, h, 180, 1, -1, ['out'], 100)
  assert.equal(left.group[0].dir, 1)
  assert.equal(right.group[0].dir, -1)
  assert.equal(laySlip(m, h, 171, -1, -1, ['out'], 80).focus, left.focus)
  assert.equal(m.diagonals?.length, 1)
  assert.equal(m.tracks.length, 4)
  assert.equal(m.switches.length, 5)
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  const next = laySlip(m, m.tracks[0], 261, -1, -1, ['out'], 100)
  assert.equal(next.line, d)
  assert.equal(m.diagonals?.length, 1)
  assert.equal(m.tracks.length, 5)
  assert.equal(connectionType(m, m.switches[0]), 'Double slip')
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
})

test('new switches and slip approaches meet the 3 m grid in every heading and direction', () => {
  for (const heading of [0, 1, 2, 3])
    for (const dir of [-1, 1] as const) {
      for (const [gap, span] of [[9, 45], [18, 60]]) {
        const m = blank()
        const h = { id: 'A', start: -240, end: 240, y: 0, heading }
        m.tracks.push(h)
        const id = siding(m, h, 0, dir, 1, 74, gap, true)
        assert.equal(turnoutShape(m, get(m.switches, id)).dx, span)
        assert.ok(m.tracks.every((r) => r.start % 3 === 0 && r.end % 3 === 0))
      }
      const m = blank()
      const h = { id: 'A', start: -240, end: 240, y: 0, heading }
      m.tracks.push(h)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: h.id, x: -dir * 90, loaded: false })
      layLadder(m, h, 0, dir, -1, ['through', 'out'], 74, true)
      assert.ok(m.tracks.every((r) => r.start % 3 === 0 && r.end % 3 === 0))
      assert.ok(m.switches.every((p) => Math.abs(p.at % 3) < 1e-7))
      assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
    }
})

test('replace a deleted turnout at its existing approach, including a legacy off-grid branch', () => {
  for (const grid of [false, true]) {
    const m = blank()
    const h = { id: 'A', start: 0, end: 240, y: 0 }
    m.tracks.push(h)
    m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: h.id, x: 30, loaded: false })
    const toe = grid ? 90 : 89
    siding(m, h, toe, 1, 1, 30, 9, grid)
    const tracks = structuredClone(m.tracks)
    m.switches = []
    // The chosen new siding length must not affect a replacement.
    const id = siding(m, h, 90, 1, 1, 500, 9, true)
    assert.equal(get(m.switches, id).at, toe)
    assert.equal(turnoutShape(m, get(m.switches, id)).dx, grid ? 45 : 43)
    assert.deepEqual(m.tracks, tracks)
    assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  }
})

test('switch placement closes a short approach gap without moving an attached end', () => {
  const m = blank()
  const a = { id: 'A', start: 0, end: 240, y: 0 }
  const b = { id: 'B', start: 138, end: 200, y: 9 }
  m.tracks.push(a, b)
  m.signals = [{ id: 'S1', rail: 'B', end: -1 }]
  assert.throws(() => siding(m, a, 90, 1, 1, 500, 9, true), /S1 uses the end of B/)
  assert.equal(b.start, 138)
  assert.equal(m.switches.length, 0)
  m.signals = []
  siding(m, a, 90, 1, 1, 500, 9, true)
  assert.deepEqual(m.tracks, [a, { ...b, start: 135, end: 200 }])
})

test('convert a switch to an editable diagonal and back without moving either approach', () => {
  for (const dir of [-1, 1] as const)
    for (const [gap, grid] of [[9, false], [9, true], [18, true]] as const) {
      const m = blank()
      const h = { id: 'A', start: -240, end: 240, y: 0, heading: 1, wired: true }
      m.tracks.push(h)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: h.id, x: -dir * 90, loaded: false })
      const id = siding(m, h, 0, dir, -1, 74, gap, grid)
      const original = get(m.switches, id)
      original.wired = true
      const shape = turnoutShape(m, original)
      const approaches = structuredClone(m.tracks)
      const tips = [0, shape.length].map((x) => project(m, { rail: id, x }))
      const [left, right] = ends(m, original)
      const diagonalId = splitTurnout(m, original)
      const draft = readLayout(output(m))
      assert.deepEqual(problems(draft, draft.tasks[0]), [])
      assert.deepEqual(m.tracks, approaches)
      assert.equal(m.switches.length, 2)
      assert.ok(m.switches.every((p) => wired(draft, p.id)))
      const diag = get(draft.diagonals!, diagonalId)
      const net = new Network(draft)
      const route = net.offset({ rail: left.rail.id, x: left.x - 2 }, shape.length + 4, draft.switches.map((p) => p.id))
      assert.equal(route.rail, right.rail.id)
      assert.ok(Math.abs(route.x - right.x - 2) < 1e-6)
      assert.equal(combineTurnout(draft, diag), id)
      assert.equal(JSON.stringify(draft.tracks), JSON.stringify(approaches))
      assert.deepEqual([0, shape.length].map((x) => project(draft, { rail: id, x })), tips)
    }
})

test('extend a snapped slip ladder onto an existing outside track and fit one slip at a time', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: 0, end: 240, y: 0 })
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'A', x: 30, loaded: false })
  layLadder(m, m.tracks[0], 90, 1, 1, ['through'], 74, true)
  const diag = m.diagonals![0]
  const inside = structuredClone(m.tracks)
  const outer = { id: 'Outside', start: 165, end: 219, y: 18 }
  m.tracks.push(outer)
  const expected = [...inside, { ...outer }]
  const extension = laySlip(m, outer, 186, 1, 1, ['through', 'through', 'out'], 500, true)
  assert.equal(extension.line, diag)
  assert.equal(extension.group.length, 1)
  const [outsideSwitch] = extension.group
  assert.equal(outsideSwitch.from, outer.id)
  assert.deepEqual(m.tracks, expected)
  const previous = get(m.switches, 'P2')
  assert.equal(connectionType(m, previous), 'Single slip')
  const added = addSlip(m, m.tracks[1], diag, 1)
  assert.equal(connectionType(m, added), 'Double slip')
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
})
