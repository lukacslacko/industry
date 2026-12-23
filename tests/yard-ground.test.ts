import { flagKey } from '../src/flags'
import { windowZ } from '../src/sight'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLayout, output, saveId } from '../src/yard/files'
import { problems, size } from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { Ground, assignment, bodyPose, beside, driverSight, driverWindow, type Role } from '../src/yard/ground'
import { signs, footX, stepAlong } from '../src/steps'
import { curveEnd, stepZ } from '../src/track'
const json = readFileSync(new URL('../yards/sajo.json', import.meta.url), 'utf8')
function yard(role: Role = 'driver', gate = false) {
  const m = readLayout(json)
  if (gate) m.gates = [{ id: 'K1', rail: 'A', x: 120 }]
  const g = new Shift(m, m.tasks[0])
  const feet = new Ground(g)
  feet.select(role)
  return { m, g, feet }
}
function run(g: Shift, frames: number) {
  for (let i = 0; i < frames; i++) g.tick()
}

test('a ground signal holds while the flagman walks, but losing sight requires a new command', () => {
  const { g, feet } = yard('flagman')
  g.road('R3')
  feet.dismount()
  assert.equal(driverSight(g), '')
  assert.equal(g.signal('approach'), '')
  feet.walk(0.15, 1, 0, false)
  const spot = { ...feet.walker! }
  run(g, 480)
  assert.ok(g.s.v > 0.5)
  assert.deepEqual(feet.walker, spot)
  assert.match(g.otherWindow(), /Driver braking/)
  assert.equal(g.s.brake, 1)
  assert.equal(g.s.power, 0)
  assert.equal(g.s.crew.signal, 'stop')
  run(g, 300)
  assert.ok(g.stopped)
  assert.match(g.signal('slow'), /Driver braking/)
  assert.match(g.otherWindow(), /In sight/)
  run(g, 180)
  assert.ok(g.stopped)
  assert.equal(g.signal('slow'), '')
  run(g, 480)
  assert.ok(g.s.v > 0 && g.s.v < 0.4)
  feet.walker!.x = -spot.x
  g.tick()
  assert.match(g.message, /Driver braking/)
  assert.equal(g.s.crew.signal, 'stop')
  assert.equal(driverWindow(g), -1)
  run(g, 300)
  assert.ok(g.stopped)
})

test('a rider can signal from the step and cannot operate an empty cab', () => {
  const { g, feet } = yard('flagman')
  assert.equal(g.signal('slow'), '')
  assert.equal(g.signal('stop'), '')
  feet.select('driver')
  assert.equal(g.s.crew.signal, undefined)
  feet.dismount()
  feet.select('flagman')
  assert.match(g.signal('approach'), /cab ladder/)
  assert.equal(g.s.power, 0)
})

function atElevator(x = 231.25) {
  const { m, g } = yard('flagman')
  g.road('R3')
  g.points('P2')
  g.handbrake('H3')
  g.split(3)
  for (const [i, u] of g.s.stock.entries()) {
    if (i > 2) Object.assign(u, { rail: 'A', x: 218 + (i - 3) * 12.4 })
    else Object.assign(u, g.net.offset({ rail: 'M', x }, (i - 2) * 12.4 + (!i ? 0.4 : 0), g.s.points))
  }
  g.s.command = { car: 'H2', target: 'site', id: 'G' }
  g.s.crew.flagman = { x: -15.61, z: 234, yaw: Math.PI / 2, pitch: 0.19 }
  g.s.crew.window = 1
  return { m, g }
}
test('a curve can hide the flag on the near side of the car, with a clear sightline across the track', () => {
  const { g } = atElevator()
  assert.equal(driverSight(g), '')
  g.s.crew.flagman!.x = -20.39
  g.otherWindow()
  assert.match(driverSight(g), /H1 blocks view/)
  assert.match(g.signal('slow'), /Driver braking/)
  assert.ok(g.stopped)
})

