import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { blank, geometry, get, plan, problems, size, stationOf, world, type Position } from '../src/yard/layout'
import {
  copyStation,
  freeEnds,
  openEnds,
  groupYard,
  lineChoice,
  linkStations,
  mainSignal,
  moveStation,
  placeStation,
  port,
} from '../src/yard/district'
import { readLayout, output, saveId } from '../src/yard/files'
import { Shift, transferTime } from '../src/yard/shift'
import { mainHeads, signalName } from '../src/yard/signalling'
import { lineArrival } from '../src/yard/reception'
import { setTrackWire } from '../src/yard/trackWires'
import { Ground } from '../src/yard/ground'
import { STEP } from '../src/track'

const district = () => readLayout(readFileSync('yards/district.json', 'utf8'))
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))
const markForDeparture = (g: Shift) => {
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
}
const wait = (g: Shift, time = transferTime) => {
  for (let i = 0; i < Math.ceil(time / STEP) + 1; i++) g.tick()
}

test('new stations have two free ends on the grid and no main signals in every direction', () => {
  for (const h of [0, 1, 2, 3]) {
    const m = blank()
    const base = { x: -246, y: 33 }
    placeStation(m, base, h)
    assert.deepEqual(freeEnds(m), [])
    const [a, b] = openEnds(m).map((s) => port(m, s))
    assert.deepEqual(m.signals ?? [], [])
    assert.deepEqual(mainHeads(readLayout(output(m))), [])
    assert.ok([a.x, a.y, b.x, b.y].every((x) => x % 3 === 0))
    assert.equal((a.x + b.x) / 2, base.x)
    assert.equal((a.y + b.y) / 2, base.y)
    assert.equal(Math.hypot(b.x - a.x, b.y - a.y), 162)
    assert.equal(m.tracks[0].station, m.stations![0].id)
  }
})

test('a manually placed exit is reused when connecting a terminus, leaving the buffers unsignalled', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x: 380, y: 0 })
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: 0, loaded: false })
  assert.equal(new Shift(m, m.tasks[0]).limit().stop, 'Buffers · T1')
  const id = mainSignal(m, m.tracks[0], 1)
  assert.equal(new Shift(m, m.tasks[0]).request(), 'No line beyond K1.')
  const [a, , c, d] = openEnds(m)
  const [b] = freeEnds(m)
  assert.equal(b.id, id)
  assert.deepEqual(mainHeads(m).map((h) => h.entry), [false])
  const before = output(m)
  assert.match(lineChoice(m, b, c).reason, /exit signal/)
  assert.throws(() => linkStations(m, c, b), /exit signal/)
  assert.equal(output(m), before)
  mainSignal(m, m.tracks[1], -1)
  linkStations(m, b, c)
  assert.equal(m.signals![0], b)
  const restored = readLayout(output(m))
  assert.equal(restored.signals!.length, 2)
  assert.deepEqual(get(restored.signals!, id), b)
  assert.deepEqual(openEnds(restored), [a, d])
  assert.deepEqual(freeEnds(restored), [])
  assert.deepEqual(mainHeads(restored).map((h) => h.entry), [false, true, false, true])
  const copy = blank()
  copyStation(copy, restored, 'ST1', { x: 0, y: 0 })
  assert.deepEqual(copy.signals, [b])
  assert.deepEqual(mainHeads(copy).map((h) => h.entry), [false])
})

