import { signs, lengthOf, stepAlong, grabX, grabZ, stepY } from '../src/steps'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, InstancedMesh, Matrix4, Mesh, Object3D, Scene, PerspectiveCamera, Group } from 'three'
import { gauge } from '../src/gauge'
import {
  initial,
  Route,
  vehiclePose,
  SHED,
  PUMP,
  I1,
  I2,
  STORAGE_END,
  GRAIN_END,
  WAGON,
  ENGINE,
  ELECTRIC,
  Flag,
  Sim,
} from '../src/sim'
import { Crew } from '../src/crew'
import { flagman } from '../src/flagman'
import { Player } from '../src/player'

// Build the actual Three meshes in Node. Only the painting of label and
// lamp textures needs a canvas. All instance matrices and solids are real.
const noop = () => {}
const ctx = {
  fillRect: noop,
  fillText: noop,
  beginPath: noop,
  lineTo: noop,
  moveTo: noop,
  stroke: noop,
  createRadialGradient: () => ({ addColorStop: noop }),
}
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ctx }) } })
const { engine, boxcar, tanker } = await import('../src/stock')
const { electricLoco, timberWagon, timberYard } = await import('../src/freight')
const { grainElevator, grainHopper } = await import('../src/grain')
const { railways } = await import('../src/rails')
const { street } = await import('../src/street')
const { landscape } = await import('../src/landscape')
const { grounds } = await import('../src/world')
const { liquidDepot } = await import('../src/depot')
const { shed } = await import('../src/shed')

function solids(group: Object3D, visit: (b: Box3) => void) {
  group.updateMatrixWorld(true)
  const matrix = new Matrix4(),
    bounds = new Box3()
  group.traverseVisible((mesh) => {
    if (!(mesh instanceof Mesh)) return
    const g = mesh.geometry
    if (!g.boundingBox) g.computeBoundingBox()
    if (mesh instanceof InstancedMesh) {
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix)
        visit(bounds.copy(g.boundingBox).applyMatrix4(matrix.premultiply(mesh.matrixWorld)))
      }
    } else visit(bounds.copy(g.boundingBox).applyMatrix4(mesh.matrixWorld))
  })
}
function describe(b: Box3) {
  return [...b.min.toArray(), ...b.max.toArray()].map((x) => x.toFixed(2)).join(' ')
}
test('diesel, electric, loaded wagons and the entire moving flag fit the gauge', () => {
  const stock = [engine(), boxcar(), tanker(), timberWagon(), electricLoco(), grainHopper()]
  for (const [i, model] of stock.entries()) {
    solids(model.m, (b) => {
      // A two-dimensional contact shadow is painted on the ballast.
      if (b.max.y < 0.025) return
      const left = gauge.step
      const collector = i === 4 && b.max.y > gauge.roof
      assert.ok(
        b.min.x >= -left &&
          b.max.x <= gauge.step &&
          b.max.y <= (collector ? gauge.wire : gauge.roof) &&
          (!collector || Math.max(-b.min.x, b.max.x) <= gauge.collectorWidth),
        i + ' ' + describe(b),
      )
    })
  }
  const scene = new Scene(),
    draw = flagman(scene)
  const s: Sim = { ...initial('collection'), phase: 'assemble', coupled: true, handbrake: false, signalling: true }
  const f = new Player(new PerspectiveCamera(), new Group(), new Group(), new Group(), s)
  const crew = new Crew(f, s)
  const driver = new Player(new PerspectiveCamera(), new Group(), new Group(), new Group(), s)
  driver.board(s, true)
  for (const side of [-1, 1]) {
    driver.headX = side * 2.02
    draw({ ...s, signalling: false }, crew, true, driver)
    solids(scene, (b) =>
      assert.ok(b.min.x >= -gauge.step && b.max.x <= gauge.step && b.max.y < gauge.roof, 'crew ' + describe(b)),
    )
  }
  const coat = scene.getObjectByName('Flagman head')!.parent!
  const rail = scene.getObjectByName('Grip glove')!
  const shoulder = scene.getObjectByName('Grip shoulder')!
  const elbow = scene.getObjectByName('Grip elbow')!
  for (const vehicle of ['engine', 'wagon', 'tank', 'electric'] as const)
    for (const end of signs)
      for (const side of signs) {
        f.corner = { vehicle, side, end }
        const length = lengthOf(vehicle)
        for (const flag of ['stop', 'slow', 'approach'] as Flag[])
          for (let i = 0; i < 65; i++) {
            s.elapsed = i / 30
            s.flag = flag
            crew.facing = (i * Math.PI) / 32
            draw(s, crew, true)
            solids(scene, (b) =>
              assert.ok(
                Math.max(b.max.x, -b.min.x) <= gauge.step &&
                  b.max.y < gauge.roof &&
                  Math.max(b.max.z, -b.min.z) < length / 2,
                flag + ' ' + describe(b),
              ),
            )
            const glove = rail.getWorldPosition(rail.position.clone())
            assert.ok(
              Math.abs(glove.x - side * grabX) < 0.0001 &&
                Math.abs(glove.z - end * stepAlong(length)) <= grabZ + 1e-5,
            )
            assert.ok(Math.abs(glove.y - stepY - 1.14) < 0.0001)
            assert.ok(Math.abs(shoulder.position.distanceTo(elbow.position) - 0.34) < 1e-5)
            assert.ok(Math.abs(elbow.position.distanceTo(rail.position) - 0.34) < 1e-5)
            const forward = -Math.cos(crew.facing) * end
            if (Math.abs(forward) > 0.95) {
              assert.ok(
                shoulder.position.x < coat.position.x - 0.22 &&
                  scene.getObjectByName('Flag shoulder')!.position.x > coat.position.x + 0.22,
              )
              assert.ok(scene.getObjectByName('Flag glove')!.position.z * forward > 0.16)
              assert.ok(elbow.position.y < shoulder.position.y)
              assert.ok((glove.z - end * stepAlong(length)) * forward * end > 0.27)
            }
          }
      }
})

