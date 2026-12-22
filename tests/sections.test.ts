import { test } from 'node:test'
import assert from 'node:assert/strict'
import { align } from '../src/yard/align'
import { drawDiagonal, rowsOn, setSection, cutDiagonal } from '../src/yard/diagonal'
import { drawStraight, moveBlock } from '../src/yard/blocks'
import { copyStation, groupYard, stationFile } from '../src/yard/district'
import { diagram } from '../src/yard/drawing'
import { output, readLayout, saveId } from '../src/yard/files'
import {
  blank,
  diagonalSections,
  get,
  plan,
  problems,
  size,
  wired,
  type Layout,
  type Side,
} from '../src/yard/layout'
import { Shift } from '../src/yard/shift'
import { lowHeads } from '../src/yard/signalling'

function ladder(side: Side = 1, heading = 0, n = 4) {
  const m = blank()
  for (let i = 0; i < n; i++)
    m.tracks.push({ id: 'T' + (i + 1), y: 9 * i * side, start: -180, end: 396, wired: i < 3, heading })
  drawDiagonal(m, plan(m.tracks[0], 0), plan(m.tracks[n - 1], 45 * (n - 1)))
  m.tasks[0].stock.push({ id: 'V', kind: 'electric', rail: 'T1', x: -110, loaded: false })
  return m
}
const state = (m: Layout, index = 0) => diagonalSections(m, m.diagonals![index]).map((s) => [s.wired, s.through])
const near = (x: number, y: number) => assert.ok(Math.abs(x - y) < 1e-5, x + ' != ' + y)
const valid = (m: Layout) => assert.deepEqual(problems(readLayout(output(m)), m.tasks[0]), [])