test('build stations in either click order, reject a branch and expose only free endpoints', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x: 380, y: 0 })
  const [a, b, c, d] = openEnds(m)
  for (const p of [c, b, d, a]) mainSignal(m, get(m.tracks, p.rail), p.end)
  const before = output(m)
  assert.equal(lineChoice(m, c, b).length, 218)
  assert.equal(lineChoice(m, b, c).reason, '')
  assert.equal(lineChoice(m, a, d).reason, '')
  assert.equal(lineChoice(m, b, d).reason, '')
  assert.equal(output(m), before)
  assert.equal(lineChoice(m, a, b).reason, '')
  assert.throws(() => linkStations(m, b, b), /second track end/)
  assert.equal(output(m), before)
  const id = linkStations(m, c, b)
  assert.deepEqual(m.signals?.slice(0, 2), [
    { id: 'S1', rail: 'T2', end: -1 },
    { id: 'S2', rail: 'T1', end: 1 },
  ])
  assert.deepEqual(freeEnds(m).map((s) => s.id), ['S4', 'S3'])
  m.signals!.splice(2)
  assert.match(lineChoice(m, c, b).reason, /one line/)
  assert.equal(geometry(m, m.curves![0]).length, 218)
  assert.throws(() => linkStations(m, b, c), /one line/)
  assert.throws(() => mainSignal(m, m.tracks[0], 1), /free end/)
  assert.deepEqual(port(m, c), { x: 299, y: 0 })
  m.tracks.forEach((t) => (t.wired = true))
  m.tasks[0].stock.push({ id: 'V', kind: 'electric', x: 0, rail: 'T1', loaded: false })
  assert.deepEqual(problems(m, m.tasks[0]), [])
  const g = new Shift(m, m.tasks[0])
  assert.equal(g.net.links[0], id)
  assert.equal(g.limit().stop, 'Signal K2')
  assert.match(g.points(id), /No switch/)
  assert.ok(g.redTailLights)
  assert.match(g.request(), /Station 2/)
  assert.deepEqual(g.s.boards, [])
  assert.equal(g.limit().stop, 'Buffers · T2')
  assert.equal(g.reverse(), '')
  assert.equal(g.s.authority, undefined)
  assert.equal(g.limit().stop, 'Buffers · T1')
  assert.match(g.request(), /No main signal/)
  const bad = structuredClone(m)
  bad.signals?.splice(1, 1)
  assert.ok(problems(bad, bad.tasks[0]).some((s) => s.includes('main signal')))
  const branch = structuredClone(m)
  branch.switches.push({ id: 'P1', from: 'T1', to: 'T2', at: 10, dir: 1 })
  assert.ok(problems(branch, branch.tasks[0]).some((s) => s.includes('between stations')))
})
test('copy a legacy yard without its rolling stock, keeping local connections and remapping IDs', () => {
  const existing = readLayout(readFileSync('yards/bend.json', 'utf8'))
  const old = saveId(existing, 0)
  groupYard(existing)
  assert.equal(saveId(existing, 0), old)
  const m = district()
  const original = output(existing)
  const id = copyStation(m, existing, existing.stations![0].id, { x: 330, y: 450 })
  assert.equal(original, output(existing))
  assert.equal(m.tracks.filter((r) => r.station === id).length, existing.tracks.length)
  assert.equal(m.tasks.length, 2)
  assert.equal(m.gates?.length, existing.gates?.length)
  assert.equal(m.curves?.length, existing.curves!.length + 1)
  assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])
  const second = copyStation(m, m, id, { x: 600, y: 450 })
  assert.notEqual(id, second)
  assert.doesNotThrow(() => readLayout(output(m)))
})
test('right angle station links include tangent approaches, translation keeps vehicles and goals local', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x: 300, y: 180 }, 1)
  mainSignal(m, m.tracks[0], 1)
  mainSignal(m, m.tracks[1], -1)
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: -1 })
  const c = m.curves![0]
  const arc = geometry(m, c)
  assert.equal(arc.reason, '')
  assert.ok(Math.abs(arc.length - 120 - 49.5 * Math.PI) < 1e-6)
  assert.ok(arc.at(10).x === 0 && arc.at(10).z === 91 && arc.at(10).yaw === 0)
  assert.ok(Math.abs(arc.at(arc.length).x + 99) < 1e-6)
  const t = m.tasks[0]
  t.stock.push({ kind: 'passenger', id: 'M', rail: 'T2', x: 180, loaded: false })
  t.goals.push({ car: 'M', work: [{ action: 'stop', site: 'P' }], rail: 'T2', x: 190 })
  m.sites.push({ kind: 'platform', rail: 'T2', side: 1, id: 'P', x: 190 })
  m.roads.push({ id: 'R', station: m.stations![1].id, x: 350, x2: 390, y: 200, y2: 200 })
  moveStation(m, m.stations![1], { x: 285, y: 200 })
  assert.deepEqual(plan(m.tracks[1], t.stock[0].x), { x: 285, y: 200 })
  assert.equal(t.goals[0].x, 210)
  assert.equal(m.sites[0].x, 210)
  assert.equal(m.roads[0].x, 335)
  assert.deepEqual(problems(readLayout(output(m)), t), [])
  const g = new Shift(m, t)
  const end = world(m, g.net.offset(g.engine, -120, g.s.points))
  assert.ok(Number.isFinite(end.yaw))
})

