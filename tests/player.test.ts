import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { initial, Sim, route, vehiclePose, Route, LINK, TANKER, ASSEMBLY, SPOT, STEP } from '../src/sim'
import { Player, Destination } from '../src/player'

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
  const p = new Player(camera, engine, model(s.car, route(s), 3.75), model(TANKER, 'three', 3.75), s)
  function advance(frames: number, ...keys: string[]) {
    const held = new Set(keys)
    for (let i = 0; i < frames; i++) p.update(STEP, s, held)
  }
  function walk(to: Destination) {
    const start = p.pos.clone()
    p.face(to, s)
    advance(10)
    assert.deepEqual(start, p.pos, 'looking alone cannot move the driver')
    for (let i = 0; i < 720 && p.distance(to, s) > 0.1; i++) advance(1, 'KeyW')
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
      assert.ok(!p.near('gate', s))
      assert.equal(p.operate(s), false)
      assert.ok(!s.heldRoad)
      walk('gate')
      const here = p.pos.clone()
      assert.ok(p.operate(s))
      assert.ok(s.heldRoad)
      assert.deepEqual(here, p.pos)
      p.board(s)
      assert.ok(!p.seated)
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
