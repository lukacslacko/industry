import { readFileSync } from 'node:fs'
import { removal } from '../src/yard/removal'
import { replaceBlock } from '../src/yard/blocks'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blank, ends, get, junctions, plan, problems, type Layout } from '../src/yard/layout'
import { readLayout, output } from '../src/yard/files'
import { Network } from '../src/yard/network'
import {
  shapes,
  placeBlock,
  initialBlock,
  addThrough,
  drawStraight,
  changeRoutes,
  removeBlock,
  moveBlock,
  grow,
  removeRow,
  routes,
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