test('district saves validate references, cargo, geometry and the single driving role', () => {
  const m = district()
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  const bad = structuredClone(m)
  bad.tasks[0].stock[1].cargo = 'iron'
  assert.throws(() => readLayout(output(bad)), /Invalid vehicle/)
  bad.tasks[0].stock[1].cargo = undefined
  assert.ok(problems(bad, bad.tasks[0]).some((s) => s.includes('plastic granulate')))
  const id = saveId(m, 0)
  m.terrain![0].x += 6
  assert.notEqual(saveId(m, 0), id)
  const passenger = m.tasks[1]
  const wagon = { ...m.tasks[0].stock[1], x: passenger.stock[0].x + (35.2 + 12.4) / 2 }
  passenger.stock.push(wagon)
  assert.ok(problems(m, passenger).some((s) => s.includes('Keep passenger sets separate')))
  wagon.x += 3
  assert.deepEqual(problems(m, passenger), [])
  m.signals![0].rail = 'L1'
  assert.throws(() => readLayout(output(m)), /Unknown reference/)
})

test('red protects the leading end, green expires on entry, rear overhang holds the station gap through a save', () => {
  const m = district()
  let g = new Shift(m, m.tasks[0])
  assert.equal(g.train.length, 3)
  assert.equal(g.limit().stop, 'Signal K1')
  g.throttle(5)
  wait(g, 20)
  assert.ok(Math.abs(g.engine.x + size(g.engine) / 2 - 179) < 0.001)
  assert.ok(g.s.penalty > 0)
  if (!g.marked) markForDeparture(g)
  g.request()
  assert.equal(g.clearSignal(m.signals![0]), true)
  g.throttle(3)
  wait(g, 8)
  assert.equal(g.s.block, 'L1')
  assert.ok(m.signals!.every((s) => !g.clearSignal(s)))
  g = resume(g)
  assert.equal(g.s.block, 'L1')
  assert.match(g.request(), /whole train/)
  for (let i = 0; i < 6000 && g.unit('F1').rail !== 'B1'; i++) g.tick()
  assert.equal(g.unit('F1').rail, 'B1')
  assert.equal(g.s.block, 'L1')
  assert.ok(g.distanceToClear() > 0 && g.distanceToClear() <= size(g.unit('F1')) / 2)
  wait(g, 1)
  assert.equal(g.s.block, undefined)
  assert.equal(g.distanceToClear(), 0)
  assert.equal(stationOf(m, g.engine.rail)?.name, 'Sajó Works')
})

