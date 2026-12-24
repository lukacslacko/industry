import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  blank,
  geometry,
  get,
  problems,
  size,
  lineAt,
  fromPort,
  toPort,
  angle,
  connectCurve,
  nextQuarter,
  rotate,
  type Layout,
  type Port,
  type Side,
} from '../src/yard/layout'
import {
  copyStation,
  mainSignal,
  freeEnds,
  openEnds,
  linkStations,
  reroutes,
  lineChoice,
  alternative,
  placeStation,
  port,
  stationView,
  moveStation,
} from '../src/yard/district'
import { readLayout, output } from '../src/yard/files'
import { drawDiagonal } from '../src/yard/diagonal'
import { addThrough, drawStraight, endBranch } from '../src/yard/blocks'
import { bounds, railFrame } from '../src/yard/drawing'
import { removal } from '../src/yard/removal'
import { Shift } from '../src/yard/shift'
import { Network } from '../src/yard/network'
import { LineTool } from '../src/yard/lineTool'
import { shuntingSignal, signalName } from '../src/yard/signalling'
const near = (a: number, b: number, tolerance = 1e-5) => assert.ok(Math.abs(a - b) < tolerance, a + ' / ' + b)
function pair(x = 390, y = 0, h = 0) {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x, y }, h)
  return m
}
function mark(m: Layout, ends: Port[] = openEnds(m)) {
  for (const p of ends) mainSignal(m, get(m.tracks, p.rail), p.end)
  return freeEnds(m)
}
function ready(m: Layout, rail = 'T1', x = 0, dir: Side = 1) {
  const t = m.tasks[0]
  t.stock.unshift({ id: 'D', kind: 'diesel', rail, x, loaded: false })
  const restored = readLayout(output(m))
  assert.deepEqual(problems(restored, restored.tasks[0]), [])
  const game = new Shift(restored, restored.tasks[0])
  game.s.dir = dir
  game.s.boards = [{ ...game.tail, engine: 'D' }]
  return game
}
const resume = (g: Shift) => new Shift(g.map, g.task, JSON.stringify(g.s))

test('free ends can be paired in either order, with tangents at all four headings, including close return loops', () => {
  for (const [x, y] of [
    [420, 0],
    [360, 189],
    [0, 330],
    [0, 9],
  ])
    for (const h of [0, 1, 2, 3]) {
      if (y === 9 && h % 2) continue
      const m = pair(x, y, h)
      const ends = mark(m)
      for (const first of ends.slice(0, 2))
        for (const last of ends.slice(2)) {
          const { c, reason, length } = lineChoice(m, first, last)
          assert.equal(reason, '')
          assert.deepEqual(lineChoice(m, last, first).c, c)
          const shape = geometry(m, c)
          for (const [i, p] of [fromPort(c), toPort(c)].entries()) {
            const at = shape.at(i * length),
              q = port(m, p)
            near(at.z, q.x)
            near(-at.x, q.y)
            const t = get(m.tracks, p.rail)
            near(Math.cos(at.yaw + angle(t)), (i ? -1 : 1) * p.end)
          }
          for (let d = 0; d < length - 1; d += 3) {
            const a = shape.at(d),
              b = shape.at(d + 1)
            near(Math.hypot(a.x - b.x, a.z - b.z), 1, 0.00002)
            assert.ok(Math.cos(b.yaw - a.yaw) >= Math.cos(1 / 50) - 1e-6)
            const rail = shape.at(d, 0.75)
            near(Math.hypot(rail.x - a.x, rail.z - a.z), 0.75)
          }
        }
    }
})

