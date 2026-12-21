import { readFileSync } from 'node:fs'
import { removal } from '../src/yard/removal'
import { tipHandles } from '../src/yard/switchPanel'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blank, ends, get, junctions, plan, problems, rotate, heading, type Layout } from '../src/yard/layout'
import { readLayout, output } from '../src/yard/files'
import { Network } from '../src/yard/network'
import {
  shapes,
  placeBlock,
  dropBlock,
  replaceBlock,
  collapseLadder,
  endBranch,
  initialBlock,
  addThrough,
  drawStraight,
  changeRoutes,
  removeBlock,
  moveBlock,
  grow,
  removeRow,
  routes,
  terminal,
  type Shape,
} from '../src/yard/blocks'

const origin = { x: 0, y: 0 }
function valid(m: Layout) {
  const saved = readLayout(output(m))
  assert.deepEqual(
    problems(saved, saved.tasks[0]).filter((p) => !p.includes('Place a diesel')),
    [],
  )
  return new Network(saved)
}

test('every switch block fits the grid in all directions with no long approach rails', () => {
  for (const shape of Object.keys(shapes) as Shape[])
    for (const vertical of [true, false])
      for (const dx of [-1, 1] as const)
        for (const dy of [-1, 1] as const)
          for (const grid of [true, false]) {
            const m = blank()
            const id = placeBlock(m, { x: 11.2, y: -10.3 }, { ...initialBlock, shape, vertical, dx, dy, grid })
            for (const t of m.tracks) {
              if (grid) assert.ok([t.start, t.end, t.y].every((v) => v % 3 === 0))
              assert.ok(t.end - t.start <= 30)
            }
            const n = valid(m)
            assert.equal(n.levers.length, shape === 'diamond' ? 0 : 1, shape)
            moveBlock(m, id, grid ? 6 : 1.2, grid)
            valid(m)
            removeBlock(m, id)
            assert.equal(m.tracks.length, 0)
            assert.equal(m.switches.length, 0)
          }
})
test('a turnout can be extended from its tip, made through, moved, and removed independently of the rail', () => {
  const m = blank()
  m.tracks.push({ id: 'M', start: -100, end: 160, y: 0 })
  const id = placeBlock(m, origin, initialBlock)
  const p = get(m.switches, id)
  const t = get(m.tracks, p.to)
  assert.equal(t.start, t.end)
  assert.equal(t.start, 45)
  drawStraight(m, plan(t, t.end), { x: 180, y: -9 }, undefined, t)
  assert.equal(t.support, undefined)
  assert.equal(t.end, 180)
  assert.deepEqual(
    ends(m, p).map((e) => e.stub),
    [false, true],
  )
  m.tasks[0].stock.push({ id: 'E', kind: 'diesel', rail: t.id, x: 140, loaded: false })
  addThrough(m, p, t, true)
  assert.deepEqual(
    ends(m, p).map((e) => e.stub),
    [false, false],
  )
  moveBlock(m, p.id, 3, true)
  valid(m)
  removeBlock(m, id)
  assert.equal(m.tracks.length, 2)
  assert.equal(m.tasks[0].stock[0].x, 140)
  valid(m)
})
test('opposite drawing directions snap together while preserving stock, sites, gates and goal locations', () => {
  const m = blank()
  m.tracks.push({ id: 'M', start: -120, end: 200, y: 0 }, { id: 'K', start: -220, end: 120, y: 9, heading: 2 })
  m.tasks[0].stock.push({ id: 'E', kind: 'diesel', rail: 'K', x: -110, loaded: false })
  m.tasks[0].goals.push({ car: 'E', rail: 'K', x: -140, work: [] })
  m.sites.push({ id: 'Y', kind: 'warehouse', rail: 'K', x: -160, side: 1 })
  m.gates = [{ id: 'G', rail: 'K', x: -190 }]
  const id = placeBlock(m, origin, initialBlock)
  const p = get(m.switches, id)
  assert.equal(p.to, 'K')
  assert.equal(m.tracks.length, 2)
  assert.equal(m.sites[0].side, -1)
  assert.equal(m.sites[0].x, 160)
  assert.equal(m.gates[0].x, 190)
  assert.equal(m.tasks[0].stock[0].x, 110)
  assert.equal(m.tasks[0].goals[0].x, 140)
  valid(m)
  removeBlock(m, id)
  valid(m)
})
test('replace a diamond with either single slip and a double slip in place, then grow and trim one end', () => {
  const m = blank()
  m.tracks.push(...[-9, 0, 9].map((y, i) => ({ id: 'T' + i, y, start: -180, end: 180 })))
  const id = placeBlock(m, origin, { ...initialBlock, shape: 'diamond' })
  const saved = output({ ...blank(), tracks: m.tracks })
  const mid = () => junctions(m).find((j) => j.through)!
  const d = mid().d
  assert.equal(d.id, id)
  for (const mode of ['plus', 'minus', 'double', 'diamond'] as const) {
    changeRoutes(m, mid(), mode)
    assert.equal(routes(mid()), mode)
    assert.equal(valid(m).levers.length, mode === 'diamond' ? 2 : 3)
  }
  for (const dir of [-1, 1] as const) {
    grow(m, d, dir, false, true)
    valid(m)
    removeRow(m, d, dir)
    valid(m)
  }
  removeBlock(m, id)
  assert.equal(output({ ...blank(), tracks: m.tracks }), saved)
})

