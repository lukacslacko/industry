import { flagMotion, flags } from '../src/flags'
import { windowZ } from '../src/sight'
import { exchangeGap } from '../src/service'
import { signs, stepAlong, lengthOf, type Corner } from '../src/steps'
import { mainX } from '../src/gauge'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3, Scene, Quaternion } from 'three'
import { flagman, signaller } from '../src/flagman'
import { planPoint, diagram } from '../src/diagram'
import { guide, order } from '../src/guidance'
import { Crew, flagPose } from '../src/crew'
import {
  railGreen,
  giveFlag,
  indication,
  sighting,
  J3,
  SHED,
  I2,
  SILO,
  HOPPER,
  track,
  hatchOffset,
  reach,
  GATE_CLEAR,
  carRoute,
  radio,
  handover,
  tick,
  RETURN_CLEAR,
  MILL,
  tailRoute,
  freight,
  WAGON,
  PUMP,
  DOCK,
  initial,
  Sim,
  route,
  vehiclePose,
  Route,
  LINK,
  TANKER,
  ASSEMBLY,
  SPOT,
  STEP,
} from '../src/sim'
import { Player, work, Destination, cabHeave } from '../src/player'

test('order 13 allows ground flags, interlocks sight and offers the hatch radio call at the mark', () => {
  const car = SILO - hatchOffset(0)
  const s: Sim = {
    ...initial('grain'),
    phase: 'hatch',
    s: car - LINK,
    car,
    dir: 1,
    coupled: true,
    handbrake: false,
    worksGate: 1,
  }
  const { p, advance } = crew(s)
  const team = new Crew(p, s)
  assert.ok(team.swap(s) && team.stepDown(s))
  advance(60)
  const spot = track(SILO, 'grain')
  p.pos.set(spot.x + 2.39, 1.69, spot.z)
  if (team.window !== 1) team.otherWindow()
  assert.equal(team.sight(s), '')
  assert.equal(guide(s, p, team, true).key, 'KeyR')
  assert.equal(team.signal(s, 'slow'), '')
  assert.equal(s.signalling, false)
  assert.equal(indication(s, true), 'slow')
  team.otherWindow()
  assert.match(team.checkSignal(s), /Driver braking/)
  assert.equal(s.flag, 'stop')
  assert.equal(s.brake, 1)
  assert.equal(team.checkSignal(s), '')
  team.otherWindow()
  assert.equal(team.sight(s), '')
  assert.equal(s.flag, 'stop')
  assert.ok(radio(s))
  for (let i = 0; i < 1500 && s.phase === 'filling'; i++) tick(s)
  assert.equal(s.bays, 1)
  assert.equal(guide(s, p, team, true).key, 'Digit1')
  assert.equal(team.signal(s, 'slow'), '')
  assert.equal(guide(s, p, team, true).hint, 'Watch gauge 2')
  for (let i = 0; i < 1800 && guide(s, p, team, true).key !== 'Space'; i++) tick(s)
  assert.equal(guide(s, p, team, true).key, 'Space')
  assert.equal(team.signal(s, 'stop'), '')
  for (let i = 0; i < 180; i++) tick(s)
  assert.equal(guide(s, p, team, true).key, 'KeyR')
})

function finishStroke(s: Sim) {
  assert.ok(s.gateMotion)
  for (let i = 0; i < 180; i++) tick(s)
  assert.equal(s.gateMotion, 0)
}
function openGate(s: Sim, p: Player, walk: (d: Destination) => void) {
  assert.ok(s.heldRoad && !s.worksGate && !railGreen(s))
  for (let i = 0; i < 260; i++) tick(s)
  assert.equal(work(s), 'openWorks')
  assert.ok(railGreen(s) && !p.operate(s))
  walk('openWorks')
  assert.ok(p.operate(s))
  finishStroke(s)
  assert.ok(s.worksGate === 1 && railGreen(s))
}
function closeGate(s: Sim, p: Player, walk: (d: Destination) => void) {
  const before = s.heldRoad
  assert.equal(work(s), 'closeWorks')
  walk('closeWorks')
  assert.ok(p.operate(s))
  finishStroke(s)
  assert.equal(s.heldRoad, before)
  assert.equal(s.worksGate, 0)
}
function crew(s: Sim) {
  function model(at: number, path: Route, base: number) {
    const m = new Group(),
      p = vehiclePose(at, path, base)
    m.position.set(p.x, 0, p.z)
    m.rotation.y = p.yaw
    return m
  }
  const camera = new PerspectiveCamera(55, 16 / 9)
  const engine = model(s.s, route(s), 2.93)
  const p = new Player(
    camera,
    engine,
    model(s.car, carRoute(s), 3.75),
    freight(s) ? model(s.tail, tailRoute(s), 3.75) : model(TANKER, 'three', 3.75),
    s,
  )
  function advance(frames: number, ...keys: string[]) {
    const held = new Set(keys)
    for (let i = 0; i < frames; i++) p.update(STEP, s, held)
  }
  function walk(to: Destination) {
    for (let i = 0; i < 3; i++) {
      const via = p.nextStop(to, s)
      if (via === to) break
      walk(via)
    }
    assert.equal(p.nextStop(to, s), to)
    const start = p.pos.clone()
    p.face(to, s)
    advance(10)
    assert.deepEqual(start, p.pos, 'looking alone cannot move the driver')
    for (let i = 0; i < 2400 && p.distance(to, s) > 0.1; i++) advance(1, 'KeyW')
    assert.ok(p.near(to, s), `Cannot walk to ${to} at ${s.s}, still ${p.distance(to, s).toFixed(2)} m away`)
  }
  function climbDown() {
    p.board(s, true)
    advance(1)
    assert.ok(p.canLeave(s))
    p.leave(s)
    advance(160)
    assert.ok(p.near('ladder', s))
  }
  return { p, advance, walk, climbDown, camera }
}
test('G keeps the actual world view throughout a cab climb, even when leaving a side window', () => {
  const s = initial('delivery')
  const { p, camera, advance } = crew(s)
  p.engine.rotation.y = -0.43
  p.pos.copy(p.destination('ladder', s))
  const checkClimb = (action: () => void) => {
    advance(1)
    const start = camera.quaternion.clone()
    action()
    assert.ok(p.busy)
    for (let i = 0; i < 145; i++) {
      advance(1)
      assert.ok(camera.quaternion.angleTo(start) < 1e-6)
    }
    assert.ok(!p.busy)
  }
  p.yaw = 2.45
  p.pitch = 0.19
  checkClimb(() => p.board(s))
  assert.ok(p.seated)
  p.shift(1, true)
  p.drag(152, 100)
  advance(90)
  checkClimb(() => p.leave(s))
  assert.ok(!p.seated)
})

