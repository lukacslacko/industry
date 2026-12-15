import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3, Scene, Quaternion } from 'three'
import { flagman } from '../src/flagman'
import { guide } from '../src/guidance'
import { Crew, flagPose } from '../src/crew'
import {
  railGreen,
  SHED,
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
import { Player, work, Destination } from '../src/player'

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
    model(s.car, route(s), 3.75),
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
test('boarding requires walking, and both cab windows retain a clear view alongside the train', () => {
  for (const job of ['delivery', 'collection'] as const) {
    const s = initial(job)
    const { walk, p, camera, advance } = crew(s)
    p.board(s)
    assert.ok(!p.seated)
    walk('ladder')
    p.board(s)
    advance(145)
    assert.ok(p.seated && !p.busy)
    for (const side of [-1, 1]) {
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
  const { p: worker } = crew(s)
  const team = new Crew(worker)
  const pos = p.pos.clone()
  assert.ok(team.swap(s))
  assert.equal(team.view(p, s), worker)
  assert.ok(worker.near('join', s))
  assert.ok(worker.operate(s) && s.joined)
  assert.ok(team.assign(s))
  for (let i = 0; i < 900; i++) team.update(s, STEP)
  assert.ok(s.handbrake && !s.coupled && s.joined && !team.auto)
  assert.equal(team.view(p, s), p)
  assert.deepEqual(p.pos, pos)
})

test('switching roles on the step retains the camera at B17 until a stopped dismount', () => {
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
  s.v = 0.25
  advance(1)
  const seated = camera.position.clone()
  assert.ok(!team.stepDown(s))
  s.v = 0
  assert.ok(team.stepDown(s) && p.busy)
  assert.ok(!p.operate(s))
  advance(9)
  assert.ok(camera.position.y < seated.y && camera.position.y > p.pos.y)
  advance(60)
  assert.ok(p.near('join', s))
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
  assert.ok(!team.available(s, p.seated))
  assert.ok(p.operate(s))
  assert.ok(!team.assign(s))
  closeGate(s, p, walk)
  const cabinet = p.pos.clone()
  assert.ok(team.available(s, p.seated) && team.assign(s))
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
      sweep = flagPose('slow', t),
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
  assert.equal(guide(s, p).key, 'KeyS')
  s.flag = 'slow'
  assert.equal(guide(s, p).key, '')
  s.s = ASSEMBLY - 0.3
  s.car = s.s + LINK
  assert.equal(guide(s, p).hint, 'Signal stop')
  s.signalling = false
  assert.equal(guide(s, p).hint, 'Brake to a stop')
})
test('starting to walk does not change the lens or reset the eye height in any job', () => {
  for (const job of ['delivery', 'collection', 'shed', 'oil', 'inbound', 'outbound'] as const) {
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
