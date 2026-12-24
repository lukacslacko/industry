import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { drawDiagonal, diagonalStart, cutDiagonal, nextRow, rowsOn, rowLabel } from '../src/yard/diagonal'
import { tipHandles } from '../src/yard/switchPanel'
import { drawStraight, parallelRow, endBranch, addThrough, moveBlock, removeBlock } from '../src/yard/blocks'
import { removal } from '../src/yard/removal'
import { output, readLayout, openNetwork, saveId } from '../src/yard/files'
import { Network } from '../src/yard/network'
import { dieselAxle } from '../src/track'
import { guardLength, tangentCrossing } from '../src/points'
import { blank, get, plan, rotate, problems, type Layout } from '../src/yard/layout'

const at = (n: number, v = 0) => ({ x: n * 45 + v, y: n * 9 })
const rows = (m: Layout) => rowsOn(m, m.diagonals![0])
const labels = (m: Layout) => rows(m).map((j) => rowLabel(m, j))
const net = (m: Layout) => {
  const loaded = readLayout(output(m))
  assert.deepEqual(
    problems(loaded, loaded.tasks[0]).filter((e) => !e.includes('Place a diesel')),
    [],
  )
  return new Network(loaded)
}
function ladder(count: number) {
  const m = blank()
  for (let n = 0; n < count; n++) drawStraight(m, at(n, -120), at(n, 150))
  drawDiagonal(m, at(0), at(count - 1))
  return m
}

test('parallel tracks default to 6 m, follow plan directions and skip occupied rows without copying equipment', () => {
  for (const h of [0, 1, 2, 3]) {
    const m = blank()
    const a = rotate(h, -81, 21),
      b = rotate(h, 81, 21)
    const id = drawStraight(m, a, b)
    const source = get(m.tracks, id)
    source.through = source.wired = true
    m.tasks[0].stock.push({ id: 'D', rail: id, x: 42, kind: 'diesel', loaded: false })
    for (const side of [-1, 1] as const)
      for (const n of [1, 2, 3]) {
        const row = parallelRow(m, source, side)
        const dx = h % 2 ? side * n * 6 : 0
        const dy = h % 2 ? 0 : side * n * 6
        assert.equal(row.offset, n * 6)
        assert.deepEqual(row.a, { x: a.x + dx, y: a.y + dy })
        assert.deepEqual(row.b, { x: b.x + dx, y: b.y + dy })
        const rail = get(m.tracks, drawStraight(m, row.a, row.b))
        assert.equal(rail.through, undefined)
        assert.equal(rail.wired, undefined)
      }
    assert.equal(m.tasks[0].stock.length, 1)
    assert.equal(m.tracks.length, 7)
    assert.equal(source.through, true)
    const p = (n: number) => rotate(h, -63 + n * 30, 21 + n * 6)
    drawDiagonal(m, p(0), p(3))
    assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Double slip', 'Switch'])
    assert.equal(net(m).levers.length, 4)
  }
})

test('a ladder spans mixed 6, 9, 12 and 15 m rows with one 1:5 tangent and no change after reloading', () => {
  for (const h of [0, 1, 2, 3])
    for (const side of [-1, 1]) {
      const m = blank()
      const p = (y: number, x = y * 5) => rotate(h, x, y * side)
      const heights = [0, 6, 15, 27, 42]
      for (const y of heights) drawStraight(m, p(y, -90), p(y, 294))
      drawDiagonal(m, p(0), p(42))
      assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Double slip', 'Double slip', 'Switch'])
      const n = net(m)
      const pieces = rows(m)
      for (const [i, j] of pieces.entries()) {
        assert.deepEqual(plan(j.h, j.x), p(heights[i]))
        if (i) assert.deepEqual(nextRow(pieces[i - 1], 1, heights[i] - heights[i - 1]), p(heights[i]))
      }
      const set = [pieces[0].arms[0].id, pieces.at(-1)!.arms[0].id]
      assert.equal(n.trace({ rail: 'T1', x: -40 }, 1, set).spans.at(-1)!.rail, 'T5')
      assert.equal(n.trace({ rail: 'T5', x: 255 }, -1, set).spans.at(-1)!.rail, 'T1')
      assert.equal(parallelRow(m, m.tracks[0], (h === 1 || h === 2 ? -side : side) as 1 | -1).offset, 21)
    }
})