test('all twelve journeys including a single-track circuit keep forward, signal faces and block occupancy through saves', () => {
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      if (i === j) continue
      const m = pair()
      const ends = openEnds(m)
      mark(m, [ends[i], ends[j]])
      linkStations(m, ends[i], ends[j])
      const [a, b] = m.signals!
      const loop = a.rail === b.rail
      const distance = geometry(m, m.curves![0]).length + 162
      let g = ready(m, a.rail, i > 1 ? 390 : 0, a.end)
      assert.equal(g.limit().stop, 'Signal ' + signalName(a.id, 'Exit'))
      assert.match(g.request(), /Clear to/)
      assert.equal(g.lights().entry, b.id)
      near(g.limit().distance, distance + 81 - (loop ? 1 : 0) - size(g.engine) / 2)
      assert.equal(g.throttle(5), '')
      let entered = false,
        left = false,
        remaining = Infinity
      for (let n = 0; n < 8000 && g.s.travel * a.end < distance; n++) {
        g.tick()
        if (g.s.block) {
          if (!entered) {
            g = resume(g)
            entered = true
          }
          assert.equal(g.clearSignal(a), false)
          const d = g.distanceToClear()
          assert.ok(d > 0 && d <= remaining)
          remaining = d
          if (g.s.travel * a.end < distance - 81 - size(g.engine) / 2) assert.equal(g.lights().entry, b.id)
        } else if (entered && !left) {
          g = resume(g)
          left = true
        }
      }
      assert.ok(entered && left && !g.s.block)
      assert.equal(g.s.penalty, 0)
      assert.equal(g.engine.rail, b.rail)
      near(g.engine.x, j > 1 ? 390 : 0, 1)
      assert.equal(!!g.engine.reversed, a.end === b.end)
      assert.equal(g.limit().stop, loop ? 'Signal ' + signalName(a.id, 'Exit') : 'Buffers · ' + b.rail)
      assert.equal(g.s.authority, undefined)
    }
})

test('a circuit through two reversing connections keeps every wagon in order and needs a new departure each time', () => {
  const m = pair(360, 270, 2)
  const ends = openEnds(m)
  mark(m, [ends[1], ends[3], ends[2], ends[0]])
  linkStations(m, ends[1], ends[3])
  linkStations(m, ends[2], ends[0])
  const [b, d, c, a] = m.signals!
  const gap = (size({ kind: 'box' }) + size({ kind: 'diesel' })) / 2
  m.tasks[0].stock.push({ id: 'W', kind: 'box', rail: 'T1', x: -gap, loaded: false })
  let g = ready(m)
  const lap = g.net.trace(g.engine, 1, g.s.points).loop!.length
  assert.ok(lap > 1000)
  g.throttle(4)
  for (let i = 0; i < 3; i++) {
    assert.equal(g.nextSignal()!.signal.id, i % 2 ? c.id : b.id)
    assert.match(g.request(), /Clear to/)
    const entry = i % 2 ? a : d
    assert.equal(g.lights().entry, entry.id)
    let transit = false
    for (let k = 0; k < 12000; k++) {
      g.tick()
      if (k % 230 === 0) {
        g = resume(g)
        near(g.net.pathDistance(g.unit('W'), g.engine, g.s.points), gap)
      }
      if (g.s.block) transit = true
      else if (transit) break
    }
    assert.ok(transit && !g.s.block)
    assert.equal(g.s.penalty, 0)
    assert.deepEqual(g.train, ['W', 'D'])
    assert.equal(!!g.engine.reversed, i % 2 === 0)
  }
  assert.ok(g.s.travel > lap)
})

test('a diagonal can join parallel tracks already connected by a half turn without disturbing the arcs', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  const a = m.tracks[0]
  a.start = -720
  connectCurve(m, a, 1, { x: 141, y: 60 }, 0, true)
  const tip = nextQuarter(m, m.curves![0])!
  connectCurve(m, tip.track, tip.dir, tip.end, 801, true)
  const arcs = () => m.curves!.map((c) => geometry(m, c).at(42))
  const before = arcs()
  drawDiagonal(m, { x: -669, y: 0 }, { x: -69, y: 120 }, a.station)
  assert.deepEqual(arcs(), before)
  const g = ready(m, 'T1', -698)
  assert.deepEqual(
    g.net.trace(g.engine, 1, []).spans.map((s) => s.rail),
    ['T1', 'C1', 'T2', 'C2', 'T3'],
  )
  const across = g.net.trace(g.engine, 1, ['P1', 'P2'])
  assert.deepEqual(
    across.spans.map((s) => s.rail),
    ['T1', 'P1', 'X1', 'P2', 'T3', 'C2', 'T2', 'C1', 'T1'],
  )
  assert.equal(across.spans.at(-1)!.dir, -1)
})

