import { passenger, electricPath, refuge, exchangeGap, journey, serviceDuration } from '../src/service'
import { outerX, platformX } from '../src/gauge'
import { brakeTime, clearLoop, vehiclePose } from '../src/sim'
import { mainX } from '../src/gauge'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  B17,
  I2,
  clearI2,
  atHatch,
  grainState,
  BAY_LOAD,
  SILO,
  hatchOffset,
  HATCH_TOLERANCE,
  sighting,
  handover,
  T4,
  T3,
  WORKS_HEAD,
  farToe,
  CROSSING,
  inspectJ3,
  gateClear,
  gateTask,
  railGreen,
  restoreSim,
  GATE_CLEAR,
  atStow,
  atMill,
  atMate,
  ends,
  endClear,
  reach,
  MILL,
  carRoute,
  electricMove,
  freightLinked,
  mainHeld,
  roadZ,
  speedLimit,
  target,
  ELECTRIC,
  brakingDistance,
  PUMP,
  I1,
  atPump,
  transferState,
  releaseRoad,
  park,
  ignition,
  atStage,
  atShed,
  giveFlag,
  indication,
  canMove,
  SHED,
  STAGE,
  type Sim,
  atTanker,
  J3,
  TANKER,
  WAGON,
  ASSEMBLY,
  RETURN_CLEAR,
  onThree,
  route,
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
  SPOT,
  DOCK,
  TOLERANCE,
  ROAD_CLEAR,
  STEP,
  aligned,
  onBranch,
  direction,
  inZone,
} from '../src/sim'
import { heads, placement } from '../src/signals'
import {
  crossingPlan,
  crossingDistance,
  frogStart,
  frogEnd,
  alignment,
  blade,
  bladeLength,
  frog,
  gauge,
  headWidth,
  throwDistance,
  localPoint,
  grainPoint,
  turnouts,
} from '../src/points'

// Example positions inside the flexible stopping ranges.
const CLEAR = -25,
  STOP_LINE = 43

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
  // Drive by hand. Once the braking distance approaches the remaining
  // run, slow to first notch instead of relying on a speed governor.
  assert.ok(setPower(s, power))
  until(
    s,
    () => {
      if (condition()) return true
      const remaining = Math.abs(s.s - target(s))
      if (s.brake || remaining < 10 + brakingDistance(s)) {
        if (Math.abs(s.v) > 0.78) setBrake(s)
        else setPower(s, 1)
      }
      return false
    },
    180,
  )
  setBrake(s)
  until(s, () => stopped(s))
}
function gate(s: Sim, task: NonNullable<ReturnType<typeof gateTask>>) {
  if (task === 'openWorks') {
    assert.ok(!railGreen(s))
    until(s, () => railGreen(s), 10)
    assert.equal(s.worksGate, 0)
    assert.equal(s.phase, 'protect')
  }
  assert.equal(gateTask(s), task)
  const prior = s.heldRoad
  assert.ok(groundAction(s) && s.gateMotion)
  assert.ok(!groundAction(s) && !setPower(s, 1) && !radio(s))
  until(s, () => !s.gateMotion, 3)
  assert.equal(s.heldRoad, prior)
  assert.equal(s.job === 'shed' ? s.shedDoors : s.worksGate, task.startsWith('open') ? 1 : 0)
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
  assert.equal(s.car, B17)
  assert.equal(s.coupled, false)
  assert.ok(groundAction(s))
  assert.equal(s.coupled, true)
  assert.equal(s.handbrake, true)
  assert.equal(setPower(s, 4), false)
  assert.ok(groundAction(s))
  assert.equal(s.handbrake, false)
  assert.equal(s.phase, 'draw')
})