test('G keeps a step view and T remembers the view of a returning flagman', () => {
  const s: Sim = { ...initial('outbound'), phase: 'draw', s: -46, car: -34, coupled: true, handbrake: false }
  const { p, camera, advance } = crew(s)
  const team = new Crew(p, s)
  team.swap(s)
  p.wagon.rotation.y = 0.18
  p.drag(156, 88)
  advance(1)
  const view = camera.quaternion.clone()
  assert.ok(team.stepDown(s))
  advance(60)
  assert.ok(view.angleTo(camera.quaternion) < 1e-6)
  p.drag(-345, -141)
  advance(1)
  view.copy(camera.quaternion)
  assert.ok(team.board(s))
  advance(60)
  assert.ok(view.angleTo(camera.quaternion) < 1e-6)
  team.swap(s)
  team.update(s, 1)
  team.swap(s)
  advance(1)
  assert.ok(view.angleTo(camera.quaternion) < 1e-6)
})

test('boarding requires walking, and both cab windows retain a clear view alongside the train', () => {
  for (const job of ['delivery', 'collection'] as const) {
    const s = initial(job)
    const { walk, p, camera, advance } = crew(s)
    p.board(s)
    assert.ok(!p.seated)
    walk('ladder')
    assert.equal(guide(s, p).key, 'KeyG')
    p.board(s)
    advance(145)
    assert.ok(p.seated && !p.busy)
    for (const side of [-1, 1]) {
      if (p.stance) {
        p.shift(side)
        advance(60)
        assert.equal(p.stance, 0)
      }
      p.shift(side)
      advance(60)
      assert.ok(p.headX * side > 1 && p.headX * side < 1.32)
      p.shift(side)
      advance(90)
      assert.ok((camera.position.x - p.engine.position.x) * side > 1.9)
      p.turn()
      advance(60)
      assert.ok(p.headX * side > 1.9)
    }
    p.shift(0)
    advance(60)
    assert.ok(Math.abs(p.headX - 0.738) < 0.01)
    p.shift(-1)
    advance(90, 'KeyA')
    assert.ok(p.headX < -1.9)
  }
})
test('the crossing is a manual round trip for every stopping position, including the return cabinet', () => {
  for (const job of ['delivery', 'collection'] as const) {
    for (const at of job === 'delivery' ? [33, 35, 37, 39, 41, 43] : [SPOT]) {
      const s: Sim = {
        ...initial(job),
        phase: job === 'delivery' ? 'shove' : 'returnGate',
        s: at,
        car: at + LINK,
        coupled: true,
      }
      const { p, climbDown, walk } = crew(s)
      climbDown()
      assert.ok(!p.near('holdRoad', s))
      assert.equal(p.operate(s), false)
      assert.ok(!s.heldRoad)
      walk('holdRoad')
      const here = p.pos.clone()
      assert.ok(p.operate(s))
      assert.ok(s.heldRoad)
      assert.deepEqual(here, p.pos)
      p.board(s)
      assert.ok(!p.seated)
      openGate(s, p, walk)
      walk('ladder')
      p.board(s)
      assert.ok(p.seated)
    }
  }
})
test('both couplings and the handwheel are reachable along the side of the wagons', () => {
  for (const at of [28, SPOT, ASSEMBLY]) {
    const s: Sim = {
      ...initial(at === 28 ? 'delivery' : 'collection'),
      s: at,
      car: at + LINK,
      phase: at === ASSEMBLY ? 'assemble' : 'approach',
    }
    const { walk, climbDown, p, advance } = crew(s)
    climbDown()
    if (at === ASSEMBLY) {
      s.coupled = true
      s.handbrake = false
      assert.equal(p.operate(s), false)
      walk('join')
      const here = p.pos.clone()
      p.face('join', s)
      advance(60)
      assert.deepEqual(p.pos, here)
      assert.ok(p.operate(s) && s.joined)
      walk('secure')
      assert.ok(p.operate(s) && s.handbrake)
      walk('split')
      assert.ok(p.operate(s) && !s.coupled)
    } else {
      walk('couple')
      assert.ok(p.operate(s) && s.coupled)
      walk('release')
      assert.ok(p.operate(s) && !s.handbrake)
    }
    walk('ladder')
  }
})

test('the outside view frames the tank wagon and B17 as the buffers meet', () => {
  for (const gap of [8, 3, 0]) {
    const s: Sim = {
      ...initial('collection'),
      phase: 'assemble',
      s: ASSEMBLY - gap,
      car: ASSEMBLY - gap + LINK,
      coupled: true,
      handbrake: false,
    }
    const { p, camera, advance } = crew(s)
    p.board(s, true)
    p.toggle()
    advance(1)
    camera.updateMatrixWorld()
    for (const vehicle of [p.wagon, p.tank]) {
      const center = vehicle.position
        .clone()
        .add(new Vector3(0, 2, 0))
        .project(camera)
      assert.ok(Math.abs(center.x) < 0.95 && Math.abs(center.y) < 0.75, 'Both wagons should be in sight')
    }
  }
})

test('A and D follow the view including sustained backward leans, buffer camera changes ends', () => {
  const s = initial()
  const { p, advance, camera } = crew(s)
  p.board(s, true)
  p.turn()
  p.shift(p.viewSide(-1))
  advance(70, 'KeyA')
  assert.ok(p.headX > 1.95)
  p.shift(p.viewSide(1))
  advance(90, 'KeyD')
  assert.ok(Math.abs(p.headX - 0.738) < 0.01)
  advance(1)
  p.shift(p.viewSide(1))
  advance(90, 'KeyD')
  assert.ok(p.headX < -1.95)
  p.toggleBuffers()
  advance(1)
  assert.ok(camera.position.z > s.s + 4)
  p.turn()
  advance(1)
  assert.ok(camera.position.z < s.s - 4)
})
test('road release requires walking from each far-side stop back to the corresponding cabinet', () => {
  for (const pickup of [true, false])
    for (const diff of pickup ? [-6, -4, -2, 0] : [-1.19, 0, 1.19]) {
      const at = (pickup ? RETURN_CLEAR : SPOT) + diff
      const s: Sim = {
        ...initial(pickup ? 'collection' : 'delivery'),
        s: at,
        car: at + LINK,
        coupled: true,
        heldRoad: true,
        worksGate: 1,
        timer: 5,
        handbrake: false,
        phase: pickup ? 'draw' : 'spot',
      }
      const { p, walk, climbDown } = crew(s)
      climbDown()
      assert.ok(!p.operate(s))
      if (pickup) closeGate(s, p, walk)
      walk('reopen')
      assert.ok(p.operate(s) && !s.heldRoad)
      if (!pickup) closeGate(s, p, walk)
      walk(pickup ? 'ladder' : 'secure')
      if (!pickup) assert.ok(Math.abs(s.car - DOCK) <= 1.2)
    }
})
test('crew change preserves the driver, accepts manual joint and delegates securement and split', () => {
  const s: Sim = {
    ...initial('collection'),
    phase: 'assemble',
    s: ASSEMBLY,
    car: ASSEMBLY + LINK,
    handbrake: false,
    coupled: true,
  }
  const { p } = crew(s)
  p.board(s, true)
  const { p: worker, advance } = crew(s)
  const team = new Crew(worker)
  const pos = p.pos.clone()
  assert.ok(team.swap(s))
  assert.equal(team.view(p, s), worker)
  assert.ok(s.signalling && team.stepDown(s))
  advance(56)
  assert.ok(worker.near('join', s))
  assert.ok(worker.operate(s) && s.joined)
  assert.ok(team.assign(s))
  for (let i = 0; i < 900; i++) team.update(s, STEP)
  assert.ok(s.handbrake && !s.coupled && s.joined && !team.auto)
  assert.equal(team.view(p, s), p)
  assert.deepEqual(p.pos, pos)
})

