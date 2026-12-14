import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  type Sim,
  track,
  curveEnd,
  initial,
  tick,
  radio,
  groundAction,
  setPower,
  setBrake,
  reverse,
  stopped,
  contact,
  LINK,
  CLEAR,
  SPOT,
  DOCK,
  TOLERANCE,
  ROAD_CLEAR,
  STOP_LINE,
  STEP,
  aligned,
  onBranch,
  direction,
  inZone,
} from '../src/sim'

function until(s: Sim, condition: () => boolean, seconds = 75) {
  for (let n = 0; n < seconds / STEP; n++) {
    if (condition()) return
    tick(s)
    assert.ok(Number.isFinite(s.s))
    if (s.coupled) assert.ok(Math.abs(s.car - s.s - LINK) < 0.00001)
  }
  assert.fail('Timeout in ' + s.phase + ' at ' + s.s)
}
function drive(s: Sim, condition: () => boolean, power = 4) {
  if (s.dir !== direction(s)) assert.ok(reverse(s))
  assert.ok(setPower(s, power))
  until(s, condition)
  setBrake(s)
  until(s, () => stopped(s))
}
function couple() {
  const s = initial()
  assert.ok(radio(s))
  drive(s, () => contact(s))
  assert.ok(groundAction(s))
  assert.ok(groundAction(s))
  return s
}

test('railhead spacing, distance and tangent continuity across the turnout and reverse curve', () => {
  for (const s of [-31, -0.001, 0, 0.001, curveEnd / 2, curveEnd, 118]) {
    const p = track(s),
      a = track(s - 0.0001),
      b = track(s + 0.0001)
    assert.ok(Math.abs(Math.hypot(b.x - a.x, b.z - a.z) - 0.0002) < 1e-8)
    assert.ok(Math.abs(Math.atan2(b.x - a.x, b.z - a.z) - p.yaw) < 0.00001)
    const left = track(s, true, -0.752),
      right = track(s, true, 0.752)
    assert.ok(Math.abs(Math.hypot(left.x - right.x, left.z - right.z) - 1.504) < 1e-8)
    if (s <= 0) assert.deepEqual(track(s, false), p)
  }
  assert.equal(track(DOCK).x, -18)
  assert.equal(track(DOCK).yaw, 0)
})

test('request, buffer contact, coupling, handbrake and reverser are separate operations', () => {
  const s = initial()
  assert.equal(setPower(s, 1), false)
  assert.equal(groundAction(s), false)
  assert.ok(radio(s))
  assert.equal(groundAction(s), false)
  assert.ok(setPower(s, 2))
  until(s, () => s.v > 0)
  assert.equal(reverse(s), false)
  assert.equal(groundAction(s), false)
  until(s, () => contact(s) && stopped(s))
  assert.equal(s.car, 40)
  assert.equal(s.coupled, false)
  assert.ok(groundAction(s))
  assert.equal(s.coupled, true)
  assert.equal(s.handbrake, true)
  assert.equal(setPower(s, 4), false)
  assert.ok(groundAction(s))
  assert.equal(s.handbrake, false)
  assert.equal(s.phase, 'draw')
})

test('route lock keeps both vehicles on track 2 until the whole cut stops clear', () => {
  const s = couple()
  drive(s, () => s.s < 0)
  assert.equal(radio(s), false)
  assert.equal(onBranch(s), false)
  assert.ok(setPower(s, 3))
  until(s, () => s.s < CLEAR)
  assert.equal(radio(s), false)
  setBrake(s)
  until(s, () => stopped(s))
  assert.ok(radio(s))
  assert.equal(setPower(s, 1), false)
  assert.ok(s.car + 6.2 < 0)
  assert.equal(onBranch(s), false)
  until(s, () => onBranch(s), 3)
  assert.equal(s.phase, 'shove')
})

test('turnout, crossing, alignment and withdrawal work without an automatic intervention', () => {
  const s = couple()
  drive(s, () => inZone(s))
  assert.ok(radio(s))
  until(s, () => onBranch(s))
  drive(s, () => inZone(s))
  assert.ok(s.s < STOP_LINE)
  assert.equal(s.heldRoad, false)
  s.traffic = [-18, 1, -52] // bus on the crossing, truck and car approaching
  assert.ok(groundAction(s))
  assert.equal(s.heldRoad, true)
  assert.equal(setPower(s, 1), false)
  until(s, () => s.phase === 'spot', 8)
  assert.ok(s.traffic[0] > -8.2 && s.traffic[1] < 0 && s.traffic[1] > -10 && s.traffic[2] < -25)
  assert.ok(setPower(s, 3))
  until(s, () => !s.heldRoad)
  assert.ok(s.s > ROAD_CLEAR)
  assert.equal(groundAction(s), false)
  until(s, () => inZone(s))
  setBrake(s)
  until(s, () => stopped(s))
  assert.ok(aligned(s))
  const mark = s.car
  assert.ok(groundAction(s))
  assert.equal(s.handbrake, true)
  assert.equal(s.coupled, true)
  assert.equal(setPower(s, 1), false)
  assert.ok(groundAction(s))
  assert.equal(s.coupled, false)
  drive(s, () => inZone(s))
  until(s, () => s.phase === 'done', 1)
  assert.ok(s.s >= ROAD_CLEAR)
  assert.equal(s.car, mark)
  assert.equal(s.door, 1)
  assert.equal(s.holds, 0)
  const time = s.elapsed,
    animation = s.timer
  tick(s)
  assert.equal(s.elapsed, time)
  assert.ok(s.timer > animation)
})

test('a missed door mark requires a correction, with the road remaining clear', () => {
  const s: Sim = { ...initial(), phase: 'spot', s: SPOT - 2, car: DOCK - 2, coupled: true, handbrake: false }
  assert.equal(groundAction(s), false)
  assert.ok(setPower(s, 4))
  until(s, () => s.holds > 0, 25)
  assert.ok(stopped(s))
  assert.ok(s.car > DOCK + TOLERANCE)
  assert.equal(groundAction(s), false)
  drive(s, () => s.s < SPOT + 0.2)
  assert.ok(groundAction(s))
  assert.equal(s.handbrake, true)
})

test('a saved moving cut reproduces the same state at different render rates', () => {
  const s = couple()
  reverse(s)
  setPower(s, 4)
  until(s, () => s.v < -2)
  const copy: Sim = JSON.parse(JSON.stringify(s))
  for (let frame = 0; frame < 600; frame++) tick(s)
  for (let frame = 0; frame < 300; frame++) {
    tick(copy)
    tick(copy)
  }
  assert.deepEqual(s, copy)
})