test('route lock keeps both vehicles on track 4 until the whole cut stops clear', () => {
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
  s.traffic = [-18, 1, -52] // bus and truck committed, car approaching
  assert.ok(groundAction(s))
  assert.equal(s.heldRoad, true)
  assert.ok(canMove(s))
  gate(s, 'openWorks')
  assert.equal(s.phase, 'spot')
  assert.ok(s.traffic[0] > 33 && s.traffic[1] < -26 && s.traffic[2] < -25)
  drive(s, () => releaseRoad(s))
  assert.ok(s.s >= ROAD_CLEAR && s.heldRoad)
  assert.ok(!aligned(s))
  assert.ok(groundAction(s))
  assert.ok(!s.heldRoad && !s.handbrake && !railGreen(s) && s.worksGate === 1)
  assert.ok(!gateClear(s) && !groundAction(s), 'the diesel is still between the gateposts')
  drive(s, () => aligned(s))
  gate(s, 'closeWorks')
  assert.ok(aligned(s))
  const mark = s.car
  assert.ok(!s.heldRoad && !s.handbrake)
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

test('all switches have one closed blade, a clear opposite gap and continuous heels and crossings', () => {
  for (const t of [...turnouts, localPoint, grainPoint]) {
    for (const curved of [false, true]) {
      const sign = curved ? -t.side : t.side
      const branch = curved && t.route
      for (const movement of [0, 0.5, 1]) {
        const toe = blade(t, curved, 0, movement)
        const gap = gauge - Math.abs(toe.x) - (headWidth + toe.width) / 2
        assert.ok(Math.abs(gap - throwDistance * (curved ? 1 - movement : movement)) < 1e-7)
        const heel = blade(t, curved, bladeLength, movement)
        const closure = track(t.start + bladeLength, branch, sign * gauge)
        assert.equal(heel.width, headWidth)
        assert.equal(heel.x, closure.x)
        assert.equal(heel.z, closure.z)
      }
      const cross = track(t.start + frog(curved), branch, sign * gauge)
      assert.ok(Math.abs(cross.x - t.side * gauge) < 1e-6)
      assert.ok(Math.abs(cross.z - t.start - frog(false)) < 1e-6)
    }
  }
})

test('collection protects the return crossing, clears both switches, joins the wagons and leaves them on 3', () => {
  const s = initial('collection')
  const [j, j3] = turnouts
  assert.equal(route(s), true)
  assert.ok(radio(s))
  drive(s, () => contact(s))
  assert.ok(groundAction(s))
  assert.ok(groundAction(s))
  assert.equal(s.phase, 'returnGate')
  assert.ok(canMove(s))
  assert.equal(radio(s), false)
  s.traffic = [-18, 0, -36]
  assert.ok(groundAction(s))
  assert.ok(s.heldRoad)
  gate(s, 'openWorks')
  assert.equal(s.phase, 'neck')
  assert.ok(canMove(s))
  assert.ok(radio(s))
  assert.ok(reverse(s))
  setPower(s, 4)
  until(s, () => s.s < RETURN_CLEAR + 0.3)
  assert.ok(s.heldRoad)
  until(s, () => inZone(s))
  assert.ok(!groundAction(s))
  setBrake(s)
  until(s, () => stopped(s))
  assert.ok(s.heldRoad)
  gate(s, 'closeWorks')
  assert.ok(railGreen(s) && groundAction(s))
  assert.ok(!s.heldRoad && !railGreen(s))
  assert.ok(s.car + WAGON / 2 < 70 - 5.5)
  drive(s, () => s.s < CLEAR)
  assert.equal(radio(s), false, 'the first clearance mark is not sufficient for J3')
  drive(s, () => inZone(s))
  assert.ok(s.car + WAGON / 2 < J3)
  assert.ok(radio(s))
  assert.equal(setPower(s, 1), false)
  const before = track(s.car, route(s))
  until(s, () => s.timer > 1.1)
  assert.ok(alignment(s, j) < 1 && alignment(s, j) > 0)
  assert.ok(alignment(s, j3) > 0 && alignment(s, j3) < 1)
  until(s, () => onThree(s))
  assert.deepEqual(track(s.car, route(s)), before)
  assert.equal(alignment(s, j), 0)
  assert.equal(alignment(s, j3), 1)
  assert.equal(groundAction(s), false)
  drive(s, () => atTanker(s))
  assert.equal(s.s, ASSEMBLY)
  assert.equal(track(s.car, route(s)).x, mainX)
  assert.equal(s.car + WAGON, TANKER)
  assert.ok(groundAction(s))
  assert.ok(s.coupled && s.joined)
  assert.equal(setPower(s, 3), false)
  assert.ok(groundAction(s))
  assert.ok(s.handbrake)
  assert.ok(groundAction(s))
  assert.ok(!s.coupled && s.joined)
  drive(s, () => inZone(s))
  until(s, () => s.phase === 'done')
  assert.equal(s.car + WAGON, TANKER)
  assert.equal(s.holds, 0)
  assert.equal(s.door, 0)
  assert.equal(s.heldRoad, false)
  assert.ok(ends(s).high <= J3 - 4)
})

test('both flange envelopes pass through every slice of each crossing assembly', () => {
  for (const t of [...turnouts, localPoint, grainPoint])
    for (const curved of [false, true]) {
      const side = curved ? -t.side : t.side
      const outlines = crossingPlan()
      for (let d = frogStart + 0.001; d < frogEnd; d += 0.01) {
        const z = frog(false) + d
        // Project the wheel flange (35 mm, centred at 685 mm) to the
        // longitudinal slice in world coordinates, then reflect into the plan.
        const lateral = (x: number) => {
          const p = curved ? track(t.start + crossingDistance(true, d), t.route, -t.side * gauge) : { yaw: 0 }
          const center = track(t.start + crossingDistance(curved, d), curved && t.route, side * gauge)
          assert.ok(Math.abs(center.z - z - t.start) < 1e-6)
          return (center.x + ((x - gauge) * side) / Math.cos(p.yaw)) * t.side
        }
        const flange = [lateral(0.6675), lateral(0.7025)].sort((a, b) => a - b)
        const tread = [lateral(0.678), lateral(0.818)].sort((a, b) => a - b)
        let supported = false
        for (const poly of outlines) {
          const hits: number[] = []
          poly.forEach(([x0, d0], i) => {
            const [x1, d1] = poly[(i + 1) % poly.length]
            if (d0 > d !== d1 > d) hits.push(x0 + ((x1 - x0) * (d - d0)) / (d1 - d0))
          })
          hits.sort((a, b) => a - b)
          for (let i = 0; i < hits.length; i += 2) {
            assert.ok(hits[i + 1] < flange[0] || hits[i] > flange[1], t.name + ' blocked at ' + d)
            if (hits[i + 1] > tread[0] && hits[i] < tread[1]) supported = true
          }
        }
        assert.ok(supported, t.name + ' missing tread support at ' + d)
      }
    }
})

test('09 starts cold, parks B17 on 2 and shuts down inside the shed', () => {
  const s = initial('shed')
  assert.ok(s.parked && !s.battery && !s.running && !s.air)
  assert.ok(!canMove(s) && !park(s) && !radio(s))
  assert.ok(!ignition(s))
  gate(s, 'openShed')
  assert.ok(ignition(s) && s.battery && !s.running)
  assert.ok(ignition(s) && !ignition(s))
  until(s, () => s.running)
  assert.ok(!park(s))
  until(s, () => s.air === 1)
  assert.ok(park(s) && !s.parked)
  assert.ok(radio(s))
  assert.equal(route(s), false)
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  assert.ok(s.coupled && !s.handbrake)
  drive(s, () => atStage(s))
  assert.ok(atStage(s) && s.car - WAGON / 2 >= 32 && ends(s).high <= roadZ - 5.5 && !s.heldRoad)
  assert.ok(groundAction(s) && groundAction(s))
  assert.ok(!s.coupled && s.handbrake)
  drive(s, () => atShed(s))
  until(s, () => s.phase === 'shutdown')
  assert.ok(atShed(s) && ends(s).high <= SHED + 9.9)
  assert.ok(!ignition(s))
  assert.ok(park(s) && ignition(s))
  assert.ok(!s.running && s.battery && !canMove(s))
  assert.ok(ignition(s))
  assert.ok(!ignition(s) && s.shedDoors === 1 && s.phase === 'shutdown')
  gate(s, 'closeShed')
  assert.equal(s.phase, 'done')
  assert.ok(!s.battery && !s.running && !s.pressure && s.parked)
  assert.equal(s.holds, 0)
})

test('service brake supports proportional retardation and parking requires a stop', () => {
  const s = couple()
  reverse(s)
  setPower(s, 5)
  until(s, () => s.v < -3.1)
  assert.ok(!park(s))
  const hard = { ...s, traffic: [...s.traffic] }
  setBrake(s, 0.2)
  setBrake(hard)
  assert.equal(s.power, 0)
  for (let i = 0; i < 5 / STEP && !stopped(hard); i++) {
    tick(s)
    tick(hard)
  }
  assert.ok(stopped(hard))
  assert.ok(s.v < 0 && s.pressure > 0.19 && s.pressure < 0.21)
  setBrake(s)
  until(s, () => stopped(s))
  assert.ok(park(s) && !setPower(s, 1))
  assert.ok(park(s) && setPower(s, 1))
})
test('flagman can stop early, signal approach, slow, and reach T21 without a hard stop overrun', () => {
  const s: Sim = {
    ...initial('collection'),
    s: -51,
    car: -51 + LINK,
    coupled: true,
    handbrake: false,
    phase: 'assemble',
    dir: -1,
  }
  assert.equal(indication(s), 'approach')
  assert.ok(!giveFlag(s, 'approach'))
  s.signalling = true
  assert.ok(giveFlag(s, 'approach'))
  until(s, () => s.s > 0)
  assert.ok(giveFlag(s, 'stop'))
  until(s, () => stopped(s))
  assert.ok(!atTanker(s))
  assert.ok(giveFlag(s, 'approach'))
  until(s, () => ASSEMBLY - s.s <= 11)
  assert.equal(indication({ ...s, signalling: false }), 'slow')
  assert.ok(giveFlag(s, 'slow'))
  until(s, () => ASSEMBLY - s.s < 0.33)
  assert.ok(s.v * 3.6 < 2.51)
  assert.equal(indication({ ...s, signalling: false }), 'stop')
  until(s, () => stopped(s))
  assert.equal(s.flag, 'stop')
  assert.ok(atTanker(s) && !giveFlag(s, 'approach'))
})

test('each signal faces the approaching driver on the right, including the curved return from W', () => {
  for (const head of heads) {
    const p = placement(head),
      center = track(head.at, head.route)
    const dx = p.x - center.x,
      dz = p.z - center.z
    const side = -head.direction * (dx * Math.cos(center.yaw) - dz * Math.sin(center.yaw))
    assert.ok(side > 2 && side < 3.6, head.code + ' side')
    const approach = track(head.at - 10 * head.direction, head.route)
    assert.ok(
      (approach.x - p.x) * Math.sin(p.yaw) + (approach.z - p.z) * Math.cos(p.yaw) > 8,
      head.code + ' facing',
    )
    assert.ok(!head.clear(initial()))
  }
  const lit = (s: Sim) => heads.filter((h) => h.clear(s)).map((h) => h.code)
  const s = initial('collection')
  s.phase = 'protect'
  assert.deepEqual(lit(s), [])
  s.phase = 'neck'
  assert.ok(!radio(s))
  s.heldRoad = true
  s.timer = 5
  s.worksGate = 1
  assert.ok(radio(s))
  assert.deepEqual(lit(s), ['W'])
  s.s = -50
  s.phase = 'setting'
  assert.deepEqual(lit(s), [])
  s.phase = 'assemble'
  assert.deepEqual(lit(s), ['J3'])
  const depot = initial('shed')
  depot.phase = 'approach'
  assert.deepEqual(lit(depot), ['D', 'J3', 'J'])
  depot.s = STAGE
  depot.phase = 'withdraw'
  assert.deepEqual(lit(depot), ['T4', 'S'])
})

test('10 needs a road release and a full local throw before T21 can reach L', () => {
  const s = initial('oil')
  assert.ok(radio(s))
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  assert.ok(heads.find((h) => h.code === 'T4')!.clear(s))
  drive(s, () => inZone(s))
  assert.ok(radio(s))
  until(s, () => s.phase === 'shove')
  assert.ok(heads.find((h) => h.code === 'J')!.clear(s))
  drive(s, () => inZone(s))
  assert.ok(groundAction(s))
  gate(s, 'openWorks')
  drive(s, () => releaseRoad(s) && gateClear(s))
  assert.ok(s.heldRoad && s.coupled)
  assert.ok(groundAction(s) && !s.heldRoad)
  gate(s, 'closeWorks')
  assert.equal(s.phase, 'line')
  assert.equal(alignment(s, localPoint), 0)
  const at = s.s
  assert.ok(!setPower(s, 1) && !radio(s))
  assert.ok(groundAction(s))
  until(s, () => s.timer >= 0.8)
  assert.ok(Math.abs(alignment(s, localPoint) - 0.5) < 0.02)
  assert.ok(!setPower(s, 3) && !groundAction(s))
  until(s, () => s.phase === 'pump')
  assert.equal(alignment(s, localPoint), 1)
  assert.equal(s.s, at)
  assert.equal(route(s), 'oil')
  assert.deepEqual(track(s.car, 'oil'), track(s.car, true))
  drive(s, () => atPump(s))
  assert.ok(atPump(s))
  assert.ok(groundAction(s) && !setPower(s, 2) && groundAction(s))
  assert.equal(s.phase, 'withdraw')
  const atL = s.car
  assert.ok(!s.coupled && s.handbrake && !s.door)
  assert.equal(transferState(s).hose, 0)
  drive(s, () => inZone(s))
  until(s, () => s.phase === 'transfer')
  assert.ok(!canMove(s) && !setPower(s, 2) && !groundAction(s))
  until(s, () => s.timer >= 2.25)
  assert.equal(transferState(s).tonnes, 0)
  until(s, () => s.timer >= 9)
  assert.equal(transferState(s).hose, 1)
  assert.ok(Math.abs(transferState(s).tonnes - 12) < 0.05)
  const resume: Sim = JSON.parse(JSON.stringify(s))
  for (const job of [s, resume]) {
    until(job, () => job.phase === 'done')
    assert.equal(transferState(job).tonnes, 24)
    assert.equal(transferState(job).hose, 0)
    assert.ok(!job.heldRoad && !job.door && job.handbrake && !job.coupled)
    assert.equal(job.holds, 0)
    assert.equal(job.car, atL)
  }
  assert.deepEqual(resume, s)
})
test('I1 diverges at the end of the common lead and straightens before the pump', () => {
  const origin = track(I1, true)
  for (let d = 0; d < 85; d += 0.5) {
    for (const offset of [0, gauge, -gauge]) {
      const p = track(I1 + d, 'oil', offset),
        local = track(d, true, offset)
      assert.equal(p.x, origin.x + local.x)
      assert.equal(p.z, origin.z + local.z)
      assert.equal(p.yaw, local.yaw)
    }
  }
  assert.equal(track(PUMP - LINK - 6, 'oil').yaw, 0)
  assert.equal(track(PUMP, 'oil').x, -36)
})
test('an overrun at L can be corrected before handover', () => {
  const s: Sim = {
    ...initial('oil'),
    phase: 'pump',
    s: PUMP - LINK + 3,
    car: PUMP + 3,
    coupled: true,
    handbrake: false,
  }
  assert.ok(!groundAction(s))
  drive(s, () => atPump(s), 1)
  assert.ok(groundAction(s) && s.handbrake)
})
test('speed advice never governs traction, with a persistent deduction only for hard contacts or overruns', () => {
  const gentle = couple()
  assert.equal(gentle.penalty, 0)
  const fast = initial()
  assert.ok(radio(fast) && setPower(fast, 5))
  until(fast, () => fast.v * 3.6 > speedLimit(fast) + 4)
  assert.equal(fast.penalty, 0)
  const save = JSON.parse(JSON.stringify(fast))
  for (const s of [fast, save]) {
    until(s, () => contact(s))
    assert.ok(s.buffer && s.v > 0 && !stopped(s))
    until(s, () => stopped(s), 2)
    assert.ok(stopped(s) && s.worst > 10 && s.penalty === Math.ceil(2 * (s.worst - 3)))
    assert.equal(s.impacts, 1)
    const penalty = s.penalty
    assert.ok(groundAction(s) && groundAction(s))
    assert.ok(reverse(s) && setPower(s, 5))
    until(s, () => s.v * 3.6 < -16)
    assert.equal(s.penalty, penalty)
    until(s, () => s.holds === 1)
    assert.equal(s.impacts, 2)
    assert.ok(s.penalty >= penalty + 30 && ends(s).low < -67 && s.incident === 'Passed S at red')
  }
  assert.deepEqual(fast, save)
})

test('both ends govern clearance, independent of the cab or wagon centre', () => {
  for (const paired of [false, true]) {
    const s = { ...initial('outbound'), phase: 'draw' as const, coupled: true, paired, heldRoad: true }
    s.s = 64.5 - reach(s) + 0.01
    assert.ok(!releaseRoad(s))
    s.s -= 0.02
    assert.ok(releaseRoad(s))
    assert.ok(groundAction(s))
    s.s = J3 - 4 - reach(s) + 0.01
    assert.ok(!endClear(s) && !radio(s))
    s.s -= 0.02
    assert.ok(endClear(s))
    s.s = -62
    assert.ok(!endClear(s))
  }
  const s: Sim = { ...initial(), s: 14, coupled: true, phase: 'shove' }
  assert.ok(groundAction(s) && s.heldRoad)
})

test('11 receives the electric block and delivers logs and packaging on separate spots', () => {
  const s = initial('inbound')
  assert.ok(radio(s) && electricMove(s) && mainHeld(s))
  assert.ok(!setPower(s, 1) && !groundAction(s))
  until(s, () => s.timer > 9)
  const save: Sim = JSON.parse(JSON.stringify(s))
  for (const inbound of [s, save]) {
    until(inbound, () => handover(inbound) === 'secure')
    const stoppedAt = inbound.electric
    for (let i = 0; i < 360; i++) tick(inbound)
    assert.ok(freightLinked(inbound) && !inbound.handbrake && !mainHeld(inbound))
    assert.ok(groundAction(inbound) && inbound.handbrake && freightLinked(inbound))
    assert.equal(handover(inbound), 'split')
    for (let i = 0; i < 360; i++) tick(inbound)
    assert.equal(stoppedAt, inbound.electric)
    assert.ok(groundAction(inbound) && !freightLinked(inbound))
  }
  assert.ok(Math.abs(s.car - s.electric - (WAGON + ELECTRIC) / 2) < 1e-6)
  const arrived = s.car
  until(s, () => s.phase === 'approach')
  until(save, () => save.phase === 'approach')
  assert.deepEqual(save, s)
  assert.equal(s.car, arrived)
  assert.equal(carRoute(s), 'three')
  assert.ok(Math.abs(track(s.car, 'main').z - track(s.car, 'three').z) < 1e-8)
  assert.equal(track(s.car, 'main').x, track(s.car, 'three').x)
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s) && s.paired)
  drive(s, () => endClear(s))
  assert.ok(s.tail + WAGON / 2 <= J3 - 4 && ends(s).low >= -67)
  assert.ok(radio(s))
  until(s, () => s.phase === 'shove')
  drive(s, () => Math.abs(target(s) - s.s) < 1)
  assert.ok(ends(s).high < 64.5 && groundAction(s))
  gate(s, 'openWorks')
  drive(s, () => releaseRoad(s) && gateClear(s))
  assert.ok(groundAction(s) && !s.heldRoad)
  gate(s, 'closeWorks')
  drive(s, () => atMill(s))
  assert.ok(groundAction(s) && s.tailBrake && !setPower(s, 1))
  assert.ok(groundAction(s) && !s.paired && s.coupled)
  const logs = s.tail
  drive(s, () => aligned(s))
  assert.ok(groundAction(s) && groundAction(s) && !s.coupled)
  drive(s, () => inZone(s))
  until(s, () => s.phase === 'done')
  assert.ok(s.millTime === 15 && Math.abs(logs - MILL) <= 2.4 && s.tail === logs && aligned(s))
  assert.equal(s.penalty, 0)
  assert.equal(s.holds, 0)
})

