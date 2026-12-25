import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, type Mesh, type MeshBasicMaterial, Raycaster, Scene, type Object3D, Vector3 } from 'three'
import { shuntHead } from '../src/rails'
import { readLayout } from '../src/yard/files'
import { Shift } from '../src/yard/shift'
import { scenery } from '../src/yard/scenery'
import { diagram } from '../src/yard/drawing'
import { townProblems } from '../src/yard/town'
import { blank, problems } from '../src/yard/layout'
import { mainSignal, placeStation, linkStations } from '../src/yard/district'
import { gauge } from '../src/gauge'

const example = () => readLayout(readFileSync('yards/signals.json', 'utf8'))
const lamp = (post: Object3D, name: string) =>
  ((post.getObjectByName(name) as Mesh).material as MeshBasicMaterial).color.getHex()

test('low heads keep full round lamps visible on foot and clear the flag sweep on close tracks', () => {
  const eye = new Vector3(0, 1.65, 1.85)
  for (const compact of [false, true]) {
    const scene = new Scene()
    shuntHead(scene, 0, 0, 0, 'H-P1', true, compact)
    scene.updateMatrixWorld(true)
    if (compact) assert.ok(new Box3().setFromObject(scene).max.y < gauge.lowHeight)
    const red = scene.getObjectByName('Red')!
    const white = scene.getObjectByName('White')!
    assert.ok(red.position.y > white.position.y)
    for (const lens of [red, white]) {
      const size = new Box3().setFromObject(lens).getSize(new Vector3())
      assert.equal(size.x, size.y)
      assert.ok(size.x > 0.23)
      // The visor should leave the top of each light in view.
      const rim = lens.localToWorld(new Vector3(0, size.y * 0.48, 0))
      const ray = new Raycaster(eye, rim.sub(eye).normalize())
      assert.equal(ray.intersectObject(scene)[0]?.object, lens)
    }
  }
})

