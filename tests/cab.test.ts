import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Mesh, Raycaster, Scene } from 'three'
import { cabInterior, placeCab } from '../src/cab'
import { child, v } from '../src/kit'
import { signs } from '../src/steps'
import { readLayout } from '../src/yard/files'
import { bodyPose } from '../src/yard/ground'
import { Shift } from '../src/yard/shift'
import { rollingStock } from '../src/yard/view'

for (const kind of ['electric', 'passenger'] as const) {
  test(kind + ' cab stays open to the front and keeps the body in sight from either window', () => {
    const m = readLayout(readFileSync('yards/bend.json', 'utf8'))
    const task = m.tasks[0]
    task.goals = []
    task.stock = [{ id: 'V', kind, loaded: false, rail: 'C1', x: 37 }]
    const g = new Shift(m, task)
    const scene = new Scene()
    const { trackers, electric, localTrain } = rollingStock(scene, g)
    const cabs = electric?.cabs ?? localTrain!.cabs
    const cab = child(scene)
    cabInterior(cab, !!localTrain)
    const visible = () => {
      scene.updateMatrixWorld(true)
      const meshes: Mesh[] = []
      scene.traverseVisible((part) => {
        if (part instanceof Mesh && !part.material.transparent) meshes.push(part)
      })
      return meshes
    }
    for (const dir of signs) {
      g.s.dir = dir
      g.engine.x += 8
      for (const update of trackers) update(0.1)
      // On a bend the passenger cab must follow its own car's chord.
      const lead = bodyPose(g, g.engine, localTrain ? dir * 8.8 : 0)
      assert.ok(Math.abs(lead.yaw) > 0.1)
      placeCab(cab, cabs, lead, dir, true)
      const fromDesk = visible()
      const forward = v(0, 0, -1).applyQuaternion(cab.quaternion)
      const desk = cab.localToWorld(v(0.69, 3.49, 3.087))
      const throughScreen = new Raycaster(desk, forward, 0, 3)
      assert.equal(throughScreen.intersectObjects(fromDesk, false).length, 0)
      for (const side of signs) {
        const out = cab.localToWorld(v(side * 2.02, 3.2, 3.377))
        const lean = new Raycaster(desk, out.clone().sub(desk).normalize(), 0, desk.distanceTo(out))
        assert.equal(lean.intersectObjects(fromDesk, false).length, 0)
        const back = v(-side * 0.11, 0, 1)
          .normalize()
          .applyQuaternion(cab.quaternion)
        const [wall] = new Raycaster(out, back, 0, 6).intersectObjects(fromDesk, false)
        assert.ok(wall && wall.distance > 3, 'look back along the body past the open window')
      }
      // The closed front comes back when leaving the cab. The listener
      // stays at the same driving end in the external camera.
      const outside = new Raycaster(desk.clone().addScaledVector(forward, 4), forward.clone().negate(), 0, 3)
      assert.equal(outside.intersectObjects(fromDesk, false).length, 0)
      placeCab(cab, cabs, lead, dir, false)
      assert.ok(outside.intersectObjects(visible(), false).length > 0)
      assert.ok(cab.localToWorld(v(0.69, 3.49, 3.087)).distanceTo(desk) < 1e-6)
    }
  })
}