test('12 collects the two loads, clears the crossover and dispatches the whole block under wire', () => {
  const s = initial('outbound')
  assert.ok(radio(s))
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  assert.ok(!s.paired && s.tailBrake)
  drive(s, () => atMate(s))
  assert.ok(groundAction(s) && s.paired && !canMove(s))
  assert.ok(groundAction(s) && !s.tailBrake)
  // Draw up with the whole pair first. The cabinet remains available.
  drive(s, () => s.s < GATE_CLEAR + 4)
  assert.ok(s.s > GATE_CLEAR && !s.heldRoad && s.worksGate === 0)
  assert.ok(groundAction(s) && s.heldRoad)
  gate(s, 'openWorks')
  assert.ok(radio(s))
  drive(s, () => releaseRoad(s))
  gate(s, 'closeWorks')
  assert.ok(s.tail + WAGON / 2 < 64.5 && groundAction(s))
  drive(s, () => endClear(s))
  assert.ok(radio(s))
  until(s, () => s.phase === 'stow')
  drive(s, () => atStow(s))
  assert.ok(ends(s).low >= T3 && track(ends(s).high, 'main').z < roadZ - 5.5)
  assert.ok(groundAction(s) && groundAction(s) && s.paired && !s.coupled)
  assert.ok(!radio(s))
  const standing = s.car
  drive(s, () => endClear(s))
  until(s, () => s.phase === 'dispatch')
  assert.ok(radio(s) && electricMove(s) && !setPower(s, 1))
  until(s, () => handover(s) === 'couple')
  assert.ok(!freightLinked(s) && s.handbrake && groundAction(s))
  assert.ok(freightLinked(s) && s.handbrake && handover(s) === 'release')
  for (let i = 0; i < 300; i++) tick(s)
  assert.ok(s.handbrake && s.car === standing && groundAction(s) && !s.handbrake)
  until(s, () => s.timer > 21)
  assert.ok(freightLinked(s) && s.car === standing)
  assert.ok(s.electric - ELECTRIC / 2 >= T3)
  assert.ok(heads.find((h) => h.code === 'T3')?.clear(s))
  until(s, () => s.phase === 'done')
  assert.ok(s.tail < -130 && s.tail === s.car + WAGON && s.s < -31)
  assert.equal(s.penalty, 0)
  assert.equal(s.holds, 0)
})

