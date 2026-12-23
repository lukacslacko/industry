import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Mesh, MeshBasicMaterial, Raycaster, Scene } from 'three'
import { cabInterior, placeCab } from '../src/cab'
import { desk, directionLabel } from '../src/desk'
import { child, v } from '../src/kit'
import { initial } from '../src/sim'
import { signs, footX } from '../src/steps'
import { readLayout } from '../src/yard/files'
import { beside, bodyPose, cabBody, Ground } from '../src/yard/ground'
import { Shift } from '../src/yard/shift'
import { rollingStock } from '../src/yard/view'

function bend(kind: 'electric' | 'passenger') {
  const m = readLayout(readFileSync('yards/bend.json', 'utf8'))
  const task = m.tasks[0]
  task.goals = []
  task.stock = [{ id: 'V', kind, loaded: false, rail: 'C1', x: 37 }]
  return new Shift(m, task)
}

function checkLamps(scene: Scene, end: number, white: boolean, red: boolean) {
  const heads: Mesh[] = []
  const tails: Mesh[] = []
  scene.traverseVisible((part) => {
    if (!(part instanceof Mesh) || Math.sign(part.position.z) !== end) return
    if (part.name === 'Headlamp') heads.push(part)
    if (part.name === 'Tail lamp') tails.push(part)
  })
  const colour = (lens: Mesh) => (lens.material as MeshBasicMaterial).color.getHex()
  assert.equal(heads.length, 3)
  assert.equal(tails.length, 2)
  assert.equal(heads.filter((l) => l.position.x === 0 && l.position.y > 3).length, 1)
  assert.ok(heads.every((l) => colour(l) === (white ? 0xfff5b7 : 0x626267)))
  assert.ok(tails.every((l) => colour(l) === (red ? 0xff2112 : 0x651819)))
  assert.ok(tails.every((l) => Math.abs(l.position.x) < 1))
}

test('a pushing V43 marks the rear, with no white lights shining into the coupled wagon', () => {
  const m = readLayout(readFileSync('yards/district.json', 'utf8'))
  const task = m.tasks[0]
  task.goals = []
  task.stock = [
    { id: 'V43', rail: 'A1', x: 70, kind: 'electric', loaded: false },
    { id: 'B1', rail: 'A1', x: 83.5, kind: 'box', loaded: false },
  ]
  const g = new Shift(m, task)
  const scene = new Scene()
  const { trackers } = rollingStock(scene, g)
  for (const update of trackers) update(0)
  assert.equal(g.tail.car, 'V43')
  assert.match(g.request(), /Clear to Sajó Works/)
  checkLamps(scene, -1, false, true)
  checkLamps(scene, 1, false, false)
  g.reverse()
  for (const update of trackers) update(0)
  assert.equal(g.tail.car, 'B1')
  assert.equal(g.marked, false)
  assert.equal(g.s.authority, undefined)
  checkLamps(scene, -1, true, false)
  checkLamps(scene, 1, false, false)
})