// Drive by the same throttle and brake used in play. Predict the stop using
// a copy of the running shift, without teleporting the train to a marker.
function drive(g: Shift, id: string, p: Position, maxNotch = 4) {
  const remaining = () => g.s.dir * g.net.pathDistance(g.unit(id), p, g.s.points, g.s.dir)
  const d = remaining()
  assert.ok(d > 0 && Number.isFinite(d))
  assert.equal(g.throttle(d > 100 ? maxNotch : 2), '')
  for (let n = 0; n < 20000; n++) {
    if (n % 4 === 0 && remaining() < 140) {
      const clone = resume(g)
      clone.brake()
      for (let j = 0; j < 1800 && !clone.stopped; j++) clone.tick()
      if (Math.abs(clone.s.travel - g.s.travel) >= remaining() - 0.36) {
        g.brake()
        wait(g, 24)
        assert.ok(g.stopped && Math.abs(remaining()) < 1.25, String(remaining()))
        assert.equal(g.s.penalty, 0)
        return
      }
    }
    g.tick()
  }
  assert.fail('missed destination')
}

test('run around through A2 and call the electric back off the line onto the same wagons on A1', () => {
  const m = district()
  m.sites = []
  m.terrain = []
  m.tracks[0].start = -210
  for (const track of m.tracks) track.through = true
  m.tracks.push({ id: 'A2', station: 'ST1', start: -90, end: 90, y: 9, through: true, wired: true })
  m.switches.push(
    { id: 'P1', from: 'A1', to: 'A2', dir: 1, at: -135, span: 45 },
    { id: 'P2', from: 'A1', to: 'A2', dir: -1, at: 135, span: 45 },
  )
  m.tasks = [
    {
      name: 'Run around',
      goals: [],
      stock: [
        { id: 'V43', rail: 'B1', x: 624, kind: 'electric', loaded: false },
        { id: 'B17', rail: 'B1', x: 637.5, kind: 'box', loaded: true },
        { id: 'F1', rail: 'B1', x: 649.9, kind: 'flat', loaded: true },
      ],
    },
  ]
  assert.deepEqual(problems(m, m.tasks[0]), [])
  let g = new Shift(m, m.tasks[0])
  const board = (action: 'fitted' | 'picked up') => {
    g.s.crew.driver = { x: 0, z: 0, yaw: 0, pitch: 0 }
    const b = action === 'fitted' ? g.tail : g.fittedBoard!
    assert.match(g.workTailBoard(b.car, b.end), new RegExp(action))
    delete g.s.crew.driver
  }
  g.reverse()
  board('fitted')
  assert.match(g.request(), /Clear/)
  drive(g, 'V43', { rail: 'A1', x: -25 })
  board('picked up')
  assert.match(g.handbrake('F1'), /applied/)
  assert.match(g.split(1), /Uncoupled/)
  drive(g, 'V43', { rail: 'A1', x: -169 })
  g.reverse()
  assert.equal(g.throwPoints(['P1', 'P2']), '')
  assert.ok(g.redTailLights)
  assert.match(g.request(), /Clear/)
  drive(g, 'V43', { rail: 'L1', x: 28 })
  g.reverse()
  assert.equal(g.throwPoints(['P1', 'P2']), '')
  assert.equal(g.limit().stop, 'Entry B1')
  assert.equal(g.lights().main('S1'), 'Red')
  assert.equal(g.indications()[0].occupiedBy, 'F1')
  assert.match(g.requestShunt(), /permitted to F1/)
  g = resume(g)
  assert.equal(g.lights().entry, undefined, 'normal reception is still blocked')
  assert.equal(g.lights().main('S1'), 'RedWhite')
  assert.equal(g.lights().distant('S1'), 'ExpectStop')
  assert.equal(g.lights().low(g.indications()[1].head!), 'RedWhite')
  assert.equal(g.s.block, 'L1')
  assert.match(g.points('P2'), /locked/)
  drive(g, 'V43', { rail: 'A1', x: 18 })
  assert.equal(g.s.block, undefined)
  assert.equal(g.lights().main('S1'), 'Red')
  assert.equal(g.s.shunt?.used, true)
  assert.match(g.cancelShunt(), /reverse/)
  assert.deepEqual(g.s.boards, [])
  assert.equal(g.throttle(1), '')
  wait(g, 26)
  assert.equal(g.s.shunt, undefined)
  assert.match(g.join(), /Coupled F1/)
  assert.deepEqual(g.train, ['B17', 'F1', 'V43'])
  assert.deepEqual(g.s.locks, [])
  assert.ok(g.redTailLights)
  g.reverse()
  assert.equal(g.redTailLights, false)
  assert.match(g.request(), /tail board.*B17/)
  board('fitted')
  assert.match(g.handbrake('F1'), /released/)
  assert.match(g.request(), /Clear to Sajó Works/)
  drive(g, 'V43', { rail: 'B1', x: 610 })
  assert.equal(g.s.penalty, 0)
  assert.equal(g.s.block, undefined)
})

