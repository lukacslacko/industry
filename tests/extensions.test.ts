import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { acoustic, engineNote, passage } from '../src/audio'
import { sample, type Voice } from '../src/samples'
import { hatchOffset, initial, stoppingDistance } from '../src/sim'
import { railGreen, stationTick } from '../src/service'
import { LINK, STEP, yardMark } from '../src/track'
import { readLayout, output, saveId } from '../src/yard/files'
import { Shift, transferTime } from '../src/yard/shift'
import { Ground, bodyPose, crossingPlaces, equipment } from '../src/yard/ground'
import { Network } from '../src/yard/network'
import { mainSignal, placeStation } from '../src/yard/district'
import {
  directionArrow,
  addFence,
  blank,
  connectCurve,
  designCurve,
  nextQuarter,
  wired,
  ends,
  get,
  geometry,
  heading,
  intersections,
  local,
  parkingSections,
  plan,
  problems,
  siding,
  world,
} from '../src/yard/layout'

const demo = () => readLayout(readFileSync(new URL('../yards/bend.json', import.meta.url), 'utf8'))
const near = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) < tol, a + ' vs ' + b)
const signs = [1, -1] as const
const point = (x: number, z: number) => ({ x, y: 1, z })

test('listener follows crew distance, facing and open cab windows', () => {
  const source = point(3, 0)
  const ear = { ...point(0, 0), yaw: 0, cab: 0 }
  const ground = acoustic(ear, source),
    cab = acoustic({ ...ear, cab: 1 }, source)
  const window = acoustic({ ...ear, cab: 0.25 }, source)
  const distant = acoustic({ ...ear, z: 50 }, source)
  assert.ok(ground.level > window.level && window.level > cab.level && cab.level > distant.level * 3)
  assert.ok(ground.cutoff > cab.cutoff && ground.pan > cab.pan)
  near(ground.pan, -acoustic({ ...ear, yaw: Math.PI }, source).pan)
  assert.ok(acoustic(ear, point(0, 4)).cutoff < acoustic(ear, point(0, -4)).cutoff)
})

test('diesel cranks, idles, loads up, coasts and spins down. Air and industry sounds have different waveforms', () => {
  const idle = { power: 0, v: 0, starter: 0, running: true, pressure: 1 }
  const start = engineNote({ ...idle, running: false, starter: 1 })
  const coast = engineNote({ ...idle, v: -3 })
  const load = engineNote({ ...idle, power: 4, v: 3 })
  assert.ok(
    start.starter && start.rate < engineNote(idle).rate && load.rate > coast.rate && load.knock > coast.knock,
  )
  assert.equal(engineNote({ ...idle, running: false }).diesel, 0)
  const voices: Voice[] = [
    'diesel',
    'knock',
    'fan',
    'starter',
    'fill',
    'vent',
    'roll',
    'grain',
    'oil',
    'timber',
    'warehouse',
    'joint',
    'buffer',
    'horn',
  ]
  for (const name of voices) {
    const pcm = sample(name)
    assert.ok(pcm.every((x) => Number.isFinite(x) && Math.abs(x) <= 1) && pcm.some((x) => Math.abs(x) > 0.7), name)
    if (name !== 'joint' && name !== 'horn' && name !== 'buffer') near(pcm[0], pcm.at(-1)!)
    assert.equal(sample(name), pcm)
  }
  assert.notDeepEqual(sample('fill').slice(0, 50), sample('vent').slice(0, 50))
})
test('an axle sounds once per frog, in either direction and on rotated turnouts', () => {
  for (const d of signs) {
    near(passage(point(0.7, -d), point(0.7, d), point(0, 0))!, 0.5)
    const f = { ...point(0, 0), vertical: true }
    near(passage(point(-d, 0.7), point(0, 0.7), f)!, 1)
    assert.equal(passage(point(0, 0.7), point(d, 0.7), f), undefined)
    assert.equal(passage(point(-d, 18), point(d, 18), f), undefined)
    assert.equal(passage(point(-d * 50, 0), point(d * 50, 0), f), undefined)
  }
})

