import { test } from 'node:test'
import assert from 'node:assert/strict'
import { diagonalStart, drawDiagonal } from '../src/yard/diagonal'
import { placeStation } from '../src/yard/district'
import {
  blank,
  connectCurve,
  plan,
  problems,
  railLimits,
  trackGrid,
  type Layout,
  type Rail,
  type Side,
} from '../src/yard/layout'
import { switchHints, switchHintLayer } from '../src/yard/switchHints'

const sides = [-1, 1] as const
function parallel(gap = 6, heading = 0) {
  const m = blank()
  const station = placeStation(m, { x: 0, y: 0 }, heading)
  const t = m.tracks[0]
  const r = { ...t, id: 'T2', heading: (heading + 2) % 4, y: -gap }
  m.tracks.push(r)
  return { m, t, r, station }
}

// Compare the entire mask to actually drawing each stroke, including
// the tool's automatic snap to an existing ladder and buffer fitting.
function compare(m: Layout, t: Rail, above: number, below: number) {
  const saved = structuredClone(m)
  const marks = switchHints(m, t.station)
  const existing = m.tasks.map((task) => new Set(problems(m, task)))
  for (let x = t.start; x <= t.end; x += trackGrid) {
    const a = plan(t, x)
    const start = diagonalStart(m, a, t.station)!
    for (const dir of sides)
      for (const side of sides) {
        const row = start.row
        const occupied =
          row && row.d.slope === 5 * dir * side && ((dir > 0 ? row.d.end : row.d.start) - row.s) * dir > 0
        let refused = !!occupied || start.at !== x
        if (!refused) {
          const gap = side < 0 ? above : below
          const b = plan(t, x + 5 * gap * dir, t.y + side * gap)
          try {
            const trial = structuredClone(m)
            const stroke = drawDiagonal(trial, a, b, t.station)
            refused =
              Math.hypot(stroke.point.x - b.x, stroke.point.y - b.y) > 1e-5 ||
              trial.tasks.some((task, i) =>
                problems(trial, task).some((p) => !existing[i].has(p) && !p.startsWith('Connect ')),
              )
          } catch {
            refused = true
          }
        }
        const marked = marks.some((s) => s.track === t && s.x === x && s.dir === dir && s.side === side)
        assert.equal(marked, refused, [t.id, t.heading, x, dir, side].join(' / '))
      }
  }
  assert.deepEqual(m, saved)
}

test('marks show individual blocked directions across the entire plan, including reverse-drawn rows', () => {
  for (const heading of [0, 1, 2, 3]) {
    const { m, t, r, station } = parallel(6, heading)
    m.tasks[0].stock.push({ id: 'D1', rail: r.id, kind: 'diesel', x: -30, loaded: false })
    const marks = switchHints(m, station)
    assert.deepEqual(
      marks.filter((s) => s.track === t && s.x === 0),
      [{ track: t, x: 0, dir: 1, side: 1 }],
    )
    compare(m, t, 6, 6)
    compare(m, r, 6, 6)
  }
})

test('the first leg respects other tasks, wide rows, sites, signals, roads, fences and gates', () => {
  for (const gap of [6, 9, 12]) {
    const { m, t, r } = parallel(gap)
    m.tasks.push({
      name: 'Other shift',
      stock: [{ id: 'D1', kind: 'diesel', rail: r.id, x: -51, loaded: false }],
      goals: [],
    })
    m.shunts = [{ id: 'H1', rail: t.id, x: 48, facing: 1 }]
    m.sites.push({ id: 'S1', kind: 'platform', rail: t.id, x: -36, side: -1 })
    m.gates = [{ id: 'G1', rail: r.id, x: 36 }]
    m.roads.push({ id: 'R1', station: t.station, x: -3, x2: -3, y: -18, y2: 21 })
    m.fences = [{ id: 'F1', station: t.station, x: 36, y: -4, x2: 45, y2: -4 }]
    compare(m, t, 6, gap)
    compare(m, r, 6, gap)
  }
})

test('a road along the new tangent tip blocks the leg even when the diagonal itself clears the road', () => {
  const m = blank()
  const station = placeStation(m, { x: 0, y: 0 })
  const t = m.tracks[0]
  m.roads.push({ id: 'R1', station, x: 33, x2: 42, y: 10, y2: 10 })
  assert.deepEqual(
    switchHints(m, station).filter((h) => h.x === 0),
    [{ track: t, x: 0, dir: 1, side: 1 }],
  )
  compare(m, t, 6, 6)
})

test('marks respect the map edge and distinguish a new diagonal from continuing the last available ladder', () => {
  const { m, t, r, station } = parallel()
  t.start = 24840
  t.end = 24999
  const edge = switchHints(m, station).filter((h) => h.track === t && h.x === 24981)
  assert.deepEqual(
    edge.map((h) => h.dir),
    [1, 1],
  )
  t.start = r.start
  t.end = r.end
  drawDiagonal(m, plan(t, -30), plan(t, 0, 6), station)
  const other = placeStation(m, { x: 0, y: 450 })
  const a = m.tracks.at(-1)!
  a.end = railLimits.diagonals * 90
  m.tracks.push({ ...a, id: 'Other', y: a.y + 6 })
  for (let i = 1; i < railLimits.diagonals; i++)
    drawDiagonal(m, plan(a, i * 90), plan(a, i * 90 + 30, a.y + 6), other)
  assert.equal(m.diagonals?.length, railLimits.diagonals)
  assert.deepEqual(
    problems(m, m.tasks[0]).filter((s) => !s.includes('locomotive')),
    [],
  )
  const marks = switchHints(m, station)
  assert.equal(marks.filter((h) => h.track === t && h.x === 60).length, 4)
  assert.equal(marks.filter((h) => h.track === r && h.x === 0).length, 3)
})

test('a ladder can continue at its joint, with the occupied direction and snapped neighbours marked', () => {
  const { m, t, station } = parallel()
  m.tracks.push({ ...t, id: 'T3', y: 12 })
  drawDiagonal(m, plan(t, -30), plan(t, 0, 6), station)
  const r = m.tracks[1]
  const marks = switchHints(m, station).filter((h) => h.track === r)
  assert.equal(marks.filter((h) => h.x === 3).length, 4)
  assert.equal(marks.filter((h) => h.x === 0).length, 3)
  assert.ok(!marks.some((h) => h.x === 0 && h.dir === 1 && h.side === 1))
  compare(m, r, 6, 6)
})

test('clearances around a turning switch include the outer arc, approach and its tangent tip', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  const t = m.tracks[0]
  t.start = -129
  t.end = 129
  connectCurve(m, t, 1, { x: 84, y: -84 }, 0, true, true, 0)
  compare(m, t, 6, 6)
})

test('the hint layer is passive, station-specific, and follows edits, undo and the empty-row spacing', () => {
  const m = blank()
  const first = placeStation(m, { x: 0, y: 0 })
  const second = placeStation(m, { x: 450, y: 0 }, 1)
  const layer = switchHintLayer()
  assert.equal(layer(m, first, 6), '')
  const changed = structuredClone(m)
  changed.fences = [{ id: 'F1', station: first, x: 18, x2: 45, y: 10, y2: 10 }]
  const wide = layer(changed, first, 12)
  assert.match(wide, /data-switch-hints/)
  assert.match(wide, /pointer-events="none"/)
  assert.equal(wide.match(/<path /g)?.length, 1)
  assert.equal(layer(changed, first, 12), wide)
  assert.equal(layer(changed, first, 6), '')
  assert.equal(layer(changed, second, 12), '')
  assert.equal(layer(m, first, 12), '')
})