test('switching roles on the step retains the camera at B17 until slow enough to dismount', () => {
  const s: Sim = {
    ...initial('collection'),
    phase: 'assemble',
    s: ASSEMBLY,
    car: ASSEMBLY + LINK,
    handbrake: false,
    coupled: true,
  }
  const { p, advance, camera } = crew(s)
  const team = new Crew(p)
  s.signalling = true
  s.v = 0.85
  advance(1)
  const seated = camera.position.clone()
  assert.ok(!team.stepDown(s))
  s.v = 0.25
  assert.ok(team.stepDown(s) && p.busy)
  assert.ok(!p.operate(s))
  advance(9)
  assert.ok(camera.position.y < seated.y && camera.position.y > p.pos.y)
  advance(60)
  assert.ok(p.near('join', s))
  assert.ok(!p.operate(s))
  s.v = 0
  assert.ok(p.operate(s) && s.joined)
})

test('automated wagon work resumes at the saved position, with no access to the crossing cabinet', () => {
  const s: Sim = { ...initial('collection'), phase: 'approach', s: SPOT, car: DOCK }
  const team = new Crew(crew(s).p)
  assert.ok(team.assign(s))
  for (let i = 0; i < 72; i++) team.update(s, STEP)
  const resumed = new Crew(crew(s).p)
  resumed.restore(JSON.parse(JSON.stringify(team.save())))
  assert.deepEqual(resumed.person.pos, team.person.pos)
  for (let i = 0; i < 240; i++) resumed.update(s, STEP)
  assert.ok(!resumed.auto && s.coupled && !s.handbrake)
  assert.equal(s.phase, 'returnGate')
  assert.ok(!s.heldRoad && !resumed.assign(s))
})

test('dock work can be assigned after the driver has released the road and closed the gate', () => {
  const s: Sim = {
    ...initial(),
    phase: 'spot',
    s: SPOT,
    car: DOCK,
    coupled: true,
    heldRoad: true,
    worksGate: 1,
    timer: 5,
    handbrake: false,
  }
  const { p, climbDown, walk } = crew(s)
  const team = new Crew(crew(s).p)
  climbDown()
  walk('reopen')
  assert.ok(team.swap(s) && team.swap(s))
  assert.ok(p.operate(s))
  assert.ok(!team.assign(s))
  closeGate(s, p, walk)
  const cabinet = p.pos.clone()
  assert.ok(team.assign(s))
  for (let i = 0; i < 720; i++) team.update(s, STEP)
  assert.equal(s.phase, 'withdraw')
  assert.ok(s.handbrake && !s.coupled && !s.heldRoad && !team.auto)
  assert.deepEqual(team.view(p, s).pos, cabinet)
  walk('ladder')
})

test('a single flag traces a circle, sweeps low or stays still above the head', () => {
  const stop = flagPose('stop', 0),
    sweeps = []
  for (let i = 0; i < 48; i++) {
    const t = i / 12
    const high = flagPose('stop', t),
      sweep = flagPose('awaySlow', t),
      circle = flagPose('approach', t)
    assert.deepEqual(high, stop)
    assert.ok(high.y > 0.55 && sweep.y < -0.25)
    sweeps.push(sweep.x)
    assert.ok(Math.abs(Math.hypot(circle.x - 0.38, circle.y) - 0.238) < 1e-6)
    for (const p of [high, sweep, circle]) assert.ok(Math.hypot(p.x, p.y) < 0.64)
  }
  assert.ok(Math.max(...sweeps) - Math.min(...sweeps) > 0.36)
})
test('the driver can walk from the release cabinet to I1 and back, and work T21 at L', () => {
  for (const d of [-1.19, 0, 1.19]) {
    const s: Sim = {
      ...initial('oil'),
      phase: 'spot',
      s: SPOT + d,
      car: DOCK + d,
      heldRoad: true,
      worksGate: 1,
      timer: 5,
      handbrake: false,
      coupled: true,
    }
    const { p, climbDown, walk } = crew(s)
    climbDown()
    walk('reopen')
    assert.ok(p.operate(s) && !s.heldRoad)
    assert.ok(!new Crew(crew(s).p).assign(s) && !p.operate(s))
    closeGate(s, p, walk)
    walk('points')
    assert.ok(p.operate(s))
    s.phase = 'pump'
    walk('ladder')
    s.s = PUMP - LINK + d
    s.car = PUMP + d
    const driver = crew(s)
    driver.climbDown()
    driver.walk('secure')
    assert.ok(driver.p.operate(s))
    driver.walk('split')
    assert.ok(driver.p.operate(s))
    driver.walk('ladder')
  }
})

test('flag prompts match the remaining gap from both the step and the cab', () => {
  const s: Sim = {
    ...initial('collection'),
    phase: 'assemble',
    s: ASSEMBLY - 80,
    car: ASSEMBLY - 80 + LINK,
    coupled: true,
    handbrake: false,
    brake: 0,
    v: 0.7,
    power: 1,
    signalling: true,
    flag: 'approach',
  }
  const { p } = crew(s)
  p.board(s, true)
  assert.equal(guide(s, p).key, '')
  s.s = ASSEMBLY - 11
  s.car = s.s + LINK
  assert.equal(guide(s, p).key, 'Digit1')
  s.flag = 'slow'
  assert.equal(guide(s, p).key, '')
  s.s = ASSEMBLY - 0.3
  s.car = s.s + LINK
  assert.equal(guide(s, p).hint, 'Signal stop')
  s.signalling = false
  assert.equal(guide(s, p).hint, 'Brake to a stop')
})
test('starting to walk does not change the lens or reset the eye height in any job', () => {
  for (const job of ['delivery', 'collection', 'shed', 'oil', 'inbound', 'outbound', 'grain'] as const) {
    const s = initial(job),
      { camera, advance } = crew(s)
    advance(1)
    const fov = camera.fov,
      y = camera.position.y
    for (let i = 0; i < 50; i++) {
      advance(1, 'KeyW')
      assert.equal(camera.fov, fov)
      assert.ok(Math.abs(camera.position.y - y) < 0.04)
    }
  }
})
test('crew walks from the coupling to the riding step, then stays with the detached wagon', () => {
  const s: Sim = { ...initial('outbound'), phase: 'approach', s: SPOT }
  const f = crew(s).p,
    team = new Crew(f, s)
  assert.ok(team.assign(s))
  let walking = false
  for (let i = 0; i < 900; i++) {
    const before = f.pos.clone()
    team.update(s, STEP)
    assert.ok(f.pos.distanceTo(before) < 0.09)
    if (team.returning && team.walking) walking = true
  }
  assert.ok(walking && !team.deployed && !team.returning && s.phase === 'fetch')
  f.wagon.position.z += 3
  team.update(s, STEP)
  assert.ok(Math.abs(f.pos.z - f.wagon.position.z - 5.205) < 0.001)
  s.phase = 'withdraw'
  s.coupled = false
  for (let i = 0; i < 90; i++) team.update(s, STEP)
  const pos = f.pos.clone()
  f.engine.position.z -= 10
  team.update(s, STEP)
  assert.ok(team.deployed && f.pos.distanceTo(pos) < 0.04)
})
test('both new jobs are reachable on foot, including early road stops and the far-end brake', () => {
  for (const at of [14, 24, 30, 33]) {
    const s: Sim = {
      ...initial('inbound'),
      s: at,
      car: at + LINK,
      tail: at + LINK + WAGON,
      phase: 'shove',
      coupled: true,
      handbrake: false,
    }
    const { p, climbDown, walk } = crew(s)
    climbDown()
    walk('holdRoad')
    assert.ok(p.operate(s))
    openGate(s, p, walk)
    walk('ladder')
  }
  for (const job of ['outbound', 'inbound'] as const) {
    const s: Sim = {
      ...initial(job),
      s: MILL - LINK - WAGON,
      car: MILL - WAGON,
      tail: MILL,
      phase: job === 'inbound' ? 'mill' : 'fetch',
      coupled: true,
      handbrake: false,
    }
    const { p, climbDown, walk } = crew(s)
    climbDown()
    walk(job === 'inbound' ? 'secureTail' : 'join')
    assert.ok(p.operate(s))
    walk(job === 'inbound' ? 'splitTail' : 'releaseTail')
    assert.ok(p.operate(s))
    if (job === 'outbound') {
      walk('holdRoad')
      assert.ok(p.operate(s))
      openGate(s, p, walk)
    }
    walk('ladder')
  }
})