test('a third end around a right angle gains working boundary signals, even with no exit straight', () => {
  for (const outbound of [true, false]) {
    const m = pair(99, 270, 1)
    drawDiagonal(m, { x: -36, y: 0 }, { x: 9, y: 9 }, 'ST1')
    drawStraight(m, { x: 15, y: 9 }, { x: 45, y: 9 }, 'ST1', m.tracks[2])
    connectCurve(m, m.tracks[2], 1, { x: 99, y: 63 }, 0, true, true)
    const free = openEnds(m)
    assert.equal(free.length, 5)
    const end = free.find((s) => s.rail === 'T4')!
    assert.deepEqual(m.signals ?? [], [])
    mark(m, [end, { rail: 'T2', end: -1 }])
    linkStations(m, end, { rail: 'T2', end: -1 })
    assert.equal(m.signals!.length, 2)
    assert.equal(openEnds(m).length, 3)
    const g = outbound ? ready(m, 'T1', -60) : ready(m, 'T2', 240, -1)
    if (!outbound) {
      assert.match(g.request(), /Clear to/)
      assert.equal(g.lights().entry, undefined)
      assert.match(g.indications()[0].reason, /P1/)
    }
    g.points('P1')
    if (outbound) assert.match(g.request(), /Clear to/)
    assert.equal(g.lights().entry, outbound ? 'S2' : 'S1')
    g.throttle(2)
    let transit = false
    for (let n = 0; n < 8000; n++) {
      g.tick()
      if (g.s.block) {
        if (!transit && outbound) assert.equal(g.engine.rail, 'C1')
        transit = true
        assert.ok(g.distanceToClear() > 0)
      } else if (transit) break
    }
    assert.ok(transit && !g.s.block)
    if (!outbound) assert.equal(g.engine.rail, 'C1')
    assert.equal(g.s.penalty, 0)
  }
})

test('receiving track, subdivision and opposite approach use the local direction on arrival', () => {
  const m = pair(420, 0, 2)
  mark(m, [
    { rail: 'T1', end: 1 },
    { rail: 'T2', end: 1 },
  ])
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: 1 })
  const [, b] = m.signals!
  shuntingSignal(m, { rail: 'T2', x: -420 }, -1)
  m.tasks[0].stock.push({ id: 'B', kind: 'box', rail: 'T2', x: -450, loaded: false })
  const g = ready(m)
  g.request()
  const entry = g.indications().find((a) => a.kind === 'Entry')!
  assert.equal(entry.id, b.id)
  assert.equal(entry.end, 'H1')
  assert.equal(entry.clear, true)
  near(entry.available, 80)
  assert.equal(g.limit().stop, 'Shunt H1')
  g.unit('B').x = -390
  assert.equal(g.lights().entry, undefined)
  assert.equal(g.limit().stop, 'Entry ' + signalName(b.id, 'Entry'))
})

test('a line avoids intervening yards, holds its alignment after a save, and its loop fits the plan', () => {
  const m = pair(750)
  placeStation(m, { x: 375, y: 0 })
  mark(m, [
    { rail: 'T1', end: 1 },
    { rail: 'T2', end: -1 },
  ])
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: -1 })
  assert.ok(m.curves![0].alignment)
  const other = alternative(m, m.curves![0])
  assert.ok(other?.alignment)
  assert.notDeepEqual(other.alignment, m.curves![0].alignment)
  const g = ready(m)
  assert.deepEqual(g.map.curves, m.curves)
  const loop = blank()
  placeStation(loop, { x: 0, y: 0 })
  mark(loop, [
    { rail: 'T1', end: -1 },
    { rail: 'T1', end: 1 },
  ])
  linkStations(loop, { rail: 'T1', end: -1 }, { rail: 'T1', end: 1 })
  const view = bounds(loop),
    [x, y, w, h] = railFrame(loop).split(' ').map(Number)
  const shape = geometry(loop, loop.curves![0])
  for (let d = 0; d < shape.length; d++) {
    const p = shape.at(d)
    assert.ok(p.z >= x && p.z <= x + w && -p.x >= y && -p.x <= y + h)
    assert.ok(Math.abs(p.z - view.x) < view.w / 2 && Math.abs(-p.x - view.y) < view.h / 2)
  }
  assert.equal(stationView(loop, 'ST1').curves!.length, 0)
  copyStation(loop, loop, 'ST1', { x: 360, y: 360 })
  assert.equal(loop.curves!.length, 1)
  moveStation(loop, loop.stations![0], { x: -90, y: 15 })
  assert.equal(geometry(loop, loop.curves![0]).length, shape.length)
  assert.equal(removal(loop, 'S2').map.curves!.length, 0)
  assert.equal(removal(loop, 'ST1').map.curves!.length, 0)
})