test('a passenger can follow the longer return line, call again at West and take the angled third exit', () => {
  const m = readLayout(readFileSync('yards/junction.json', 'utf8'))
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  let g = new Shift(m, m.tasks[1])
  const call = (id: string) => {
    assert.equal(g.available()[0]?.site, id)
    assert.match(g.start(), /stop/)
    wait(g)
    g = resume(g)
  }
  const depart = (signal: string, entry: string) => {
    assert.equal(g.nextSignal()?.signal.id, signal)
    assert.deepEqual(g.s.boards, [])
    assert.match(g.request(), /Clear to/)
    assert.equal(g.lights().entry, entry)
  }
  call('W')
  assert.match(g.road('R1'), /held/)
  depart('S4', 'S1')
  drive(g, 'M1', get(m.sites, 'J'))
  assert.match(g.road('R1'), /open/)
  call('J')
  depart('S2', 'S6')
  drive(g, 'M1', get(m.sites, 'E'))
  call('E')
  const west = get(m.sites, 'W')
  assert.ok(g.net.pathDistance(g.engine, west, g.s.points) < 0)
  assert.ok(g.guidance().delta > 2200)
  depart('S5', 'S3')
  assert.equal(g.guidance().reason, '')
  drive(g, 'M1', west)
  call('W')
  assert.match(g.points('P1'), /Diverging/)
  assert.match(g.road('R1'), /held/)
  depart('S4', 'S1')
  drive(g, 'M1', { rail: 'T5', x: 138 })
  assert.match(g.road('R1'), /open/)
  depart('S9', 'S8')
  drive(g, 'M1', get(m.sites, 'Lake'))
  call('Lake')
  assert.ok(g.complete)
  assert.equal(g.s.penalty, 0)
})

test('both Riverside deliveries can be driven, unloaded and secured without penalties', () => {
  const m = readLayout(readFileSync('yards/riverside.json', 'utf8'))
  for (const [index, car, dock] of [
    [1, 'T21', 'L'],
    [2, 'B17', 'W'],
  ] as const) {
    const g = new Shift(m, m.tasks[index])
    assert.deepEqual(g.train, ['D07', car])
    assert.match(g.road('R2'), /held/)
    if (dock === 'L') {
      drive(g, car, { rail: 'A', x: 90 })
      assert.match(g.road('R2'), /open/)
      markForDeparture(g)
      assert.match(g.request(), /Oil terminal/)
      // Keep the stopping distance inside the 140 m prediction window.
      drive(g, car, { rail: 'D', x: 2840 }, 2)
      assert.equal(g.s.block, undefined)
      assert.match(g.road('R8'), /held/)
      assert.match(g.points('P4'), /Diverging/)
    }
    drive(g, car, get(m.sites, dock))
    assert.match(g.road(dock === 'L' ? 'R8' : 'R2'), /open/)
    assert.match(g.start(), /unload/)
    wait(g)
    assert.equal(g.unit(car).loaded, false)
    assert.match(g.handbrake(car), /applied/)
    assert.match(g.split(1), /Uncoupled/)
    assert.equal(g.complete, true)
    assert.equal(g.s.penalty, 0)
  }
})