test('empty ladder ends snap every 3 m from 6 m, leaving the minimum clear even on a short drag', () => {
  for (const centres of [6, 9, 12, 15, 18, 21, 24, 27, 30]) {
    const m = blank()
    drawStraight(m, at(0, -180), at(0, 180))
    drawDiagonal(m, at(0), { x: 5 * centres, y: centres - 0.7 })
    const end = rows(m).at(-1)!
    assert.equal(end.h.y, centres)
    assert.equal(end.x, centres * 5)
    const row = parallelRow(m, m.tracks[0], 1, centres)
    assert.equal(drawStraight(m, row.a, row.b), end.h.id)
    assert.equal(net(m).levers.length, 2)
  }
  const m = blank()
  drawStraight(m, at(0, -90), at(0, 90))
  drawStraight(m, { x: -90, y: 3 }, { x: 90, y: 3 })
  assert.ok(problems(m, m.tasks[0]).some((e) => e.includes('at least 6 m')))
})

test('a 6 m extension snaps to an existing 9 m gap and joins it where the green handle points', () => {
  for (const dir of [-1, 1] as const) {
    const m = blank()
    const p = (row: number) => ({ x: dir * row * 5, y: row })
    for (const y of [0, 6, 15]) drawStraight(m, { x: -141, y }, { x: 141, y })
    drawDiagonal(m, p(0), p(6))
    const end = rows(m).find((j) => j.h.y === 6)!
    const handle = nextRow(end, dir, 6, m)
    assert.deepEqual(handle, p(15))
    assert.deepEqual(drawDiagonal(m, p(6), handle).point, handle)
    assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Switch'])
    assert.equal(net(m).levers.length, 3)
  }
})

test('a parallel row joins an unfinished diagonal, skipping a partial track on the next row', () => {
  const m = blank()
  drawStraight(m, at(0, -81), at(0, 81))
  drawDiagonal(m, at(0), at(1))
  const tip = m.tracks[1]
  const { a, b } = parallelRow(m, m.tracks[0], 1, 9)
  assert.equal(drawStraight(m, a, b), tip.id)
  assert.equal(tip.support, undefined)
  assert.deepEqual(labels(m), ['Switch', 'Switch'])
  assert.equal(net(m).levers.length, 2)
  drawStraight(m, at(2, -15), at(2, -90))
  assert.equal(parallelRow(m, tip, 1, 9).offset, 18)
})

test('two, three and four approaches make a curve, switch and a single-lever double slip', () => {
  const m = blank()
  for (let n = 0; n < 4; n++) drawStraight(m, at(n, n === 1 ? 0 : -90), at(n, n === 0 ? 0 : 150))
  drawDiagonal(m, at(0), at(3))
  assert.deepEqual(labels(m), ['Fixed curve', 'Switch', 'Double slip', 'Switch'])
  const n = net(m)
  assert.equal(n.links.length, 1)
  assert.equal(n.levers.length, 3)
  const arms = rows(m)[2].arms
  assert.equal(arms.length, 2)
  assert.equal(n.leverId(arms[0].id), n.leverId(arms[1].id))
  const travel = (points: string[]) => n.trace({ rail: 'T1', x: -50 }, 1, points).spans.at(-1)!.rail
  assert.equal(travel([rows(m)[3].arms[0].id]), 'T4')
  for (const arm of arms) assert.equal(travel([arm.id]), 'T3')
  assert.equal(travel([rows(m)[1].arms[0].id]), 'T2')
})

test('grid turnouts hold the lever and stop trailing axles up to the end of each check rail', () => {
  const m = blank()
  drawStraight(m, at(0, -90), at(0, 90))
  drawStraight(m, at(1), at(1, 120))
  drawStraight(m, at(2), at(2, 120))
  drawDiagonal(m, at(0), at(2))
  const n = net(m)
  assert.deepEqual(n.levers.map((p) => p.id), ['P1', 'P2'])
  for (const p of n.levers) {
    for (const e of n.nodes.filter((q) => q.id === p.id)) {
      const frog = tangentCrossing(e.junction!).at(e.stub)
      const away = e.stub ? -e.dir : e.dir
      const end = e.x + away * (frog + guardLength / 2 - (e.stub ? e.length : 0))
      const x = end + away * (dieselAxle - 0.01)
      const c = { id: 'D', kind: 'diesel' as const, rail: e.rail.id, x, loaded: false }
      assert.equal(n.occupied(p, [c]), c)
      c.x += away * 0.02
      assert.equal(n.occupied(p, [c]), undefined)
      const approach = n.trace(c, away > 0 ? -1 : 1, e.stub ? [] : [p.id])
      assert.equal(approach.stop, p.id)
      assert.ok(approach.axleStop && Math.abs(approach.distance - dieselAxle - 0.01) < 1e-7)
    }
  }
})

