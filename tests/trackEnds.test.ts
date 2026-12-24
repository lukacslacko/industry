import { test } from 'node:test'
import assert from 'node:assert/strict'
import { drawDiagonal, rowLabel, rowsOn } from '../src/yard/diagonal'
import { linkStations, mainSignal, placeStation } from '../src/yard/district'
import { output, readLayout } from '../src/yard/files'
import { blank, get, plan, problems, type Layout } from '../src/yard/layout'
import { Network } from '../src/yard/network'
import { shortenTrack } from '../src/yard/removal'
import { tipHandles, trackWireControls } from '../src/yard/switchPanel'
import { dragTip, sectionSide, trackTip } from '../src/yard/trackEnds'
import { setTrackWire, trackSections } from '../src/yard/trackWires'

// T3 has 90 m up to the turnout on X2, 45 m to the double slip on X1
// and 135 m of electrified receiving track beyond it.
function yard(heading = 0) {
  const m = blank()
  const station = placeStation(m, { x: 0, y: 0 }, heading)
  Object.assign(m.tracks[0], { end: 270, wired: true })
  for (let i = 1; i <= 3; i++)
    m.tracks.push({
      id: 'T' + (i + 1),
      heading,
      station,
      y: i * 9,
      start: i === 1 ? 9 : -81,
      end: 189,
      wired: i === 1,
    })
  const at = (x: number, y: number) => plan(m.tracks[0], x, y)
  drawDiagonal(m, at(-36, 0), at(99, 27), station)
  drawDiagonal(m, at(9, 18), at(-36, 27), station)
  setTrackWire(m, m.tracks[2], 2, true)
  m.tasks[0].stock.push({ id: 'V1', kind: 'electric', loaded: false, rail: 'T3', x: 135 })
  return m
}

function net(m: Layout) {
  const saved = readLayout(output(m))
  for (const task of saved.tasks) assert.deepEqual(problems(saved, task), [])
  return new Network(saved)
}

test('resize a free end in any station orientation, stopping at the first switch', () => {
  for (const heading of [0, 1, 2, 3]) {
    const m = yard(heading)
    const t = get(m.tracks, 'T3')
    const tip = trackTip(m, t, -1)!
    assert.equal(tip.label, ['Left of P6', 'Above P6', 'Right of P6', 'Below P6'][heading])
    assert.equal(tip.anchor - tip.edge, 90)
    assert.equal(dragTip(tip, -99, true), -99)
    assert.equal(dragTip(tip, 3, true), -3)
    assert.equal(dragTip(tip, 90, true), 9)
    const { map, affected } = shortenTrack(m, t.id, -1, dragTip(tip, -30, true))
    assert.deepEqual(affected, [])
    assert.equal(t.start, -81)
    const rail = get(map.tracks, t.id)
    assert.deepEqual(
      trackSections(map, rail).map((s) => s.end - s.start),
      [39, 45, 135],
    )
    assert.deepEqual(rail.wireBreaks, [54])
    assert.deepEqual(map.switches, m.switches)
    assert.deepEqual(map.diagonals, m.diagonals)
    assert.deepEqual(
      net(map).levers.map((p) => p.id),
      net(m).levers.map((p) => p.id),
    )
    assert.throws(() => shortenTrack(m, t.id, -1, 0), /at least 12 m/)
    assert.throws(() => shortenTrack(m, t.id, -1, 45), /at least 12 m/)
  }
})

test('delete left of P6 without a detached straight, keep the X2 route both ways and wire only beyond P3', () => {
  for (const heading of [0, 1, 2, 3]) {
    const m = yard(heading)
    const t = get(m.tracks, 'T3')
    setTrackWire(m, t, 0, true)
    const tip = trackTip(m, t, -1)!
    const { map, affected } = shortenTrack(m, t.id, -1, tip.anchor)
    assert.deepEqual(affected, [])
    const n = net(map)
    const kept = get(n.map.tracks, t.id)
    assert.deepEqual(
      n.map.tracks.map((t) => t.id),
      ['T1', 'T2', 'T3', 'T4'],
    )
    assert.deepEqual([kept.start, kept.end], [15, 189])
    assert.deepEqual(
      trackSections(n.map, kept).map((s) => s.wired),
      [false, true],
    )
    assert.deepEqual(n.links, ['P6'])
    assert.ok(n.isDouble('P3'))
    assert.deepEqual(
      rowsOn(n.map, n.map.diagonals![1]).map((j) => rowLabel(n.map, j)),
      ['Switch', 'Fixed curve'],
    )
    const route = ['T4', 'P7', 'X2', 'P6', 'T3']
    assert.deepEqual(
      n.trace({ rail: 'T4', x: -75 }, 1, ['P7']).spans.map((s) => s.rail),
      route,
    )
    assert.deepEqual(
      n.trace({ rail: 'T3', x: 150 }, -1, ['P7']).spans.map((s) => s.rail),
      route.reverse(),
    )
    assert.equal(trackTip(n.map, kept, -1), undefined)
    assert.equal(sectionSide(n.map, kept, 0), undefined)
    assert.doesNotMatch(trackWireControls(n.map, kept, 0), /deleteEnd|sectionLength:0/)
  }
})

