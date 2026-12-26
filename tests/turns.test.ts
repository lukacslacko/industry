import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { Shift } from '../src/yard/shift'
import { equipment } from '../src/yard/ground'
import { stationDiagram } from '../src/yard/stationDiagram'
import { viewpoints } from '../src/yard/places'
import assert from 'node:assert/strict'
import { align } from '../src/yard/align'
import { drawStraight, moveBlock } from '../src/yard/blocks'
import { copyStation, mainSignal, moveStation, placeStation } from '../src/yard/district'
import { output, readLayout } from '../src/yard/files'
import {
  blank,
  boundary,
  connectCurve,
  designCurve,
  ends,
  geometry,
  heading,
  nextQuarter,
  parkingSections,
  plan,
  pointMark,
  problems,
  project,
  turnSide,
  isTurn,
  wired,
  type Side,
} from '../src/yard/layout'
import { Network } from '../src/yard/network'
import { wirePlan } from '../src/yard/overhead'
import { removal } from '../src/yard/removal'
import { locksOn, lowHeads } from '../src/yard/signalling'
import { stationPlan } from '../src/yard/stationPlan'
import { trimEnd } from '../src/yard/trackEnds'
import { setTrackWire, trackSections } from '../src/yard/trackWires'

const sides = [-1, 1] as const
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b)
function yard(h = 0, dir: Side = 1) {
  const m = blank()
  placeStation(m, { x: 0, y: 0 }, h)
  const t = m.tracks[0]
  for (const end of sides) mainSignal(m, t, end)
  const u = { id: 'D1', kind: 'diesel' as const, rail: t.id, x: -dir * 54, loaded: false }
  m.tasks[0].stock.push(u)
  return { m, t, u }
}

test('a quarter turn off the middle leaves the straight and both exits intact, with one live lever', () => {
  for (const h of [0, 1, 2, 3])
    for (const dir of sides)
      for (const side of sides) {
        const { m, t, u } = yard(h, dir)
        const original = structuredClone([t, m.signals])
        const dest = plan(t, dir * 75, t.y + side * 75)
        const id = connectCurve(m, t, dir, dest, 90, true, true, 0)
        const p = m.switches[0]
        assert.ok(isTurn(p))
        assert.deepEqual([t, m.signals], original)
        assert.equal(m.tracks.length, 2)
        assert.equal(m.diagonals?.length ?? 0, 0)
        assert.equal(m.curves?.length ?? 0, 0)
        assert.equal(turnSide(m, p), side)
        const saved = readLayout(output(m))
        assert.deepEqual(problems(saved, saved.tasks[0]), [])
        const net = new Network(saved)
        const s = geometry(saved, p)
        assert.equal(s.reason, '')
        near(s.length, (75 * Math.PI) / 2)
        assert.deepEqual(
          net.levers.map((q) => q.id),
          [id],
        )
        const out = saved.tracks[1]
        assert.equal(heading(out), (4 + h + side * dir) % 4)
        for (const [i, e] of ends(saved, p).entries()) {
          const a = project(saved, { rail: e.rail.id, x: e.x })
          const b = project(saved, { rail: id, x: i * s.length })
          near(a.x, b.x)
          near(a.y, b.y)
          near(Math.cos(a.yaw - b.yaw), 1)
        }
        const straight = net.trace(u, dir, [])
        const branch = net.trace(u, dir, [id])
        assert.equal(straight.stop, 'Buffers · ' + t.id)
        assert.equal(branch.stop, 'Buffers · ' + out.id)
        assert.equal(net.divergence(branch)?.rail, id)
        assert.equal(net.divergence(straight), undefined)
        const d = dir * (54 + s.length + 30)
        const arrived = net.offset(u, d, [id])
        assert.equal(arrived.rail, out.id)
        near(net.offset(arrived, -d, [id]).x, u.x)
        const wrong = net.trace(arrived, -dir as Side, [])
        assert.equal(wrong.stop, id)
        assert.equal(wrong.axleStop, true)
        const marker = pointMark(saved, p)
        near(locksOn(net, branch, Infinity)[0].until, 54 + marker.curved)
        near(locksOn(net, straight, Infinity)[0].until, 54 + marker.straight)
        assert.ok(net.occupied(p, [{ ...u, x: dir * 5 }]))
        assert.ok(!net.occupied(p, [{ ...u, x: dir * 52 }]))
        const desk = stationPlan(saved, net)
        assert.equal(desk.tiles.length, 1)
        assert.equal(desk.tiles[0].id, id)
        assert.ok(desk.links.some((l) => l.id === id))
      }
})