test('track 3 leaves clearance for both locomotives, and the points view follows the route', () => {
  const s: Sim = { ...initial('outbound'), phase: 'stow', coupled: true, paired: true, s: 24.5 }
  assert.ok(ends(s).low > T3 && !atStow(s), 'the diesel fits but its replacement would pass T3')
  s.s = 27
  assert.ok(atStow(s))
  s.s = 34
  assert.ok(!atStow(s), 'the last wagon would obstruct the road')
  const inbound = initial('inbound')
  assert.ok(inspectJ3(inbound))
  inbound.phase = 'draw'
  assert.ok(inspectJ3(inbound))
  inbound.phase = 'shove'
  assert.ok(!inspectJ3(inbound))
})

test('the crossing lamp confirms a clear road independently of either gate position', () => {
  const s: Sim = { ...initial(), phase: 'shove', s: 38, car: 38 + LINK, coupled: true, handbrake: false }
  assert.ok(!railGreen(s))
  assert.ok(groundAction(s))
  assert.ok(s.heldRoad && !s.worksGate && !railGreen(s))
  s.timer = 3
  s.traffic[0] = -18
  assert.ok(!railGreen(s) && !groundAction(s), 'waiting for the bus to clear')
  until(s, () => railGreen(s), 10)
  for (let i = 0; i < 1800; i++) tick(s)
  assert.ok(railGreen(s) && !railGreen(s, true))
  assert.equal(s.worksGate, 0)
  assert.equal(gateTask(s), 'openWorks')
  assert.ok(canMove(s) && groundAction(s))
  for (let i = 0; i < 50; i++) tick(s)
  assert.ok(s.worksGate > 0 && s.worksGate < 1 && !groundAction(s))
  const copy = restoreSim(s.job, JSON.parse(JSON.stringify(s)))
  until(copy, () => !copy.gateMotion, 3)
  until(s, () => !s.gateMotion, 3)
  assert.deepEqual(copy, s)
  assert.ok(canMove(s) && railGreen(s) && s.worksGate === 1)
  s.s = GATE_CLEAR + 1
  s.car = s.s + LINK
  assert.ok(groundAction(s))
  assert.ok(!s.heldRoad && !railGreen(s) && !s.gateMotion && s.worksGate === 1)
  assert.equal(gateTask(s), 'closeWorks')
  assert.ok(groundAction(s))
  for (let i = 0; i < 40; i++) tick(s)
  const closing = restoreSim(s.job, JSON.parse(JSON.stringify(s)))
  until(closing, () => !closing.gateMotion, 3)
  assert.ok(!closing.worksGate && !closing.heldRoad && !railGreen(closing))
  const main = initial('inbound')
  assert.ok(radio(main))
  until(main, () => railGreen(main, true), 5)
  assert.ok(!railGreen(main) && !main.worksGate)
  until(main, () => !mainHeld(main), 20)
  assert.ok(!railGreen(main, true))
})
test('a saved job keeps a train clear of newly manual gates and resumes a partially open shed', () => {
  const old = restoreSim('delivery', {
    phase: 'spot',
    s: ROAD_CLEAR,
    car: ROAD_CLEAR + LINK,
    coupled: true,
    handbrake: false,
    heldRoad: false,
  })
  assert.equal(old.worksGate, 1)
  assert.ok(!gateClear(old) && canMove(old))
  const started = restoreSim('shed', { phase: 'cold', battery: true })
  assert.equal(started.shedDoors, 1)
  const s = initial('shed')
  assert.ok(!ignition(s) && groundAction(s))
  for (let i = 0; i < 60; i++) tick(s)
  const resumed = restoreSim('shed', JSON.parse(JSON.stringify(s)))
  assert.ok(resumed.shedDoors > 0 && resumed.shedDoors < 1 && !ignition(resumed))
  until(resumed, () => !resumed.gateMotion, 3)
  assert.equal(resumed.shedDoors, 1)
  assert.ok(ignition(resumed))
})

