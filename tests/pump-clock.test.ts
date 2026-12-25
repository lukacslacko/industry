import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Vector3 } from 'three'
import { blank, world } from '../src/yard/layout'
import { Shift, transferTime } from '../src/yard/shift'
import { scenery } from '../src/yard/scenery'
import { beside, bodyPose } from '../src/yard/ground'
import { clockText, localTime } from '../src/time'
import { desk } from '../src/desk'
import { Model } from '../src/kit'

test('the yard hose couples to either outlet, follows stopping error and stows after release', () => {
  for (const side of [-1, 1] as const) {
    const m = blank()
    m.tracks = [{ id: 'T1', heading: side === 1 ? 1 : 0, start: -60, end: 60, y: 3 }]
    const t = m.tasks[0]
    t.stock = [
      { id: 'D1', kind: 'diesel', rail: 'T1', x: -40, loaded: false },
      { id: 'T21', kind: 'tank', rail: 'T1', x: 1.1, loaded: true },
    ]
    m.sites = [{ id: 'L1', kind: 'oil', rail: 'T1', x: 0, side }]
    const g = new Shift(m, t)
    const scene = new Scene()
    const draw = scenery(scene, g)
    const nozzle = scene.getObjectByName('Pump nozzle')!
    const at = () => {
      draw()
      return nozzle.getWorldPosition(new Vector3())
    }
    const home = at()
    assert.ok(home.distanceTo(new Vector3(world(m, m.sites[0]).x, 1, 0)) > 3)
    const tank = g.unit('T21')
    for (const reversed of [undefined, true] as const) {
      tank.reversed = reversed
      tank.x = reversed ? -1.19 : 1.1
      assert.match(g.start(), /T21/)
      g.s.service!.time = transferTime / 2
      const pose = bodyPose(g, tank)
      const outlet = beside(pose, (reversed ? side : -side) * 1.75, 1)
      assert.ok(at().distanceTo(new Vector3(outlet.x, 1.415, outlet.z)) < 1e-6)
      while (g.s.service) g.tick()
      assert.deepEqual(at(), home)
    }
  }
})

test('dashboard clocks and civil time use local hours, minutes and seconds across midnight', () => {
  for (const electric of [true, false]) {
    const panel = new Model()
    desk(panel, electric)
    assert.ok(panel.getObjectByName('Cab clock'))
  }
  const time = localTime(new Date(2026, 8, 24, 23, 59, 58, 950))
  assert.equal(clockText(time), '23:59:58')
  assert.equal(clockText(time + 4), '00:00:02')
})