test('quarter switches can meet either end of a reversed track, move the toe, follow the wire and use local controls', () => {
  for (const dir of sides)
    for (const side of sides) {
      const { m, t } = yard(1, dir)
      const dest = plan(t, dir * 60, side * 60)
      const proto = designCurve(m, t, dir, dest, 72, true, true, 0).to
      const out = {
        ...proto,
        heading: (heading(proto) + 2) % 4,
        start: -proto.end,
        end: -proto.start,
        y: -proto.y,
      }
      m.tracks.push(out)
      for (const end of sides) mainSignal(m, out, end)
      connectCurve(m, t, dir, dest, 0, true, true, 0)
      const p = m.switches[0]
      assert.equal(m.tracks.length, 2)
      assert.equal(m.signals!.length, 3)
      assert.equal(p.turnEnd, dir)
      p.remote = false
      t.through = true
      out.wired = true
      assert.equal(trackSections(m, t).length, 2)
      setTrackWire(m, t, dir === 1 ? 0 : 1, true)
      assert.equal(wired(m, p.id), true)
      assert.ok(wirePlan(m).spans.filter((s) => s.rail === p.id).length > 3)
      assert.ok(lowHeads(m).some((q) => q.rail === out.id))
      const end = boundary(out, -dir as Side)
      moveBlock(m, p.id, 3 * dir, true)
      near(boundary(out, -dir as Side), end)
      near(geometry(m, p).radius, 57)
      assert.ok(m.tracks[0].wireBreaks?.includes(3 * dir))
      align(m, out, heading(proto))
      assert.equal(p.turnEnd, -dir)
      assert.deepEqual(problems(m, m.tasks[0]), [])
      moveStation(m, m.stations![0], { x: 21, y: -42 })
      near(geometry(m, p).radius, 57)
      const restored = readLayout(output(m))
      assert.ok(new Network(restored).localPoints.has(p.id))
      copyStation(restored, restored, 'ST1', { x: 480, y: 480 })
      assert.deepEqual(problems(restored, restored.tasks[0]), [])
    }
})

test('bare turn tips can extend, continue to 180 degrees or be removed without orphaning a support', () => {
  for (const dir of sides)
    for (const side of sides) {
      const { m, t } = yard(2, dir)
      const id = connectCurve(m, t, dir, plan(t, dir * 63, side * 63), 0, true, true, 0)
      const tip = nextQuarter(m, m.switches[0])!
      assert.ok(tip)
      const cleaned = removal(m, id).map
      assert.equal(cleaned.tracks.length, 1)
      assert.deepEqual(cleaned.signals, m.signals)
      assert.deepEqual(problems(cleaned, cleaned.tasks[0]), [])
      const run = structuredClone(m)
      const exit = run.tracks[1]
      drawStraight(run, plan(exit, exit.start), plan(exit, exit.start + dir * 120), exit.station, exit)
      assert.equal(run.tracks.length, 2)
      assert.deepEqual(problems(run, run.tasks[0]), [])
      const bare = removal(run, exit.id).map
      assert.deepEqual(bare.switches, run.switches)
      assert.ok(nextQuarter(bare, bare.switches[0]))
      assert.deepEqual(problems(bare, bare.tasks[0]), [])
      const separate = removal(run, id).map
      assert.deepEqual(separate.tracks, run.tracks)
      assert.deepEqual(separate.switches, [])
      const noHost = removal(run, t.id).map
      assert.deepEqual(noHost.tracks, [exit])
      assert.deepEqual(noHost.switches, [])
      connectCurve(m, tip.track, tip.dir, tip.end, 60, true, true)
      assert.deepEqual(problems(m, m.tasks[0]), [])
      const open = readLayout(output(m))
      assert.equal(new Network(open).levers.length, 1)
      assert.equal(heading(open.tracks[2]), 0)
    }
})