test('I1 and I2 handles move transversely with no fore-and-aft travel', () => {
  const scene = new Scene(),
    update = railways(scene)
  for (const [job, id] of [
    ['oil', 'I1'],
    ['grain', 'I2'],
  ] as const) {
    const arm = scene.getObjectByName(id + ' lever')!
    const tip = (timer: number) => {
      update({ ...initial(job), phase: 'throw', timer })
      return arm.localToWorld(arm.position.clone().set(0, 1.1, 0))
    }
    const from = tip(0),
      top = tip(0.8),
      to = tip(1.6)
    assert.ok(Math.abs(from.x - to.x) > 1.5 && top.y > from.y && top.y > to.y)
    assert.ok(Math.abs(from.z - to.z) < 0.001 && Math.abs(from.z - top.z) < 0.001)
  }
})

// Sweep a whole gauge on the bogie chord. Test both world axes and the
// two vehicle axes, so both the belly of a bend and the end throw count.
function sweep() {
  type Body = { x: number; z: number; cos: number; sin: number; length: number; wire: boolean; id: string }
  const bins = new Map<number, Body[]>()
  function road(path: Route, from: number, to: number) {
    const wire = ['main', 'one', 'two', 'loop', 'relief'].includes(String(path))
    for (const [half, base] of wire
      ? [[ELECTRIC / 2, 4.04]]
      : [
          [ENGINE / 2, 2.93],
          [WAGON / 2, 3.75],
        ]) {
      for (let at = from + half; at <= to - half; at += 0.1) {
        const p = vehiclePose(at, path, base)
        const body = {
          x: p.x,
          z: p.z,
          cos: Math.cos(p.yaw),
          sin: Math.sin(p.yaw),
          length: half + 0.05,
          wire,
          id: String(path) + ' ' + at.toFixed(1),
        }
        const bin = Math.floor(p.z / 10)
        if (!bins.has(bin)) bins.set(bin, [])
        bins.get(bin)!.push(body)
      }
    }
  }
  road(false, SHED - 9.05, 189.5)
  road('three', -67, 150)
  road('main', -245, 282)
  road('one', -273, 304)
  road('two', -273, 304)
  road('relief', -245, 282)
  road('loop', -86, 135)
  road(true, -67, STORAGE_END - 0.5)
  road('grain', I2 - 12, GRAIN_END - 0.5)
  road('oil', I1 - 12, PUMP + 14.5)
  return (b: Box3) => {
    if (b.max.y < 0.025 || b.min.y >= gauge.wire - 0.011) return
    const cx = (b.min.x + b.max.x) / 2,
      cz = (b.min.z + b.max.z) / 2
    const w = b.max.x - cx,
      d = b.max.z - cz
    const overhead = b.min.y >= gauge.roof
    const left = overhead ? gauge.collectorWidth : gauge.step
    const right = overhead ? gauge.collectorWidth : gauge.step
    const off = (right - left) / 2,
      half = (right + left) / 2
    for (let j = Math.floor((b.min.z - 9) / 10); j <= Math.floor((b.max.z + 9) / 10); j++)
      for (const p of bins.get(j) ?? []) {
        if (overhead && !p.wire) continue
        const { cos, sin, length } = p
        const x = cx - p.x - cos * off,
          z = cz - p.z + sin * off
        const u = Math.abs(sin)
        if (Math.abs(x) >= w + cos * half + u * length || Math.abs(z) >= d + u * half + cos * length) continue
        if (
          Math.abs(x * cos - z * sin) >= half + w * cos + d * u ||
          Math.abs(x * sin + z * cos) >= length + w * u + d * cos
        )
          continue
        return p.id
      }
  }
}
test('trackside solids clear both turnouts, crossover, curves, sidings, shed and all four electrified tracks', () => {
  const overlap = sweep()
  const s = { ...initial('outbound'), worksGate: 1, shedDoors: 1, traffic: [-74, 55, 82] }
  const hits = new Set<string>()
  for (const [name, build] of Object.entries({
    landscape: (scene: Scene) => {
      landscape(scene)
      // Standalone triangles are scattered grass and distant hills.
      // Keep all instanced scenery including tree trunks and crowns.
      scene.children.filter((c) => c instanceof Mesh).forEach((c) => (c.visible = false))
      return () => {}
    },
    railways,
    street,
    grounds,
    liquidDepot,
    elevator: (scene: Scene) => grainElevator(scene, grainHopper()),
    shed,
    timber: (scene: Scene) => timberYard(scene, timberWagon()),
  })) {
    const scene = new Scene()
    const update = build(scene)
    update(s)
    solids(scene, (b) => {
      const id = overlap(b)
      if (id) hits.add(name + ' ' + id + ' / ' + describe(b))
    })
  }
  assert.equal(hits.size, 0, 'Intrusions\n' + [...hits].slice(0, 150).join('\n'))
})