test('each shape can replace each other shape without leaving a disconnected support', () => {
  for (const a of Object.keys(shapes) as Shape[])
    for (const b of Object.keys(shapes) as Shape[]) {
      const m = blank()
      const id = placeBlock(m, { x: 18, y: 3 }, { ...initialBlock, shape: a })
      const focus = replaceBlock(m, id, b, true)
      valid(m)
      removeBlock(m, focus)
      assert.equal(m.tracks.length, 0)
      assert.equal(m.switches.length, 0)
      assert.equal(m.diagonals?.length ?? 0, 0)
    }
})
test('rail removal previews the exact affected items, including tasks, and keeps unrelated goals', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: -150, end: 180, y: 0 }, { id: 'B', start: -180, end: 150, y: -9 })
  const id = placeBlock(m, origin, initialBlock)
  m.gates = [{ id: 'G', rail: 'B', x: 120 }]
  m.sites = [{ id: 'Y', kind: 'warehouse', rail: 'B', x: 90, side: -1 }]
  m.tasks[0].stock.push(
    { id: 'D', kind: 'diesel', rail: 'A', x: -100, loaded: false },
    { id: 'C', kind: 'box', rail: 'B', x: 135, loaded: false },
  )
  m.tasks[0].goals = [
    { car: 'D', rail: 'B', x: 0, work: [] },
    { car: 'C', work: [{ action: 'load', site: 'Y' }] },
  ]
  const before = output(m)
  const { map, affected } = removal(m, 'B')
  assert.equal(output(m), before)
  assert.ok(affected.some((s) => s.includes('C')))
  for (const k of ['G', 'Y', id]) assert.ok(affected[0].includes(k))
  assert.equal(map.tasks[0].stock.length, 1)
  assert.deepEqual(map.tasks[0].goals, [{ car: 'D', work: [] }])
  valid(map)
  const cleaned = removal(m, id)
  assert.equal(cleaned.map.tasks[0].stock.length, 2)
  assert.equal(cleaned.affected.length, 0)
  assert.equal(cleaned.map.gates?.length, 1)
  assert.equal(cleaned.map.sites.length, 1)
  assert.deepEqual(cleaned.map.tasks, m.tasks)
})
test('joining drawn sections preserves an open switch tip and the destination track ID', () => {
  const m = blank()
  m.tracks.push({ id: 'A', start: -150, end: 180, y: 0 }, { id: 'B', start: 100, end: 195, y: -9 })
  const id = placeBlock(m, origin, initialBlock)
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'B', x: 135, loaded: false })
  const t = get(m.tracks, m.switches[0].to)
  drawStraight(m, plan(t, t.end), { x: 110, y: -9 }, undefined, t)
  assert.equal(m.switches[0].to, 'B')
  assert.equal(m.tracks.length, 2)
  valid(m)
  removeBlock(m, id)
  valid(m)
})
test('extend and trim the imported Ladder yard without rounding off the tangent', () => {
  const base = readLayout(readFileSync('yards/ladder.json', 'utf8'))
  for (const dir of [-1, 1] as const) {
    const map = structuredClone(base)
    const d = map.diagonals![0]
    grow(map, d, dir, false, true)
    valid(map)
    removeRow(map, d, dir)
    valid(map)
    assert.deepEqual(map.tasks, base.tasks)
  }
})