test('a third line bends around the first two without moving them and survives a save', () => {
  const m = pair(600)
  placeStation(m, { x: 300, y: 300 })
  const [a, b, c, d, e, f] = mark(m)
  linkStations(m, a, c)
  linkStations(m, d, e)
  const original = structuredClone(m.curves)
  const last = lineChoice(m, f, b)
  assert.equal(last.reason, '')
  assert.deepEqual(lineChoice(m, b, f), last)
  linkStations(m, f, b)
  assert.deepEqual(m.curves!.slice(0, 2), original)
  const line = m.curves!.at(-1)!
  assert.ok(line.alignment && 'via' in line.alignment && line.alignment.via!.length)
  const g = ready(m)
  const lap = g.net.trace(g.engine, 1, g.s.points).loop!.length
  const length = m.curves!.reduce((sum, c) => sum + geometry(m, c).length, 3 * 162)
  near(lap, length)
  const sh = geometry(g.map, get(g.map.curves!, line.id))
  for (let i = 0; i < sh.length - 1; i++) {
    const a = sh.at(i),
      b = sh.at(i + 1)
    near(Math.hypot(a.x - b.x, a.z - b.z), 1, 0.00002)
    assert.ok(Math.cos(b.yaw - a.yaw) >= Math.cos(1 / 50) - 1e-6)
  }
  near(sh.length, last.length)
  for (const via of [
    [null],
    [{ x: 0, y: 0, turn: 0 }],
    [{ x: 999999, y: 0, turn: 1 }],
    Array(13).fill({ x: 1, y: 2, turn: 1 }),
  ]) {
    const broken = structuredClone(m)
    Object.assign(broken.curves!.at(-1)!.alignment!, { via })
    assert.throws(() => readLayout(output(broken)), /Invalid curve/)
  }
})

test('a blocked circuit can offer a single line change without editing the original map', () => {
  const m = pair(600)
  placeStation(m, { x: 900, y: 0 })
  const [a, b, c, d, e, f] = mark(m)
  linkStations(m, b, e)
  linkStations(m, f, c)
  const first = m.curves![0]
  first.wired = false
  const initial = output(m)
  const choice = lineChoice(m, a, d)
  assert.ok(choice.reason)
  const proposal = [...reroutes(m, a, d, undefined, choice.reason)].find((p) => !!p)!
  assert.equal(output(m), initial)
  assert.equal(proposal.link.id, 'L3')
  assert.equal(proposal.moved.id, first.id)
  assert.equal(proposal.moved.wired, false)
  assert.deepEqual(fromPort(proposal.moved), fromPort(first))
  assert.deepEqual(toPort(proposal.moved), toPort(first))
  assert.notDeepEqual(proposal.moved.alignment, first.alignment)
  assert.deepEqual(proposal.map.curves![1], m.curves![1])
  assert.equal(proposal.map.signals!.length, 6)
  assert.deepEqual(proposal.map.signals, m.signals)
  const g = ready(proposal.map)
  assert.ok(g.net.trace(g.engine, 1, g.s.points).loop)
  assert.equal(output(m), initial)
})

