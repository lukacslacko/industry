import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { clockText, day } from '../src/time'
import { readLayout, output, saveId } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { get, problems, type Layout, type Unit } from '../src/yard/layout'
import { changeSchedule, scheduleAction, platformLabel } from '../src/yard/scheduleEditor'
import { renameParts } from '../src/yard/numbering'
import { removal } from '../src/yard/removal'
import {
  callTimes,
  depart,
  resync,
  setFirstDeparture,
  startCall,
  timetableIssue,
} from '../src/yard/timetable'
import { pathsTo, serviceWarning } from '../src/yard/serviceRoute'
import { STEP } from '../src/track'

const layout = () => readLayout(readFileSync('yards/commuter.json', 'utf8'))
const at = (m: Layout, id: string) => get(m.tasks[0].stock, id)
const shift = (m = layout(), now = 0) => new Shift(m, m.tasks[0], undefined, now)
function until(g: Shift, time: number) {
  for (let i = Math.round(g.s.elapsed / STEP); i < Math.round(time / STEP); i++) g.tick(i * STEP)
}
const run = (g: Shift, id = 'M1') => g.passengers.run(id)!
const take = (g: Shift, id: string) => {
  if (!g.automatic && !g.s.handbrakes.includes(g.engine.id)) g.handbrake(g.engine.id)
  assert.equal(g.takeOver(id), '')
}

test('repeating calls retain the station, track and platform through a rename, deletion and JSON round trip', () => {
  const m = layout(),
    t = m.tasks[0],
    u = at(m, 'M1')
  assert.deepEqual(problems(m, t), [])
  const key = saveId(m, 0)
  scheduleAction(m, t, u, 'dropSchedule', 0)
  assert.ok(!u.timetable)
  scheduleAction(m, t, u, 'schedule', 0)
  const table = u.timetable!
  assert.equal(table.calls[0].site, 'West')
  assert.equal(table.auto, true)
  changeSchedule(table, 'timed:site:1', 'North')
  changeSchedule(table, 'timed:arrive:1', '10:04:24')
  changeSchedule(table, 'timed:depart:1', '10:05')
  assert.equal(table.calls[1].arrive, 36264)
  assert.equal(table.calls[1].depart, 36300)
  scheduleAction(m, t, u, 'appendCall', 0)
  assert.equal(table.calls.length, 3)
  scheduleAction(m, t, u, 'removeCall', 2)
  changeSchedule(table, 'timed:mode', 'manual')
  assert.ok(!table.auto)
  renameParts(
    m,
    new Map([
      ['C1', 'Main'],
      ['North', 'PlatformA'],
    ]),
  )
  assert.equal(table.calls[1].site, 'PlatformA')
  assert.equal(platformLabel(m, table.calls[1].site), 'Linden · Main · PlatformA')
  const copy = readLayout(output(m))
  assert.deepEqual(at(copy, 'M1').timetable, table)
  assert.notEqual(saveId(copy, 0), key)
  const removed = removal(copy, 'PlatformA')
  assert.ok(removed.affected.some((a) => a.includes('Timetable')))
  assert.equal(at(removed.map, 'M1').timetable!.calls.length, 1)
  assert.ok(problems(removed.map, removed.map.tasks[0]).some((a) => a.includes('two platform calls')))
})

test('incomplete schedules remain editable but invalid times, platforms or train types never run', () => {
  const m = layout(),
    t = at(m, 'M1').timetable!
  t.period = 4
  assert.match(timetableIssue(m, t), /cycle/)
  t.period = 6
  t.calls[1].arrive = 18
  assert.match(timetableIssue(m, t), /arrival/i)
  t.calls[1].arrive = 105
  assert.match(timetableIssue(m, t), /6 seconds/)
  t.calls[1].arrive = 90
  t.calls[1].site = 'Logs'
  assert.match(timetableIssue(m, t), /platform/)
  t.calls[1].site = 'Missing'
  assert.throws(() => readLayout(output(m)))
  t.calls[1].site = 'North'
  t.calls[1].depart = day
  assert.throws(() => readLayout(output(m)))
  t.calls[1].depart = 110
  at(m, 'D1').timetable = t
  assert.throws(() => readLayout(output(m)))
})