test('electric freight delivers both inputs, returns on the same flatbed and parks the secured cut', () => {
  const m = district()
  let g = new Shift(m, m.tasks[0])
  const crew = new Ground(g)
  crew.select('flagman')
  assert.equal(crew.driver, true)
  const site = get(m.sites, 'C1')
  if (!g.marked) markForDeparture(g)
  g.request()
  drive(g, 'H1', site)
  assert.equal(g.available()[0]?.action, 'unload')
  g.start()
  wait(g)
  assert.deepEqual(g.inputs('C1'), { plastic: 1, iron: 0 })
  g = resume(g)
  drive(g, 'F1', site)
  g.start()
  wait(g)
  assert.equal(g.unit('F1').loaded, false)
  assert.deepEqual(g.inputs('C1'), { plastic: 1, iron: 1 })
  g.start()
  wait(g, 2)
  g = resume(g)
  wait(g, 4)
  assert.equal(g.unit('F1').cargo, 'cable')
  assert.deepEqual(g.inputs('C1'), { plastic: 0, iron: 0 })
  assert.equal(g.available().length, 0)
  assert.equal(g.reverse(), '')
  assert.equal(g.limit().stop, 'Signal K2')
  assert.match(g.request(), /Remove the front tail board on F1/)
  const driver = new Ground(g)
  driver.dismount()
  assert.match(g.workTailBoard('F1', -1), /picked up/)
  assert.match(driver.use('board'), /Aboard/)
  assert.ok(g.redTailLights)
  assert.deepEqual(g.s.boards, [])
  assert.match(g.request(), /Clear to Gömöri/)
  g.throttle(3)
  for (let i = 0; i < 5000 && !g.s.block; i++) g.tick()
  assert.equal(g.s.block, 'L1')
  const left = g.distanceToClear()
  assert.ok(left > geometry(m, m.curves![0]).length)
  wait(g, 1)
  assert.ok(g.distanceToClear() < left)
  drive(g, 'V1', { rail: 'A1', x: 130 })
  assert.equal(g.complete, false)
  assert.match(g.split(2), /handbrake/)
  g.handbrake('H1')
  g.split(2)
  assert.equal(g.complete, true)
})
test('a through train needs fresh clearance at the middle station in either direction', () => {
  const m = blank()
  for (const x of [0, 340, 680]) placeStation(m, { x, y: 0 })
  const [, a, b, c, d] = openEnds(m)
  for (const p of [a, b, c, d]) mainSignal(m, get(m.tracks, p.rail), p.end)
  linkStations(m, a, b)
  linkStations(m, c, d)
  const [out1, back2, out2, back3] = m.signals!
  const t = m.tasks[0]
  t.stock.push({ id: 'M1', kind: 'passenger', x: 0, rail: 'T1', loaded: false })
  assert.deepEqual(problems(m, t), [])
  const g = new Shift(m, t)
  for (const [signal, rail, x] of [
    [out1, 'T2', 340],
    [out2, 'T3', 680],
    [back3, 'T2', 340],
    [back2, 'T1', 0],
  ] as const) {
    assert.equal(g.limit().stop, 'Signal ' + signalName(signal.id, 'Exit'))
    assert.ok(g.redTailLights)
    g.request()
    assert.ok(g.clearSignal(signal))
    drive(g, 'M1', { rail, x })
    assert.equal(g.s.block, undefined)
    assert.ok(!g.clearSignal(signal))
    if (rail === 'T3') assert.equal(g.reverse(), '')
  }
})

test('factories keep their inputs separate and cannot issue reels against one input', () => {
  const m = district()
  const t = m.tasks[0]
  const works = get(m.sites, 'C1')
  m.sites.push({ ...works, id: 'C2', rail: 'A1', x: 125 })
  // Unload the iron before the plastic. Only the works that received it has stock.
  for (const car of t.stock) car.x += 125 - 86.1
  t.goals = []
  assert.deepEqual(problems(m, t), [])
  const g = new Shift(m, t)
  assert.match(g.start(), /unload at C2/)
  wait(g)
  assert.deepEqual(g.inputs('C2'), { plastic: 0, iron: 1 })
  assert.deepEqual(g.inputs('C1'), { plastic: 0, iron: 0 })
  assert.match(g.start(), /Needs plastic granulate/)
  assert.equal(g.s.service, undefined)
})