test('the shed chain is worked on foot before boarding and after parking, even near the doors', () => {
  const s = initial('shed')
  const { p, walk, advance } = crew(s)
  const team = new Crew(crew(s).p, s)
  assert.equal(work(s), 'openShed')
  assert.ok(!p.operate(s) && !team.assign(s))
  p.board(s)
  assert.ok(!p.seated)
  walk('openShed')
  const before = p.pos.clone()
  assert.ok(p.operate(s))
  advance(45, 'KeyW')
  assert.deepEqual(p.pos, before)
  assert.ok(!p.operate(s))
  finishStroke(s)
  assert.equal(s.shedDoors, 1)
  walk('ladder')
  p.board(s)
  assert.ok(p.seated)
  for (const at of [SHED - 3.2, SHED, SHED + 4.05]) {
    const back: Sim = { ...s, s: at, phase: 'shutdown', battery: false, running: false, parked: true }
    const driver = crew(back)
    driver.climbDown()
    assert.equal(work(back), 'closeShed')
    assert.ok(!driver.p.operate(back) && !team.assign(back))
    driver.walk('closeShed')
    assert.ok(driver.p.operate(back))
    assert.equal(back.phase, 'shutdown')
    finishStroke(back)
    assert.equal(back.shedDoors, 0)
    assert.equal(back.phase, 'done')
  }
})
test('the flagman turns with the moving wagon and keeps the hand signals visible to the driver', () => {
  const s: Sim = {
    ...initial('collection'),
    phase: 'assemble',
    car: ASSEMBLY + LINK - 2,
    s: ASSEMBLY - 2,
    coupled: true,
    handbrake: false,
    v: 0.5,
  }
  const team = new Crew(crew(s).p, s)
  const scene = new Scene()
  const pose = flagman(scene)
  const head = scene.getObjectByName('Flagman head')!
  const look = () => {
    team.update(s, STEP)
    pose(s, team, true)
    return new Vector3(0, 0, -1).applyQuaternion(head.getWorldQuaternion(new Quaternion())).z
  }
  assert.ok(look() > 0.9, 'looking at the next wagon')
  s.dir = -1
  assert.ok(look() > 0.9, 'motion takes priority over the reverser')
  s.v = -0.5
  assert.ok(look() > 0.8, 'turn instead of snapping round')
  for (let i = 0; i < 36; i++) look()
  assert.ok(look() < -0.9)
  const restored = new Crew(crew(s).p, s)
  restored.restore(team.save())
  assert.equal(team.facing, restored.facing)
  s.v = 0
  s.dir = 1
  for (let i = 0; i < 36; i++) look()
  assert.ok(look() > 0.9)
  assert.ok(team.swap(s))
  team.person.watchDriver()
  for (let i = 0; i < 36; i++) look()
  assert.ok(look() < -0.9, 'a player can still look back at the cab')
})

test('after drawing both wagons into the neck the driver can follow the path to shut the gate and back', () => {
  for (const at of [-61, -34, -15, 0, 30]) {
    const s: Sim = {
      ...initial('outbound'),
      phase: 'draw',
      s: at,
      car: at + LINK,
      tail: at + LINK + WAGON,
      coupled: true,
      paired: true,
      handbrake: false,
      tailBrake: false,
      heldRoad: true,
      worksGate: 1,
      timer: 10,
    }
    const { p, climbDown, walk } = crew(s)
    climbDown()
    closeGate(s, p, walk)
    assert.ok(railGreen(s))
    walk('reopen')
    assert.ok(p.operate(s))
    assert.ok(!s.heldRoad && !railGreen(s))
    walk('ladder')
    p.board(s)
    assert.ok(p.seated)
  }
})