test('civil times repeat over midnight and a long pause drops missed cycles without skipping a call', () => {
  const m = layout(),
    u = at(m, 'M1'),
    t = u.timetable!
  setFirstDeparture(t, day - 15)
  assert.equal(timetableIssue(m, t), '')
  const r = startCall(u, m, day - 16)
  assert.equal(clockText(callTimes(t, r).arrive), '23:59:25')
  assert.equal(callTimes(t, r).depart, day - 15)
  depart(t, r, day - 15)
  assert.equal(clockText(r.arrival), '00:00:55')
  resync(t, r, day + 3600 + 96)
  assert.equal(r.index, 1)
  assert.equal(r.arrival, day + 3655)
  for (let i = 1; i < 4; i++) depart(t, r, callTimes(t, r).depart)
  assert.equal(callTimes(t, r).depart, day + 3600 + 345)
  assert.equal(startCall(u, m, day + 1).arrival, day + 325)
})

test('two passenger crews meet, reverse and repeat while the player shunts, releasing signals, roads and points', () => {
  const g = shift(),
    s = g.s
  assert.equal(s.activeEngine, 'D1')
  assert.deepEqual(s.handbrakes, [])
  assert.equal(g.throttle(2), '')
  until(g, 3)
  g.brake()
  until(g, 7)
  assert.ok(g.engine.x > 3)
  const parked = g.engine.x
  assert.equal(run(g).phase, 'ready')
  assert.equal(run(g).stops, 1)
  until(g, 20)
  assert.equal(g.unit('M1').x, -606)
  until(g, 22)
  assert.ok(run(g).drive.v > 0)
  assert.ok(run(g, 'M2').drive.v < 0)
  assert.equal(g.exitLamp(get(g.map.signals!, 'S1')), 'Green')
  assert.equal(g.exitLamp(get(g.map.signals!, 'S4')), 'Green')
  assert.equal(g.lights().main('S2'), 'Green')
  assert.equal(g.lights().main('S3'), 'Yellow')
  assert.equal(g.lights().distant('S3'), 'ExpectSlow')
  assert.deepEqual(s.closed, ['Farm'])
  assert.match(g.road('Farm'), /reserved/)
  assert.match(g.points('P5'), /locked by M2/)
  assert.match(g.handbrake('M1'), /Automatic/)
  until(g, 47)
  assert.equal(run(g).drive.block, 'L1')
  assert.equal(run(g, 'M2').drive.block, 'L2')
  assert.equal(g.exitLamp(get(g.map.signals!, 'S1')), 'Red')
  assert.deepEqual(s.closed, [])
  assert.equal(s.block, undefined)
  until(g, 104)
  assert.deepEqual([g.unit('M1').rail, g.unit('M2').rail], ['C1', 'C2'])
  assert.ok(Math.abs(g.unit('M2').x) < 0.001)
  assert.equal(g.routeLock('P5'), undefined)
  assert.deepEqual(s.locks, [])
  until(g, 193)
  assert.deepEqual([g.unit('M1').rail, g.unit('M2').rail], ['E1', 'W1'])
  until(g, 376)
  for (const id of ['M1', 'M2']) {
    assert.equal(run(g, id).stops, 5)
    assert.equal(run(g, id).index, 0)
    assert.equal(run(g, id).phase, 'ready')
    assert.ok(Math.abs(g.unit(id).x - at(g.map, id).x) < 1e-4)
  }
  assert.equal(g.engine.x, parked)
  assert.equal(s.penalty, 0)
  assert.deepEqual(s.closed, [])
  assert.deepEqual(s.history, [])
  assert.deepEqual(s.locks, [])
})