test('network markers select each free track by its handle or its real end, even on a compact plan', () => {
  for (const h of [0, 1, 2, 3]) {
    const m = blank()
    const id = placeStation(m, { x: 0, y: 0 }, h)
    for (let i = 1; i < 5; i++) {
      const length = i % 2 ? -81 : 81
      drawStraight(m, rotate(h, -length, 9 * i), rotate(h, length, 9 * i), id)
    }
    assert.deepEqual(new LineTool(m, '').ends, [])
    mark(m)
    const tool = new LineTool(m, '')
    for (const metres of [0.2, 1.3, 4, 50, 1]) {
      const controls = [
        ...tool.handles(metres).matchAll(/translate\((\S+) ([^\)]+)\) scale\(\S+?\)" data-piece="([^"]+)"/g),
      ]
      assert.equal(controls.length, 10)
      const points: { x: number; y: number }[] = []
      for (const [, x, y, end] of controls) {
        const q = { x: +x, y: +y }
        assert.ok(points.every((p) => Math.hypot(p.x - q.x, p.y - q.y) > 22 * metres))
        points.push(q)
        const selected = tool.nearest(q, metres)!
        assert.equal(selected.id, end)
        assert.equal(tool.nearest(port(m, selected), metres)?.id, end)
      }
    }
  }
})

test('changing a line end previews the real alignment and keeps its ID, signals and wiring', () => {
  const m = pair()
  drawStraight(m, { x: -81, y: -9 }, { x: 81, y: -9 }, 'ST1')
  mark(m, [
    { rail: 'T1', end: 1 },
    { rail: 'T2', end: 1 },
  ])
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: 1 })
  const [a, c] = m.signals!
  mark(m, [
    { rail: 'T2', end: -1 },
    { rail: 'T3', end: 1 },
  ])
  const b = freeEnds(m).find((s) => s.rail === 'T2')!
  const old = m.curves![0]
  old.id = 'West'
  old.wired = false
  const original = output(m)
  const tool = new LineTool(m, c.id, old)
  const target = tool.ends.find((p) => p.rail === 'T3' && p.end === 1)!
  assert.equal(tool.first, c)
  assert.ok(!tool.ends.includes(a))
  assert.equal(tool.choice(target).reason, '')
  assert.equal(output(m), original)
  assert.throws(() => linkStations(m, c, a, old), /free track end/)
  assert.equal(output(m), original)
  assert.equal(linkStations(m, c, target, old), 'West')
  const updated = lineAt(m, target)!
  assert.deepEqual(updated, { ...tool.choice(target).c, id: 'West', wired: false })
  assert.equal(lineAt(m, a), undefined)
  assert.ok(freeEnds(m).includes(a))
  assert.equal(m.signals!.length, 4)
  assert.equal(m.curves!.length, 1)
  linkStations(m, target, b, updated)
  assert.equal(lineAt(m, c), undefined)
  assert.deepEqual(m.curves![0], { id: 'West', from: 'T3', to: 'T2', line: true, wired: false })
  assert.equal(ready(m, 'T3').nextSignal()!.line!.id, 'West')
})

test('reversing track numbering at a junction preserves an attached remote station and both physical ends', () => {
  const m = pair(420, 0, 2)
  mark(m, [
    { rail: 'T1', end: 1 },
    { rail: 'T2', end: 1 },
  ])
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: 1 })
  const [a, b] = m.signals!
  const line = m.curves![0],
    to = port(m, b),
    from = port(m, a)
  const remote = structuredClone(m.tracks[1])
  drawStraight(m, { x: 100, y: 9 }, { x: -90, y: 9 }, 'ST1')
  drawDiagonal(m, { x: 45, y: 9 }, { x: 0, y: 0 }, 'ST1')
  assert.deepEqual(m.tracks[1], remote)
  assert.deepEqual(port(m, b), to)
  assert.deepEqual(port(m, a), from)
  assert.equal(lineAt(m, a), line)
  assert.equal(lineAt(m, b), line)
  assert.equal(openEnds(m).length, 4)
  const g = ready(m, 'T2', -420)
  const trip = g.net.offset(g.engine, 420, g.s.points)
  assert.equal(trip.rail, 'T1')
  near(trip.x, 0)
})

