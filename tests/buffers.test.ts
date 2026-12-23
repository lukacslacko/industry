import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import {
  ASSEMBLY,
  LINK,
  STEP,
  TANKER,
  WAGON,
  atTanker,
  contact,
  groundAction,
  handover,
  initial,
  restoreSim,
  setPower,
  stopped,
  tick,
} from '../src/sim'
import { exchangeGap } from '../src/service'
import { blank, size, type Side, type Unit, type Vehicle } from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { rollingStock } from '../src/yard/view'

function near(a: number, b: number) {
  assert.ok(Math.abs(a - b) < 1e-8, a + ' vs ' + b)
}

function yard(dir: Side, leading: Vehicle, other: Vehicle, reversed = false, speed = 0.78) {
  const m = blank()
  m.tracks.push({ id: 'A', start: -100, end: 100, y: 0, wired: true })
  const t = m.tasks[0]
  const stock = (id: string, kind: Vehicle, x: number): Unit => ({ id, rail: 'A', kind, loaded: false, x })
  const lead = stock('L', leading, -(size({ kind: leading }) / 2 + 0.005) * dir)
  const standing = stock('S', other, (size({ kind: other }) * dir) / 2)
  if (reversed) standing.reversed = true
  t.stock = [lead, standing]
  if (leading === 'box') t.stock.unshift(stock('D', 'diesel', lead.x - LINK * dir))
  const g = new Shift(m, t)
  Object.assign(g.s, { v: speed * dir, dir, brake: 0, pressure: 0 })
  return g
}

test('both ends compress against secured vehicles and only the facing plungers move', () => {
  for (const [lead, other, dir, reversed] of [
    ['diesel', 'hopper', 1, false],
    ['box', 'tank', -1, true],
    ['electric', 'flat', -1, false],
    ['box', 'diesel', 1, true],
    ['passenger', 'electric', -1, true],
  ] as const) {
    const g = yard(dir, lead, other, reversed)
    const scene = new Scene()
    const { trackers, vehicles } = rollingStock(scene, g)
    const resting = { ...g.unit('S') }
    const initialX = g.engine.x
    g.tick()
    assert.ok(g.s.buffer && g.s.v * dir > 0.5)
    assert.equal(g.s.buffer.otherEnd, reversed ? dir : -dir)
    assert.ok(!g.stopped)
    assert.match(g.join(), /settle/)
    assert.match(g.throttle(1), /settle/)
    assert.match(g.reverse(), /settle/)
    let peak = 0
    let relaxed = false
    for (let i = 0; i < 160 && g.s.buffer; i++) {
      const stroke = g.s.buffer.offset
      assert.ok(stroke * dir > 0 && Math.abs(stroke) <= 0.18)
      peak = Math.max(peak, Math.abs(stroke))
      if (g.s.v * dir < 0) relaxed = true
      near(g.engine.x - initialX, g.s.travel)
      near(g.s.travel, stroke + dir * 0.005)
      assert.deepEqual(g.unit('S'), resting)
      if (i % 7 === 0) {
        for (const track of trackers) track(STEP)
        scene.updateMatrixWorld()
        let moving = 0
        for (const vehicle of vehicles.values())
          vehicle.traverse((part) => {
            if (!part.userData.bufferFace || !part.position.z) return
            const face = new Vector3(0, 1.02, part.userData.bufferFace).applyMatrix4(part.matrixWorld)
            near(face.z, stroke / 2)
            near(Math.abs(part.position.z), Math.abs(stroke) / 2)
            moving++
          })
        assert.equal(moving, 2)
      }
      g.tick()
    }
    assert.ok(peak > 0.08 && relaxed && g.stopped)
    near(g.s.travel, 0.005 * dir)
    near(g.limit().distance, 0)
    assert.equal(g.s.penalty, 0)
    if (lead === 'passenger') assert.match(g.join(), /passenger sets separate/)
    else if (other === 'diesel') assert.match(g.join(), /two engines/)
    else assert.match(g.join(), /Coupled S/)
  }
})