test('a saved mid-line service survives a cab visit and returns control at a braked platform stop', () => {
  const g = shift()
  until(g, 45)
  take(g, 'M2')
  assert.ok(g.automatic)
  assert.equal(g.s.block, 'L2')
  assert.ok(g.s.v < 0)
  assert.match(g.reverse(), /Automatic/)
  assert.match(g.throttle(3), /Automatic/)
  const save = JSON.stringify(g.s)
  const copy = new Shift(g.map, g.task, save, 45)
  assert.equal(copy.engine.id, 'M2')
  assert.equal(copy.s.block, 'L2')
  take(copy, 'D1')
  assert.equal(copy.s.v, 0)
  assert.equal(copy.s.block, undefined)
  assert.match(copy.points('P5'), /locked/)
  until(g, 65)
  until(copy, 65)
  for (const id of ['M1', 'M2']) assert.deepEqual(copy.unit(id), g.unit(id))
  take(copy, 'M2')
  assert.match(copy.passengers.toggle('M2'), /Manual/)
  until(copy, 105)
  assert.equal(copy.automatic, false)
  assert.equal(copy.stopped, true)
  assert.equal(copy.engine.rail, 'C2')
  assert.equal(copy.nextCall(), 'West')
  assert.match(copy.passengers.toggle('M2'), /Automatic/)
  until(copy, 116)
  assert.ok(copy.s.v < 0)
})

test('a manual service needs R at its booked platform, waits for departure and advances only on movement', () => {
  const m = layout()
  const u = at(m, 'M1')
  u.timetable!.auto = false
  m.tasks[0].stock = [u]
  const g = shift(m)
  assert.equal(g.nextCall(), 'West')
  assert.match(g.throttle(1), /Press R/)
  assert.match(g.request(), /Press R/)
  assert.match(g.start(), /stop at West/)
  assert.match(g.request(), /door/i)
  until(g, 8)
  assert.ok(!g.s.service)
  assert.match(g.throttle(1), /00:00:20/)
  assert.match(g.request(), /00:00:20/)
  assert.equal(g.nextCall(), 'North')
  until(g, 21)
  assert.match(g.request(), /^Clear/)
  assert.equal(g.throttle(2), '')
  until(g, 25)
  assert.equal(run(g).index, 1)
  assert.equal(run(g).last?.site, 'West')
  assert.ok(run(g).last!.departed! >= 20)
  assert.ok(g.s.v > 0)
})

test('opposing requests for one berth cannot both get the road or move each other’s switches', () => {
  const m = layout()
  at(m, 'M2').timetable!.calls[1].site = 'North'
  const g = shift(m)
  until(g, 26)
  const moving = g.passengers.runs.filter((r) => r.plan)
  assert.equal(moving.length, 1)
  const other = g.passengers.runs.find((r) => !r.plan)!
  assert.match(other.reason, new RegExp('reserved for ' + moving[0].id))
  assert.equal(other.drive.v, 0)
  assert.equal(other.phase, 'ready')
  assert.deepEqual(g.s.points, g.net.links)
  until(g, 100)
  assert.equal(g.unit(moving[0].id).rail, 'C1')
  assert.match(other.reason, /occupied/)
  assert.equal(other.drive.v, 0)
})

test('an entry can be held after the automatic train enters a line, then released without losing the stop', () => {
  const g = shift()
  until(g, 45)
  assert.equal(run(g).drive.block, 'L1')
  assert.match(g.holdEntry('S2'), /held/)
  assert.equal(g.lights().main('S2'), 'Red')
  until(g, 91)
  const u = g.unit('M1')
  assert.equal(run(g).drive.v, 0)
  assert.equal(u.rail, 'L1')
  assert.match(run(g).reason, /Held/)
  assert.equal(run(g).stops, 1)
  assert.equal(run(g, 'M2').stops, 1)
  assert.match(g.holdEntry('S2'), /Automatic/)
  until(g, 140)
  assert.equal(run(g).stops, 2)
  assert.notEqual(u.rail, 'L1')
  assert.equal(g.s.penalty, 0)
})

