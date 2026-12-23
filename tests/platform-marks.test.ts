import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Color, InstancedMesh, Matrix4, Mesh, Raycaster, Scene } from 'three'
import { cabInterior, placeCab } from '../src/cab'
import { desk } from '../src/desk'
import { outerX, platformX } from '../src/gauge'
import { child, v } from '../src/kit'
import { sleeperDepth, stopOffset, stopYellow } from '../src/platformMarks'
import { railways } from '../src/rails'
import { passengerStop } from '../src/service'
import { deskEye } from '../src/sight'
import { signs } from '../src/steps'
import { cabBody, Ground } from '../src/yard/ground'
import { layLadder } from '../src/yard/ladder'
import { blank, problems, world, type Layout } from '../src/yard/layout'
import { scenery } from '../src/yard/scenery'
import { Shift } from '../src/yard/shift'
import { rollingStock } from '../src/yard/view'

// Inspect the painted surfaces in the actual instanced track meshes.
function paint(scene: Scene) {
  scene.updateMatrixWorld(true)
  const matrix = new Matrix4()
  const color = new Color()
  const points = []
  for (const mesh of scene.getObjectsByProperty('isInstancedMesh', true)) {
    if (!(mesh instanceof InstancedMesh) || !mesh.instanceColor) continue
    for (let i = 0; i < mesh.count; i++) {
      mesh.getColorAt(i, color)
      if (color.r !== 1 || color.getHex() !== stopYellow) continue
      mesh.getMatrixAt(i, matrix)
      points.push(v(0, 0.5, 0).applyMatrix4(matrix).applyMatrix4(mesh.matrixWorld))
    }
  }
  return points
}

function platform(start: number, end: number) {
  const m = blank()
  m.tracks.push({ id: 'A', start, end, y: 0 })
  m.sites.push({ id: 'P1', rail: 'A', kind: 'platform', x: 0, side: -1 })
  return m
}

test('both passenger cabs see the right sleeper meet the window edge exactly at the platform call', () => {
  // One painted sleeper lies on the 112 m streaming boundary.
  const m = platform(stopOffset() - 112, 132)
  m.tracks[0].heading = 1
  m.tasks[0].stock.push({ kind: 'passenger', id: 'M1', x: 0, rail: 'A', loaded: false, reversed: true })
  const g = new Shift(m, m.tasks[0])
  const ground = new Ground(g)
  const scene = new Scene()
  const draw = scenery(scene, g)
  draw()
  const marks = paint(scene)
  assert.equal(marks.length, 2)
  assert.equal(Math.abs(g.transfers()[0].delta), 0)
  assert.equal(g.available()[0].action, 'stop')
  const { localTrain, trackers } = rollingStock(scene, g)
  for (const update of trackers) update(0)
  const cab = child(scene)
  desk(cab, true)
  cabInterior(cab, true)
  for (const end of signs) {
    g.s.cabEnd = end
    placeCab(cab, localTrain!.cabs, cabBody(g), end, true)
    scene.updateMatrixWorld(true)
    const solids: Mesh[] = []
    cab.traverseVisible((p) => {
      if (p instanceof Mesh && p.material.visible && !p.material.transparent) solids.push(p)
    })
    const ahead = marks.map((p) => cab.worldToLocal(p.clone())).filter((p) => p.z < 0)
    assert.equal(ahead.length, 1)
    const mark = ahead[0]
    assert.ok(mark.x > 0.9 && mark.x < 1.315, 'between the right fastenings and timber end')
    const eye = cab.localToWorld(v(ground.seatX, deskEye.y, deskEye.z))
    const hidden = (advance: number) => {
      const edge = cab.localToWorld(v(mark.x, mark.y, mark.z + sleeperDepth / 2 + advance))
      const ray = new Raycaster(eye, edge.sub(eye).normalize(), 0, 3)
      return ray.intersectObjects(solids, false).length > 0
    }
    assert.equal(hidden(-0.02), false, 'near edge visible just before the stop')
    assert.equal(hidden(0.02), true, 'near edge just behind the lip after the stop')
  }
})

function preview(m: Layout) {
  const g = new Shift(m, m.tasks[0])
  const scene = new Scene()
  scenery(scene, g)(world(m, m.sites[0]))
  const marks = paint(scene)
  assert.equal(marks.length, 2)
  assert.ok(marks.every((p) => p.x * p.z < 0), 'opposite sides for opposite approaches')
  return marks.sort((a, b) => a.z - b.z)
}

test('a short terminus and a paved crossing keep their marks above the covering surfaces in preview', () => {
  const m = platform(-21, 100)
  m.roads.push({ id: 'R', x: 24, x2: 24, y: -30, y2: 30 })
  const [buffer, deck] = preview(m)
  assert.ok(Math.abs(buffer.z + 21) < 0.1 && buffer.y > 1)
  assert.ok(Math.abs(deck.z - 23.9) < 0.01 && deck.y > -0.006)
  m.tracks[0].start = -24
  const [footing] = preview(m)
  assert.ok(Math.abs(footing.y + 0.04) < 0.001 && Math.abs(footing.z + stopOffset(-0.04)) < 0.001)
})

test('the yellow end follows a turnout timber or the first curve beyond a short platform road', () => {
  for (const bend of [false, true]) {
    const m = platform(-99, bend ? 21 : 90)
    m.sites[0].side = 1
    if (bend) {
      m.tracks.push({ id: 'B', start: 51, end: 165, y: -72, heading: 1 })
      m.curves = [{ id: 'C1', from: 'A', to: 'B' }]
    } else layLadder(m, m.tracks[0], 18, 1, -1, ['out', 'through', 'out'], 90, true)
    m.tasks[0].stock.push({ kind: 'passenger', id: 'M1', x: 0, rail: 'A', loaded: false })
    assert.deepEqual(problems(m, m.tasks[0]), [])
    for (const p of preview(m)) assert.ok(Math.abs(Math.abs(p.z) - stopOffset()) < 0.005)
  }
})

test('both tracks at the island platform in numbered jobs have a mark in each direction', () => {
  const scene = new Scene()
  railways(scene)
  const marks = paint(scene)
  assert.equal(marks.length, 4)
  for (const x of [outerX, platformX])
    for (const d of signs)
      assert.ok(
        marks.some(
          (p) => Math.abs(p.z - passengerStop - d * stopOffset()) < 0.001 && Math.abs(p.x - x + d * 1.109) < 0.001,
        ),
      )
})