test('dragging a loose block onto rails joins both rows and preserves a reversed signal and consist', () => {
  for (const shape of Object.keys(shapes) as Shape[]) {
    const m = blank()
    m.tracks.push(
      { id: 'M', start: -180, end: 270, y: 0 },
      { id: 'K', heading: 2, start: -270, end: 180, y: 9, through: true },
    )
    const id = placeBlock(m, { x: 0, y: -36 }, { ...initialBlock, shape })
    m.shunts = [{ id: 'H', rail: 'K', x: -105, facing: 1 }]
    m.tasks[0].stock.push({ id: 'E', kind: 'diesel', rail: 'K', x: -135, loaded: false })
    moveBlock(m, id, 0, true, 36)
    assert.deepEqual(m.shunts, [{ id: 'H', rail: 'K', x: 105, facing: -1 }])
    assert.equal(m.tasks[0].stock[0].x, 135)
    valid(m)
    const old = output(m)
    moveBlock(m, id, 0, true, 9)
    assert.equal(output(m), old, 'a fixed approach pins the block to its track')
    removeBlock(m, id)
    assert.deepEqual(
      m.tracks.map((t) => t.id),
      ['M', 'K'],
    )
    valid(m)
  }
})

test('a drop on either end of a crossover keeps that track straight and reconnects with one through action', () => {
  for (const dir of [-1, 1] as const)
    for (const grid of [true, false])
      for (const i of [0, 1]) {
        const m = blank()
        m.tracks.push({ id: 'A', start: -210, end: 210, y: 0 }, { id: 'B', start: -210, end: 210, y: -9 })
        const opts = { ...initialBlock, dx: dir, grid }
        const id = placeBlock(m, origin, opts)
        const p = get(m.switches, id)
        const before = output(m)
        const ab = ends(m, p)
        const stay = ab[i],
          cut = ab[1 - i]
        assert.equal(tipHandles(m, id, 0.2).match(/data-end=/g)?.length, 4)
        dropBlock(m, plan(stay.rail, stay.x), opts, id)
        assert.equal(m.tracks.length, 3)
        assert.deepEqual(
          ends(m, p).map((e) => e.stub),
          [i !== 0, i !== 1],
        )
        assert.equal(tipHandles(m, id, 0.2).match(/data-end=/g)?.length, 3)
        valid(m)
        addThrough(m, p, cut.rail, !grid)
        assert.equal(output(m), before)
        valid(m)
      }
})

test('dragging a loose switch adopts a perpendicular or off-grid track and keeps the selected end under the pointer', () => {
  for (const shape of Object.keys(shapes) as Shape[])
    for (const axis of [0, 1, 2, 3]) {
      const m = blank()
      const id = placeBlock(m, { x: 90, y: -300 }, { ...initialBlock, shape })
      const rail = { id: 'M', heading: axis, y: -28.3, start: -185, end: 230 }
      m.tracks.push(rail)
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'M', x: 135, loaded: false })
      const old = plan(rail, 135)
      const from = { x: 91, y: -302 },
        to = rotate(axis, 6, rail.y - 2)
      moveBlock(m, id, to.x - from.x, true, to.y - from.y, { from, to })
      assert.ok(m.tracks.every((t) => heading(t) % 2 === axis % 2))
      assert.ok(m.switches.some((p) => p.from === 'M') || junctions(m).some((j) => j.h === rail))
      assert.deepEqual(plan(rail, m.tasks[0].stock[0].x), old)
      valid(m)
      removeBlock(m, id)
      assert.deepEqual(
        m.tracks.map((t) => t.id),
        ['M'],
      )
      valid(m)
    }
})