test('a ladder has one editable straight per pair of rows and uses the two local tracks for automatic power', () => {
  for (const h of [0, 1, 2, 3])
    for (const side of [-1, 1] as const) {
      const m = ladder(side, h)
      const d = m.diagonals![0]
      assert.deepEqual(state(m), [
        [true, false],
        [true, false],
        [false, false],
      ])
      const key = saveId(m, 0)
      setSection(m, d, 0, { through: true })
      setSection(m, d, 2, { wired: false })
      m.tracks[3].wired = true
      assert.deepEqual(state(m), [
        [true, true],
        [true, false],
        [false, false],
      ])
      assert.notEqual(saveId(m, 0), key)
      const svg = diagram(m, m.tasks[0], d.id)
      assert.equal(svg.match(/data-section="/g)?.length, 3)
      assert.equal(svg.match(/data-piece="P\d+"/g)?.length, 4, 'one lever per junction')
      assert.doesNotMatch(svg, /data-piece="P[35]"/)
      const rows = rowsOn(m, d)
      assert.deepEqual(
        rows.flatMap((j) => j.arms.map((a) => wired(m, a.id))),
        [true, true, true, true, false, false],
      )
      setSection(m, d, 2, { wired: undefined })
      assert.equal(wired(m, d.id), true)
      setSection(m, d, 'all', { through: false, wired: false })
      assert.deepEqual(state(m), [
        [false, false],
        [false, false],
        [false, false],
      ])
      assert.equal(lowHeads(m).length, 0)
      valid(m)
    }
})

test('the electric reaches the last wired siding and stops short of an internal wire end in either direction', () => {
  for (const flip of [false, true]) {
    const m = ladder()
    const d = m.diagonals![0]
    if (flip) {
      for (const t of m.tracks) t.wired = t.id !== 'T1'
      Object.assign(m.tasks[0].stock[0], { rail: 'T4', x: 300 })
    }
    const g = new Shift(m, m.tasks[0])
    if (flip) g.reverse()
    g.points(flip ? 'P6' : 'P1')
    const branch = flip ? 'P2' : 'P4'
    g.points(branch)
    const destination = flip ? 'T2' : 'T3'
    assert.equal(g.limit().stop, 'Buffers · ' + destination)
    g.points(branch)
    g.points(flip ? 'P1' : 'P6')
    const route = g.net.trace(g.engine, g.s.dir, g.s.points)
    const span = route.spans.find((s) => s.rail === d.id)!
    const boundary = rowsOn(m, d)[flip ? 1 : 2].s
    assert.equal(g.limit().stop, 'Wire ends · X1')
    near(g.limit().distance, span.offset + Math.abs(boundary - span.start) - size(g.engine) / 2 - 0.2)
    Object.assign(g.engine, { rail: d.id, x: boundary - g.s.dir * 16 })
    near(g.limit().distance, 16 - size(g.engine) / 2 - 0.2)
    assert.equal(g.net.wireEnd(g.net.trace(g.engine, flip ? 1 : -1, g.s.points)), undefined)
  }
})

test('an automatic low head protects just the selected through section, including from earlier ladder entrances', () => {
  const m = ladder()
  const d = m.diagonals![0]
  setSection(m, d, 1, { through: true })
  m.tasks[0].stock.push({ id: 'W', rail: 'T3', x: 190, kind: 'box', loaded: false })
  valid(m)
  const g = new Shift(m, m.tasks[0])
  assert.ok(g.signalling.heads.every((h) => h.rail !== 'X1'))
  g.points('P1')
  g.points('P2')
  assert.equal(g.indications()[0].reason, 'On sight')
  assert.equal(g.limit().stop, 'Buffers · T2')
  g.points('P2')
  g.points('P4')
  assert.equal(g.limit().stop, 'Shunt H-P1')
  assert.match(g.indications()[0].reason, /W/)
  g.unit('W').rail = 'T4'
  assert.equal(g.indications()[0].clear, true)
  assert.equal(g.indications()[0].track, 'T3')
  assert.equal(g.limit().stop, 'Buffers · T3')
})

test('adding, joining, moving, splitting, reversing and copying ladders keeps section settings with the rows', () => {
  const m = ladder(1, 0, 6)
  m.diagonals = []
  m.switches = []
  const connect = (a: number, b: number) => drawDiagonal(m, plan(m.tracks[a], 45 * a), plan(m.tracks[b], 45 * b))
  connect(3, 5)
  setSection(m, m.diagonals![0], 1, { wired: true, through: true })
  connect(0, 1)
  setSection(m, m.diagonals![1], 0, { wired: false, through: true })
  connect(1, 3)
  const d = m.diagonals![0]
  assert.equal(m.diagonals!.length, 1)
  const expected = [
    [false, true],
    [true, false],
    [false, false],
    [false, false],
    [true, true],
  ]
  assert.deepEqual(state(m), expected)
  moveBlock(m, d.id, 9, true)
  valid(m)
  assert.deepEqual(state(m), expected)
  align(m, m.tracks[0], 2)
  assert.deepEqual(state(m), expected.slice().reverse())
  align(m, m.tracks[0], 0)
  groupYard(m)
  const copy = stationFile(m, 'ST1')
  copyStation(m, copy, 'ST1', { x: 0, y: 360 })
  assert.deepEqual(state(m, 1), expected)
  cutDiagonal(m, d, 2)
  assert.deepEqual(state(m), expected.slice(0, 2))
  assert.deepEqual(state(m, 2), expected.slice(3))
  valid(m)
})

test('a new intermediate row inherits the section it splits and a re-extended end starts fresh', () => {
  const m = ladder()
  const d = m.diagonals![0]
  setSection(m, d, 2, { wired: true, through: true })
  cutDiagonal(m, d, 2)
  drawDiagonal(m, { x: 90, y: 18 }, { x: 135, y: 27 })
  assert.deepEqual(state(m).at(-1), [false, false])
  const next = blank()
  next.tracks.push({ ...m.tracks[0] }, { ...m.tracks[2] })
  drawDiagonal(next, { x: 0, y: 0 }, { x: 90, y: 18 })
  setSection(next, next.diagonals![0], 0, { through: true, wired: true })
  drawStraight(next, { x: -150, y: 9 }, { x: 234, y: 9 })
  assert.deepEqual(state(next), [
    [true, true],
    [true, true],
  ])
  const first = get(next.switches, 'P1')
  assert.equal(wired(next, first.id), true)
  first.wired = false
  setSection(next, next.diagonals![0], 1, { wired: false })
  assert.equal(first.wired, false, 'editing a different piece preserves legacy arm overrides')
  setSection(next, next.diagonals![0], 0, { wired: true })
  assert.equal(first.wired, undefined)
})

test('import rejects unordered, overlapping, out of range and non-boolean diagonal settings', () => {
  const m = ladder()
  for (const record of [
    [{ start: 45, end: 44 }],
    [{ start: -120, end: 20 }],
    [{ start: 0, end: 45, wired: 1 }],
    [{ start: 0, end: 45, through: 'on' }],
    [
      { start: 0, end: 60 },
      { start: 45, end: 90 },
    ],
  ]) {
    Object.assign(m.diagonals![0], { sections: record })
    assert.throws(() => readLayout(output(m)), /Invalid section/)
  }
})