test('11 can release traffic as soon as the diesel clears the road and shunt the pair clear of the gate', () => {
  const s: Sim = {
    ...initial('inbound'),
    phase: 'spot',
    heldRoad: true,
    worksGate: 1,
    s: ROAD_CLEAR + 0.1,
    car: ROAD_CLEAR + 0.1 + LINK,
    tail: ROAD_CLEAR + 0.1 + LINK + WAGON,
    coupled: true,
    handbrake: false,
  }
  assert.ok(releaseRoad(s) && !gateClear(s) && groundAction(s))
  assert.ok(!s.heldRoad && !groundAction(s) && canMove(s))
  drive(s, () => gateClear(s))
  assert.ok(s.s >= GATE_CLEAR && !s.holds && s.paired && s.worksGate === 1)
  gate(s, 'closeWorks')
  assert.equal(s.phase, 'mill')
})

test('a red, an exposed road and a shut gate are physical limits with distinct penalties and recovery', () => {
  const base: Sim = {
    ...initial('outbound'),
    coupled: true,
    paired: true,
    handbrake: false,
    tailBrake: false,
    dir: -1,
    phase: 'returnGate',
    s: GATE_CLEAR + 0.28,
  }
  const cases: [Sim, number, string][] = [
    [base, 50, 'gate'],
    [
      { ...base, phase: 'neck', worksGate: 1, heldRoad: true, timer: 5, s: 32.15, traffic: [-55, 60, -84] },
      30,
      'W',
    ],
    [{ ...base, phase: 'shove', job: 'inbound', s: CROSSING - 5.5 - reach(base) - 0.23, dir: 1 }, 40, 'crossing'],
    [{ ...initial(), phase: 'approach', dir: -1, s: T4 + 6.1 }, 30, 'T4'],
    [{ ...initial('inbound'), phase: 'approach', dir: -1, s: T3 + 6.1, car: 39 }, 30, 'T3'],
    [{ ...initial(), phase: 'draw', s: -61, dir: -1 }, 30, 'S'],
    [{ ...initial(), phase: 'draw', s: -10, dir: 1 }, 30, 'J'],
    [{ ...initial(), phase: 'draw', s: J3 - 10, dir: 1 }, 30, 'J3'],
    [
      {
        ...initial('shed'),
        phase: 'request',
        dir: 1,
        s: -73,
        shedDoors: 1,
        air: 1,
        running: true,
        battery: true,
        parked: false,
      },
      30,
      'D',
    ],
  ]
  for (const [state, penalty, reason] of cases) {
    const s = { ...state }
    assert.ok(setPower(s, 1))
    until(s, () => s.violations === 1, 10)
    if (reason !== 'gate') {
      assert.ok(s.v !== 0 && s.brake === 1)
      setBrake(s, 0)
      assert.equal(s.brake, 1)
      until(s, () => stopped(s))
    }
    assert.ok(stopped(s) && s.overrun && s.incident.includes(reason), s.incident)
    assert.equal(s.penalty, penalty)
    assert.ok(!radio(s) && !groundAction(s) && !setPower(s, 1))
    const save = restoreSim(s.job, JSON.parse(JSON.stringify(s)))
    assert.ok(reverse(save) && setPower(save, 1))
    until(save, () => !save.overrun, 4)
    setBrake(save)
    until(save, () => stopped(save))
    assert.equal(save.penalty, penalty)
    assert.equal(save.violations, 1)
  }
})
test('track 4 has its own marked approach beyond the crossover and does not govern the works', () => {
  const t4 = heads.find((h) => h.code === 'T4')!
  const p = placement(t4)
  assert.ok(t4.at > farToe + 7 && t4.route === false)
  assert.ok(track(t4.at, true).x < -3.5 && p.x > 3)
  const s: Sim = {
    ...initial('outbound'),
    phase: 'draw',
    s: T4 + 6.25,
    dir: -1,
    paired: true,
    coupled: true,
    handbrake: false,
    tailBrake: false,
  }
  assert.ok(!t4.clear(s) && setPower(s, 2))
  until(s, () => ends(s).low < T4 - 2)
  assert.equal(s.violations, 0)
})
test('a return may clear the road, shut the gate and release traffic before requesting W', () => {
  const s: Sim = {
    ...initial('outbound'),
    s: 37,
    heldRoad: true,
    timer: 9,
    worksGate: 1,
    phase: 'neck',
    dir: -1,
    paired: true,
    coupled: true,
    tailBrake: false,
    handbrake: false,
  }
  const suggested = { ...s, s: target(s) }
  assert.ok(releaseRoad(suggested) && ends(suggested).low > WORKS_HEAD)
  drive(s, () => releaseRoad(s), 1)
  assert.ok(ends(s).low > WORKS_HEAD && ends(s).high <= CROSSING - 5.5)
  gate(s, 'closeWorks')
  assert.ok(groundAction(s) && !s.heldRoad && radio(s))
  drive(s, () => endClear(s))
  assert.ok(!s.violations && radio(s))
})

