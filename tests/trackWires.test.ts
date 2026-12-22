import { test } from 'node:test'
import assert from 'node:assert/strict'
import { align } from '../src/yard/align'
import { addThrough, drawStraight, endBranch, moveBlock, removeBlock } from '../src/yard/blocks'
import { drawDiagonal, rowsOn } from '../src/yard/diagonal'
import { copyStation, groupYard, stationFile } from '../src/yard/district'
import { diagram } from '../src/yard/drawing'
import { output, readLayout, saveId } from '../src/yard/files'
import { combineTurnout, splitTurnout } from '../src/yard/ladder'
import { blank, diagonalSections, get, local, plan, problems, size, wired, type Layout } from '../src/yard/layout'
import { wirePlan } from '../src/yard/overhead'
import { Shift } from '../src/yard/shift'
import { trackWireControls } from '../src/yard/switchPanel'
import { setTrackWire, trackSections } from '../src/yard/trackWires'

function station(heading = 0, side = 1) {
  const m = blank()
  for (const [i, y] of [0, 18, 9, 27].entries())
    if (i !== 2) m.tracks.push({ id: 'T' + (i + 1), y: y * side, start: -135, end: 144, wired: i < 2, heading })
  const at = (x: number, y: number) => plan(m.tracks[0], x, y * side)
  drawDiagonal(m, at(-90, 0), at(45, 27))
  drawStraight(m, at(-45, 9), at(144, 9))
  get(m.tracks, 'T3').wired = true
  m.tasks[0].stock.push({ id: 'V', kind: 'electric', loaded: false, rail: 'T1', x: -120 })
  return m
}
const roundTrip = (m: Layout) => readLayout(output(m))
const valid = (m: Layout) => assert.deepEqual(problems(roundTrip(m), m.tasks[0]), [])
const state = (m: Layout) => trackSections(m, get(m.tracks, 'T2')).map((s) => s.wired)

test('one switch boundary on a slip feeds the receiving arm and leaves the opposite arm bare', () => {
  for (const heading of [0, 1, 2, 3])
    for (const side of [1, -1]) {
      const m = station(heading, side)
      const t = get(m.tracks, 'T2')
      const d = m.diagonals![0]
      const before = saveId(m, 0)
      setTrackWire(m, t, 0, false)
      const pieces = trackSections(m, t)
      assert.deepEqual(
        pieces.map((s) => s.end),
        [0, 144],
      )
      assert.equal(pieces[0].label, ['Left of P2', 'Above P2', 'Right of P2', 'Below P2'][heading])
      assert.deepEqual(state(m), [false, true])
      assert.equal(wired(m, t.id, -1), false)
      assert.equal(wired(m, t.id, 1), true)
      assert.equal(wired(m, t.id), false)
      assert.notEqual(saveId(m, 0), before)
      assert.match(trackWireControls(m, t, 0), /Mixed/)
      assert.equal(trackSections(m, get(m.tracks, 'T3')).length, 1)
      const arm = rowsOn(m, d)[2].arms
      get(m.tracks, 'T4').wired = true
      assert.deepEqual(
        diagonalSections(m, d).map((s) => s.wired),
        [true, true, false],
      )
      for (const a of arm) assert.equal(wired(m, a.id), a.dir === -1)
      const { spans, supports } = wirePlan(m)
      const contacts = spans.filter((s) => s.rail === t.id).flatMap((s) => [s.a, s.b])
      const xs = contacts.map((p) => local(t, p).x)
      assert.ok(Math.abs(Math.min(...xs)) < 1e-6)
      assert.equal(Math.max(...xs), 144)
      const node = contacts.find((p) => local(t, p).x === 0)!
      assert.ok(spans.some((s) => s.rail === d.id && (s.a === node || s.b === node)))
      assert.equal(supports.filter((s) => s.contacts.includes(node)).length, 1)
      const g = new Shift(m, m.tasks[0])
      g.points('P1')
      g.points('P2')
      assert.equal(g.limit().stop, 'Buffers · T2')
      valid(m)
      setTrackWire(m, t, 'all', true)
      assert.equal(t.wireBreaks, undefined)
      assert.equal(wired(m, t.id), true)
      setTrackWire(m, t, 1, false)
      assert.deepEqual(
        diagonalSections(m, d).map((s) => s.wired),
        [true, false, true],
      )
      for (const a of arm) assert.equal(wired(m, a.id), a.dir === 1)
      valid(m)
    }
})