test('only editable outer sections offer deletion and only the selected approach is removed at a slip', () => {
  const m = yard()
  const t = get(m.tracks, 'T3')
  assert.match(trackWireControls(m, t, 0), /Delete section left of P6/)
  assert.match(trackWireControls(m, t, 2), /Delete section right of P3/)
  assert.doesNotMatch(trackWireControls(m, t, 1), /deleteEnd|sectionLength:1/)
  assert.equal(sectionSide(m, t, -1), undefined)
  const tip = trackTip(m, t, 1)!
  assert.equal(dragTip(tip, 60, true), 69)
  const { map, affected } = shortenTrack(m, t.id, 1, dragTip(tip, -81, true))
  assert.match(affected.join(' '), /V1/)
  assert.equal(map.tasks[0].stock.length, 0)
  assert.equal(m.tasks[0].stock.length, 1)
  assert.equal(get(map.tracks, t.id).end, 48)
  assert.equal(get(map.tracks, t.id).wireBreaks, undefined)
  assert.equal(rowLabel(map, rowsOn(map, map.diagonals![0])[2]), 'Switch')
  assert.deepEqual(
    rowsOn(map, map.diagonals![0])[2].arms.map((p) => p.id),
    ['P3'],
  )
  assert.deepEqual(
    problems(map, map.tasks[0]).filter((s) => !s.includes('Place a diesel')),
    [],
  )
})

test('preview equipment and task changes just on the removed length, preserving the original until confirmation', () => {
  const m = yard()
  const t = get(m.tracks, 'T3')
  mainSignal(m, t, -1)
  mainSignal(m, t, 1)
  m.shunts = [
    { id: 'H1', rail: t.id, x: -45, facing: 0 },
    { id: 'H2', rail: t.id, x: 165, facing: 0 },
  ]
  m.tasks.push({
    name: 'Other shift',
    stock: [{ id: 'D1', rail: t.id, kind: 'diesel', x: -60, loaded: false }],
    goals: [],
  })
  m.tasks[0].goals.push({ car: 'V1', work: [], rail: t.id, x: -60 })
  const old = output(m)
  const partial = shortenTrack(m, t.id, -1, -69)
  assert.deepEqual(partial.affected, [])
  assert.deepEqual(partial.map.signals, m.signals)
  const { map, affected } = shortenTrack(m, t.id, -1, 9)
  assert.equal(output(m), old)
  assert.match(affected.join(' '), /H1.*S1/)
  assert.match(affected.join(' '), /Destination T3/)
  assert.match(affected.join(' '), /Other shift.*D1/)
  assert.deepEqual(
    map.signals?.map((s) => s.id),
    ['S2'],
  )
  assert.deepEqual(
    map.shunts?.map((s) => s.id),
    ['H2'],
  )
  assert.equal(map.tasks[0].stock.length, 1)
  assert.equal(map.tasks[0].goals[0].rail, undefined)
  assert.equal(map.tasks[1].stock.length, 0)
  assert.doesNotThrow(() => readLayout(output(map)))
})

test('a connected station line protects its end while the opposite section can still be shortened', () => {
  const m = yard()
  const t = get(m.tracks, 'T3')
  const west = placeStation(m, { x: -600, y: 18 })
  const other = m.tracks.find((r) => r.station === west)!
  mainSignal(m, other, 1)
  mainSignal(m, t, -1)
  linkStations(m, { rail: other.id, end: 1 }, { rail: t.id, end: -1 })
  assert.equal(trackTip(m, t, -1), undefined)
  assert.equal(sectionSide(m, t, 0), undefined)
  assert.throws(() => shortenTrack(m, t.id, -1, 9), /free end/)
  const { map, affected } = shortenTrack(m, t.id, 1, 165)
  assert.deepEqual(affected, [])
  assert.deepEqual(map.curves, m.curves)
  assert.deepEqual(map.signals, m.signals)
  net(map)
})

test('a single straight keeps its minimum length and a shed end stays attached', () => {
  const m = blank()
  placeStation(m, { x: 0, y: 0 })
  const t = m.tracks[0]
  assert.equal(dragTip(trackTip(m, t, -1)!, 99, true), 66)
  assert.equal(dragTip(trackTip(m, t, 1)!, -99, false), -67)
  m.gates = [{ id: 'SH1', rail: t.id, x: -61, shed: 1 }]
  assert.equal(trackTip(m, t, -1), undefined)
  assert.doesNotMatch(tipHandles(m, t.id, 0.5), /data-end="-1"/)
  assert.throws(() => shortenTrack(m, t.id, -1, 0), /free end/)
})