test('fractional coordinates share the same grid gauge without rounding a real clearance conflict away', () => {
  for (const gap of [9, 18])
    for (const y of [-29.7, -29.8, -11.4, 9.3]) {
      const m = blank()
      m.tracks.push(
        { id: 'A', start: -230, end: 240, y },
        { id: 'B', start: -230, end: 240, y: Number((y - gap).toFixed(1)) },
      )
      placeBlock(m, { x: 25.2, y }, { ...initialBlock, gap, grid: false })
      assert.equal(m.tracks.length, 2)
      assert.equal(m.switches[0].to, 'B')
      valid(m)
      m.tracks[1].y += 0.1
      assert.ok(problems(m, m.tasks[0]).some((s) => s.includes('adjacent rows')))
    }
})

test('cutting and rejoining a station rail carries the far switch, line, signals, work and vehicles', () => {
  const m = blank()
  m.stations = [
    { id: 'ST1', x: 0, y: 0, name: 'Station' },
    { id: 'ST2', x: -660, y: 0, name: 'West' },
  ]
  m.tracks.push(
    { id: 'M', start: -360, end: 270, y: 0, station: 'ST1' },
    { id: 'K', start: -360, end: 270, y: -9, station: 'ST1', through: true },
    { id: 'A', start: -880, end: -620, y: -9, station: 'ST2' },
  )
  m.signals = [
    { id: 'S1', rail: 'K', end: -1 },
    { id: 'S2', rail: 'A', end: 1 },
  ]
  m.curves = [{ id: 'L1', from: 'A', to: 'K', line: true }]
  const other = placeBlock(m, { x: -249, y: -9 }, { ...initialBlock, dy: 1, station: 'ST1' })
  const id = placeBlock(m, origin, { ...initialBlock, station: 'ST1' })
  const p = get(m.switches, id),
    t = get(m.tracks, p.to)
  m.sites.push({ id: 'Y', kind: 'warehouse', rail: 'K', x: -172, side: -1 })
  m.gates = [{ id: 'G', rail: 'K', x: -118 }]
  m.shunts = [{ id: 'H', rail: 'K', x: -85, facing: 1 }]
  const task = m.tasks[0]
  task.stock.push(
    { id: 'E', kind: 'diesel', rail: 'K', x: 135, loaded: false },
    { id: 'W', kind: 'box', rail: 'K', x: -40, loaded: false },
  )
  task.goals = [{ car: 'W', rail: 'K', x: -190, work: [] }]
  valid(m)
  const before = output(m)
  replaceBlock(m, p.id, 'turnout', true)
  valid(m)
  const rest = m.tracks[3]
  assert.equal(rest.through, true)
  assert.equal(rest.station, 'ST1')
  assert.equal(task.stock[0].rail, 'K')
  for (const item of [m.signals[0], m.sites[0], m.gates[0], m.shunts[0], task.stock[1], task.goals[0]])
    assert.equal(item.rail, rest.id)
  assert.equal(get(m.switches, other).from, rest.id)
  assert.equal(m.curves[0].to, rest.id)
  addThrough(m, p, t, false)
  assert.equal(output(m), before)
  valid(m)
  task.goals[0].x = 16
  const protectedMap = output(m)
  assert.throws(() => endBranch(m, p, t, true), /needs the through connection here for W/)
  assert.equal(output(m), protectedMap)
})

test('reversing a loose crossover and growing a ladder at the back leave only removable short supports', () => {
  for (const grid of [true, false]) {
    const m = blank()
    const id = placeBlock(m, origin, { ...initialBlock, shape: 'crossover', grid })
    const before = output(m)
    for (let i = 0; i < 2; i++) {
      replaceBlock(m, id, 'crossover', grid, true)
      assert.equal(m.tracks.length, 2)
      valid(m)
    }
    assert.equal(output(m), before)
    const ladder = replaceBlock(m, id, 'ladder', grid)
    const d = get(m.diagonals!, ladder)
    grow(m, d, -1, false, grid)
    valid(m)
    removeRow(m, d, -1)
    valid(m)
    removeBlock(m, d.id)
    assert.equal(m.tracks.length, 0)
  }
})