test('the far step follows G32 at F and the signaller walks back to B17 after splitting', () => {
  const s: Sim = {
    ...initial('inbound'),
    phase: 'mill',
    s: MILL - WAGON - LINK,
    car: MILL - WAGON,
    tail: MILL,
    handbrake: false,
    coupled: true,
  }
  const team = new Crew(crew(s).p, s)
  assert.equal(team.person.stepCar, team.person.tank)
  assert.equal(indication(s), 'stop')
  assert.equal(sighting(s)?.name, 'G32 · F')
  assert.equal(indication({ ...s, tail: MILL - 8 }), 'slow')
  assert.equal(indication({ ...s, tail: MILL - 24 }), 'approach')
  assert.ok(team.assign(s))
  let walking = 0
  for (let i = 0; i < 1050; i++) {
    team.update(s, STEP)
    if (team.walking) walking++
  }
  assert.ok(walking > 275 && !team.deployed && !team.returning)
  assert.equal(s.phase, 'spot')
  assert.equal(team.person.stepCar, team.person.wagon)
  assert.equal(sighting(s)?.name, 'B17 · W')
  assert.equal(indication({ ...s, car: DOCK + 5 }), 'slow')
  assert.equal(indication({ ...s, car: DOCK }), 'stop')
  const other = new Crew(crew(s).p, s)
  other.restore(team.save())
  assert.equal(other.person.stepCar, other.person.wagon)
})
test('the signaller at the B17 buffers handles G32 and walks to its outer step while the driver can board', () => {
  const s: Sim = {
    ...initial('outbound'),
    phase: 'fetch',
    s: MILL - WAGON - LINK,
    car: MILL - WAGON,
    handbrake: false,
    coupled: true,
  }
  const team = new Crew(crew(s).p, s),
    driver = crew(s)
  driver.p.board(s, true)
  assert.equal(guide(s, driver.p, team).key, 'KeyK')
  assert.ok(team.assign(s))
  for (let i = 0; i < 780; i++) team.update(s, STEP)
  assert.ok(s.paired && !s.tailBrake && !team.deployed && team.person.stepCar === team.person.tank)
  assert.equal(s.phase, 'returnGate')
  assert.ok(!s.heldRoad && !s.worksGate)
  assert.equal(guide(s, driver.p, team).key, 'KeyX')
  const walker = crew(s)
  walker.p.pos.copy(walker.p.destination('join', s))
  assert.equal(walker.p.destinationNow(s), 'ladder')
  walker.walk('ladder')
  walker.p.board(s)
  assert.ok(walker.p.seated)
  const cabinet = crew({ ...s, s: GATE_CLEAR + 3 })
  cabinet.climbDown()
  cabinet.walk('holdRoad')
})
test('stand on the last wagon, step down after the road, work both controls and watch the tail clear J3', () => {
  for (const at of [33.3, 15, -12, -57]) {
    const s: Sim = {
      ...initial('outbound'),
      phase: 'draw',
      s: at,
      car: at + LINK,
      tail: at + LINK + WAGON,
      dir: -1,
      coupled: true,
      paired: true,
      handbrake: false,
      tailBrake: false,
      worksGate: 1,
      heldRoad: true,
      timer: 10,
    }
    const f = crew(s),
      team = new Crew(f.p, s)
    assert.equal(indication(s), 'stop')
    assert.equal(sighting(s)?.name, 'Road')
    assert.equal(indication({ ...s, s: 39 }), 'slow')
    assert.ok(team.swap(s) && s.signalling)
    f.advance(2)
    assert.ok(f.camera.position.distanceTo(f.p.tank.position) < 7)
    assert.ok(team.stepDown(s) && team.manual)
    f.advance(55)
    closeGate(s, f.p, f.walk)
    f.walk('reopen')
    assert.ok(f.p.operate(s) && !s.heldRoad)
    assert.ok(team.swap(s) && !team.manual)
    for (let i = 0; i < 3900; i++) team.update(s, STEP)
    assert.ok(!team.deployed && !team.returning && f.p.stepCar === f.p.tank)
    assert.equal(sighting(s)?.name, 'J3')
    const clear = J3 - 4 - reach(s)
    assert.equal(indication({ ...s, s: clear + 2 }), 'slow')
    assert.equal(indication({ ...s, s: clear }), 'stop')
  }
})
test('either crew member can work the electric by hand, or send the signaller', () => {
  for (const job of ['inbound', 'outbound'] as const) {
    const s = initial(job)
    if (job === 'outbound')
      Object.assign(s, { phase: 'dispatch', s: -49, car: 39, paired: true, tail: 39 + WAGON, tailBrake: false })
    assert.ok(radio(s))
    for (let i = 0; i < 1280; i++) tick(s)
    const driver = crew(s),
      f = crew(s),
      team = new Crew(f.p, s)
    const task = handover(s)!
    driver.p.pos.copy(driver.p.destination(task, s))
    assert.ok(driver.p.operate({ ...s }))
    if (job === 'inbound') {
      assert.ok(team.swap(s))
      assert.ok(f.p.near('secure', s))
      assert.ok(f.p.operate(s) && s.handbrake)
      f.walk('split')
      assert.ok(f.p.operate(s) && !s.electricCoupled)
      assert.ok(team.swap(s))
    } else {
      assert.ok(team.assign(s))
      for (let i = 0; i < 300; i++) {
        tick(s)
        team.update(s, STEP)
      }
      assert.ok(!team.auto && s.electricCoupled && !s.handbrake)
    }
    assert.equal(handover(s), null)
    assert.ok(s.exchangeDone)
  }
})
test('cab motion follows track position and speed, with a local impulse at a turnout', () => {
  const s = { ...initial(), s: 2.93, v: 2 }
  assert.equal(cabHeave({ ...s, v: 0 }), 0)
  assert.equal(cabHeave({ ...s, elapsed: 65 }), cabHeave(s))
  assert.ok(Math.abs(cabHeave(s)) > Math.abs(cabHeave({ ...s, s: 39 })) * 3)
  for (let i = 0; i < 500; i++) {
    const sample = { ...s, s: i / 5 }
    assert.ok(Math.abs(cabHeave(sample)) < 0.0035)
    assert.ok(Math.abs(cabHeave({ ...sample, v: 4 })) < 0.0055)
  }
})

test('the assigned signaller works both return controls and walks back clear of the train on a short or long pull', () => {
  for (const at of [33, 19, 9, 1, -8, -13, -32, -57]) {
    const s: Sim = {
      ...initial('outbound'),
      phase: 'draw',
      s: at,
      car: at + LINK,
      tail: at + LINK + WAGON,
      dir: -1,
      coupled: true,
      paired: true,
      handbrake: false,
      tailBrake: false,
      worksGate: 1,
      heldRoad: true,
      timer: 10,
    }
    const { p } = crew(s),
      team = new Crew(p, s)
    assert.ok(team.assign(s))
    for (let i = 0; i < 6400 && team.deployed; i++) {
      tick(s)
      team.update(s, STEP)
      if (team.walking) {
        for (const m of [p.engine, p.wagon, p.tank]) {
          const pt = m.worldToLocal(p.pos.clone())
          assert.ok(
            Math.abs(pt.x) > 1.82 || Math.abs(pt.z) > 6.46,
            'cut through train at ' + at + ' ' + p.pos.toArray(),
          )
        }
      }
    }
    assert.ok(!team.deployed && s.worksGate === 0 && !s.heldRoad && !team.auto, 'failed to return at ' + at)
    assert.equal(sighting(s)?.name, 'J3')
  }
})

test('the signaller guides the light diesel from the standing wagon until ground work begins', () => {
  for (const job of ['delivery', 'oil', 'collection', 'outbound', 'shed', 'inbound'] as const) {
    const s: Sim = { ...initial(job), phase: 'approach', car: job === 'inbound' ? 39 : initial(job).car }
    const { p } = crew(s),
      team = new Crew(p, s)
    team.update(s, STEP)
    assert.ok(team.deployed && team.showingFlag(s))
    assert.equal(sighting(s)?.name, job === 'oil' ? 'T21' : 'B17')
    assert.equal(indication({ ...s, s: s.car - LINK - 20 }), 'approach')
    assert.equal(indication({ ...s, s: s.car - LINK - 4 }), 'slow')
    s.s = s.car - LINK
    assert.equal(indication(s), 'stop')
    assert.ok(team.assign(s) && !team.showingFlag(s))
  }
})