test('drag in either direction, join short strokes or lay intermediate rows later on either axis', () => {
  for (const heading of [0, 1, 2, 3])
    for (const dx of [-1, 1])
      for (const dy of [-1, 1])
        for (const order of ['across', 'join', 'reverse', 'later']) {
          const m = blank()
          const p = (n: number, v = 0) => rotate(heading, dx * (45 * n + v), dy * 9 * n)
          const row = (i: number) => drawStraight(m, p(i, i % 2 ? 108 : -105), p(i, i % 2 ? -105 : 108))
          row(0)
          row(3)
          if (order !== 'later') {
            row(1)
            row(2)
          }
          const line = (i: number, j: number) => drawDiagonal(m, p(i), p(j))
          if (order === 'join') {
            line(0, 1)
            line(3, 2)
            line(1, 2)
          } else if (order === 'reverse') {
            line(3, 2)
            line(2, 1)
            line(1, 0)
          } else line(0, 3)
          if (order === 'later') {
            row(2)
            row(1)
          }
          assert.equal(m.diagonals?.length, 1)
          assert.equal(m.tracks.length, 4)
          assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Double slip', 'Switch'])
          assert.equal(net(m).levers.length, 4)
          for (const j of rows(m)) {
            assert.ok(Math.abs(j.x / 3 - Math.round(j.x / 3)) < 1e-6)
            assert.equal(j.h.end - j.h.start, 213)
          }
        }
})

test('ladder handles stay on screen and can target the next 9 m row at either end', () => {
  for (const h of [0, 1, 2, 3])
    for (const sign of [-1, 1]) {
      const m = blank()
      const p = (n: number, v = 0) => rotate(h, n * 45 + v, n * sign * 9)
      for (let i = 0; i < 4; i++) drawStraight(m, p(i, -90), p(i, 90))
      const { id } = drawDiagonal(m, p(0), p(3))
      const a = rotate(h, -27, -60),
        b = rotate(h, 162, 60)
      const frame = {
        x: Math.min(a.x, b.x),
        y: Math.min(a.y, b.y),
        width: Math.abs(b.x - a.x),
        height: Math.abs(b.y - a.y),
      }
      const svg = tipHandles(m, id, 0.25, true, frame, 9)
      const handles = [...svg.matchAll(/data-run="X1".+?translate\((\S+) ([^\)]+)\)/g)]
      assert.equal(handles.length, 2)
      for (const [, x, y] of handles) {
        assert.ok(+x > frame.x && +x < frame.x + frame.width)
        assert.ok(+y > frame.y && +y < frame.y + frame.height)
      }
      for (const dir of [-1, 1] as const) {
        const end = dir === 1 ? rows(m).at(-1)! : rows(m)[0]
        const goal = nextRow(end, dir, 9)
        assert.deepEqual(goal, p(dir === 1 ? 4 : -1))
        drawDiagonal(m, plan(end.h, end.x), goal)
      }
      assert.deepEqual(labels(m), [
        'Fixed curve',
        'Double slip',
        'Double slip',
        'Double slip',
        'Double slip',
        'Fixed curve',
      ])
      assert.equal(net(m).levers.length, 4)
    }
})

test('a loose tip extends to a siding, a through rail or the next row without a spare approach', () => {
  const m = blank()
  drawStraight(m, at(0, -90), at(0, 180))
  drawDiagonal(m, at(0), at(1))
  const tip = m.tracks[1]
  assert.equal(tip.start, tip.end)
  assert.equal(diagonalStart(m, plan(tip, tip.start))?.at, 45)
  drawDiagonal(m, at(1), at(0))
  assert.equal(m.diagonals?.length, 1)
  drawDiagonal(m, at(1), at(2))
  assert.equal(m.tracks.length, 2)
  assert.equal(net(m).levers.length, 1)
  const last = m.tracks[1]
  drawStraight(m, plan(last, last.start), at(2, 90))
  assert.equal(last.support, undefined)
  drawStraight(m, at(1, 90), at(1))
  assert.deepEqual(labels(m), ['Switch', 'Switch', 'Fixed curve'])
  drawStraight(m, at(1), at(1, -90))
  assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Fixed curve'])
  assert.equal(net(m).levers.length, 2)
  removeBlock(m, 'X1')
  assert.equal(m.tracks.length, 3)
  assert.equal(net(m).levers.length, 0)
})