test('a stage save made before moving the track 4 signal resumes without shifting the train', () => {
  const s = restoreSim('shed', {
    phase: 'stage',
    s: 16,
    car: 16 + LINK,
    coupled: true,
    shedDoors: 1,
    parked: false,
    air: 1,
    handbrake: false,
    running: true,
  })
  tick(s)
  assert.equal(s.s, 16)
  assert.equal(s.holds, 0)
  drive(s, () => atStage(s))
  assert.equal(s.violations, 0)
})

test('a fast red overrun takes braking distance, survives a reload and is scored just once', () => {
  const s: Sim = { ...initial(), s: T4 + 5.81, phase: 'approach', v: -2, dir: -1, power: 3, pressure: 0, brake: 0 }
  tick(s)
  assert.ok(s.overrun && s.v < 0 && s.power === 0 && s.brake === 1)
  const once = s.penalty
  const copy = restoreSim(s.job, JSON.parse(JSON.stringify(s)))
  for (const t of [s, copy]) {
    until(t, () => stopped(t))
    assert.ok(ends(t).low < T4 - 1 && ends(t).low >= T4 - 3.5)
    assert.equal(t.penalty, once)
    assert.equal(t.violations, 1)
    assert.equal(t.holds, 1)
  }
  assert.deepEqual(copy, s)
})

test('13 can reverse back to either missed hatch without loading the wrong bay', () => {
  for (const bays of [0, 1]) {
    const car = SILO - hatchOffset(bays) + 1.8
    const s: Sim = {
      ...initial('grain'),
      phase: 'hatch',
      coupled: true,
      handbrake: false,
      bays,
      car,
      s: car - LINK,
    }
    assert.ok(!radio(s))
    assert.equal(direction(s), -1)
    drive(s, () => atHatch(s), 1)
    assert.equal(indication(s), 'stop')
    assert.ok(radio(s))
    until(s, () => s.phase !== 'filling')
    assert.equal(grainState(s).tonnes, (bays + 1) * BAY_LOAD)
    assert.ok(!radio(s))
  }
})