test('cut and reunite a straight with both ends on one return line', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  mark(m, [
    { rail: 'T1', end: -1 },
    { rail: 'T1', end: 1 },
  ])
  linkStations(m, { rail: 'T1', end: -1 }, { rail: 'T1', end: 1 })
  const [a, b] = m.signals!
  drawStraight(m, { x: 0, y: -9 }, { x: 114, y: -9 }, 'ST1')
  drawDiagonal(m, { x: -24, y: 0 }, { x: 21, y: -9 }, 'ST1')
  const t = m.tracks[0],
    p = m.switches[0]
  endBranch(m, p, t, true)
  assert.notEqual(a.rail, b.rail)
  for (const s of [a, b]) assert.equal(lineAt(m, s)?.id, 'L1')
  addThrough(m, p, t, true)
  assert.equal(a.rail, b.rail)
  assert.equal(new Network(m).trace({ rail: 'T1', x: 0 }, 1, []).distance, Infinity)
  ready(m, 'T1', 48)
})

test('removing a bend returns the boundary to its track and refits the same line when possible', () => {
  for (const dir of [-1, 1] as const)
    for (const linked of [true, false]) {
      const m = blank()
      placeStation(m, { x: 0, y: 0 })
      mainSignal(m, m.tracks[0], dir)
      const signal = m.signals![0]
      connectCurve(m, m.tracks[0], dir, { x: 141 * dir, y: 60 }, 0, true)
      assert.equal(signal.rail, 'T2')
      if (linked) {
        placeStation(m, { x: 141 * dir, y: 450 }, 1)
        mainSignal(m, m.tracks[2], -1)
        linkStations(m, signal, { rail: 'T3', end: -1 })
      }
      const { map, affected } = removal(m, 'C1')
      assert.deepEqual(affected, [])
      assert.deepEqual(get(map.signals!, signal.id), { id: signal.id, rail: 'T1', end: dir })
      assert.ok(!map.tracks.some((t) => t.id === 'T2'))
      const g = ready(map, 'T1', 0, dir)
      assert.equal(g.nextSignal()!.signal.id, signal.id)
      assert.equal(g.nextSignal()!.line?.id, linked ? 'L1' : undefined)
      if (linked) {
        assert.match(g.request(), /Clear to/)
        assert.ok(g.lights().entry)
      }
      assert.equal(signal.rail, 'T2')
      readLayout(output(removal(m, 'T1').map))
    }
})

test('removing a reversed exit straight leaves the correct bend tip and signal', () => {
  const m = blank()
  const station = placeStation(m, { x: 0, y: 0 })
  drawStraight(m, { x: 240, y: 18 }, { x: 168, y: 18 }, station)
  const signal = mainSignal(m, m.tracks[1], -1)
  connectCurve(m, m.tracks[0], 1, { x: 168, y: 18 }, 0)
  const { map, affected } = removal(m, 'T2')
  assert.deepEqual(affected, [])
  assert.deepEqual(port(map, get(map.signals!, signal)), { x: 168, y: 18 })
  assert.equal(map.tracks[1].start, map.tracks[1].end)
  ready(structuredClone(map))
  const shortened = removal(map, 'C1')
  assert.deepEqual(get(shortened.map.signals!, signal), { id: signal, rail: 'T1', end: 1 })
  ready(shortened.map)
})

test('cutting a ladder previews the affected branch line and removes no unrelated signals', () => {
  const m = blank()
  const base = placeStation(m, { x: 0, y: 0 })
  drawDiagonal(m, { x: -45, y: 0 }, { x: 0, y: 9 }, base)
  const departure = mainSignal(m, m.tracks[1], 1)
  drawStraight(m, { x: -81, y: 9 }, { x: 81, y: 9 }, base)
  drawDiagonal(m, { x: 0, y: 9 }, { x: 45, y: 18 }, base)
  const branch = openEnds(m).find((s) => s.rail === 'T3')!
  placeStation(m, { x: 450, y: 18 })
  mark(m, [branch, { rail: 'T4', end: -1 }])
  const line = linkStations(m, branch, { rail: 'T4', end: -1 })
  const east = m.signals!.find((s) => s.rail === 'T4')!
  const linked = m.signals!.find((s) => s.rail === 'T3')!
  for (const section of [1, undefined]) {
    const { map, affected } = removal(m, 'X1', section)
    assert.ok(affected.some((s) => s.includes(line) && s.includes(linked.id)))
    assert.equal(map.diagonals?.length, section === 1 ? 1 : 0)
    assert.equal(map.curves?.length, 0)
    assert.deepEqual(get(map.signals!, east.id), east)
    assert.ok(map.signals?.some((s) => s.id === departure))
    ready(map, 'T1', 60)
  }
  assert.ok(lineAt(m, linked))
})