test('local points and road controls are never thrown automatically, and shunting lines are excluded', () => {
  const m = layout()
  get(m.switches, 'P5').remote = false
  get(m.roads, 'Farm').remote = false
  const g = shift(m)
  until(g, 22)
  assert.match(run(g, 'M2').reason, /Local only/)
  assert.ok(!g.s.points.includes('P5'))
  assert.match(g.points('P5', 'local'), /Diverging/)
  until(g, 25)
  assert.match(run(g, 'M2').reason, /local crossing/)
  assert.deepEqual(g.s.closed, [])
  g.road('Farm', 'local')
  until(g, 35)
  assert.ok(run(g, 'M2').drive.v < 0)
  until(g, 68)
  assert.deepEqual(g.s.closed, ['Farm'])
  get(m.curves!, 'L1').shunting = true
  const h = shift(m)
  assert.equal(pathsTo(h.net, h.unit('M1'), get(m.sites, 'North'), h.s.points).length, 0)
  assert.match(serviceWarning(h.net, h.unit('M1')), /No passenger route/)
  until(h, 22)
  assert.match(run(h).reason, /No passenger route/)
  assert.equal(h.unit('M1').x, -606)
})

test('player and automatic services cannot issue opposing departures or shunt on the same line', () => {
  function prepare() {
    const m = layout()
    const c: Unit = { id: 'M3', kind: 'passenger', rail: 'C1', x: 0, loaded: false }
    const other = at(m, 'M1')
    other.timetable!.calls[1].site = 'South'
    m.tasks[0].stock = [c, other]
    const g = shift(m)
    g.reverse()
    return g
  }
  const g = prepare()
  assert.match(g.request(), /^Clear/)
  until(g, 30)
  assert.equal(g.s.authority, 'S2')
  assert.equal(run(g).drive.v, 0)
  assert.match(run(g).reason, /M3/)
  assert.equal(g.exitLamp(get(g.map.signals!, 'S1')), 'Red')
  assert.deepEqual(g.s.points, g.net.links)
  const h = prepare()
  // The straight into North and the diverging route into South share
  // a throat, but the waiting set is clear of the P1 clearance mark.
  until(h, 24)
  assert.ok(run(h).plan, run(h).reason)
  assert.match(h.points('P1'), /M1/)
  assert.match(h.request(), /M1|P1/)
  assert.match(h.requestShunt(), /M1|P1/)
  assert.equal(h.s.authority, undefined)
  assert.equal(h.lineShunt, undefined)
})

test('a crew member in the path stops a background service, which proceeds once the track is clear', () => {
  const g = shift()
  g.s.crew.driver = { x: 0, z: -60, yaw: 0, pitch: 0 }
  until(g, 91)
  const r = run(g)
  assert.equal(r.reason, 'Crew on track')
  assert.equal(r.drive.v, 0)
  assert.ok(g.unit('M1').x < -80)
  g.s.crew.driver.x = 3
  until(g, 119)
  assert.equal(r.stops, 2)
  assert.equal(g.s.penalty, 0)
})

test('an all-automatic timetable follows the 30 km/h entry and runs the unopposed calls within a second', () => {
  const m = layout()
  m.tasks[0].stock = m.tasks[0].stock.filter((c) => c.kind === 'passenger')
  const g = shift(m)
  assert.ok(g.automatic)
  let restricted = false
  for (let i = 0; i < 100 / STEP; i++) {
    g.tick(i * STEP)
    const v = run(g, 'M2')
    const p = g.unit('M2')
    if (p.rail === 'C1' && p.x < 217) {
      restricted = true
      assert.ok(Math.abs(v.drive.v) * 3.6 <= 30.01)
    }
  }
  assert.ok(restricted)
  for (const r of g.passengers.runs) assert.ok(Math.abs(r.last!.arrived - r.arrival) < 1)
  assert.equal(g.s.penalty, 0)
})

test('the editor points out an impossible running time and the next departure is chosen on a repeated platform', () => {
  const g = shift(),
    u = g.unit('M1'),
    t = u.timetable!
  assert.equal(serviceWarning(g.net, u), '')
  t.calls[1].arrive = 35
  assert.match(serviceWarning(g.net, u), /needs at least/)
  t.calls[1].arrive = 90
  t.calls[2].site = 'West'
  const r = startCall(u, g.map, 79)
  assert.equal(r.index, 2)
  assert.equal(r.arrival, 180)
})