for (const kind of ['electric', 'passenger'] as const) {
  test(kind + ' shows three whites ahead and two reds behind regardless of the occupied cab', () => {
    const g = bend(kind)
    const scene = new Scene()
    const { trackers } = rollingStock(scene, g)
    for (const dir of [1, -1] as const) {
      if (g.s.dir !== dir) g.reverse()
      for (const cab of signs) {
        g.s.cabEnd = cab
        for (const update of trackers) update(0)
        assert.ok(g.redTailLights && g.marked)
        assert.deepEqual(g.s.boards, [])
        checkLamps(scene, dir, true, false)
        checkLamps(scene, -dir, false, true)
      }
    }
  })

  test(kind + ' cab stays open to the front and keeps the body in sight from either window', () => {
    const g = bend(kind)
    const ground = new Ground(g)
    const scene = new Scene()
    const { trackers, electric, localTrain } = rollingStock(scene, g)
    const cabs = electric?.cabs ?? localTrain!.cabs
    const cab = child(scene)
    cabInterior(cab, !!localTrain)
    const visible = () => {
      scene.updateMatrixWorld(true)
      const meshes: Mesh[] = []
      scene.traverseVisible((part) => {
        if (part instanceof Mesh && !part.material.transparent) meshes.push(part)
      })
      return meshes
    }
    for (const end of signs) {
      g.s.cabEnd = end
      g.s.dir = end === 1 ? -1 : 1
      g.engine.x += 8
      for (const update of trackers) update(0.1)
      // On a bend the passenger cab must follow its own car's chord.
      const body = cabBody(g)
      assert.deepEqual(body, bodyPose(g, g.engine, localTrain ? end * 8.8 : 0))
      assert.ok(Math.abs(body.yaw) > 0.1)
      placeCab(cab, cabs, body, end, true)
      const fromDesk = visible()
      const forward = v(0, 0, -1).applyQuaternion(cab.quaternion)
      assert.equal(ground.seatX, 0.69)
      const desk = cab.localToWorld(v(ground.seatX, 3.49, 3.087))
      const throughScreen = new Raycaster(desk, forward, 0, 3)
      assert.equal(throughScreen.intersectObjects(fromDesk, false).length, 0)
      for (const side of signs) {
        const out = cab.localToWorld(v(side * 2.02, 3.2, 3.377))
        const lean = new Raycaster(desk, out.clone().sub(desk).normalize(), 0, desk.distanceTo(out))
        assert.equal(lean.intersectObjects(fromDesk, false).length, 0)
        const back = v(-side * 0.11, 0, 1)
          .normalize()
          .applyQuaternion(cab.quaternion)
        const [wall] = new Raycaster(out, back, 0, 6).intersectObjects(fromDesk, false)
        assert.ok(wall && wall.distance > 3, 'look back along the body past the open window')
      }
      // The closed front comes back when leaving the cab. The listener
      // stays at the same driving end in the external camera.
      const outside = new Raycaster(desk.clone().addScaledVector(forward, 4), forward.clone().negate(), 0, 3)
      assert.equal(outside.intersectObjects(fromDesk, false).length, 0)
      placeCab(cab, cabs, body, end, false)
      assert.ok(outside.intersectObjects(visible(), false).length > 0)
      assert.ok(cab.localToWorld(v(0.69, 3.49, 3.087)).distanceTo(desk) < 1e-6)
    }
  })

  test(kind + ' boards and leaves either cab on either side while keeping direction and world view', () => {
    const g = bend(kind)
    const feet = new Ground(g)
    for (const end of signs) {
      const body = bodyPose(g, g.engine, kind === 'passenger' ? 8.8 * end : 0)
      const door = end * (kind === 'passenger' ? 4.91 : 4.592)
      for (const side of signs) {
        const pos = beside(body, side * footX, door)
        const view = { yaw: 2.19, pitch: 0.14 }
        g.s.crew.driver = { ...pos, ...view }
        assert.equal(feet.choices().board?.end, end)
        assert.match(feet.use('board'), /Aboard/)
        assert.equal(g.s.dir, 1)
        assert.equal(g.s.cabEnd, end)
        assert.equal(feet.look.yaw, view.yaw - body.yaw)
        assert.equal(feet.look.pitch, view.pitch)
        assert.match(feet.dismount(side), /On foot/)
        assert.deepEqual({ x: feet.walker!.x, z: feet.walker!.z }, pos)
        assert.ok(Math.abs(feet.look.yaw - view.yaw) < 1e-10)
        assert.match(feet.changeCab(), /Board/)
      }
    }
  })

  test(kind + ' reverses without moving the driver, and changes cabs without reversing', () => {
    const g = bend(kind)
    const feet = new Ground(g)
    for (const end of [1, -1] as const) {
      assert.equal(g.s.cabEnd, end)
      assert.equal(feet.seatX, 0.69)
      assert.equal(feet.look.yaw, end === 1 ? Math.PI : 0)
      assert.equal(directionLabel(g.s), '↑ FWD')
      feet.lean(1)
      assert.equal(feet.seatX, 2.02)
      feet.steer(Math.PI + 0.1, -0.3)
      const look = { ...feet.look }
      const cab = cabBody(g)
      assert.equal(g.reverse(), '')
      assert.equal(directionLabel(g.s), '↓ REV')
      assert.equal(g.s.cabEnd, end)
      assert.equal(feet.seatX, 2.02)
      assert.deepEqual(feet.look, look)
      assert.deepEqual(cabBody(g), cab)
      feet.lean(1) // Looking back, the opposite key returns to the desk.
      assert.equal(feet.seatX, 0.69)
      feet.lean(1)
      assert.equal(feet.seatX, -2.02)
      feet.lean(0)
      assert.equal(feet.seatX, 0.69)
      assert.equal(feet.look.yaw, end === 1 ? Math.PI : 0)
      assert.equal(directionLabel(g.s), '↓ REV')
      const dir = g.s.dir
      g.brake(0)
      assert.match(feet.changeCab(), /brake/)
      assert.equal(g.s.cabEnd, end)
      g.brake()
      assert.equal(feet.changeCab(), '')
      assert.equal(g.s.dir, dir)
      assert.equal(feet.seatX, 0.69)
    }
  })
}