test('the flag and R agree at both edges of the loading marks', () => {
  for (const ref of [231.25, 236.75]) {
    for (const d of [-0.54, 0.54]) {
      const { g } = atElevator(ref + d)
      assert.equal(g.available().length, 1)
      assert.equal(g.guidance().flag, 'stop')
      assert.equal(atElevator(ref + d * 1.1).g.available().length, 0)
    }
  }
  const { g } = atElevator(234)
  assert.match(g.start(), /Align hatch/)
  assert.equal(g.available().length, 0)
})
test('spot both hatches from beside G, including a save during the first fill', () => {
  const { g, m } = atElevator()
  assert.equal(g.available()[0]?.hatch, 0)
  assert.match(g.start(), /H2/)
  assert.match(g.signal('slow'), /Wait for the crew/)
  run(g, 180)
  const u = g.unit('H2')
  assert.ok(Math.abs(g.fillLevel(u, 0) - 0.5) < 0.01)
  assert.equal(g.fillLevel(u, 1), 0)
  const saved = new Shift(m, m.tasks[0], JSON.stringify(g.s))
  run(saved, 190)
  assert.equal(saved.s.half.H2, 0)
  assert.equal(saved.unit('H2').loaded, false)
  assert.equal(saved.s.history.length, 0)
  assert.equal(saved.available().length, 0)
  assert.equal(saved.guidance().delta, 5.5)
  assert.match(saved.guidance().label, /Hatch 2/)
  assert.equal(saved.signal('slow'), '')
  for (let i = 0; i < 1800 && saved.guidance().delta > 0.24; i++) saved.tick()
  assert.equal(saved.signal('stop'), '')
  run(saved, 200)
  assert.equal(saved.available()[0]?.hatch, 1)
  assert.match(saved.start(), /H2/)
  run(saved, 370)
  assert.equal(saved.s.half.H2, undefined)
  assert.equal(saved.unit('H2').loaded, true)
  assert.equal(saved.s.history.length, 1)
  assert.equal(saved.guidance().flag, 'stop')
  assert.match(saved.guidance().label, /Full/)
  assert.equal(saved.s.penalty, 0)
})
test('the second hatch can be loaded first and old whole-car transfers can finish', () => {
  const { g, m } = atElevator(236.75)
  g.start()
  assert.equal(g.s.service?.hatch, 1)
  const legacy = JSON.stringify(g.s, (key, v) => (key === 'half' || key === 'hatch' ? undefined : v))
  const old = new Shift(m, m.tasks[0], legacy)
  run(old, 370)
  assert.ok(old.unit('H2').loaded)
  run(g, 370)
  const restored = new Shift(m, m.tasks[0], JSON.stringify(g.s))
  assert.equal(restored.s.half.H2, 1)
  assert.equal(restored.guidance().delta, -5.5)
  assert.match(restored.guidance().label, /Hatch 1/)
})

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

test('use beside a lone step never boards the wagon', () => {
  const { g, feet } = yard('flagman')
  feet.dismount()
  const u = g.unit('H4')
  Object.assign(feet.walker!, beside(bodyPose(g, u), -footX, stepAlong(size(u))))
  assert.equal(feet.choices().board?.id, u.id)
  assert.equal(feet.choices().primary, undefined)
  assert.match(feet.use(), /Move closer to the equipment/)
  assert.ok(feet.walker)
  assert.match(feet.use('board'), /Aboard H4/)
})