test('passenger calls run in order with a door dwell, return authority and one driver', () => {
  const m = district()
  const g = new Shift(m, m.tasks[1])
  assert.equal(g.nextCall(), 'P1')
  g.start()
  assert.equal(g.s.service?.action, 'stop')
  assert.match(g.throttle(1), /Wait/)
  wait(g)
  assert.equal(g.nextCall(), 'P2')
  assert.match(g.start(), /Next call/)
  assert.match(g.request(), /Clear to Sajó Works/)
  drive(g, 'M1', m.sites[1])
  g.start()
  wait(g)
  assert.equal(g.nextCall(), 'P1')
  g.reverse()
  assert.equal(g.limit().stop, 'Signal K2')
  assert.deepEqual(g.s.boards, [])
  assert.match(g.request(), /Clear to Gömöri/)
  drive(g, 'M1', m.sites[0])
  assert.equal(g.complete, false)
  g.start()
  wait(g)
  assert.equal(g.complete, true)
  assert.equal(g.engine.loaded, false)
})

test('all three signal exercises can be driven to completion without passing a red head', () => {
  const m = readLayout(readFileSync('yards/signals.json', 'utf8'))
  for (const [i, t] of m.tasks.entries()) {
    const g = new Shift(m, t)
    if (i === 0) {
      g.reverse()
      assert.equal(g.limit().stop, 'Shunt H-P1')
      g.points('P1')
      assert.equal(g.lights().shunts.size, 1)
      drive(g, 'D1', { rail: 'B1', x: 516 }, 2)
    } else {
      markForDeparture(g)
      g.request()
      if (i === 1) {
        assert.equal(g.lights().entry, 'S2')
        assert.equal(g.limit().stop, 'Shunt H1')
        drive(g, 'V1', { rail: 'B1', x: 633 }, 3)
      } else {
        assert.equal(g.limit().stop, 'Entry B2')
        g.points('P1')
        assert.equal(g.lights().entry, 'S2')
        assert.equal(g.limit().stop, 'Road R1')
        g.road('R1')
        drive(g, 'D1', { rail: 'B2', x: 756 }, 2)
        assert.match(g.road('R1'), /open/)
      }
    }
    assert.equal(g.complete, true)
    assert.equal(g.s.locks.length, 0)
    assert.equal(g.s.penalty, 0)
    assert.equal(g.s.block, undefined)
  }
})

test('receive an electric freight on the wired side of a shunting track and protect the bare side', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const t = get(m.tracks, 'T2')
  delete t.through
  setTrackWire(m, t, 0, false)
  const g = new Shift(m, m.tasks[0])
  markForDeparture(g)
  assert.match(g.request(), /Clear to East Yard/)
  assert.match(lineArrival(g, 'S2', t.id), /Set for T2/)
  assert.equal(g.lights().entry, 'S2')
  drive(g, 'V43', { rail: t.id, x: 144 }, 3)
  assert.equal(g.s.block, undefined)
  assert.equal(g.s.penalty, 0)
  assert.equal(resume(g).engine.rail, t.id)

  setTrackWire(m, t, 0, true)
  setTrackWire(m, t, 1, false)
  const blocked = new Shift(m, m.tasks[0])
  markForDeparture(blocked)
  blocked.request()
  assert.match(lineArrival(blocked, 'S2', t.id), /Wire ends · T2 · Right of P2/)
  assert.equal(blocked.lights().entry, undefined)
})