test('the diesel and both dual-cab desks point the silver handle along the selected travel vector', () => {
  for (const cabEnd of [undefined, -1, 1]) {
    const cab = child(new Scene())
    const controls = desk(cab, cabEnd !== undefined)
    cab.rotation.y = cabEnd === 1 ? Math.PI : 0
    const lever = cab.getObjectByName('Reverser handle')!
    for (const dir of signs) {
      const state = { ...initial(), dir, cabEnd }
      controls.update(state)
      cab.updateMatrixWorld(true)
      const pivot = lever.localToWorld(v(0, 0, 0))
      const tip = lever.localToWorld(v(0, 0.14, 0))
      assert.ok((tip.z - pivot.z) * dir > 0.08)
      assert.ok(Math.abs(tip.x - pivot.x) < 1e-8)
      assert.equal(directionLabel(state), dir === (cabEnd ?? -1) ? '↑ FWD' : '↓ REV')
      const eye = cab.localToWorld(v(0.69, 3.49, 3.087))
      const [hit] = new Raycaster(eye, tip.sub(eye).normalize()).intersectObjects(controls.targets, false)
      assert.equal(controls.keys.get(hit.object), 'Reverser')
    }
  }
})

test('the electric backs up from its front desk and each engine keeps its cab through saves and handovers', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const task = m.tasks[0]
  let g = new Shift(m, task)
  const start = g.engine.x
  assert.equal(g.reverse(), '')
  assert.equal(g.throttle(1), '')
  for (let i = 0; i < 240; i++) g.tick()
  assert.ok(g.engine.x < start && g.s.v < 0)
  assert.match(new Ground(g).changeCab(), /Stop/)
  assert.equal(g.s.cabEnd, 1)
  g.brake()
  for (let i = 0; i < 480 && !g.stopped; i++) g.tick()
  assert.ok(g.stopped)
  g.handbrake('V43')
  assert.equal(g.takeOver('M1'), '')
  assert.equal(new Ground(g).changeCab(), '')
  g = new Shift(m, task, JSON.stringify(g.s))
  assert.deepEqual([g.s.dir, g.s.cabEnd], [1, -1])
  assert.equal(g.takeOver('V43'), '')
  assert.deepEqual([g.s.dir, g.s.cabEnd], [-1, 1])
  assert.equal(g.takeOver('M1'), '')
  assert.deepEqual([g.s.dir, g.s.cabEnd], [1, -1])
  // Before cab ends were saved the active and parked drivers faced travel.
  const old = JSON.stringify(g.s, (key, value) => (key === 'cabEnd' ? undefined : value))
  g = new Shift(m, task, old)
  assert.deepEqual([g.s.dir, g.s.cabEnd], [1, 1])
  assert.equal(g.takeOver('V43'), '')
  assert.deepEqual([g.s.dir, g.s.cabEnd], [-1, -1])
})