test('the electric can start and shunt on the powered side and stops before the switch in either direction', () => {
  for (const reversed of [true, false]) {
    const m = station()
    const t = get(m.tracks, 'T2')
    const task = m.tasks[0]
    setTrackWire(m, t, reversed ? 0 : 1, false)
    Object.assign(task.stock[0], { rail: t.id, x: reversed ? 80 : -80 })
    valid(m)
    const g = new Shift(m, task)
    if (reversed) g.reverse()
    const off = g.net.wireEnd(g.net.trace(g.engine, g.s.dir, g.s.points))!
    assert.equal(off.offset, 80)
    assert.equal(off.label, 'T2 · ' + (reversed ? 'Left' : 'Right') + ' of P2')
    assert.equal(g.limit().stop, 'Wire ends · T2')
    assert.ok(Math.abs(g.limit().distance - (80 - size(g.engine) / 2 - 0.2)) < 1e-6)
    assert.equal(g.net.wireEnd(g.net.trace(g.engine, reversed ? 1 : -1, g.s.points)), undefined)
    task.stock[0].x *= -1
    assert.ok(problems(m, task).some((x) => x.includes('Electrify T2')))
    task.stock[0].kind = 'diesel'
    valid(m)
  }
})

test('track wire limits follow a ladder when moving, reversing and copying the station', () => {
  const m = station()
  const t = get(m.tracks, 'T2')
  setTrackWire(m, t, 0, false)
  moveBlock(m, 'X1', 9, true)
  assert.deepEqual(t.wireBreaks, [9])
  align(m, t, 2)
  assert.deepEqual(state(m), [true, false])
  assert.deepEqual(t.wireBreaks, [-9])
  groupYard(m)
  const s = m.stations![0]
  copyStation(m, stationFile(m, s.id), s.id, { x: s.x + 600, y: s.y + 300 })
  const copy = m.tracks.find((r) => r.station !== s.id && r.wireBreaks)!
  assert.deepEqual(copy.wireBreaks, [-609])
  assert.deepEqual(
    trackSections(m, copy).map((s) => s.wired),
    [true, false],
  )
  assert.deepEqual(t.wireBreaks, [-9])
  valid(m)
})

test('cutting and restoring either approach keeps the separate wire settings and never bridges a bare gap', () => {
  for (const id of ['P2', 'P3']) {
    const m = station()
    const t = get(m.tracks, 'T2')
    const p = get(m.switches, id)
    setTrackWire(m, t, 0, false)
    endBranch(m, p, t, true)
    const separate = m.tracks.filter((r) => r.y === t.y).sort((a, b) => a.start - b.start)
    assert.deepEqual(
      separate.map((s) => s.wired),
      [false, true],
    )
    valid(m)
    addThrough(m, p, t, true)
    assert.deepEqual(state(m), [false, true])
    valid(m)
    removeBlock(m, 'X1')
    assert.equal(t.wireBreaks, undefined)
    assert.equal(t.wired, false)
    valid(m)
  }
})

test('a straight can have a wired middle bounded by different switches', () => {
  const m = station()
  const t = get(m.tracks, 'T2')
  drawDiagonal(m, plan(m.tracks[0], 24), plan(t, 114))
  setTrackWire(m, t, 'all', false)
  setTrackWire(m, t, 1, true)
  assert.deepEqual(t.wireBreaks, [0, 114])
  assert.deepEqual(state(m), [false, true, false])
  assert.match(trackSections(m, t)[1].label, /P2 – P/)
  const svg = diagram(m, m.tasks[0], t.id, '', undefined, false, m, false, false, 1)
  assert.match(svg, /data-track-section="1"/)
  assert.match(svg, /M0 18 L114 18" stroke="#177dbe"/)
  valid(m)
  setTrackWire(m, t, 2, true)
  assert.deepEqual(t.wireBreaks, [0])
  moveBlock(m, 'X2', 3, true)
  assert.deepEqual(t.wireBreaks, [0])
  valid(m)
})

test('traditional paired turnouts keep a wire boundary when converted to a ladder and back', () => {
  const m = blank()
  const a = { id: 'A', start: -135, end: 144, y: 0, wired: true }
  const b = { ...a, id: 'B', y: 9 }
  m.tracks.push(a, b)
  const p = { id: 'P1', from: 'A', to: 'B', at: 0, dir: 1 as const, span: 45 }
  m.switches.push(p)
  setTrackWire(m, a, 1, false)
  setTrackWire(m, b, 0, false)
  assert.equal(wired(m, 'P1'), true)
  const id = splitTurnout(m, p)
  const d = get(m.diagonals!, id)
  assert.ok(a.wireBreaks![0] > 0 && b.wireBreaks![0] < 45)
  roundTrip(m)
  combineTurnout(m, d)
  assert.deepEqual(a.wireBreaks, [0])
  assert.deepEqual(b.wireBreaks, [45])
  assert.equal(wired(roundTrip(m), 'P1'), true)
})

test('JSON accepts wire changes at real point centres only', () => {
  const m = station()
  const t = get(m.tracks, 'T2')
  for (const cuts of [null, {}, [], [2], [-135], [0, 0], [6], [0, '1']]) {
    Object.assign(t, { wireBreaks: cuts })
    assert.throws(() => roundTrip(m), /electrification/)
  }
  delete t.wireBreaks
  m.diagonals![0].wireBreaks = [0]
  assert.throws(() => roundTrip(m), /diagonal/)
})