test('work every Freight reception task, including a restricted shunt and return to West Mill', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  for (const [i, t] of m.tasks.entries()) {
    assert.deepEqual(problems(m, t), [])
    const g = new Shift(m, t)
    if (t.name === 'Shunt to B17') {
      assert.equal(g.limit().stop, 'Shunt H-P1')
      assert.match(g.requestShunt(), /permitted to B17/)
      drive(g, 'V43', { rail: 'T1', x: 52 }, 5)
      assert.equal(g.s.shunt?.used, true)
      assert.equal(g.throttle(1), '')
      wait(g, 24)
      assert.match(g.join(), /Coupled B17/)
      assert.equal(g.s.shunt, undefined)
      assert.match(g.handbrake('B17'), /released/)
      assert.equal(g.reverse(), '')
      markForDeparture(g)
      assert.match(g.request(), /Clear to West Mill/)
      drive(g, 'V43', { rail: 'A1', x: -520 }, 4)
      assert.match(g.handbrake('B17'), /applied/)
      assert.match(g.split(1), /Uncoupled/)
    } else if (i === 2) {
      assert.equal(g.marked, false)
      g.reverse()
      g.points('P6')
      g.points('P4')
      assert.equal(g.limit().stop, 'Buffers · T3')
      drive(g, 'D07', { rail: 'T3', x: -39 }, 2)
      assert.equal(g.s.boards.length, 0)
    } else {
      if (i === 1) {
        assert.match(g.start(), /stop at Mill/)
        wait(g)
        assert.ok(g.redTailLights)
      } else markForDeparture(g)
      assert.match(g.request(), /Clear to East Yard/)
      assert.equal(g.limit().stop, 'Entry B2')
      const rail = i === 0 ? 'T3' : i === 1 ? 'T2' : 'T4'
      assert.match(lineArrival(g, 'S2', rail), /Set for/)
      assert.equal(g.lights().entry, 'S2')
      if (i === 0) {
        drive(g, 'V43', { rail, x: 144 }, 3)
        assert.match(g.handbrake('B17'), /applied/)
        assert.match(g.split(2), /Uncoupled/)
        assert.deepEqual(g.cut('F1'), ['F1', 'B17'])
      } else if (i === 1) {
        drive(g, 'M2', get(m.sites, 'East2'), 3)
        assert.match(g.start(), /stop at East2/)
        wait(g)
      } else {
        drive(g, 'B17', get(m.sites, 'Goods'), 2)
        assert.match(g.start(), /unload at Goods/)
        wait(g)
        assert.match(g.handbrake('B17'), /applied/)
        assert.match(g.split(1), /Uncoupled/)
      }
    }
    assert.equal(g.complete, true, t.name)
    assert.equal(g.s.penalty, 0, t.name)
    assert.equal(g.s.locks.length, 0, t.name)
    assert.equal(g.s.block, undefined, t.name)
  }
})

test('Works district delivers oil through the gated shunting line, then supplies a different siding', () => {
  const m = readLayout(readFileSync('yards/works.json', 'utf8'))
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  let g = new Shift(m, m.tasks[1])
  assert.deepEqual(g.train, ['D1', 'T1'])
  assert.match(g.start(), /load at Port/)
  wait(g)
  assert.equal(g.unit('T1').cargo, 'crude')
  assert.match(g.request(), /over L1/)
  assert.equal(g.lights().main('S2'), 'RedWhite')
  assert.match(g.limit().stop, /Gate G1/)
  drive(g, 'T1', { rail: 'C1', x: 435 })
  assert.equal(g.s.block, undefined)
  assert.match(g.gate('G1'), /open/)
  g = resume(g)
  drive(g, 'T1', get(m.sites, 'Crude'))
  assert.match(g.start(), /unload at Crude/)
  wait(g)
  assert.match(g.production.status(get(m.sites, 'Plastic')), /Plastic granulate ready 1/)
  g.handbrake('T1')
  g.split(1)
  assert.equal(g.complete, true)
})