test('the works-side handwheel can be worked before the cabinet without clearing the rail light', () => {
  for (const job of ['outbound', 'collection'] as const) {
    const s: Sim = {
      ...initial(job),
      phase: 'returnGate',
      s: 88,
      car: 88 + LINK,
      tail: 88 + LINK + WAGON,
      dir: -1,
      coupled: true,
      paired: job === 'outbound',
      handbrake: false,
      tailBrake: false,
    }
    const { p, climbDown, walk } = crew(s)
    climbDown()
    assert.equal(p.destinationNow(s), 'holdRoad')
    walk('openWorks')
    assert.equal(p.destinationNow(s), 'openWorks')
    assert.ok(p.operate(s) && s.gateMotion === 1)
    finishStroke(s)
    assert.ok(s.worksGate === 1 && !s.heldRoad && !railGreen(s))
    assert.equal(p.destinationNow(s), 'holdRoad')
    walk('holdRoad')
    assert.ok(p.operate(s) && s.heldRoad && !railGreen(s))
    // A westbound truck already past the station light must clear all five tracks.
    for (let i = 0; i < 600 && !railGreen(s); i++) tick(s)
    assert.ok(railGreen(s) && radio(s))
  }
})

test('overhead plans share the camera handedness, including the completed departure record', () => {
  const camera = new PerspectiveCamera(60, 2)
  camera.position.set(0, 200, 0)
  camera.up.set(1, 0, 0)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const landmarks: [number, Route][] = [
    [SHED, false],
    [J3, false],
    [48, 'three'],
    [48, false],
    [DOCK, true],
    [MILL, true],
    [PUMP, 'oil'],
    [HOPPER, true],
    [SILO, 'grain'],
  ]
  const points = landmarks.map(([s, r]) => {
    const p = track(s, r)
    return { map: planPoint(s, r), view: new Vector3(p.x, 0, p.z).project(camera) }
  })
  for (const a of points)
    for (const b of points) {
      if (Math.abs(a.view.x - b.view.x) > 1e-6)
        assert.equal(Math.sign(a.map.x - b.map.x), Math.sign(a.view.x - b.view.x))
      if (Math.abs(a.view.y - b.view.y) > 1e-6)
        assert.equal(Math.sign(b.map.y - a.map.y), Math.sign(a.view.y - b.view.y))
    }
  for (const job of ['delivery', 'collection', 'shed', 'oil', 'inbound', 'outbound', 'grain'] as const) {
    const s = initial(job)
    const plan = diagram(s)
    assert.ok(order(s).includes(plan))
    s.phase = 'done'
    const record = order(s)
    assert.ok(record.includes(diagram(s)))
    assert.ok(!record.includes('NaN'))
    assert.match(record, /Storage/)
  }
})

test('13 allows the driver to walk to H43, throw I2 and use the radio at each hatch', () => {
  const atHopper: Sim = { ...initial('grain'), phase: 'approach', s: HOPPER - LINK }
  const a = crew(atHopper)
  a.climbDown()
  a.walk('couple')
  assert.ok(a.p.operate(atHopper))
  a.walk('release')
  assert.ok(a.p.operate(atHopper))
  a.walk('ladder')
  assert.ok(!work(atHopper))
  const s: Sim = { ...atHopper, dir: -1, s: I2 - 26, car: I2 - 26 + LINK }
  const { p, climbDown, walk } = crew(s)
  climbDown()
  assert.equal(work(s), 'points')
  assert.ok(!p.operate(s))
  assert.ok(p.destination('points', s).z > track(I2).z - 1)
  walk('points')
  assert.ok(p.operate(s))
  for (let i = 0; i < 101; i++) tick(s)
  walk('ladder')
  assert.equal(s.phase, 'hatch')
  for (const bays of [0, 1]) {
    const car = SILO - hatchOffset(bays)
    const loading = { ...s, car, s: car - LINK, bays, dir: 1 }
    const driver = crew(loading)
    driver.p.board(loading, true)
    assert.equal(guide(loading, driver.p).key, 'KeyR')
    assert.ok(radio(loading) && !driver.p.canLeave(loading))
    assert.equal(guide(loading, driver.p).hint, 'Watch the spout')
    assert.equal((order(loading).match(/>Current</g) || []).length, 1)
  }
})