test('quarter turns from both ends of all headings preserve gauge, tangency, arc distance and reversal', () => {
  for (const h of [0, 1, 2, 3])
    for (const dir of signs)
      for (const side of signs) {
        const m = blank(),
          r = { id: 'A', start: -39, end: 74, y: 18, heading: h }
        m.tracks.push(r)
        const x = dir > 0 ? r.end : r.start
        const dest = plan(r, x + dir * 56, r.y + side * 56)
        assert.equal(directionArrow(m, { rail: r.id, x }, dir), (dir > 0 ? '→↓←↑' : '←↑→↓')[h])
        const id = connectCurve(m, r, dir, dest, 85, true)
        const to = m.tracks[1],
          bend = m.curves![0],
          shape = geometry(m, bend),
          net = new Network(m)
        assert.equal(heading(to), (h + side * dir + 4) % 4)
        near(shape.length, 28 * Math.PI)
        assert.equal(shape.reason, '')
        for (const e of ends(m, bend)) {
          const a = world(m, { rail: e.rail.id, x: e.x })
          const b = shape.at(e.dir === 1 ? 0 : shape.length)
          near(a.x, b.x)
          near(a.z, b.z)
          near(Math.cos(a.yaw - b.yaw), 1)
        }
        for (let i = 1; i <= 16; i++) {
          const d = (i * shape.length) / 16,
            a = shape.at(d),
            b = shape.at(d - 0.001),
            c = shape.at(d, 0.72)
          near((a.x - b.x) / 0.001, Math.sin(a.yaw), 0.00002)
          near((a.z - b.z) / 0.001, Math.cos(a.yaw), 0.00002)
          near(Math.hypot(a.x - c.x, a.z - c.z), 0.72)
        }
        const origin = { rail: r.id, x: x - dir * 12 }
        const delta = dir * (12 + shape.length + 8)
        const end = net.offset(origin, delta, [])
        assert.equal(end.rail, to.id)
        near(net.pathDistance(end, origin, []), -delta)
        near(net.offset(end, -delta, []).x, origin.x)
        assert.equal(net.offset(origin, dir * 22, []).rail, id)
        assert.throws(() => connectCurve(m, r, dir, dest, 85, true), /free track end/)
        assert.deepEqual(problems(m, m.tasks[0]), [
          'Place a diesel, electric locomotive or passenger train for this task.',
        ])
      }
})

test('either drawing direction joins existing local curves and turns without moving equipment', () => {
  for (const h of [0, 1, 2, 3])
    for (const dir of signs)
      for (const side of signs)
        for (const quarter of [true, false]) {
          const m = blank()
          placeStation(m, { x: 0, y: 0 }, h)
          const r = m.tracks[0]
          mainSignal(m, r, 1)
          mainSignal(m, r, -1)
          const dest = plan(r, dir * 177, side * (quarter ? 96 : 18))
          const t = designCurve(m, r, dir, dest, 96, quarter).to
          // The two clicked ends both have the same chainage sign.
          const b = { ...t, heading: (heading(t) + 2) % 4, start: -t.end, end: -t.start, y: -t.y }
          m.tracks.push(b)
          const x = (b.start + b.end) / 2
          m.sites.push({ id: 'W', kind: 'warehouse', rail: b.id, x, side })
          m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: b.id, x, loaded: false })
          mainSignal(m, b, 1)
          mainSignal(m, b, -1)
          const before = structuredClone([m.tracks, m.sites, m.tasks])
          const draft = designCurve(m, r, dir, dest, 0, quarter, true)
          assert.equal(draft.error, '')
          assert.equal(draft.existing, b)
          const id = connectCurve(m, r, dir, dest, 0, quarter, true)
          assert.deepEqual([m.tracks, m.sites, m.tasks], before)
          assert.deepEqual(
            m.signals!.map((s) => s.end),
            [-dir, -dir],
          )
          const restored = readLayout(output(m))
          assert.deepEqual(problems(restored, restored.tasks[0]), [])
          const net = new Network(restored)
          const start = { rail: r.id, x: dir * 72 }
          const length = geometry(m, get(m.curves!, id)).length
          near(length, draft.shape.length)
          const d = (length + 19) * dir
          const end = net.offset(start, d, [])
          assert.equal(end.rail, b.id)
          assert.equal(end.reversed, true)
          near(net.offset(end, -d, []).x, start.x)
          near(net.pathDistance(end, start, []), -d)
        }
})

test('continuing a quarter turn from either end completes the semicircle and carries wire over its joint', () => {
  for (const dir of signs)
    for (const side of signs) {
      const m = blank()
      placeStation(m, { x: 0, y: 0 })
      const t = m.tracks[0]
      connectCurve(m, t, dir, { x: dir * 141, y: side * 60 }, 0, true)
      const tip = nextQuarter(m, m.curves![0])!
      assert.deepEqual(tip.end, { x: dir * 81, y: side * 120 })
      connectCurve(m, tip.track, tip.dir, tip.end, 90, true)
      const other = m.tracks[2]
      assert.equal(heading(other), 2)
      t.wired = other.wired = true
      for (const c of m.curves!) assert.ok(wired(m, c.id))
      t.wired = false
      for (const c of m.curves!) assert.equal(wired(m, c.id), false)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: 0, loaded: false })
      assert.deepEqual(problems(m, m.tasks[0]), [])
      const end = new Network(m).offset({ rail: 'T1', x: 0 }, dir * (81 + 60 * Math.PI + 42), [])
      assert.equal(end.rail, other.id)
      near(end.x, dir * -39)
    }
})

