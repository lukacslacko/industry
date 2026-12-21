import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { type Mesh, type MeshBasicMaterial, Scene, type Object3D } from 'three'
import { readLayout } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { scenery } from '../src/yard/scenery'
import { diagram } from '../src/yard/drawing'
import { townProblems } from '../src/yard/town'
import { problems } from '../src/yard/layout'

const example = () => readLayout(readFileSync('yards/signals.json', 'utf8'))
const lamp = (post: Object3D, name: string) =>
  ((post.getObjectByName(name) as Mesh).material as MeshBasicMaterial).color.getHex()
test('the plan and tall signals have separate exit and entry faces on the right, with independent lights', () => {
  const m = example()
  assert.deepEqual(townProblems(m), [])
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  const g = new Shift(m, m.tasks[2])
  const scene = new Scene()
  const update = scenery(scene, g)
  const post = (id: string) => scene.getObjectByName(id)!
  const plan = () => diagram(m, g.task, '', '', g)
  update()
  const a = post('Exit S1'),
    b = post('Entry S2')
  assert.equal(a.position.x, -3.4)
  assert.equal(post('Entry S1').position.x, 3.4)
  assert.equal(Math.abs(post('Entry S1').rotation.y - a.rotation.y), Math.PI)
  assert.equal(lamp(a, 'Red'), 0xff2c17)
  assert.equal(lamp(b, 'Red'), 0xff2c17)
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
  g.request()
  update()
  assert.equal(lamp(a, 'Green'), 0x1aff93)
  assert.match(plan(), /data-head="S1" data-kind="Exit" data-dir="1" data-clear="true"/)
  assert.equal(lamp(post('Entry S1'), 'Red'), 0xff2c17)
  assert.equal(lamp(b, 'Red'), 0xff2c17)
  assert.equal(lamp(post('Exit S2'), 'Red'), 0xff2c17)
  assert.match(plan(), /data-head="S2" data-kind="Entry" data-dir="1" data-clear="false"/)
  g.points('P1')
  update()
  assert.equal(lamp(b, 'Green'), 0x1aff93)
  assert.equal(lamp(post('Exit S2'), 'Red'), 0xff2c17)
  assert.match(plan(), /data-head="S2" data-kind="Entry" data-dir="1" data-clear="true"/)
  g.throttle(3)
  for (let n = 0; n < 1500 && !g.s.block; n++) g.tick()
  update()
  assert.equal(lamp(a, 'Red'), 0xff2c17)
  assert.equal(lamp(b, 'Green'), 0x1aff93)
})
test('paired low heads occupy opposite sides, and the automatic head lights white on a clear approach', () => {
  const m = example()
  const g = new Shift(m, m.tasks[0])
  const scene = new Scene()
  const update = scenery(scene, g)
  update()
  const heads = scene.getObjectsByProperty('name', 'Shunt H1')
  assert.equal(heads.length, 2)
  assert.deepEqual(
    heads.map((h) => h.position.x),
    [36 - 3.4, 36 + 3.4],
  )
  for (const h of heads) {
    assert.ok(h.getObjectByName('Red')!.position.y > h.getObjectByName('White')!.position.y)
    assert.equal(lamp(h, 'Red'), 0xff2012)
  }
  g.reverse()
  const h = scene.getObjectByName('Shunt H-P1')!
  update()
  assert.equal(lamp(h, 'Red'), 0xff2012)
  g.points('P1')
  update()
  assert.equal(lamp(h, 'White'), 0xfffce1)
  assert.match(diagram(m, g.task, '', '', g), /data-head="H-P1" data-kind="Shunt" data-dir="-1" data-clear="true"/)
})