test('close main heads keep circular lamps, with a separate white below the name and TH facing out opposite E', () => {
  const m = blank()
  const st = placeStation(m, { x: 0, y: 0 })
  placeStation(m, { x: 390, y: 0 })
  m.tracks.push(
    { id: 'T3', station: st, start: -81, end: 81, y: 6 },
    { id: 'T4', station: st, start: -81, end: 81, y: -6 },
  )
  mainSignal(m, m.tracks[0], 1)
  mainSignal(m, m.tracks[1], -1)
  linkStations(m, m.signals![0], m.signals![1])
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: 10, loaded: false })
  const g = new Shift(m, m.tasks[0])
  const scene = new Scene()
  const update = scenery(scene, g)
  const post = (id: string) => scene.getObjectByName(id)!
  for (const name of ['Entry S1', 'Exit S1', 'Entry S2', 'Exit S2']) {
    const mast = post(name)
    const white = mast.getObjectByName('White')!
    const red = mast.getObjectByName('Red')!
    const scale = white.getWorldScale(new Vector3())
    assert.equal(scale.x, scale.y)
    assert.equal(scale.x, 1)
    assert.equal(white.position.x, red.position.x)
    assert.ok(white.position.y + 1.5 < red.position.y)
    if (name.endsWith('S1')) assert.ok(white.getWorldPosition(new Vector3()).y - 0.42 > gauge.highFrom)
  }
  const board = post('TH S1'),
    distant = post('Distant S1')
  assert.equal(board.position.z, distant.position.z)
  assert.equal(board.position.x, -distant.position.x)
  assert.equal(Math.abs(board.rotation.y - distant.rotation.y), Math.PI)
  assert.match(g.requestShunt(), /TH/)
  update()
  assert.equal(lamp(post('Exit S1'), 'Red'), 0xff2c17)
  assert.equal(lamp(post('Exit S1'), 'White'), 0xf3ffff)
  assert.equal(lamp(post('Exit S1'), 'Green'), 0x15312e)
  const plan = diagram(m, g.task, '', '', g)
  assert.match(plan, /data-head="S1" data-kind="Exit"[^>]+data-aspect="RedWhite"/)
  assert.match(plan, />TH</)
  g.cancelShunt()
  update()
  assert.equal(lamp(post('Exit S1'), 'White'), 0x20282c)
})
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
    b = post('Entry S2'),
    distant = post('Distant S2')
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
  assert.equal(lamp(distant, 'Yellow'), 0xffcf13)
  assert.equal(lamp(distant, 'White'), 0x20282c)
  // Park beyond H1 to clear the straight road. The opposite distant
  // must still warn of a stop, independent of the departure lamp.
  g.unit('B17').x = 747
  update()
  assert.equal(lamp(b, 'Green'), 0x1aff93)
  assert.equal(lamp(distant, 'White'), 0xf3ffff)
  assert.equal(lamp(distant, 'Yellow'), 0x342c14)
  assert.equal(lamp(post('Distant S1'), 'Yellow'), 0xffcf13)
  g.unit('B17').x = 624
  g.points('P1')
  update()
  assert.equal(lamp(b, 'Yellow'), 0xffcf13)
  assert.equal(lamp(b, 'Green'), 0x15312e)
  assert.equal(lamp(distant, 'Yellow'), 0xffcf13)
  assert.equal(lamp(distant, 'White'), 0xf3ffff)
  assert.equal(lamp(post('Exit S2'), 'Red'), 0xff2c17)
  assert.match(plan(), /data-head="S2" data-kind="Entry" data-dir="1" data-clear="true"/)
  g.throttle(3)
  for (let n = 0; n < 1500 && !g.s.block; n++) g.tick()
  update()
  assert.equal(lamp(a, 'Red'), 0xff2c17)
  assert.equal(lamp(b, 'Yellow'), 0xffcf13)
  g.brake()
  for (let i = 0; i < 1200 && !g.stopped; i++) g.tick()
  assert.match(g.requestShunt(['P1']), /permitted to B17/)
  update()
  assert.equal(lamp(b, 'Red'), 0xff2c17)
  assert.equal(lamp(b, 'White'), 0xf3ffff)
  assert.equal(lamp(b, 'Yellow'), 0x342c14)
  assert.equal(lamp(distant, 'Yellow'), 0xffcf13)
  assert.equal(lamp(distant, 'White'), 0x20282c)
  assert.equal(lamp(post('Exit S2'), 'Red'), 0xff2c17)
  assert.match(plan(), /data-head="S2" data-kind="Entry"[^>]+data-aspect="RedWhite"/)
})
test('a low head displays both lights for an occupied road, and red alone after cancellation', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const g = new Shift(m, m.tasks.find((t) => t.name === 'Shunt to B17')!)
  const scene = new Scene()
  const update = scenery(scene, g)
  const h = scene.getObjectByName('Shunt H-P1')!
  assert.match(g.requestShunt(), /permitted to B17/)
  update()
  assert.equal(lamp(h, 'Red'), 0xff2012)
  assert.equal(lamp(h, 'White'), 0xfffce1)
  g.cancelShunt()
  update()
  assert.equal(lamp(h, 'Red'), 0xff2012)
  assert.equal(lamp(h, 'White'), 0x20282c)
})
test('the plan and the 3D lamp follow the points even with the reverser set away from H-P1', () => {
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
  const h = scene.getObjectByName('Shunt H-P1')!
  function check(white: boolean) {
    update()
    assert.equal(lamp(h, 'Red'), white ? 0x451819 : 0xff2012)
    assert.equal(lamp(h, 'White'), white ? 0xfffce1 : 0x20282c)
    const plan = diagram(m, g.task, '', '', g)
    assert.ok(plan.includes('data-head="H-P1" data-kind="Shunt" data-dir="-1" data-clear="' + white + '"'))
  }
  check(false)
  g.points('P1')
  assert.equal(g.indications().length, 0)
  check(true)
  g.reverse()
  assert.equal(g.indications()[0].clear, true)
  check(true)
  g.points('P1')
  assert.equal(g.limit().stop, 'Shunt H-P1')
  check(false)
  g.reverse()
  check(false)
})