test('13 collects a single hopper, loads two hatches at M and hands off to the electric', () => {
  let s = initial('grain')
  assert.equal(route(s), true)
  assert.equal(s.paired, false)
  assert.ok(radio(s))
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  assert.equal(s.phase, 'clearI2')
  assert.equal(sighting(s)?.name, 'I2')
  assert.ok(!groundAction(s))
  drive(s, () => clearI2(s))
  assert.ok(ends(s).high <= I2 - 4 && groundAction(s))
  const before = track(s.car, carRoute(s))
  until(s, () => s.phase === 'hatch')
  assert.deepEqual(track(s.car, carRoute(s)), before)
  assert.equal(alignment(s, grainPoint), 1)
  assert.equal(alignment(s, localPoint), 0)
  assert.equal(route(s), 'grain')
  for (const i of [0, 1]) {
    assert.equal(s.bays, i)
    assert.ok(!radio(s))
    assert.equal(sighting(s)?.name, 'M · ' + (i + 1))
    drive(s, () => atHatch(s))
    assert.ok(Math.abs(s.car + hatchOffset(i) - SILO) <= HATCH_TOLERANCE)
    assert.ok(inZone(s) && indication(s) === 'stop')
    setBrake(s, 0.4)
    assert.ok(!radio(s))
    setBrake(s, 0.6)
    assert.ok(radio(s))
    assert.equal(s.phase, 'filling')
    const start = s.s
    assert.ok(!setPower(s, 1) && !reverse(s) && !radio(s) && !groundAction(s))
    until(s, () => s.timer >= 5)
    const load = grainState(s)
    assert.ok(load.flow && load.spout === 1 && load.lid === 1)
    assert.ok(load.tonnes > i * BAY_LOAD && load.tonnes < (i + 1) * BAY_LOAD)
    s = restoreSim('grain', JSON.parse(JSON.stringify(s)))
    assert.deepEqual(grainState(s), load)
    until(s, () => s.phase !== 'filling')
    assert.equal(s.s, start)
    assert.deepEqual(grainState(s), { flow: false, spout: 0, lid: 0, tonnes: (i + 1) * BAY_LOAD })
  }
  assert.equal(s.phase, 'returnGate')
  drive(s, () => s.s < GATE_CLEAR + 4)
  assert.ok(groundAction(s) && s.heldRoad)
  gate(s, 'openWorks')
  assert.ok(radio(s))
  drive(s, () => releaseRoad(s))
  gate(s, 'closeWorks')
  assert.ok(groundAction(s) && !s.heldRoad)
  drive(s, () => endClear(s))
  assert.ok(radio(s))
  until(s, () => s.phase === 'stow')
  assert.equal(carRoute(s), 'three')
  drive(s, () => atStow(s))
  assert.ok(groundAction(s) && s.handbrake && groundAction(s) && !s.coupled)
  drive(s, () => endClear(s))
  until(s, () => s.phase === 'dispatch')
  assert.ok(radio(s) && electricMove(s))
  until(s, () => handover(s) === 'couple')
  assert.ok(groundAction(s) && handover(s) === 'release' && groundAction(s))
  until(s, () => s.phase === 'done')
  assert.ok(!s.paired && s.car < -130 && freightLinked(s))
  assert.equal(s.holds, 0)
  assert.equal(s.penalty, 0)
  assert.equal(grainState(s).tonnes, 32)
})

test('service brake ramps both ways, responds to partial reversals and takes longer on a cut', () => {
  for (const cars of [0, 1, 2]) {
    const s: Sim = {
      ...initial(),
      phase: 'draw',
      coupled: cars > 0,
      paired: cars > 1,
      handbrake: false,
      pressure: 0,
      brake: 0,
    }
    setBrake(s, 0.8)
    for (let i = 0; i < 30; i++) tick(s)
    assert.ok(Math.abs(s.pressure - 0.5 / brakeTime(s)) < 1e-6)
    const partial = s.pressure
    setBrake(s, 0.1)
    assert.equal(s.pressure, partial)
    tick(s)
    assert.ok(s.pressure < partial && s.pressure > partial - 0.01)
    until(s, () => Math.abs(s.pressure - 0.1) < 1e-6, 3)
    setBrake(s)
    until(s, () => s.pressure === 1, 3)
    assert.ok(brakeTime(s, true) > brakeTime(s))
    assert.ok(cars === 0 || brakeTime(s) > brakeTime(initial()))
    const roll: Sim = { ...s, v: 3, pressure: 0, brake: 1, dir: -1, s: 20 }
    const forecast = brakingDistance(roll)
    until(roll, () => roll.v === 0, 6)
    assert.ok(20 - roll.s <= forecast && 20 - roll.s > 0.8 * forecast)
  }
})

test('both main lines, freight roads and connecting curves follow the surveyed rail centres', () => {
  for (const side of [-1, 1]) {
    assert.equal(track(side * 247, 'main').x, platformX)
    assert.equal(track(side * 247, 'relief').x, outerX)
    assert.equal(track(side * 121, 'loop').x, mainX)
  }
  for (const path of ['loop', 'main', 'relief'] as const) {
    for (let s = -223; s < 248; s += 0.25) {
      const a = track(s, path),
        b = track(s + 0.25, path)
      assert.ok(Math.abs(Math.hypot(a.x - b.x, a.z - b.z) - 0.25) < 0.0001)
      assert.ok(Math.abs(Math.atan2(b.x - a.x, b.z - a.z) - a.yaw) < 0.003)
    }
  }
})

test('right-hand local stops at the island, protects the road and holds a conflicting freight', () => {
  const s = initial('inbound')
  s.elapsed = s.booked
  tick(s)
  assert.equal(passenger(s)?.path, 'two')
  assert.ok(radio(s))
  const from = s.electric
  until(s, () => s.serviceTime > journey + 1)
  assert.ok(passenger(s)?.docked)
  assert.equal(s.electric, from)
  until(s, () => !s.service, serviceDuration)
  until(s, () => !!handover(s))
  assert.equal(s.car, 39)
  const other = initial()
  other.elapsed = other.booked
  radio(other)
  let passed = 0
  for (let n = 0; n < 120 / STEP; n++) {
    tick(other)
    const p = passenger(other)
    if (!p) continue
    if (Math.abs(p.z - roadZ) < 17.6 + 4.5) {
      passed++
      assert.ok(railGreen(other, true))
    }
    if (other.service === 2) assert.ok(p.path === 'one' && p.sign === -1)
  }
  assert.ok(passed > 200)
})