test('hard contact is scored once at approach speed, including after a mid-stroke save', () => {
  const g = yard(-1, 'box', 'flat', true, 6)
  g.tick()
  assert.ok(g.s.buffer)
  const penalty = Math.ceil(Math.abs(g.s.buffer.speed) * 3.6 - 3) * 2
  assert.equal(g.s.penalty, penalty)
  const saved = new Shift(g.map, g.task, JSON.stringify(g.s))
  let peak = 0
  for (let i = 0; i < 120; i++) {
    g.tick()
    saved.tick()
    near(g.engine.x, saved.engine.x)
    near(g.s.v, saved.s.v)
    peak = Math.max(peak, Math.abs(g.s.buffer?.offset ?? 0))
  }
  assert.ok(peak > 0.17 && peak <= 0.18)
  assert.ok(saved.stopped && g.stopped)
  assert.equal(saved.s.penalty, penalty)
  assert.equal(g.s.penalty, penalty)
  assert.match(saved.join(), /Coupled/)
})

test('electric pickups compress the near or far buffers before releasing the crew to work', () => {
  for (const job of ['outbound', 'grain', 'roundtrip'] as const) {
    const far = job === 'roundtrip'
    const s = initial(job)
    const car = 26,
      tail = car + WAGON
    const stop = far ? tail + exchangeGap : car - exchangeGap
    const dir = far ? -1 : 1
    Object.assign(s, {
      phase: 'departure',
      returning: far,
      timer: 18.8,
      electric: stop - dir * 0.1,
      car,
      tail,
      electricCoupled: false,
      handbrake: true,
    })
    const diesel = s.s
    for (let i = 0; i < 20 && !s.buffer; i++) tick(s)
    assert.ok(s.buffer && s.buffer.speed === dir * 0.5)
    const save = restoreSim(job, JSON.parse(JSON.stringify(s)))
    let peak = 0
    for (let i = 0; i < 90; i++) {
      if (s.buffer) {
        assert.equal(handover(s), null)
        assert.equal(groundAction(s), false)
      }
      tick(s)
      tick(save)
      near(s.electric, save.electric)
      near(s.electric, stop + (s.buffer?.offset ?? 0))
      peak = Math.max(peak, dir * (s.electric - stop))
      assert.deepEqual([s.s, s.v, s.car, s.tail], [diesel, 0, car, tail])
    }
    assert.ok(peak > 0.05 && peak < 0.06)
    assert.equal(handover(s), 'couple')
    assert.ok(groundAction(s))
    assert.equal(handover(s), 'release')
  }
})

test('numbered orders decelerate at the engine or wagon end, then allow hand coupling', () => {
  for (const wagon of [false, true]) {
    const s = initial(wagon ? 'collection' : 'delivery')
    s.phase = wagon ? 'assemble' : 'approach'
    s.coupled = wagon
    s.handbrake = !wagon
    const end = wagon ? ASSEMBLY : s.car - LINK
    s.s = end - 0.003
    if (wagon) s.car = s.s + LINK
    s.v = 0.62
    s.brake = s.pressure = 0
    tick(s)
    assert.ok(s.buffer && s.s > end && s.v > 0.5)
    assert.ok(wagon ? atTanker(s) : contact(s))
    assert.equal(groundAction(s), false)
    assert.equal(setPower(s, 1), false)
    const save = restoreSim(s.job, JSON.parse(JSON.stringify(s)))
    for (let i = 0; i < 150; i++) {
      tick(s)
      tick(save)
      near(s.s, save.s)
      if (wagon) near(s.car + WAGON - (s.buffer?.offset ?? 0), TANKER)
      else assert.ok(contact(s))
    }
    assert.ok(stopped(s) && stopped(save))
    assert.equal(s.s, end)
    assert.equal(s.penalty, 0)
    assert.ok(groundAction(s) && (wagon ? s.joined : s.coupled))
  }
})