test('order 13 can be handed over at speed, at I2, on the ground and during the throw', () => {
  for (const mode of ['manual', 'delegate', 'interrupt']) {
    const at = I2 - 26
    const s: Sim = {
      ...initial('grain'),
      phase: 'clearI2',
      coupled: true,
      handbrake: false,
      s: at,
      car: at + LINK,
      dir: -1,
      v: -1.2,
      brake: 0,
      power: 2,
    }
    const driver = crew(s),
      f = crew(s)
    driver.p.board(s, true)
    const team = new Crew(f.p, s)
    const before = { ...s }
    team.swap(s)
    assert.ok(s.signalling && !team.stepDown(s) && !team.changeSide(s))
    assert.equal(team.view(driver.p, s), f.p)
    team.swap(s)
    assert.deepEqual({ ...s, flag: before.flag }, before)
    Object.assign(s, { v: 0, power: 0, brake: 1 })
    assert.equal(guide(s, driver.p, team).key, 'KeyT')
    if (mode !== 'manual') {
      assert.ok(team.assign(s))
      for (let i = 0; i < 62; i++) team.update(s, STEP)
      assert.ok(team.walking)
    }
    if (mode !== 'delegate') {
      const here = f.p.pos.clone()
      team.swap(s)
      assert.deepEqual(f.p.pos, here)
      if (mode === 'manual') {
        assert.equal(guide(s, f.p, team).key, 'KeyG')
        assert.ok(team.stepDown(s))
        f.advance(55)
      }
      assert.ok(team.manual && !team.auto)
      assert.equal(f.p.workHere(s), 'points')
      assert.ok(!f.p.operate(s))
      f.walk('points')
      assert.equal(guide(s, f.p, team).key, 'KeyE')
      assert.ok(f.p.operate(s))
      assert.equal(s.phase, 'throw')
      team.swap(s)
    }
    for (let i = 0; i < 900; i++) {
      tick(s)
      team.update(s, STEP)
    }
    assert.equal(s.phase, 'hatch')
    assert.ok(!team.deployed && !team.auto && !team.manual)
    assert.equal(f.p.stepCar, f.p.wagon)
    assert.deepEqual(driver.p.engine.position, f.p.engine.position)
  }
})
test('role changes keep positions on foot and during loading and do not require a cab seat', () => {
  for (const job of ['delivery', 'collection', 'shed', 'oil', 'inbound', 'outbound', 'grain'] as const) {
    const s = initial(job)
    const d = crew(s),
      f = crew(s),
      team = new Crew(f.p, s)
    const from = d.p.pos.clone(),
      to = f.p.pos.clone()
    team.swap(s)
    assert.equal(team.view(d.p, s), f.p)
    team.swap(s)
    assert.equal(team.view(d.p, s), d.p)
    assert.deepEqual(d.p.pos, from)
    assert.deepEqual(f.p.pos, to)
  }
  const s: Sim = { ...initial('grain'), phase: 'filling', coupled: true, handbrake: false, timer: 2.9 }
  const f = crew(s),
    team = new Crew(f.p, s)
  team.swap(s)
  assert.ok(s.signalling)
  tick(s)
  team.swap(s)
  assert.equal(s.timer, 2.9 + STEP)
  assert.equal(s.phase, 'filling')
})
test('every corner is boardable and remains selected across role and save changes', () => {
  const s: Sim = {
    ...initial('outbound'),
    phase: 'draw',
    s: -46,
    car: -34,
    tail: -21.6,
    coupled: true,
    paired: true,
    handbrake: false,
    tailBrake: false,
  }
  const f = crew(s),
    team = new Crew(f.p, s)
  const electric = new Group()
  electric.position.set(mainX, 0, -38)
  Object.assign(f.p, { electric })
  team.swap(s)
  for (const vehicle of ['engine', 'wagon', 'tank', 'electric'] as const)
    for (const side of signs)
      for (const end of signs) {
        const corner: Corner = { vehicle, side, end }
        assert.ok(team.stepDown(s))
        f.advance(50)
        f.p.pos.copy(f.p.stepPoint(corner, true))
        assert.deepEqual(f.p.nearestStep(s), corner)
        assert.ok(team.board(s))
        f.advance(46)
        assert.deepEqual(f.p.corner, corner)
        assert.ok(
          Math.abs(
            f.p[vehicle]!.worldToLocal(f.camera.position.clone()).z - end * (stepAlong(lengthOf(vehicle)) + 0.192),
          ) < 0.001,
        )
        team.swap(s)
        team.update(s, STEP)
        team.restore(JSON.parse(JSON.stringify(team.save())))
        team.swap(s)
        assert.deepEqual(f.p.corner, corner)
        assert.ok(s.signalling)
      }
})
test('changing sides takes the flagman around buffers, on both straight and curved track', () => {
  for (const [job, at] of [
    ['grain', 141],
    ['delivery', 24],
    ['delivery', 94],
    ['outbound', -50],
  ] as const) {
    const s: Sim = {
      ...initial(job),
      phase: job === 'grain' ? 'clearI2' : job === 'outbound' ? 'draw' : 'spot',
      s: at,
      car: at + LINK,
      tail: at + LINK + WAGON,
      coupled: true,
      paired: job === 'outbound',
      handbrake: false,
    }
    const f = crew(s),
      team = new Crew(f.p, s)
    const first = f.p.corner
    for (const side of signs) {
      if (side === 1) team.swap(s)
      assert.ok(team.changeSide(s), job + ' ' + at)
      for (let i = 0; team.changingSide && i < 2400; i++) {
        const old = f.p.pos.clone()
        team.update(s, STEP)
        assert.ok(old.distanceTo(f.p.pos) < 0.052)
        if (team.walking) assert.ok(f.p.walkable(f.p.pos, s))
      }
      assert.deepEqual(f.p.corner, { ...first, side })
      assert.ok(!team.deployed)
      assert.equal(s.signalling, side === 1)
    }
  }
})
test('after the last delivery the signaller boards the long hood and guides the light diesel', () => {
  const s: Sim = { ...initial('delivery'), s: SPOT, car: DOCK, phase: 'spot', coupled: true, handbrake: false }
  const f = crew(s),
    team = new Crew(f.p, s)
  assert.ok(team.assign(s))
  for (let i = 0; i < 1350; i++) {
    team.update(s, STEP)
    tick(s)
  }
  assert.equal(s.phase, 'withdraw')
  assert.ok(!team.deployed)
  assert.deepEqual(f.p.corner, { vehicle: 'engine', side: 1, end: -1 })
  assert.ok(team.showingFlag(s))
  const pos = f.p.pos.clone()
  f.p.engine.position.z -= 3
  team.update(s, STEP)
  assert.equal(f.p.pos.z, pos.z - 3)
})

test('both crew can work I1 and throw I2 as H43 rolls clear on its last axle', () => {
  const s: Sim = { ...initial('oil'), phase: 'line', s: 94, car: 106, coupled: true, handbrake: false }
  const f = crew(s),
    team = new Crew(f.p, s)
  assert.ok(team.assign(s))
  for (let i = 0; i < 1500; i++) {
    team.update(s, STEP)
    tick(s)
  }
  assert.equal(s.phase, 'pump')
  assert.ok(!team.deployed && f.p.stepCar === f.p.wagon)
  for (const role of [true, false]) {
    const q: Sim = {
      ...initial('grain'),
      phase: 'clearI2',
      dir: -1,
      s: I2 - LINK - 3.74,
      car: I2 - 3.74,
      coupled: true,
      handbrake: false,
    }
    const person = crew(q).p
    person.isFlagman = role
    person.pos.copy(person.destination('points', q))
    assert.ok(!person.operate(q))
    q.s -= 0.02
    q.car -= 0.02
    q.brake = q.pressure = 0
    q.v = -0.5
    assert.ok(q.car + WAGON / 2 > I2)
    assert.ok(person.operate(q))
    for (let frame = 0; frame < 100; frame++) tick(q)
    assert.equal(q.phase, 'hatch')
    assert.ok(q.v < -0.4 && q.car < I2 - 4.5 && !q.penalty)
  }
})
test('sending a flag works on a pull and T keeps the driver’s last power and brake settings', () => {
  const s: Sim = {
    ...initial('grain'),
    phase: 'clearI2',
    s: 176,
    car: 188,
    dir: -1,
    coupled: true,
    handbrake: false,
  }
  const team = new Crew(crew(s).p, s)
  team.swap(s)
  assert.equal(team.signal(s, 'away'), '')
  for (let i = 0; i < 180; i++) tick(s)
  assert.ok(s.v < -0.4)
  const { power, brake, v } = s
  team.swap(s)
  assert.ok(!s.flagControl && !s.signalling)
  assert.deepEqual([s.power, s.brake, s.v], [power, brake, v])
  team.swap(s)
  assert.ok(giveFlag(s, 'stop'))
  for (let i = 0; i < 250; i++) tick(s)
  assert.ok(s.v === 0 && s.brake === 1)
})
test('the electric waits for a rider to get off before the release', () => {
  const s: Sim = {
    ...initial('grain'),
    phase: 'departure',
    s: -43,
    car: 39,
    electric: 25.5,
    timer: 19,
    electricCoupled: true,
    handbrake: true,
  }
  const f = crew(s)
  const electric = new Group()
  electric.position.set(mainX, 0, track(25.5, 'main').z)
  Object.assign(f.p, { electric })
  const team = new Crew(f.p, s)
  team.swap(s)
  f.p.pos.copy(f.p.stepPoint({ vehicle: 'electric', side: -1, end: -1 }, true))
  assert.ok(team.board(s))
  f.advance(45)
  team.swap(s)
  assert.ok(!team.clearsDeparture(s))
  assert.equal(guide(s, crew(s).p, team).key, 'KeyT')
  team.swap(s)
  assert.ok(team.stepDown(s))
  f.advance(45)
  assert.ok(team.clearsDeparture(s))
})
test('an older save on track 3 still has room to walk to the coupling', () => {
  const s: Sim = { ...initial('inbound'), phase: 'arrival', s: -43, car: 39, tail: 39 + WAGON, timer: 19 }
  const f = crew(s)
  const team = new Crew(f.p, s)
  const { corner, ...old } = team.save()
  team.restore({ ...old, pos: [5.45 + 2.48, 1.84, 34], manual: true, tailStep: false })
  assert.ok(f.p.walkable(f.p.pos, s))
  assert.ok(f.p.near('secure', s))
})