test('a live turnout or crossover converts to a ladder and back with its siding and wagon still connected', () => {
  for (const grid of [true, false])
    for (const gap of [9, 18])
      for (const dx of [-1, 1] as const)
        for (const shape of ['turnout', 'crossover'] as const) {
          const m = blank()
          m.tracks.push({ id: 'M', start: -230, end: 235, y: 0 })
          const id = placeBlock(m, origin, { ...initialBlock, shape, gap, grid, dx })
          const p = get(m.switches, id)
          const t = get(m.tracks, p.to)
          drawStraight(m, plan(t, dx === 1 ? t.end : t.start), plan(t, dx * 219), undefined, t, grid)
          m.tasks[0].stock.push(
            { id: 'D', kind: 'diesel', rail: 'M', x: -dx * 120, loaded: false },
            { id: 'W', kind: 'box', rail: t.id, x: dx * 140, loaded: false },
          )
          const original = structuredClone(m.tasks)
          valid(m)
          const ladder = dropBlock(m, origin, { ...initialBlock, shape: 'ladder', grid }, id)
          assert.equal(m.tracks.length, 2)
          assert.ok(m.switches.some((a) => a.from === t.id))
          valid(m)
          const d = get(m.diagonals!, ladder)
          const converted = structuredClone(m)
          const exit = converted.switches.find((a) => a.from === t.id)!
          const approach = get(converted.tracks, exit.from)
          if (shape === 'turnout') addThrough(converted, exit, approach, grid)
          valid(converted)
          grow(converted, converted.diagonals![0], dx, false, grid)
          valid(converted)
          removeRow(converted, converted.diagonals![0], dx)
          valid(converted)
          const back = grid ? collapseLadder(m, d, grid) : replaceBlock(m, ladder, shape, grid)
          assert.equal(back, id)
          assert.equal(m.tracks.length, 2)
          assert.equal(m.switches[0].to, t.id)
          assert.equal(
            ends(m, m.switches[0]).some((e) => e.stub),
            shape === 'turnout',
          )
          assert.deepEqual(m.tasks, original)
          valid(m)
        }
})

test('a drawn siding at the end of a new ladder stays connected when replaced with a turnout', () => {
  for (const grid of [true, false]) {
    const m = blank()
    m.tracks.push({ id: 'A', start: -130, end: 180, y: 0 })
    const id = placeBlock(m, origin, { ...initialBlock, shape: 'ladder', grid })
    const t = m.tracks[1],
      x = t.start
    drawStraight(m, plan(t, t.end), plan(t, 218), undefined, t, grid)
    m.tasks[0].stock.push(
      { id: 'D', kind: 'diesel', rail: 'A', x: -90, loaded: false },
      { id: 'B', kind: 'box', rail: t.id, x: 172, loaded: false },
    )
    replaceBlock(m, id, 'turnout', grid)
    assert.equal(m.tracks.length, 2)
    assert.equal(m.switches[0].to, t.id)
    assert.equal(t.start, x)
    valid(m)
  }
})

test('a drop on any existing ladder row replaces only that row and supplies missing continuations', () => {
  const file = readFileSync('yards/ladder.json', 'utf8')
  for (const row of ['A', 'T1', 'T2', 'T3'])
    for (const shape of ['diamond', 'single', 'double'] as const) {
      const m = readLayout(file)
      const tasks = structuredClone(m.tasks)
      const picked = () => junctions(m).find((j) => j.h.id === row)!
      const j = picked(),
        end = terminal(j)
      const otherArms = m.switches.filter((a) => a.from !== row).map((a) => a.id)
      const result = dropBlock(m, plan(j.h, j.x), { ...initialBlock, shape }, j.arms[0].id)
      assert.equal(result, 'X1')
      assert.equal(picked().through, true)
      assert.equal(routes(picked()), shape === 'single' ? 'plus' : shape)
      assert.equal(junctions(m).length, end ? 5 : 4)
      for (const id of otherArms) assert.ok(m.switches.some((s) => s.id === id))
      // Removing the slip may isolate a goal, but the stock and work
      // remain in the file to reconnect or undo.
      const check = () =>
        assert.deepEqual(
          problems(readLayout(output(m)), m.tasks[0]).filter((p) => !p.startsWith('Connect ')),
          [],
        )
      check()
      if (end) {
        removeRow(m, j.d, end)
        assert.equal(junctions(m).length, 4)
        check()
      }
      assert.deepEqual(m.tasks, tasks)
    }
})