test('14 keeps both loads and the same electric through distribution, collection and run-around', () => {
  const s = initial('roundtrip')
  assert.equal(track(s.electric, electricPath(s)).x, platformX)
  assert.ok(radio(s))
  until(s, () => handover(s) === 'secure')
  assert.ok(groundAction(s) && groundAction(s))
  until(s, () => s.phase === 'approach')
  assert.equal(s.electric, refuge)
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  drive(s, () => endClear(s))
  assert.ok(radio(s))
  until(s, () => s.phase === 'shove')
  drive(s, () => Math.abs(s.s - target(s)) < 1)
  assert.ok(groundAction(s))
  gate(s, 'openWorks')
  drive(s, () => releaseRoad(s) && gateClear(s))
  assert.ok(groundAction(s))
  gate(s, 'closeWorks')
  drive(s, () => atMill(s))
  assert.ok(groundAction(s) && groundAction(s))
  drive(s, () => aligned(s))
  assert.ok(groundAction(s) && groundAction(s))
  drive(s, () => inZone(s))
  until(s, () => s.phase === 'processing')
  const pair = [s.car, s.tail]
  assert.ok(!canMove(s) && !s.paired && s.tailBrake && s.handbrake)
  until(s, () => s.returning)
  assert.deepEqual([s.car, s.tail], pair)
  assert.equal(s.door, 0)
  drive(s, () => contact(s))
  assert.ok(groundAction(s) && groundAction(s))
  drive(s, () => atMate(s))
  assert.ok(groundAction(s) && groundAction(s))
  assert.ok(s.paired && !s.tailBrake)
  assert.ok(groundAction(s))
  gate(s, 'openWorks')
  assert.ok(radio(s))
  drive(s, () => releaseRoad(s))
  gate(s, 'closeWorks')
  assert.ok(groundAction(s))
  drive(s, () => endClear(s))
  assert.ok(radio(s))
  until(s, () => s.phase === 'stow')
  drive(s, () => atStow(s))
  assert.ok(s.tail + WAGON / 2 + ELECTRIC <= roadZ - 4.5)
  assert.ok(groundAction(s) && groundAction(s))
  const waiting = [s.car, s.tail]
  drive(s, () => endClear(s))
  until(s, () => s.phase === 'clearLoop')
  assert.ok(!radio(s))
  drive(s, () => clearLoop(s))
  until(s, () => s.phase === 'dispatch')
  assert.equal(s.electric, refuge)
  assert.ok(radio(s))
  let beside = false,
    past = false
  let prev = vehiclePose(s.electric, electricPath(s), 4.04)
  until(
    s,
    () => {
      assert.deepEqual([s.car, s.tail], waiting)
      const p = vehiclePose(s.electric, electricPath(s), 4.04)
      assert.ok(Math.hypot(p.x - prev.x, p.z - prev.z) < 0.25, 'continuous electric')
      prev = p
      if (p.z > 25 && p.z < 35 && p.x === 0) beside = true
      if (p.z > 120 && p.x === mainX) past = true
      if (Math.abs(p.z - roadZ) < 11.6) assert.ok(railGreen(s, true))
      if (s.phase === 'runround') {
        assert.equal(handover(s), null)
        if (p.z > -60 && p.z < 10) {
          assert.equal(alignment(s, turnouts[0]), 0)
          assert.equal(alignment(s, turnouts[1]), 0)
          for (const h of heads.filter((h) => h.code === 'J' || h.code === 'J3')) {
            if (Math.abs(h.at - p.z - ELECTRIC / 2) < 1.5 && h.at > p.z + ELECTRIC / 2 + 0.1)
              assert.ok(h.clear(s), h.code)
          }
        }
      }
      return handover(s) === 'couple'
    },
    130,
  )
  assert.ok(beside && past)
  assert.ok(Math.abs(s.electric - s.tail - exchangeGap) < 1e-6)
  assert.ok(!mainHeld(s) && s.handbrake && !s.electricCoupled)
  const save = restoreSim('roundtrip', JSON.parse(JSON.stringify(s)))
  for (const state of [s, save]) {
    assert.ok(groundAction(state) && state.handbrake && state.electricCoupled)
    assert.ok(groundAction(state) && !state.handbrake)
    until(state, () => state.phase === 'done')
    assert.equal(track(state.electric, electricPath(state)).x, outerX)
    assert.ok(state.electric > state.tail && state.tail > state.car && state.car > 250)
    assert.equal(state.penalty, 0)
    assert.equal(state.holds, 0)
  }
  assert.deepEqual(s, save)
})

test('the flagman can release the road while rolling without bypassing the works gate', () => {
  const s: Sim = {
    ...initial('outbound'),
    phase: 'draw',
    dir: -1,
    v: -0.35,
    brake: 0,
    worksGate: 1,
    heldRoad: true,
    coupled: true,
    handbrake: false,
  }
  s.s = CROSSING - reach(s) - 5.49
  assert.ok(!groundAction(s, 'cabinet'))
  s.s -= 0.02
  assert.ok(releaseRoad(s))
  assert.ok(!groundAction(s, 'wheel'))
  assert.ok(groundAction(s, 'cabinet'))
  assert.equal(s.v, -0.35)
  assert.equal(s.heldRoad, false)
  assert.equal(gateTask(s), 'closeWorks')
  assert.ok(!groundAction(s, 'wheel'))
  s.s = J3 - 40
  s.v = 0
  setBrake(s)
  assert.ok(!radio(s))
  assert.ok(groundAction(s, 'wheel'))
  assert.equal(s.gateMotion, -1)
})
test('numbered orders brake through zero before following a contrary hand signal', () => {
  const s: Sim = {
    ...initial('grain'),
    phase: 'clearI2',
    s: 176,
    car: 188,
    dir: 1,
    v: 0.6,
    coupled: true,
    handbrake: false,
    signalling: true,
  }
  assert.ok(giveFlag(s, 'awaySlow'))
  assert.equal(s.dir, 1)
  assert.equal(s.brake, 1)
  for (let i = 0; i < 320; i++) tick(s)
  assert.equal(s.dir, -1)
  assert.ok(s.v < 0 && s.v > -0.5)
  assert.ok(giveFlag(s, 'fast'))
  assert.ok(giveFlag(s, 'stop'))
  for (let i = 0; i < 360; i++) tick(s)
  assert.ok(stopped(s))
})