test('one end cannot be used twice, malformed endpoints and invalid alignments fail import', () => {
  const m = pair(),
    [a, b, c, d] = mark(m)
  linkStations(m, b, d)
  assert.throws(() => linkStations(m, b, c), /one line/)
  assert.throws(() => mainSignal(m, m.tracks[0], b.end), /free end/)
  const original = m.curves![0]
  for (const edit of [
    { toEnd: 0 },
    { fromEnd: 2 },
    { from: a.rail, to: a.rail, fromEnd: 1, toEnd: 1 },
    { alignment: { radius: -5, first: 1, last: 1 } },
    { alignment: null },
    { line: false },
  ]) {
    assert.throws(
      () => readLayout(output({ ...m, curves: [{ ...original, ...edit }] } as Layout)),
      /Invalid curve/,
    )
  }
})

test('contact after a reversing connection keeps the parked cut, tail fittings and hopper load together', () => {
  for (const dir of [-1, 1] as const) {
    const m = pair(420, 0, 2)
    const [a, b, c, d] = mark(m)
    linkStations(m, dir === 1 ? b : a, dir === 1 ? d : c)
    const gap = (size({ kind: 'box' }) + size({ kind: 'diesel' })) / 2
    const head = -420 - dir * gap
    m.tasks[0].stock.push(
      { id: 'B', kind: 'box', rail: 'T2', x: head, loaded: false },
      { id: 'H', kind: 'hopper', rail: 'T2', x: head - dir * size({ kind: 'hopper' }), loaded: false },
    )
    const g = ready(m)
    // After arrival, approach the secured wagons on the opposite heading.
    Object.assign(g.engine, { rail: 'T2', x: -420, reversed: true })
    const s = g.s
    s.dir = dir
    s.boards = [{ car: 'H', end: -dir as Side }]
    s.half.H = 0
    assert.equal(g.limit().contact, 'B')
    assert.match(g.join(), /Coupled B/)
    assert.deepEqual(g.train, dir === 1 ? ['D', 'B', 'H'] : ['H', 'B', 'D'])
    assert.equal(s.half.H, 1)
    assert.equal(s.boards[0].end, dir)
    assert.ok(g.train.every((id) => g.unit(id).reversed))
    near(g.net.pathDistance(g.engine, g.unit('B'), s.points), dir * gap)
    assert.deepEqual(resume(g).train, g.train)
  }
})

test('reversing mid-line changes the receiving signal and counts back to the original boundary', () => {
  const m = pair(),
    [a, b, c, d] = openEnds(m)
  for (const [from, to] of [
    [b, d],
    [c, a],
  ]) {
    const map = structuredClone(m)
    mark(map, [from, to])
    linkStations(map, from, to)
    const [first, last] = map.signals!
    const g = ready(map, first.rail, first.rail === 'T1' ? 0 : 390, first.end)
    g.request()
    g.throttle(2)
    for (let i = 0; i < 5000 && g.engine.rail !== 'L1'; i++) g.tick()
    g.brake()
    for (let i = 0; i < 3000 && !g.stopped; i++) g.tick()
    assert.equal(g.lights().entry, last.id)
    assert.equal(g.reverse(), '')
    const h = resume(g)
    assert.equal(h.lights().entry, first.id)
    near(h.distanceToClear(), Math.abs(h.s.travel) - 81 + size(h.engine) / 2)
    h.throttle(2)
    for (let i = 0; i < 3000 && h.s.block; i++) h.tick()
    assert.equal(h.engine.rail, first.rail)
    assert.equal(h.engine.reversed, undefined)
    assert.equal(h.s.block, undefined)
    assert.equal(h.s.penalty, 0)
  }
})