test('the driver can take control of a set held at a red entry without losing the occupied block', () => {
  const g = shift()
  until(g, 45)
  g.holdEntry('S2')
  until(g, 82)
  take(g, 'M1')
  assert.equal(g.s.block, 'L1')
  assert.equal(g.stopped, true)
  assert.match(g.passengers.toggle('M1'), /Manual/)
  assert.equal(g.automatic, false)
  assert.equal(g.s.block, 'L1')
  assert.ok(g.handoverBlock)
  assert.match(g.limit().stop, /Entry B2/)
  assert.equal(g.lights().main('S2'), 'Red')
  assert.match(g.passengers.toggle('M1'), /Finish/)
  g.holdEntry('S2')
  assert.equal(g.lights().main('S2'), 'Green')
})

test('suggested running times cover both the branch and the longer return across the junction', () => {
  const m = readLayout(readFileSync('yards/junction.json', 'utf8'))
  const task = m.tasks[1],
    u = get(task.stock, 'M1')
  scheduleAction(m, task, u, 'schedule', 0)
  const t = u.timetable!
  setFirstDeparture(t, 20)
  assert.deepEqual(
    t.calls.map((c) => c.site),
    ['W', 'J', 'E', 'W', 'Lake'],
  )
  assert.ok(t.calls[3].arrive - t.calls[2].depart > 110)
  assert.ok(t.calls[4].arrive - t.calls[3].depart > t.calls[3].arrive - t.calls[2].depart)
  const g = new Shift(m, task, undefined, 0),
    r = run(g)
  assert.equal(serviceWarning(g.net, u), '')
  for (const [i, c] of [...t.calls, { ...t.calls[0], arrive: t.period * 60 }].entries()) {
    until(g, c.arrive + 5)
    assert.equal(r.last?.site, c.site)
    assert.ok(Math.abs(r.last!.arrived - c.arrive) < 2)
    assert.equal(r.stops, i)
  }
  assert.equal(g.s.penalty, 0)
})

test('a Riverside shuttle fits a long line both ways and retiming preserves overnight dwells', () => {
  const m = readLayout(readFileSync('yards/riverside.json', 'utf8')),
    task = m.tasks[0]
  task.goals = []
  const u: Unit = { id: 'M1', kind: 'passenger', rail: 'B', x: 5, loaded: false }
  task.stock = [u]
  scheduleAction(m, task, u, 'schedule', 0)
  const t = u.timetable!
  setFirstDeparture(t, 20)
  assert.ok(t.period > 6)
  const g = shift(m)
  assert.equal(serviceWarning(g.net, u), '')
  until(g, t.period * 60 + 6)
  assert.equal(run(g).last!.site, t.calls[0].site)
  assert.ok(Math.abs(run(g).last!.arrived - t.period * 60) < 3)
  assert.equal(g.s.penalty, 0)
  setFirstDeparture(t, day - 15)
  t.calls[1].arrive = day - 5
  t.calls[1].depart = 12
  const first = { ...t.calls[0] }
  scheduleAction(m, task, u, 'fitTimes', 0)
  assert.deepEqual(t.calls[0], first)
  assert.ok(t.calls[1].arrive > 150 && t.calls[1].arrive < 360)
  assert.equal(t.calls[1].depart - t.calls[1].arrive, 17)
  assert.equal(timetableIssue(m, t), '')
  assert.equal(serviceWarning(g.net, u), '')
})

test('appending leaves previous calls intact and a failed fit keeps the entered times', () => {
  const m = layout(),
    task = m.tasks[0],
    u = at(m, 'M1')
  const t = u.timetable!
  const old = structuredClone(t.calls)
  scheduleAction(m, task, u, 'appendCall', 0)
  assert.deepEqual(t.calls.slice(0, -1), old)
  const edited = structuredClone(t)
  get(m.curves!, 'L1').shunting = true
  assert.throws(() => scheduleAction(m, task, u, 'fitTimes', 0), /connected platform/)
  assert.deepEqual(t, edited)
})