test('two tangent arcs can join existing ends. Impossible radii and track obstructions are reported', () => {
  const m = blank(),
    a = { id: 'A', start: 0, end: 60, y: 0 }
  m.tracks.push(a, { ...a, start: 145, end: 225, y: -18, id: 'B' })
  assert.throws(() => connectCurve(m, a, 1, { x: 82, y: 18 }, 74), /Allow/)
  connectCurve(m, a, 1, { x: 145, y: -18 }, 74)
  const c = geometry(m, m.curves![0])
  assert.equal(m.tracks.length, 2)
  near(c.at(c.length / 2).z, 102.5)
  near(c.at(c.length / 2).x, 9)
  near(c.at(c.length).yaw, 0)
  assert.ok(!c.quarter && c.length > 85)
  m.roads.push({ id: 'R', x: 98, y: -60, x2: 98, y2: 60 })
  assert.match(problems(m, m.tasks[0]).join(), /R crosses C1/)
  const broken = demo()
  broken.tracks[2].start++
  assert.match(problems(broken, broken.tasks[0]).join(), /equal distances/)
  broken.tracks[2].heading = 4
  assert.throws(() => readLayout(output(broken)), /Invalid track/)
})

test('four quarter circles make a traversable circuit without a false buffer stop', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: 0, end: 100, y: 0 })
  for (let i = 0; i < 4; i++) {
    const r = m.tracks[i]
    connectCurve(m, r, 1, plan(r, r.end + 55, r.y + 55), 100, true)
  }
  assert.equal(m.tracks.length, 4)
  const net = new Network(m)
  const p = { rail: 'A', x: 50 }
  const lap = 400 + 110 * Math.PI
  assert.equal(net.trace(p, 1, []).distance, Infinity)
  near(net.offset(p, lap + 4, []).x, 54)
  near(net.offset(p, -(lap * 3 + 9), []).x, 41)
  near(net.pathDistance(p, { ...p, x: 48 }, []), -2)
})

test('shed and yard gate control different doors. Rotated fence segments and gate openings block walking and driving independently', () => {
  const m = demo()
  const plain = saveId(m, 0)
  m.fences = []
  addFence(m, { x: 132, y: 102 }, { x: 183, y: 102 })
  assert.equal(m.fences.length, 2)
  assert.notEqual(plain, saveId(m, 0))
  assert.deepEqual(readLayout(output(m)), m)
  assert.deepEqual(problems(m, m.tasks[0]), [])
  const g = new Shift(m, m.tasks[0]),
    ground = new Ground(g)
  assert.equal(g.limit().stop, 'Gate SH1')
  assert.equal(equipment(g).filter((p) => p.kind === 'gate').length, 3)
  assert.match(g.gate('SH1'), /doors open/)
  assert.equal(g.limit().contact, 'H1')
  g.engine.x = 19
  assert.match(g.gate('SH1'), /Clear/)
  g.engine.x = 9
  const cross = intersections(m)[0]
  assert.deepEqual(cross, { rail: 'V', x: 81, id: 'R1' })
  const box = crossingPlaces(g, cross, 1).cabinet
  near(box.x, -86.58)
  near(box.z, 159.94)
  const walk = (z: number) => {
    const w = (g.s.crew.driver = { x: -100, z, pitch: 0, yaw: Math.PI / 2 })
    ground.walk(1, 1, 0)
    return -w.x
  }
  assert.ok(walk(142) < 102 && walk(156) < 102)
  assert.match(g.gate('K1'), /open/)
  assert.ok(walk(142) < 102 && walk(156) > 102)
  g.s.crew.driver!.x = -102
  assert.match(g.gate('K1'), /Step clear/)
  addFence(m, { x: 120, y: 113 }, { x: 180, y: 113 })
  assert.match(problems(m, m.tasks[0]).join(), /fouls V/)
})
test('a trailing buffer on a curve prevents closing the gate and reopening the crossing', () => {
  const m = demo()
  const gate = m.gates![1]
  gate.x = 60
  const g = new Shift(m, m.tasks[0])
  g.gate(gate.id)
  Object.assign(g.engine, { rail: 'C1', x: geometry(m, m.curves![0]).length - 1 })
  assert.match(g.gate(gate.id), /Clear/)
  Object.assign(g.engine, { rail: 'V', x: 90 })
  g.road('R1')
  assert.match(g.road('R1'), /Clear/)
  g.engine.x = 92
  assert.match(g.road('R1'), /open/)
})