test('extending through a bend adds a lever and trimming back to it restores a fixed curve', () => {
  for (const dir of sides) {
    const { m, t } = yard(0, dir)
    const x = boundary(t, dir)
    connectCurve(m, t, dir, plan(t, x + dir * 60, 60), 90, true, true)
    drawStraight(m, plan(t, x), plan(t, x + dir * 90), t.station, t)
    assert.equal(m.switches.length, 1)
    assert.equal(m.curves?.length, 0)
    assert.deepEqual(problems(m, m.tasks[0]), [])
    trimEnd(m, t, dir, x)
    assert.equal(m.switches.length, 0)
    assert.equal(m.curves?.length, 1)
    assert.deepEqual(problems(m, m.tasks[0]), [])
  }
})

test('a turn protects its full radius-dependent clearance and checks obstacles on the arc', () => {
  const { m, t } = yard()
  const id = connectCurve(m, t, 1, { x: 180, y: 180 }, 0, true, true, 0)
  const mark = pointMark(m, m.switches[0])
  assert.ok(mark.straight > 40)
  near(parkingSections(m, t)[1][0], mark.straight)
  assert.deepEqual(problems(m, m.tasks[0]), [])
  m.roads.push({ id: 'R', station: t.station, x: 127, x2: 127, y: 30, y2: 90 })
  assert.ok(problems(m, m.tasks[0]).some((s) => s.includes('R crosses ' + id)))
  m.switches[0].turnEnd = 1
  assert.throws(() => readLayout(output(m)), /90° branch/)
})

test('driving the new turnout uses one local or remote lever and enforces the rulebook speed through the curve', () => {
  const rules = readFileSync('design/rules.md', 'utf8')
  assert.match(rules, /A 90° switch has one lever\..*30 km\/h/)
  assert.match(rules, /Short red strokes.*3 m grid/)
  for (const dir of sides) {
    const { m, t, u } = yard(1, dir)
    m.signals = []
    const id = connectCurve(m, t, dir, plan(t, dir * 60, 60), 132, true, true, 0)
    const branch = m.tracks[1]
    m.switches[0].remote = dir === 1
    const g = new Shift(m, m.tasks[0])
    if (dir < 0) g.reverse()
    assert.equal(g.speedLimit(), undefined)
    assert.equal(equipment(g).filter((p) => p.kind === 'point' && p.id === id).length, 1)
    const preview = viewpoints(m, m.tasks[0], { x: 0, y: 0 }, t.station, '', '', [])
    assert.equal(preview.filter((q) => q.name.startsWith('90° switch · ' + id)).length, 1)
    if (dir < 0) assert.match(g.points(id), /Local only/)
    assert.match(g.points(id, dir === 1 ? 'remote' : 'local'), /Diverging/)
    assert.equal(g.speedLimit()?.kmh, 30)
    const desk = stationDiagram(g, m, false)
    assert.match(desk.html, /data-piece="P1" data-symbol="-"/)
    assert.doesNotMatch(desk.html, /Infinity|NaN|undefined|data-switch-hints/)
    const limit = Math.abs(u.x) + geometry(m, m.switches[0]).length
    g.throttle(5)
    let inTurn = 0
    for (let n = 0; n < 6000 && Math.abs(g.s.travel) < limit + 25; n++) {
      g.tick()
      if (g.engine.rail === id) {
        assert.ok(Math.abs(g.s.v) * 3.6 <= 30 + 1e-6)
        if (!inTurn) {
          assert.match(g.points(id, 'local'), /axles/)
          const saved = new Shift(m, m.tasks[0], JSON.stringify(g.s))
          assert.equal(saved.engine.rail, id)
          assert.equal(saved.speedLimit()?.kmh, 30)
        }
        inTurn++
      }
    }
    assert.ok(inTurn > 100)
    assert.equal(g.engine.rail, branch.id)
    assert.equal(g.speedLimit(), undefined)
    assert.equal(g.s.penalty, 0)
  }
})