test('two straight ends in the same crossing form one through row and keep all outside equipment', () => {
  for (const before of [true, false])
    for (const reverse of [true, false])
      for (const gap of [3, 6, 12, 18]) {
        const m = blank()
        drawStraight(m, at(0, -180), at(0, 180))
        drawStraight(m, at(2, -180), at(2, 180))
        drawStraight(m, at(1, -135), at(1, -gap))
        if (before) drawDiagonal(m, at(0), at(2))
        const a = at(1, gap),
          b = at(1, 135)
        drawStraight(m, reverse ? b : a, reverse ? a : b)
        const owner = m.tracks.at(-1)!
        const x = owner.heading === 2 ? -135 : 135
        m.tasks[0].stock.push({ id: 'W', kind: 'box', rail: owner.id, x, loaded: false })
        m.tasks[0].goals.push({ car: 'W', rail: owner.id, x, work: [] })
        m.gates = [{ id: 'G', rail: owner.id, x: (x / 135) * 99 }]
        if (!before) drawDiagonal(m, at(0), at(2))
        assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Switch'])
        assert.equal(m.tracks.length, 3)
        const joint = rows(m)[1]
        assert.equal(joint.h.id, 'T3')
        for (const a of [...m.gates, ...m.tasks[0].stock, ...m.tasks[0].goals]) {
          assert.equal(a.rail, 'T3')
          assert.equal(a.x, a === m.gates[0] ? 99 : 135)
        }
        m.tasks[0].stock.unshift({ id: 'D', kind: 'diesel', rail: 'T3', x: 159, loaded: false })
        assert.equal(net(m).levers.length, 3)
        endBranch(m, joint.arms[0], joint.h, true)
        assert.equal(m.tracks.length, 4)
        assert.deepEqual(labels(m), ['Switch', 'Switch', 'Switch'])
        net(m)
      }
})

test('cut and reconnect either straight leg, keeping distant wagon, target, gate and end signal', () => {
  for (let i = 0; i < 4; i++) {
    const m = openNetwork(ladder(3)),
      p = m.switches[i],
      rail = get(m.tracks, p.from)
    const j = rows(m).find((j) => j.h === rail)!
    const x = j.x + p.dir * 99
    m.gates = [{ id: 'G', rail: rail.id, x: j.x + p.dir * 45 }]
    m.signals = [{ id: 'S', rail: rail.id, end: p.dir }]
    m.tasks[0].stock.push({ id: 'D', rail: rail.id, x: j.x + p.dir * 72, kind: 'diesel', loaded: false })
    m.tasks[0].stock.push({ id: 'B', rail: rail.id, x, kind: 'box', loaded: false })
    m.tasks[0].goals.push({ car: 'B', rail: rail.id, x, work: [] })
    const check = (id: string) => {
      for (const r of [...m.gates!, ...m.signals!, ...m.tasks[0].stock, ...m.tasks[0].goals])
        assert.equal(r.rail, id)
    }
    endBranch(m, p, rail, true)
    assert.equal(m.tracks.length, 4)
    check(m.tracks[3].id)
    assert.equal(
      rowLabel(
        m,
        rows(m).find((j) => j.h === rail)!,
      ),
      j.through ? 'Switch' : 'Fixed curve',
    )
    net(m)
    addThrough(m, p, rail, false)
    assert.equal(m.tracks.length, 3)
    check(rail.id)
    assert.deepEqual(labels(m), ['Switch', 'Double slip', 'Switch'])
    net(m)
  }
})

test('cut only the chosen diagonal section, rejoin it, move it and remove one intermediate row', () => {
  const m = ladder(4)
  const id = cutDiagonal(m, m.diagonals![0], 1)
  assert.equal(m.diagonals?.length, 2)
  assert.equal(net(m).levers.length, 4)
  drawDiagonal(m, at(2), at(1))
  assert.equal(m.diagonals?.length, 1)
  assert.equal(m.diagonals![0].id, id)
  moveBlock(m, id, 3, true)
  assert.equal(rows(m)[0].x, 3)
  const edited = removal(m, 'T2').map
  assert.deepEqual(labels(edited), ['Switch', 'Double slip', 'Switch'])
  assert.equal(net(edited).levers.length, 3)
})

test('the existing four-track example uses the new controls without changing the shift or snapped positions', () => {
  const m = readLayout(readFileSync('yards/ladder.json', 'utf8')),
    key = saveId(m, 0)
  const arms = structuredClone(m.switches)
  openNetwork(m)
  assert.equal(m.diagonals![0].automatic, true)
  assert.equal(saveId(m, 0), key)
  assert.deepEqual(m.switches, arms)
  assert.equal(net(m).levers.length, 3)
  const j = rows(m)[0]
  drawDiagonal(m, plan(j.h, j.x), plan(j.h, j.x - 45, j.h.y - 9), j.h.station)
  assert.equal(rows(m).length, 5)
  assert.equal(net(m).levers.length, 4)
})