for (const role of ['driver', 'flagman'] as const) {
  test(role + ' can use a handwheel or board from the same spot with separate controls', () => {
    const { g, feet } = yard(role)
    feet.dismount()
    const u = role === 'driver' ? g.engine : g.unit('H1')
    Object.assign(feet.walker!, beside(bodyPose(g, u), -footX, role === 'driver' ? stepZ : -stepAlong(size(u))))
    feet.aim('brake', u.id)
    const { primary, board } = feet.choices()
    assert.equal(primary?.kind, 'brake')
    assert.equal(board?.id, u.id)
    assert.match(feet.use(), /Handbrake applied/)
    assert.ok(feet.walker)
    assert.match(feet.use('board'), /Aboard/)
    assert.ok(!feet.walker)
    assert.deepEqual(g.s.handbrakes, [u.id])
  })
  test(role + ' can walk from the default train to R3, protect it and return', () => {
    const { g, feet } = yard(role)
    assert.match(feet.dismount(), /On foot/)
    assert.equal(g.limit().stop, 'Road R3')
    assert.equal(feet.choices().target!.id, 'R3')
    assert.equal(feet.choices().board!.id, role === 'driver' ? 'D07' : 'H1')
    const stock = structuredClone(g.s.stock)
    approach(feet)
    assert.match(feet.use('board'), /Move closer/)
    assert.equal(g.limit().stop, 'Road R3')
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
test('only the flagman can board and alight at up to 3 km/h without braking the train', () => {
  for (const dir of signs) {
    const { g, feet } = yard('flagman')
    g.road('R3')
    Object.assign(g.s, { v: dir * (3.01 / 3.6), dir, brake: 0, pressure: 0, power: 1 })
    g.s.crew.signal = 'slow'
    assert.match(feet.dismount(), /3 km\/h/)
    assert.ok(!feet.walker)
    g.s.v = (dir * 3) / 3.6
    assert.match(feet.dismount(), /On foot/)
    const here = { ...feet.walker }
    assert.equal(g.s.power, 1)
    assert.equal(g.s.crew.signal, 'slow')
    g.s.v = dir * 1.1
    assert.match(feet.use('board'), /3 km\/h/)
    g.s.v = dir * 0.32
    run(g, 30)
    assert.deepEqual(feet.walker, here)
    assert.match(feet.use('board'), /Aboard/)
    assert.equal(g.s.crew.signal, 'slow')
    assert.equal(g.s.brake, 0)
    assert.ok(g.s.v * dir > 0)
    feet.select('driver')
    assert.match(feet.dismount(), /Stop/)
  }
})
test('E operates a clear lever and a crossing cabinet on the move, keeping the road held under stock', () => {
  const { g, feet } = yard('flagman')
  feet.dismount()
  feet.aim('point', 'P1')
  const at = feet.choices().target!
  Object.assign(feet.walker!, { x: at.x, z: at.z - 1 })
  feet.face()
  Object.assign(g.s, { v: 0.35, brake: 0, pressure: 0 })
  assert.match(feet.use(), /Diverging/)
  assert.equal(g.s.v, 0.35)
  feet.aim('road', 'R3')
  const box = feet.choices().target!
  Object.assign(feet.walker!, { x: box.x, z: box.z - 1 })
  feet.face()
  assert.match(feet.use(), /Road held/)
  const last = g.unit('H4')
  last.x = 76 - size(last) / 2 - 4.55
  assert.match(feet.use(), /Clear the whole crossing/)
  assert.ok(g.s.closed.includes('R3'))
  last.x = 63.2
  assert.match(feet.use(), /Road open/)
  assert.equal(g.s.v, 0.35)
  assert.ok(!g.s.closed.length)
})
test('driver steps down with power selected or during work only at rest', () => {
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

test('driver and flagman keep independent looks across G, T and saved shifts', () => {
  const { g, feet } = yard()
  feet.steer(-1.12, -0.5)
  const driver = { ...feet.look }
  feet.select('flagman')
  feet.steer(0.8, 0.6)
  const step = { ...feet.look }
  g.points('P1')
  const u = g.unit('H4')
  Object.assign(u, { rail: 'P1', x: curveEnd * 0.36 })
  g.s.crew.perch = { id: u.id, end: 1 }
  const yaw = bodyPose(g, u).yaw
  assert.ok(Math.abs(yaw) > 0.1)
  assert.match(feet.dismount(), /On foot/)
  assert.equal(feet.look.yaw, step.yaw + yaw)
  assert.equal(feet.look.pitch, step.pitch)
  feet.steer(-2.48, -0.2)
  const { yaw: facing, pitch } = feet.look
  assert.match(feet.use('board'), /Aboard/)
  assert.equal(feet.look.yaw, facing - yaw)
  assert.equal(feet.look.pitch, pitch)
  feet.select('driver')
  assert.deepEqual(feet.look, driver)
  const again = new Ground(new Shift(g.map, g.task, JSON.stringify(g.s)))
  assert.deepEqual(again.look, driver)
  again.select('flagman')
  assert.deepEqual(again.look, { yaw: facing - yaw, pitch })
})

test('marking or choosing a fitting and operating it never turns the walker', () => {
  const { feet } = yard()
  feet.dismount()
  const w = feet.walker!
  Object.assign(w, { x: -2.75, z: 20.5, yaw: Math.PI / 2, pitch: 0.2 })
  const view = [w.yaw, w.pitch]
  feet.aim('brake', 'H1')
  assert.equal(feet.choices().primary?.kind, 'brake')
  assert.match(feet.use(), /Handbrake applied/)
  assert.deepEqual([w.yaw, w.pitch], view)
  feet.cycleFitting()
  assert.equal(feet.choices().primary?.kind, 'joint')
  assert.match(feet.use(), /Uncoupled D07/)
  assert.deepEqual([w.yaw, w.pitch], view)
  feet.aim('brake', 'H1')
  feet.face()
  assert.notDeepEqual([w.yaw, w.pitch], view)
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

test('three speeds in each direction ignore the reverser and hold the selected corner', () => {
  for (const { key, signal, speed } of [
    { key: 1, signal: 'slow', speed: 0.32 },
    { key: 2, signal: 'approach', speed: 1.65 },
    { key: 3, signal: 'fast', speed: 4.12 },
    { key: 4, signal: 'awaySlow', speed: -0.32 },
    { key: 5, signal: 'away', speed: -1.65 },
    { key: 6, signal: 'awayFast', speed: -4.12 },
  ] as const) {
    const { g } = yard('flagman')
    g.road('R3')
    for (const u of g.s.stock) u.x += 92
    g.s.dir = speed < 0 ? 1 : -1
    const corner = assignment(g)
    assert.equal(flagKey('Digit' + key), signal)
    assert.equal(g.signal(signal), '')
    run(g, 1400)
    assert.ok(Math.abs(g.s.v - speed) < 0.12, signal + ' at ' + g.s.v)
    assert.deepEqual(assignment(g), corner)
    assert.equal(g.signal('stop'), '')
    run(g, 600)
    assert.ok(g.stopped)
  }
})
test('a held ground signal changes at the cab window at all three speeds in both directions', () => {
  for (const dir of signs) {
    for (const [toward, away] of [['slow', 'awaySlow'], ['approach', 'away'], ['fast', 'awayFast']] as const) {
      const { g, feet } = yard('flagman')
      g.road('R3')
      feet.dismount()
      const w = feet.walker!
      w.z = g.engine.x + windowZ + dir * 0.55
      assert.equal(g.signal(toward), '')
      assert.equal(g.s.crew.signalDir, dir)
      for (let n = 0; n < 800 && g.s.crew.signal === toward; n++) g.tick()
      assert.equal(g.s.crew.signal, away)
      assert.ok(Math.abs(g.engine.x + windowZ - w.z) < 0.12)
      const saved = new Shift(g.map, g.task, JSON.stringify(g.s))
      run(saved, 60)
      assert.equal(saved.s.crew.signal, away)
      assert.equal(saved.s.crew.signalDir, dir)
      assert.ok(saved.s.v * dir > 0)
      assert.equal(saved.signal('stop'), '')
      assert.equal(saved.s.brake, 1)
      assert.equal(saved.s.power, 0)
    }
  }
})
test('on foot the same flag reverses its meaning across the engine, but never changes a pending direction', () => {
  const { g, feet } = yard('flagman')
  g.road('R3')
  feet.dismount()
  const w = feet.walker!
  w.z = g.engine.x - 5
  assert.equal(g.toward(), -1)
  assert.equal(g.signal('away'), '')
  run(g, 340)
  assert.ok(g.s.v > 0)
  assert.equal(g.signal('slow'), '')
  assert.equal(g.s.dir, 1)
  assert.equal(g.s.brake, 1)
  run(g, 580)
  assert.ok(g.s.v < 0)
  assert.equal(g.s.dir, -1)
  w.z = g.engine.x + 9
  run(g, 12)
  assert.ok(g.s.v < 0)
  assert.equal(g.signal('approach'), '')
  assert.equal(g.s.crew.signalDir, 1)
  w.x *= -1
  run(g, 1)
  assert.equal(g.s.crew.signal, 'stop')
  assert.equal(g.s.crew.signalDir, undefined)
  w.x *= -1
  run(g, 540)
  assert.ok(g.stopped)
})
test('the automatic flagman calls both directions from the same ground position', () => {
  const { g, feet } = yard('flagman')
  g.road('R3')
  feet.dismount()
  feet.walker!.z = g.engine.x + 10
  feet.select('driver')
  g.s.command = { car: 'H4', target: 'track', id: 'A', x: 151 }
  assert.equal(g.guidance().flag, 'fast')
  g.s.command.x = g.unit('H4').x - 4
  assert.equal(g.guidance().flag, 'awaySlow')
  g.s.crew.flagman!.z = g.engine.x - 7
  assert.equal(g.guidance().flag, 'slow')
  g.s.command.x = 151
  assert.equal(g.guidance().flag, 'awayFast')
})