test('clear straight lengths exclude fouling bars, gates and road protection on rotated tracks', () => {
  const m = demo()
  const [a, , v] = m.tracks
  const clear = parkingSections(m, a)
  near(clear.at(-1)![0], 32 + yardMark.straight)
  assert.ok(clear.at(-1)![1] - clear.at(-1)![0] > 36.4)
  assert.deepEqual(parkingSections(m, v), [
    [56, 76.3],
    [85.7, 101],
    [103, 162],
  ])
  const id = siding(m, v, 121, 1, 1, 56)
  const sw = get(m.switches, id)
  assert.equal(heading(get(m.tracks, sw.to)), 1)
  const p = world(m, { rail: id, x: 0 }),
    q = world(m, { rail: v.id, x: 121 })
  near(p.x, q.x)
  near(p.z, q.z)
  near(Math.cos(p.yaw - q.yaw), 1)
})

test('Gömöri shift runs from the shed through the bend, saves mid-turn, serves both hatches and drives back', () => {
  const m = demo()
  assert.deepEqual(problems(m, m.tasks[0]), [])
  let g = new Shift(m, m.tasks[0])
  const advance = (metres: number) => {
    const s = g.s,
      n = g.train.length - 1,
      goal = s.travel + s.dir * metres
    assert.equal(g.throttle(2), '')
    for (let i = 0; i < 18000; i++) {
      const left = (goal - s.travel) * s.dir
      const speed = Math.abs(s.v)
      if (left <= stoppingDistance(speed, 1.65 / (1 + 0.28 * n), s.pressure, 1.35 + 0.43 * n) + 0.01) g.brake()
      else if (s.power && speed > 3) g.throttle(-2)
      else if (!s.power && !s.brake && speed < 1.6 && left > 3) g.throttle(2)
      g.tick()
      if (g.stopped) break
    }
    assert.ok(g.stopped)
    near(s.travel, goal, 0.35)
  }
  g.gate('SH1')
  // Finish the approach against the buffers at coupling speed.
  advance(g.limit().distance + 0.28)
  assert.match(g.join(), /Coupled/)
  g.handbrake('H1')
  assert.equal(g.limit().stop, 'Road R1')
  g.road('R1')
  assert.equal(g.limit().stop, 'Gate K1')
  g.gate('K1')
  advance(75)
  assert.equal(g.engine.rail, 'C1')
  const before = bodyPose(g, g.engine)
  g = new Shift(m, m.tasks[0], JSON.stringify(g.s))
  assert.deepEqual(bodyPose(g, g.engine), before)
  const car = g.unit('H1')
  near(g.net.pathDistance(g.engine, car, g.s.points), LINK)
  for (const i of [0, 1]) {
    const target = { rail: 'V', x: 132 - hatchOffset(i) }
    advance(g.net.pathDistance(car, target, g.s.points))
    assert.equal(car.rail, 'V')
    assert.match(g.start(), /load/)
    for (let i = 0; i <= transferTime / STEP; i++) g.tick()
  }
  assert.ok(car.loaded)
  g.handbrake(car.id)
  assert.match(g.split(1), /Uncoupled/)
  g.reverse()
  advance(-g.net.pathDistance(g.engine, { rail: 'A', x: 9 }, g.s.points))
  for (const id of ['K1', 'SH1']) assert.match(g.gate(id), /closed/)
  g.road('R1')
  assert.ok(g.complete)
  assert.equal(g.s.penalty, 0)
})

test('a truck tail keeps rail red while a bus and car queue. All depart after release', () => {
  const s = initial()
  s.traffic = [-29.5, 50, -8]
  stationTick(s)
  assert.equal(s.traffic[0], -29.5, 'bus waits if the car beyond the crossing still blocks the exit')
  for (let i = 0; i < 780; i++) stationTick(s)
  assert.ok(s.traffic[0] > 0, 'bus follows after an exit becomes available')
  s.heldRoad = true
  s.timer = 4
  s.traffic = [-34, -24.4, -50]
  assert.equal(railGreen(s), false)
  for (let i = 0; i < 120; i++) stationTick(s)
  const [bus, truck, car] = s.traffic
  assert.ok(bus < -29 && truck < -38 && car < bus - 9.8)
  assert.ok(railGreen(s))
  s.heldRoad = false
  for (let i = 0; i < 780; i++) stationTick(s)
  assert.ok(s.traffic[0] > 0 && s.traffic[2] > -10)
  assert.equal(railGreen(s), false)
})
