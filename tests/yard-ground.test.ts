import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout, output, saveId } from '../src/yard/files'
import { problems, size } from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { Ground, assignment, bodyPose, beside, type Role } from '../src/yard/ground'
import { signs, footX, stepAlong } from '../src/steps'
import { curveEnd } from '../src/track'
const json = readFileSync(new URL('../yards/sajo.json', import.meta.url), 'utf8')
function yard(role: Role = 'driver', gate = false) {
  const m = readLayout(json)
  if (gate) m.gates = [{ id: 'K1', rail: 'A', x: 120 }]
  const g = new Shift(m, m.tasks[0])
  const feet = new Ground(g)
  feet.select(role)
  return { m, g, feet }
}
function approach(feet: Ground, margin = 1.25) {
  const t = feet.choices().target!
  feet.face()
  feet.walk((t.distance - margin) / 5.6, 1, 0, true)
  assert.ok(feet.choices().target!.distance <= margin + 0.15)
}

function work(feet: Ground, kind: 'brake' | 'joint', id: string) {
  feet.aim(kind, id)
  feet.face()
  const p = feet.choices().primary
  assert.equal(p?.kind, kind)
  assert.equal(p.id, id)
  return feet.use()
}

for (const role of ['driver', 'flagman'] as const) {
  test(role + ' can walk from the default train to R3, protect it and return', () => {
    const { g, feet } = yard(role)
    assert.match(feet.dismount(), /On foot/)
    assert.equal(g.limit().stop, 'Road R3')
    assert.equal(feet.choices().target!.id, 'R3')
    assert.equal(feet.choices().board!.id, role === 'driver' ? 'D07' : 'H1')
    const stock = structuredClone(g.s.stock)
    approach(feet)
    assert.equal(feet.use(), 'R3 · Road held')
    assert.deepEqual(g.s.stock, stock)
    assert.equal(g.limit().stop, 'Buffers · A')
    assert.equal(feet.use(), 'R3 · Road open')
    assert.equal(feet.use(), 'R3 · Road held')
    approach(feet)
    assert.match(feet.use('board'), /Aboard/)
    assert.ok(!feet.walker)
    assert.equal(g.throttle(1), '')
  })
  test(role + ' can work a joint from the ground and must secure the parked half', () => {
    const { g, feet } = yard(role)
    feet.dismount()
    feet.aim('joint', 'D07')
    approach(feet, 0.57)
    feet.face()
    assert.match(feet.use(), /handbrake on H1/)
    assert.equal(g.train.length, 5)
    assert.match(work(feet, 'brake', 'H1'), /H1 · Handbrake applied/)
    assert.match(work(feet, 'joint', 'D07'), /Uncoupled D07/)
    assert.deepEqual(g.train, ['D07'])
    assert.match(work(feet, 'brake', 'H1'), /Keep a handbrake/)
    assert.match(work(feet, 'joint', 'D07'), /Coupled H1/)
    assert.deepEqual(g.s.handbrakes, ['H1'])
    assert.match(work(feet, 'brake', 'H1'), /released/)
    assert.deepEqual(g.s.handbrakes, [])
    assert.equal(g.train.length, 5)
  })
  test(role + ' can mark points and operate either gate post without moving the train', () => {
    const { g, feet } = yard(role, true)
    g.road('R3')
    feet.dismount()
    const before = { ...feet.walker! }
    feet.aim('point', 'P1')
    assert.equal(before.z, feet.walker!.z)
    assert.deepEqual(g.s.points, [])
    // Walk alongside the train and past the R3 cabinet before turning toward P1.
    feet.walk((79 - before.z) / 5.6, 1, 0, true)
    approach(feet)
    assert.match(feet.use(), /Diverging/)
    assert.match(feet.use(), /Straight/)
    feet.steer(-feet.walker!.yaw + Math.PI, 0)
    feet.walk(0.43, 0, -1)
    feet.walk(1.4, 1, 0, true)
    feet.aim('gate', 'K1')
    approach(feet)
    assert.equal(g.limit().stop, 'Gate K1')
    assert.match(feet.use(), /Gate open/)
    assert.equal(g.limit().stop, 'Buffers · A')
    const copy = new Shift(g.map, g.task, JSON.stringify(g.s))
    assert.ok(copy.s.openGates.includes('K1'))
    assert.match(feet.use(), /Gate closed/)
    Object.assign(feet.walker!, { x: 4.4, z: 120 })
    assert.match(feet.use(), /Gate open/)
    Object.assign(g.unit('H4'), { x: 120 })
    assert.match(feet.use(), /Clear the gate/)
  })
}
test('both positions, facing, chosen corner and handbrakes survive switching and a save', () => {
  const { g, feet } = yard()
  feet.dismount()
  feet.steer(0.1, 0.17)
  feet.walk(0.24, 1, 0)
  let pos = structuredClone(feet.walker)
  feet.select('flagman')
  feet.dismount()
  approach(feet)
  feet.use()
  const flag = structuredClone(feet.walker)
  feet.select('driver')
  assert.deepEqual(feet.walker, pos)
  work(feet, 'brake', 'D07')
  pos = structuredClone(feet.walker)
  const copy = new Shift(g.map, g.task, JSON.stringify(g.s)),
    crew = new Ground(copy)
  assert.equal(crew.driver, true)
  assert.deepEqual(crew.walker, pos)
  assert.ok(copy.s.handbrakes.includes('D07'))
  assert.match(copy.throttle(1), /Board/)
  crew.use('board')
  assert.match(copy.throttle(1), /handbrake on D07/)
  copy.handbrake('D07')
  assert.equal(copy.throttle(1), '')
  copy.brake()
  crew.select('flagman')
  assert.deepEqual(crew.walker, flag)
  crew.walk(0.47, -1, 0)
  assert.match(crew.use('board'), /H4/)
  const again = new Shift(g.map, g.task, JSON.stringify(copy.s))
  assert.deepEqual(assignment(again), { id: 'H4', end: 1 })
})
test('stopped crew can step down with power selected or during work, never at speed', () => {
  const { g, feet } = yard()
  g.throttle(2)
  g.s.v = 0.1
  assert.match(feet.dismount(), /Stop/)
  assert.ok(!feet.walker)
  g.s.v = 0
  g.s.pressure = 0
  feet.dismount()
  assert.equal(g.s.power, 0)
  assert.equal(g.s.brake, 1)
  assert.match(work(feet, 'brake', 'D07'), /50%/)
  g.s.service = { car: 'H1', site: 'G', action: 'load', time: 2 }
  feet.select('flagman')
  assert.match(feet.dismount(), /On foot/)
})
test('parked vehicles retain a brake in old saves and can be split and rejoined separately', () => {
  const { g } = yard()
  g.handbrake('H1')
  g.split(1)
  const { handbrakes, crew, openGates, ...old } = g.s
  const copy = new Shift(g.map, g.task, JSON.stringify(old))
  assert.deepEqual(copy.s.crew, { active: 'driver' })
  assert.deepEqual(copy.s.handbrakes, ['H1'])
  const feet = new Ground(copy)
  feet.dismount()
  feet.aim('joint', 'H2')
  approach(feet, 0.6)
  assert.match(work(feet, 'joint', 'H2'), /H3 first/)
  assert.match(work(feet, 'brake', 'H3'), /H3 · Handbrake applied/)
  assert.match(work(feet, 'joint', 'H2'), /Uncoupled H2/)
  assert.equal(copy.s.cuts.length, 3)
  assert.match(work(feet, 'joint', 'H2'), /Coupled H3/)
  assert.deepEqual(copy.train, ['D07'])
  copy.join()
  assert.deepEqual(copy.s.handbrakes, ['H1', 'H3'])
  copy.handbrake('H1')
  assert.match(copy.throttle(1), /Board/)
  copy.handbrake('H3')
  assert.deepEqual(copy.s.handbrakes, [])
})
test('a driver can move past the flagman at R3 but must stop if the flagman steps into the path', () => {
  const { g, feet } = yard('flagman')
  feet.dismount()
  approach(feet)
  feet.use()
  feet.select('driver')
  assert.equal(g.throttle(4), '')
  for (let i = 0; i < 360; i++) g.tick()
  assert.ok(g.s.v > 0)
  Object.assign(g.s.crew.flagman!, { x: 0, z: g.unit('H4').x + 7 })
  for (let i = 0; i < 120; i++) g.tick()
  assert.equal(g.s.v, 0)
  assert.match(g.message, /flagman clear/)
  assert.ok(g.s.crew.flagman!.z - g.unit('H4').x > 6.2)
})
test('all four step positions match the rolling stock on a curve, with no walk through the car', () => {
  for (const side of signs)
    for (const end of signs) {
      const { g, feet } = yard('flagman')
      g.points('P1')
      const u = g.unit('H4')
      Object.assign(u, { rail: 'P1', x: curveEnd * 0.36 })
      const p = bodyPose(g, u)
      assert.ok(Math.abs(p.yaw) > 0.2)
      g.s.side = side
      g.s.crew.perch = { id: u.id, end }
      feet.dismount()
      const target = beside(p, footX * side, end * stepAlong(size(u)))
      assert.equal(feet.walker!.x, target.x)
      assert.equal(feet.walker!.z, target.z)
      feet.walk(2, 0, side)
      const w = feet.walker!
      const lateral = (w.x - p.x) * Math.cos(p.yaw) - (w.z - p.z) * Math.sin(p.yaw)
      assert.ok(side * lateral > 1.94)
      assert.match(feet.use('board'), /Aboard H4/)
      assert.deepEqual(assignment(g), { id: u.id, end })
      assert.equal(g.s.side, side)
    }
})
test('gates round-trip without changing the save key on old layouts and require track clearance', () => {
  const { m } = yard()
  const original = saveId(m, 0)
  m.gates = []
  assert.equal(saveId(m, 0), original)
  m.gates.push({ id: 'K1', rail: 'A', x: 120 })
  assert.notEqual(saveId(m, 0), original)
  assert.deepEqual(readLayout(output(m)), m)
  assert.deepEqual(problems(m, m.tasks[0]), [])
  for (const x of [1, 15, 76, 92, 207]) {
    m.gates[0].x = x
    assert.ok(problems(m, m.tasks[0]).some((x) => x.includes('K1')))
  }
  m.gates[0].rail = 'Missing'
  assert.throws(() => readLayout(output(m)))
})

test('looking between a brake wheel, step and buffers selects E without marking or changing roles', () => {
  for (const role of ['driver', 'flagman'] as const) {
    const { g, feet } = yard(role)
    feet.dismount()
    const w = feet.walker!
    Object.assign(w, { x: -2.75, z: 20.5 })
    function look(x: number, y: number, z: number) {
      w.yaw = Math.atan2(w.x - x, w.z - z)
      w.pitch = Math.atan2(y - 1.69, Math.hypot(w.x - x, w.z - z))
    }
    look(-1.55, 1.04, 21.31)
    assert.match(feet.use(), /H1 · Handbrake applied/)
    look(-0.88, 1.04, 19.8)
    assert.match(feet.use(), /Uncoupled D07/)
    assert.deepEqual(g.s.handbrakes, ['H1'])
    assert.match(feet.use(), /Coupled H1/)
    assert.deepEqual(g.s.handbrakes, ['H1'])
    look(-1.55, 1.04, 21.31)
    assert.match(feet.use(), /H1 · Handbrake released/)
    assert.deepEqual(g.s.handbrakes, [])
    assert.equal(g.s.crew.active, role)
  }
})