test('the flag moves between gestures, including a stop midway through a change', () => {
  const pose = flagMotion()
  const start = pose('slow', 1)
  assert.deepEqual(pose('awayFast', 1), start)
  const midway = pose('awayFast', 1.18)
  assert.ok(midway.tilt > 0 && midway.tilt < 0.46)
  assert.ok(midway.y > start.y && midway.y < flagPose('awayFast', 1.18).y)
  assert.deepEqual(pose('stop', 1.18), midway)
  assert.equal(pose('stop', 1.45).y, flagPose('stop', 0).y)
  assert.equal(pose('approach', 2).tilt, 0)
  assert.equal(pose('approach', 3).x, flagPose('approach', 3).x)
})

test('an unassigned crew model never appears at the map origin', () => {
  for (const vest of [true, false]) {
    const scene = new Scene()
    const show = signaller(scene, vest)
    const figure = scene.children[0]
    assert.equal(figure.visible, false)
    const pose = { pos: new Vector3(27, 0, -117), side: 1, end: 1, climb: 0, yaw: 0, facing: 0, elapsed: 0 }
    show({ ...pose, visible: true })
    assert.equal(figure.visible, true)
    assert.equal(figure.position.z, -117)
    show({ ...pose, visible: false })
    assert.equal(figure.visible, false)
  }
})

test('the driver passes a ground flag at the cab window without reversing or snapping the flag across', () => {
  const s: Sim = { ...initial(), phase: 'approach', s: 15, car: 46 }
  const { p } = crew(s)
  const team = new Crew(p, s)
  team.swap(s)
  p.pos.set(2.48, 1.69, p.engine.position.z + windowZ + 0.5)
  assert.equal(team.signal(s, 'approach'), '')
  const scene = new Scene(), draw = flagman(scene)
  const hand = scene.getObjectByName('Flag glove')!
  const last = new Vector3()
  for (let i = 0; i < 62; i++) {
    s.elapsed += STEP
    p.engine.position.z += 0.026
    assert.equal(team.checkSignal(s), '')
    assert.equal(s.flag, i < 19 ? 'approach' : 'away')
    assert.equal(s.flagDir, 1)
    draw(s, team, true)
    const now = hand.getWorldPosition(new Vector3())
    if (i) assert.ok(now.distanceTo(last) < 0.065)
    last.copy(now)
  }
  assert.equal(team.signal(s, 'stop'), '')
  assert.equal(s.brake, 1)
  assert.equal(s.power, 0)
})

test('the flag elbow follows two ground circles without flipping, on either flank', () => {
  const s: Sim = { ...initial(), phase: 'approach', s: 15, car: 46 }
  const f = crew(s).p
  const team = new Crew(f, s)
  const scene = new Scene()
  const draw = flagman(scene)
  const joint = (part: string) => scene.getObjectByName('Flag ' + part)!
  const elbow = joint('elbow'),
    shoulder = joint('shoulder'),
    wrist = joint('glove')
  for (const side of [-1, 1]) {
    f.pos.x = 2.48 * side
    assert.ok(team.showingFlag(s))
    assert.equal(indication(s), 'approach')
    for (let i = 0; i <= 390; i++) {
      s.elapsed = i / 120
      const prev = elbow.position.clone()
      draw(s, team, true)
      if (i) assert.ok(elbow.position.distanceTo(prev) < 0.015)
      assert.ok(elbow.position.y < shoulder.position.y)
      assert.ok(wrist.position.z < -0.35 && wrist.getWorldPosition(new Vector3()).x * side > 2.68)
      for (const bone of [shoulder, wrist])
        assert.ok(Math.abs(bone.position.distanceTo(elbow.position) - 0.34) < 1e-6)
    }
  }
})

test('14 brings the flagman to the far end of G32 and back to the brake on B17', () => {
  const s: Sim = {
    ...initial('roundtrip'),
    phase: 'departure',
    returning: true,
    s: 41,
    car: 26,
    tail: 26 + WAGON,
    handbrake: true,
    electricCoupled: false,
    electric: 26 + WAGON + exchangeGap,
    timer: 19,
  }
  const f = crew(s).p
  const team = new Crew(f, s)
  f.pos.copy(f.destination('release', s))
  assert.equal(handover(s), 'couple')
  assert.ok(!f.operate(s), 'the near end of B17 is not a coupling point')
  assert.ok(team.assign(s))
  let linked = false
  for (let i = 0; i < 2400 && team.auto; i++) {
    tick(s)
    if (team.update(s, STEP)) {
      if (!linked) {
        assert.ok(f.pos.z > f.tank.position.z + 6 && s.electricCoupled && s.handbrake)
        linked = true
      } else assert.ok(f.pos.z < f.wagon.position.z - 4 && !s.handbrake)
    }
  }
  assert.ok(linked && s.exchangeDone && !team.auto && !s.handbrake)
})

test('both elbows stay outside the jacket through a change of hands on the step', () => {
  const s: Sim = {
    ...initial('collection'),
    phase: 'assemble',
    s: 23,
    car: 35,
    coupled: true,
    handbrake: false,
    signalling: true,
    flagControl: true,
  }
  const team = new Crew(crew(s).p, s)
  const scene = new Scene(),
    draw = flagman(scene)
  const coat = scene.getObjectByName('Flagman head')!.parent!
  const arms = ['Flag', 'Grip'].map((name) => ({
    elbow: scene.getObjectByName(name + ' elbow')!.position,
    hand: scene.getObjectByName(name + ' glove')!.position,
    shoulder: scene.getObjectByName(name + ' shoulder')!.position,
  }))
  for (const flag of flags) {
    s.flag = flag
    const last = [new Vector3(), new Vector3()]
    for (let i = 0; i <= 300; i++) {
      team.facing = (Math.PI * i) / 300
      draw(s, team, true)
      const inverse = coat.quaternion.clone().invert()
      // Track physical arms as their roles exchange at the crossbar.
      for (const [index, { elbow, hand, shoulder }] of arms.entries()) {
        const previous = last[Math.cos(team.facing) < 0 ? 1 - index : index]
        if (i) assert.ok(previous.distanceTo(elbow) < 0.06)
        previous.copy(elbow)
        assert.ok(shoulder.distanceTo(hand) > 0.24)
        const p = elbow.clone().sub(coat.position).applyQuaternion(inverse)
        assert.ok(Math.abs(p.x) > 0.24 || Math.abs(p.z) > 0.18 || p.y < 0 || p.y > 0.6)
      }
    }
  }
})
