import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import * as T from 'three'
import { gauge } from '../src/gauge'
import { readLayout } from '../src/yard/files'
import { drawDiagonal } from '../src/yard/diagonal'
import { Shift } from '../src/yard/shift'
import { Land } from '../src/yard/landform'
import { equipment, bodyPose } from '../src/yard/ground'
import { mainHeads, lowHeads, signalPost } from '../src/yard/signalling'
import { blank, ends, plan, project, joins, runningRails, type Point } from '../src/yard/layout'
import { wirePlan, supportPlan, type WireSpan, wireTolerance } from '../src/yard/overhead'
import { follow } from '../src/yard/network'
import { Stream } from '../src/yard/stream'
import { catenary } from '../src/yard/catenary'

function yard(heading = 0, side = 1) {
  const m = blank()
  for (let i = 0; i < 4; i++)
    m.tracks.push({ id: 'T' + (i + 1), y: 9 * i * side, start: -180, end: 300, wired: i < 3, heading })
  drawDiagonal(m, plan(m.tracks[0], 0), plan(m.tracks[3], 135))
  m.tasks[0].stock.push({ id: 'V', kind: 'electric', x: -105, rail: 'T1', loaded: false })
  return m
}
function nearest(p: Point, spans: WireSpan[]) {
  let d = Infinity
  for (const { a, b } of spans) {
    const x = b.x - a.x,
      y = b.y - a.y
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * x + (p.y - a.y) * y) / (x * x + y * y)))
    d = Math.min(d, Math.hypot(p.x - (a.x + t * x), p.y - (a.y + t * y)))
  }
  return d
}

test('each wired ladder piece shares its two suspension points with the corresponding row wires', () => {
  for (const h of [0, 1, 2, 3])
    for (const side of [-1, 1]) {
      const m = yard(h, side)
      const { spans, supports } = wirePlan(m)
      const diagonal = spans.filter((s) => s.rail === 'X1')
      assert.equal(diagonal.length, 2)
      assert.equal(
        spans.some((s) => s.rail.startsWith('P') || s.rail === 'T4'),
        false,
      )
      const tips = diagonal.flatMap((s) => [s.a, s.b])
      assert.equal(new Set(tips).size, 3)
      for (const [i, t] of m.tracks.slice(0, 3).entries()) {
        const p = plan(t, 45 * i)
        const node = tips.find((a) => Math.hypot(a.x - p.x, a.y - p.y) < 1e-6)!
        assert.ok(node)
        const row = spans.filter((s) => s.rail === t.id && (s.a === node || s.b === node))
        assert.equal(row.length, 2)
        const frame = supports.filter((s) => s.contacts.includes(node))
        assert.equal(frame.length, 1)
        assert.equal(frame[0].contacts.length, 3)
      }
    }
})

test('the raised pantograph follows the taut wire across a turnout, a double slip and the last wired branch', () => {
  for (const reverse of [false, true])
    for (const side of [-1, 1]) {
      const m = yard(1, side)
      if (reverse) Object.assign(m.tasks[0].stock[0], { rail: 'T3', x: 200 })
      const g = new Shift(m, m.tasks[0])
      if (reverse) g.reverse()
      g.points('P1')
      g.points('P4')
      const { spans } = wirePlan(m)
      const route = g.net.trace(g.engine, g.s.dir, g.s.points)
      assert.equal(route.spans.at(-1)!.rail, reverse ? 'T1' : 'T3')
      for (let s = 0; s < route.distance - 12; s += 0.5) {
        const pose = bodyPose(g, { ...g.engine, ...follow(route, s) })
        const collector = { x: pose.z + Math.cos(pose.yaw) * 3.96, y: -pose.x - Math.sin(pose.yaw) * 3.96 }
        assert.ok(nearest(collector, spans) < 0.7, 'lost contact at ' + s)
      }
    }
})

test('chords follow sharp legacy crossovers, right angles and curved lines, with clear footings on every example', () => {
  const dir = new URL('../yards/', import.meta.url)
  for (const name of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const m = readLayout(readFileSync(new URL(name, dir), 'utf8'))
    for (const rail of [...runningRails(m), ...joins(m)]) rail.wired = true
    for (const d of m.diagonals ?? []) delete d.sections
    const g = new Shift(m, m.tasks[0]),
      land = new Land(m)
    const obstacles = [...equipment(g), ...mainHeads(m), ...lowHeads(m).map((h) => signalPost(m, h, h.dir))].map(
      ({ x, z }) => ({ x: z, y: -x }),
    )
    const wires = wirePlan(m),
      frames = supportPlan(wires, land, obstacles)
    const nodes = new Set(wires.spans.flatMap((s) => [s.a, s.b]))
    assert.equal(frames.flatMap((f) => f.contacts).length, nodes.size)
    for (const frame of frames) {
      assert.ok(frame.feet.length >= 1, name)
      for (const p of frame.contacts) assert.ok(nodes.delete(p), name)
      for (const p of frame.feet) {
        assert.ok(land.rail.distance(p.x, p.y) >= -1.69, name)
        assert.ok(land.hard.distance(p.x, p.y) >= 0.7, name)
        assert.ok(
          obstacles.every((q) => Math.hypot(p.x - q.x, p.y - q.y) >= 1.9),
          name,
        )
        obstacles.push(p)
      }
    }
    assert.equal(nodes.size, 0)
    for (const c of joins(m)) {
      const len = ends(m, c)[0].length
      for (let x = 0; x < len; x += 0.75)
        assert.ok(
          nearest(project(m, { rail: c.id, x }), wires.spans) < wireTolerance,
          name + ' · ' + c.id + ' at ' + x,
        )
    }
  }
})

test('the streamed mesh has a contact strip at working height on every span, including the diagonal', () => {
  const m = yard(),
    g = new Shift(m, m.tasks[0]),
    land = new Land(m)
  const scene = new T.Scene(),
    stream = new Stream(scene)
  catenary(g, land, stream)
  stream.update(0, 0)
  scene.updateMatrixWorld(true)
  const meshes = scene.getObjectsByProperty('name', 'Overhead wires')
  assert.ok(meshes.length)
  for (const { a, b } of wirePlan(m).spans) {
    const ray = new T.Raycaster(
      new T.Vector3(-(a.y + b.y) / 2, gauge.wire - 0.1, (a.x + b.x) / 2),
      new T.Vector3(0, 1, 0),
      0,
      0.12,
    )
    const hit = ray.intersectObjects(meshes, true)[0]
    assert.ok(hit && Math.abs(hit.point.y - gauge.wire) < 0.035)
  }
  stream.update(4000, 4000)
  assert.equal(scene.children.length, 0)
})
