import { flags } from '../src/flags'
import { signs, lengthOf, stepAlong, grabX, grabZ, stepY } from '../src/steps'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  Box3,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  Raycaster,
  Scene,
  PerspectiveCamera,
  Group,
  Vector3,
} from 'three'
import { gauge } from '../src/gauge'
import { clearanceMark, track, J3 } from '../src/track'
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
  hatchOffset,
  Sim,
} from '../src/sim'
import { Crew } from '../src/crew'
import { flagman } from '../src/flagman'
import { Player } from '../src/player'

import './meshCanvas'
const { engine, boxcar, tanker } = await import('../src/stock')
const { electricLoco, timberWagon, timberYard } = await import('../src/freight')
const { passengerUnit } = await import('../src/passenger')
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
function vehicleWidth(b: Box3) {
  if (b.min.y <= gauge.lowHeight) return gauge.low
  if (b.max.y >= gauge.highFrom) return gauge.high
  return gauge.step
}
test('both handbrake windows reveal the stripes in step with the wheel, including mid-turn reversals', () => {
  for (const vehicle of [engine(), boxcar(), grainHopper(), tanker(), timberWagon()]) {
    const slides = vehicle.m.getObjectsByProperty('name', 'Handbrake slide')
    const wheels = vehicle.m.getObjectsByProperty('name', 'Handbrake wheel')
    assert.equal(slides.length, 2)
    assert.ok(slides[0].position.x * slides[1].position.x < 0)
    function check(applied: boolean, dt: number, released: number) {
      vehicle.handwheels.forEach((set) => set(applied, dt))
      vehicle.m.updateMatrixWorld(true)
      for (const slide of slides) {
        const side = Math.sign(slide.position.x)
        const wheel = wheels.find((w) => w.position.x * side > 0)!
        assert.ok(Math.abs(wheel.rotation.x / 7.78 - released) < 1e-6)
        const striped = (y: number) => {
          const ray = new Raycaster(new Vector3(3 * side, y, slide.position.z), new Vector3(-side, 0, 0))
          return ray.intersectObject(vehicle.m, true)[0]?.object === slide
        }
        assert.equal(striped(1.14), released === 0)
        assert.equal(striped(1.07), released < 1)
        assert.equal(striped(0.95), false)
      }
    }
    const halfTravel = 7.78 / 14 / 2
    check(true, 1, 0)
    check(false, halfTravel, 0.5)
    check(true, halfTravel, 0)
    check(false, 1, 1)
    check(true, halfTravel, 0.5)
    check(true, 1, 0)
  }
})
test('fouling bars sit on both gauge boundaries, square to the mean direction', () => {
  for (const branch of [true, 'grainCurve', 'three'] as const) {
    const b = clearanceMark(branch)
    const start = branch === 'three' ? J3 : 0
    const p = track(start + b.curved, branch)
    assert.ok(Math.abs(Math.abs(b.x) - gauge.step) < 1e-6)
    assert.ok(Math.abs(Math.hypot(p.x - b.x, p.z - b.z) - gauge.step) < 1e-6)
    assert.ok(Math.abs((p.x - b.x) * Math.sin(p.yaw) + (p.z - b.z) * Math.cos(p.yaw)) < 1e-6)
    assert.equal(b.yaw * 2, p.yaw)
    assert.equal(b.straight, b.z - start)
  }
})
test('both sides of each hopper show the current fill directly below the matching lid', () => {
  const hopper = grainHopper()
  for (const i of [0, 1]) {
    const bar = hopper.m.getObjectByName('Hatch ' + (i + 1) + ' fill')!
    assert.equal(bar.visible, false)
    for (const fraction of [0.5, 1]) {
      hopper.showFill(i, fraction)
      const sides: number[] = []
      solids(bar, (b) => {
        assert.ok(Math.abs(b.min.y - 2.252) < 0.001)
        assert.ok(Math.abs(b.max.y - b.min.y - 1.18 * fraction) < 0.001)
        assert.ok(Math.abs((b.min.z + b.max.z) / 2 - hatchOffset(i)) < 0.001)
        sides.push(Math.sign(b.min.x))
      })
      assert.deepEqual(sides.sort(), [-1, 1])
    }
  }
})
test('locomotives, passenger cars, loaded wagons and the entire moving flag fit the gauge', () => {
  const passenger = passengerUnit(new Scene())
  // The folding steps only deploy while stationary at a platform.
  for (const { tread } of passenger.steps) tread.visible = false
  const stock = [engine(), boxcar(), tanker(), timberWagon(), electricLoco(), grainHopper(), { m: passenger.unit }]
  for (const [i, model] of stock.entries()) {
    solids(model.m, (b) => {
      // A two-dimensional contact shadow is painted on the ballast.
      if (b.max.y < 0.025) return
      const left = vehicleWidth(b)
      const collector = (i === 4 || model.m === passenger.unit) && b.max.y > gauge.roof
      assert.ok(
        b.min.x >= -left &&
          b.max.x <= left &&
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
      assert.ok(Math.max(-b.min.x, b.max.x) <= vehicleWidth(b) && b.max.y < gauge.roof, 'crew ' + describe(b)),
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
        for (const flag of flags)
          for (let i = 0; i < 65; i++) {
            s.elapsed = i / 30
            s.flag = flag
            crew.facing = (i * Math.PI) / 32
            draw(s, crew, true)
            solids(scene, (b) =>
              assert.ok(
                Math.max(b.max.x, -b.min.x) <= vehicleWidth(b) &&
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

test('a 6 m ladder keeps the entire throw clear of stock on both roads and all slip curves', async () => {
  const { blank, size } = await import('../src/yard/layout')
  const { drawStraight } = await import('../src/yard/blocks')
  const { drawDiagonal } = await import('../src/yard/diagonal')
  const { Shift } = await import('../src/yard/shift')
  const { equipment, bodyPose } = await import('../src/yard/ground')
  const { slipTrack } = await import('../src/yard/slips')
  const m = blank()
  for (const y of [0, 6, 12, 18]) drawStraight(m, { x: -54, y }, { x: 144, y })
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: -39, loaded: false })
  drawDiagonal(m, { x: 0, y: 0 }, { x: 90, y: 18 })
  const g = new Shift(m, m.tasks[0])
  const scene = new Scene()
  const updates: (() => void)[] = []
  for (const j of g.net.junctions) slipTrack(scene, g, j, updates)
  const levers = equipment(g).filter((p) => p.kind === 'point')
  assert.equal(levers.length, 4)
  // Enclose the rotating weight and lantern in horizontal discs. Use
  // the measured mesh dimensions to include all intermediate angles.
  const parts = levers.flatMap(({ id, x, z }) => {
    const lamp = scene.getObjectByName(id + ' lantern')!
    const disc = scene.getObjectByName(id + ' weight')!
    const arm = scene.getObjectByName(id + ' lever')!
    const pivot = arm.getWorldPosition(new Vector3())
    assert.ok(Math.hypot(pivot.x - x, pivot.z - z) < 1e-5)
    const center = lamp.getWorldPosition(new Vector3())
    const weight = disc.getWorldPosition(new Vector3())
    const reach = Math.hypot(weight.x - x, weight.z - z)
    const lantern = new Box3().setFromObject(lamp)
    assert.ok(lantern.max.y <= gauge.lowHeight)
    for (const part of [lamp, disc]) {
      const painted = part.children.filter((c) => c instanceof Mesh && c.material.map)
      assert.equal(painted.length, 1)
      const mesh = painted[0]
      assert.ok(mesh instanceof InstancedMesh && mesh.count === 1)
      const paint = mesh.material
      assert.ok(paint instanceof MeshBasicMaterial && !paint.transparent && paint.depthWrite && paint.map?.generateMipmaps)
    }
    // Measure both axes in the part's own frame, before the tilt or
    // yaw inflates the world bounding box.
    const box = lamp.children.find((c) => c instanceof Mesh && c.material.map)!.clone()
    const shape = new Box3().setFromObject(box).getSize(new Vector3())
    const disk = disc.children[0].clone()
    const rim = new Box3().setFromObject(disk).getSize(new Vector3())
    return [
      { id, x, z, r: reach + Math.hypot(rim.z, rim.x) / 2 },
      { id, x: center.x, z: center.z, r: Math.hypot(shape.x, shape.z) / 2 },
    ]
  })
  g.s.points = levers.map((p) => p.id)
  for (let i = 0; i <= 8; i++) {
    g.s.elapsed = (i * 0.55) / 8
    updates.forEach((f) => f())
    for (const { id } of levers)
      assert.ok(new Box3().setFromObject(scene.getObjectByName(id + ' lever')!).max.y < gauge.lowHeight)
  }
  // From each straight, run straight ahead, across the entire ladder,
  // or turn out to an intermediate road. Include both routes at each slip.
  for (const [i, t] of m.tracks.entries())
    for (let k = i; k < m.tracks.length; k++) {
      g.s.points = i === k ? [] : [levers[i].id, levers[k].id]
      const start = { rail: t.id, x: -35 }
      const route = g.net.trace(start, 1, g.s.points)
      assert.equal(route.spans.at(-1)!.rail, m.tracks[k].id)
      for (const kind of ['passenger', 'electric', 'box', 'diesel'] as const) {
        const half = kind === 'passenger' ? 8.8 : size({ kind }) / 2
        for (let d = 0; d < route.distance - 12; d += 0.25) {
          const c = bodyPose(g, { ...g.engine, ...start, kind }, d)
          const cos = Math.cos(c.yaw),
            sin = Math.sin(c.yaw)
          for (const p of parts) {
            const x = p.x - c.x,
              z = p.z - c.z
            const across = Math.abs(x * cos - z * sin) - gauge.low
            const along = Math.abs(x * sin + z * cos) - half
            if (along > p.r || across > p.r) continue
            assert.ok(
              Math.hypot(Math.max(0, across), Math.max(0, along)) > p.r,
              p.id + ' ' + kind + ' at ' + d,
            )
          }
        }
      }
    }
})

test('opposing turnouts stagger their levers between 6 m rows and keep each action on its stand', async () => {
  const { blank, rotate, problems } = await import('../src/yard/layout')
  const { drawStraight } = await import('../src/yard/blocks')
  const { drawDiagonal } = await import('../src/yard/diagonal')
  const { Shift } = await import('../src/yard/shift')
  const { equipment } = await import('../src/yard/ground')
  const { slipTrack } = await import('../src/yard/slips')
  for (const h of [0, 1, 2, 3])
    for (const sign of [-1, 1]) {
      const m = blank()
      const at = (x: number, y: number) => rotate(h, x, y)
      for (const y of [0, 6, 12, 18]) drawStraight(m, at(-120, y), at(120, y))
      m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: -75, loaded: false })
      drawDiagonal(m, at(0, 6), at(30 * sign, 0))
      drawDiagonal(m, at(0, 12), at(30 * sign, 18))
      assert.deepEqual(problems(m, m.tasks[0]), [])
      const g = new Shift(m, m.tasks[0])
      const scene = new Scene()
      for (const j of g.net.junctions) slipTrack(scene, g, j, [])
      const levers = equipment(g).filter((p) => p.kind === 'point' && Math.abs(h % 2 ? p.x : p.z) < 10)
      assert.equal(levers.length, 2)
      const [a, b] = levers.map(({ id, x, z }) => {
        const pivot = scene.getObjectByName(id + ' lever')!.getWorldPosition(new Vector3())
        assert.ok(Math.hypot(pivot.x - x, pivot.z - z) < 1e-5)
        const box = new Box3()
        for (const part of [' stand', ' lantern', ' lever'])
          box.expandByObject(scene.getObjectByName(id + part)!)
        return box
      })
      assert.ok(!a.intersectsBox(b))
    }
})

test('I1 and I2 handles move transversely with no fore-and-aft travel', () => {
  const scene = new Scene(),
    update = railways(scene)
  const overlap = sweep()
  for (const [job, id] of [
    ['oil', 'I1'],
    ['grain', 'I2'],
  ] as const) {
    const weight = scene.getObjectByName(id + ' weight')!
    const lever = scene.getObjectByName(id + ' lever')!
    const tip = (timer: number) => {
      update({ ...initial(job), phase: 'throw', timer })
      scene.updateMatrixWorld(true)
      for (const part of [lever, scene.getObjectByName(id + ' lantern')!])
        solids(part, (b) => assert.equal(overlap(b), undefined, id + ' ' + describe(b)))
      return weight.getWorldPosition(new Vector3())
    }
    const frames = Array.from({ length: 17 }, (_, i) => tip(i / 10))
    const from = frames[0],
      top = frames[8],
      to = frames[16]
    assert.ok(Math.abs(from.x - to.x) > 0.59 && top.y > from.y && top.y > to.y)
    assert.equal(Math.sign(to.x - from.x), id === 'I1' ? -1 : 1)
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
    const half = overhead ? gauge.collectorWidth : b.max.y < gauge.lowHeight ? gauge.low : gauge.step
    for (let j = Math.floor((b.min.z - 9) / 10); j <= Math.floor((b.max.z + 9) / 10); j++)
      for (const p of bins.get(j) ?? []) {
        if (overhead && !p.wire) continue
        const { cos, sin, length } = p
        const x = cx - p.x,
          z = cz - p.z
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

test('signals, gates and crossing repeaters fit 6 m rows with a reversed neighbour on every heading', async () => {
  const { blank, local, postsFor, problems, rotate } = await import('../src/yard/layout')
  const { drawStraight } = await import('../src/yard/blocks')
  const { mainSignal } = await import('../src/yard/district')
  const { mainHeads, signalPost } = await import('../src/yard/signalling')
  const { equipment } = await import('../src/yard/ground')
  const { Shift } = await import('../src/yard/shift')
  const { scenery } = await import('../src/yard/scenery')
  for (const h of [0, 1, 2, 3]) {
    const m = blank()
    const point = (x: number, y: number) => rotate(h, x, y)
    drawStraight(m, point(-90, 0), point(90, 0))
    drawStraight(m, point(90, 6), point(-90, 6))
    drawStraight(m, point(-90, 15), point(90, 15))
    const [t, u] = m.tracks
    m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: t.id, x: -72, loaded: false })
    m.shunts = [{ id: 'H1', rail: t.id, x: -51, facing: 1 }]
    const b = point(0, 39)
    m.roads.push({ id: 'R', ...point(0, -30), x2: b.x, y2: b.y })
    m.gates = [
      { id: 'G1', rail: t.id, x: 51 },
      { id: 'G2', rail: u.id, x: -51 },
    ]
    mainSignal(m, t, 1)
    mainSignal(m, u, -1)
    assert.deepEqual(problems(m, m.tasks[0]), [])
    const g = new Shift(m, m.tasks[0])
    const here = (p: { x: number; z: number }) => local(t, { x: p.z, y: -p.x })
    assert.deepEqual(mainHeads(m).map(here), [
      { x: 90.6, y: 3 },
      { x: 90, y: 9.4 },
    ])
    assert.deepEqual(here(signalPost(m, m.shunts[0], 1)), { x: -51, y: 2.68 })
    const hinges = equipment(g)
      .filter((p) => p.kind === 'gate')
      .map(here)
      .sort((a, b) => a.y - b.y)
    assert.deepEqual(
      hinges.map((p) => +p.y.toFixed(2)),
      [-2.7, 2.7, 3.3, 8.7],
    )
    assert.deepEqual(
      postsFor(m, m.gates[0]).map((p) => local(t, p).y),
      [-3, 3],
    )
    if (h !== 0) continue
    const scene = new Scene()
    g.s.openGates = ['G1', 'G2']
    scenery(scene, g)()
    scene.updateMatrixWorld(true)
    const gate1 = scene.getObjectsByProperty('name', 'Gate G1').find((p) => p.position.x < 0)!
    const gate2 = scene.getObjectsByProperty('name', 'Gate G2').find((p) => p.position.x > -6)!
    assert.ok(!new Box3().setFromObject(gate1).intersectsBox(new Box3().setFromObject(gate2)))
    const inner = scene
      .getObjectsByProperty('name', 'Rail repeater')
      .filter((p) => Math.abs(p.getWorldPosition(new Vector3()).x + 3) < 1e-6)
    assert.equal(inner.length, 2)
    for (const post of [
      ...inner,
      gate1,
      gate2,
      scene.getObjectByName('Exit S1')!,
      scene.getObjectByName('Shunt H1')!,
    ]) {
      solids(post, (b) => {
        const clearance =
          b.max.y < gauge.lowHeight ? gauge.low : b.min.y > gauge.highFrom ? gauge.high : gauge.step
        assert.ok(b.max.x <= -clearance && b.min.x >= -6 + clearance, post.name + ' ' + describe(b))
      })
    }
  }
})

test('editor crossings face both roads and rails, with separate cabinets and alternating lights', async () => {
  const { Vector3 } = await import('three')
  const { readFileSync } = await import('node:fs')
  const { readLayout } = await import('../src/yard/files')
  const { Shift } = await import('../src/yard/shift')
  const { equipment } = await import('../src/yard/ground')
  const { scenery } = await import('../src/yard/scenery')
  const m = readLayout(readFileSync(new URL('../yards/sajo.json', import.meta.url), 'utf8'))
  const g = new Shift(m, m.tasks[0])
  const scene = new Scene()
  const update = scenery(scene, g)
  update()
  scene.updateMatrixWorld(true)
  const posts = (name: string) => scene.getObjectsByProperty('name', name)
  assert.equal(posts('Fouling bar').length, 2)
  const stops = posts('Buffer stop')
  assert.equal(stops.length, 4)
  for (const stop of stops) {
    const rear = stop.localToWorld(new Vector3(0, -0.18, 1.555))
    let supported = false
    solids(stop, (b) => {
      if (b.containsPoint(rear)) supported = true
    })
    assert.ok(supported)
  }
  const colour = (p: Object3D, name: string) => {
    const lens = p.getObjectByName(name)
    assert.ok(lens instanceof Mesh)
    return lens.material.color.getHex()
  }
  const roads = posts('Road signal'),
    rails = posts('Rail repeater')
  assert.equal(roads.length, 2)
  assert.equal(rails.length, 2)
  assert.equal(posts('R3 cabinet').length, 2)
  for (const road of roads) {
    assert.ok(road.getWorldDirection(new Vector3()).x * Math.sign(road.position.x) > 0.99)
    assert.equal(colour(road, 'Road left'), colour(road, 'Road right'))
  }
  for (const rail of rails) {
    assert.ok(rail.getWorldDirection(new Vector3()).z * Math.sign(rail.position.z - 76) > 0.99)
    assert.equal(colour(rail, 'Rail red'), 0xff2316)
    assert.equal(colour(rail, 'Rail green'), 0x102f23)
  }
  for (const device of equipment(g)) {
    if (device.kind === 'road') {
      assert.ok(posts('R3 cabinet').some((c) => c.position.x === device.x && c.position.z === device.z))
    } else if (device.kind === 'point') {
      const lever = scene.getObjectByName(device.id + ' lever')!
      const base = scene.getObjectByName(device.id + ' stand')!
      const pivot = lever.getWorldPosition(new Vector3())
      assert.ok(pivot.distanceTo(new Vector3(device.x, 0.36, device.z)) < 0.001)
      assert.ok(new Box3().setFromObject(base).containsPoint(pivot))
      let faces = 0
      base.traverse((o) => {
        if (!(o instanceof Mesh) || o.geometry.type !== 'PlaneGeometry') return
        assert.ok(o.castShadow && !o.material.transparent)
        faces++
      })
      assert.equal(faces, 2)
      const lamp = scene.getObjectByName(device.id + ' lantern')!
      const disc = scene.getObjectByName(device.id + ' weight')!
      const centre = lamp.getWorldPosition(new Vector3())
      assert.ok(Math.abs(centre.x - pivot.x) < 0.001 && centre.y > pivot.y)
      const whiteUp = () => disc.localToWorld(new Vector3(0, 0.12, 0)).y > disc.getWorldPosition(new Vector3()).y
      assert.ok(whiteUp())
      assert.ok(Math.abs(lamp.rotation.y) < 1e-6)
      const angle = lever.rotation.z
      assert.equal(disc.parent, lever)
      const fixed = disc.quaternion.clone()
      g.points(device.id)
      g.s.elapsed += 0.275
      update()
      assert.ok(Math.abs(lever.rotation.z) < 1e-6)
      assert.ok(Math.abs(Math.abs(lamp.rotation.y) - Math.PI / 4) < 1e-6)
      assert.ok(disc.quaternion.equals(fixed))
      g.s.elapsed += 0.325
      update()
      assert.ok(angle * lever.rotation.z < 0)
      assert.ok(!whiteUp())
      assert.ok(disc.quaternion.equals(fixed))
      assert.ok(Math.abs(Math.abs(lamp.rotation.y) - Math.PI / 2) < 1e-6)
      assert.ok(lamp.getWorldPosition(new Vector3()).distanceTo(centre) < 1e-6)
      const weight = disc.getWorldPosition(new Vector3())
      assert.equal(Math.sign(weight.x - pivot.x), device.id === 'P1' ? 1 : -1)
    }
  }
  g.road('R3')
  g.s.elapsed = 2.4
  update()
  for (const rail of rails) {
    assert.equal(colour(rail, 'Rail red'), 0x491b16)
    assert.equal(colour(rail, 'Rail green'), 0x11ff75)
  }
  for (const road of roads) {
    assert.equal(colour(road, 'Road left'), 0xff2013)
    assert.equal(colour(road, 'Road right'), 0x431b1b)
  }
  g.s.elapsed += 0.45
  update()
  for (const road of roads) {
    assert.equal(colour(road, 'Road left'), 0x431b1b)
    assert.equal(colour(road, 'Road right'), 0xff2013)
  }
})

test('both railheads meet the straights at grid and legacy ladder turnouts', async () => {
  const { blank, ends, world } = await import('../src/yard/layout')
  const { layLadder } = await import('../src/yard/ladder')
  const { Shift } = await import('../src/yard/shift')
  const { slipTrack } = await import('../src/yard/slips')
  const { gauge: half, headWidth, bladeLength } = await import('../src/points')
  const { beside } = await import('../src/sight')
  for (const grid of [true, false])
    for (const dir of [-1, 1] as const)
      for (const side of [-1, 1] as const) {
        const m = blank()
        m.tracks.push({ id: 'T1', start: -81, end: 81, y: 0, heading: dir > 0 ? 0 : 1 })
        layLadder(m, m.tracks[0], -51 * dir, dir, side, ['out', 'through', 'out'], 90, grid)
        const g = new Shift(m, m.tasks[0])
        // P1 branches off the straight, P2 off the diagonal. Isolate each
        // assembly so the neighbouring plain rails cannot mask a gap.
        for (const id of ['P1', 'P2']) {
          const scene = new Scene()
          const j = g.net.junctions.find((q) => q.arms[0]?.id === id)!
          const updates: (() => void)[] = []
          const cuts = slipTrack(scene, g, j, updates)
          assert.equal(cuts.length, 2)
          scene.updateMatrixWorld(true)
          const check = (rail: string, x: number) => {
            const p = world(m, { rail, x })
            for (const sign of [-1, 1])
              for (const edge of [-1, 1]) {
                const a = beside(p, sign * half + edge * (headWidth / 2 - 0.003), 0)
                const ray = new Raycaster(new Vector3(a.x, 0.1, a.z), new Vector3(0, -1, 0), 0, 0.11)
                const where = `${id} at ${rail} ${x} (grid ${grid}, ${dir}, ${side})`
                assert.ok(ray.intersectObject(scene).length, where)
              }
          }
          for (const c of cuts) {
            const e = ends(m, j.arms[0]).find((n) => n.rail.id === c.id)!
            const end = e.stub ? -e.dir : e.dir
            check(c.id, end > 0 ? c.end - 0.01 : c.start + 0.01)
          }
          const toe = ends(m, j.arms[0]).find((e) => !e.stub)!
          for (const d of [bladeLength - 1.5, bladeLength + 0.02]) check(toe.rail.id, toe.x + toe.dir * d)
          assert.match(g.points(id), /Diverging/)
          g.s.elapsed += 0.6
          for (const update of updates) update()
          scene.updateMatrixWorld(true)
          for (const d of [bladeLength - 1.5, bladeLength - 0.02, bladeLength + 0.02, j.length - 0.01])
            check(id, toe.dir > 0 ? d : j.length - d)
        }
      }
})

test('open slip blades clear the stock rails from tip to heel on new and legacy diamonds', async () => {
  const { junctions } = await import('../src/yard/layout')
  const { diamondPlan } = await import('../src/yard/slips')
  const { gauge: half, headWidth } = await import('../src/points')
  for (const slope of [5, 3]) {
    const rail = { id: 'A', start: -75, end: 75, y: 0 }
    const [j] = junctions({
      version: 1,
      name: 'Crossing',
      tracks: [rail],
      diagonals: [{ ...rail, id: 'X', slope, origin: 0 }],
      switches: [],
      sites: [],
      roads: [],
      tasks: [],
    })
    const q = diamondPlan(j)
    for (const curved of [true, false]) {
      const open = curved ? 0 : 1
      // Measure normal to the neighbouring straight or circular stock rail,
      // accounting for both railhead widths, including the blade taper.
      const clearance = (f: number, progress: number) => {
        const { x, z, width } = q.blade(curved, f, progress)
        const separation = curved
          ? (x - q.straight(z, -1)) * q.c
          : Math.hypot(j.radius / q.c - x, z) - (j.radius - half)
        return separation - (width + headWidth) / 2
      }
      assert.ok(Math.abs(clearance(0, 1 - open)) < 0.001)
      assert.ok(Math.abs(clearance(0, open) - 0.128) < 0.003)
      assert.ok(clearance(1, open) > 0.11)
      for (let i = 0; i <= 128; i++) {
        const gap = clearance(i / 128, open)
        assert.ok(gap > 0.09, `1:${slope} slip pinches to ${gap} m at ${i}/128`)
      }
      const heel = q.blade(curved, 1, open)
      assert.deepEqual(heel, q.blade(curved, 1, 1 - open))
      assert.ok(Math.abs(heel.x - (curved ? q.arc(q.heel, -1) : q.straight(q.heel, 1))) < 1e-8)
    }
  }
})

test('one central double-slip lever drives the lantern, rocker and four blade pairs together', async () => {
  const { readFileSync } = await import('node:fs')
  const { readLayout } = await import('../src/yard/files')
  const { Shift } = await import('../src/yard/shift')
  const { equipment } = await import('../src/yard/ground')
  const { scenery } = await import('../src/yard/scenery')
  const { diamondPlan } = await import('../src/yard/slips')
  const { world } = await import('../src/yard/layout')
  const { gauge: half } = await import('../src/points')
  const m = readLayout(readFileSync(new URL('../yards/ladder.json', import.meta.url), 'utf8'))
  const scene = new Scene(),
    g = new Shift(m, m.tasks[0]),
    update = scenery(scene, g)
  update()
  scene.updateMatrixWorld(true)
  const devices = equipment(g).filter((p) => p.kind === 'point')
  assert.deepEqual(devices.map((d) => d.id).sort(), ['P1', 'P2', 'P3'])
  for (const name of ['lever', 'lantern', 'stretcher']) assert.ok(!scene.getObjectByName('P4 ' + name))
  assert.ok(!scene.getObjectByName('P5 lever'))
  const j = g.net.junctions.find((j) => j.through)!
  const q = diamondPlan(j)
  const diamond = scene.getObjectByName('T2 / X1 diamond')!
  const pairs = diamond.children.filter((p): p is InstancedMesh => p instanceof InstancedMesh && p.count === 128)
  assert.equal(pairs.length, 4)
  // Probe the visible railheads, not just the route graph. At both joints
  // on both roads, each running rail must meet the incoming straight.
  const steelAt = (p: Vector3) =>
    new Raycaster(p, new Vector3(0, -1, 0), 0, 0.119).intersectObject(diamond).length > 0
  for (const z of j.zones)
    for (const end of [-1, 1])
      for (const side of [-1, 1]) {
        const p = world(m, { rail: z.rail.id, x: z.mid + end * (q.cut - 0.012) })
        assert.ok(
          steelAt(new Vector3(p.x + side * half * Math.cos(p.yaw), 0.1, p.z - side * half * Math.sin(p.yaw))),
        )
      }
  for (const end of [-1, 1])
    for (const side of [-1, 1]) {
      const check = (x: number) => steelAt(diamond.localToWorld(new Vector3(side * x, 0.1, end * q.nose)))
      const stock = q.G + q.k * q.nose
      assert.ok(check(stock) && check(stock - 0.131 / q.c))
      assert.ok(!check(stock - 0.066 / q.c))
      assert.ok(check(0) && check(0.144) && !check(0.074))
    }
  const pos = (pair: InstancedMesh, index: number) => {
    const mat = new Matrix4()
    pair.getMatrixAt(index, mat)
    return new Vector3().setFromMatrixPosition(mat)
  }
  for (const d of devices) {
    const obj = (part: string) => scene.getObjectByName(d.id + ' ' + part)!
    const lever = obj('lever'),
      lamp = obj('lantern'),
      rod = obj('stretcher'),
      weight = obj('weight')
    const pivot = lever.getWorldPosition(new Vector3())
    assert.ok(pivot.distanceTo(new Vector3(d.x, 0.36, d.z)) < 1e-5)
    assert.equal(weight.parent, lever)
    if (d.id === 'P3') {
      const local = diamond.worldToLocal(pivot.clone())
      assert.ok(Math.abs(local.z) < 1e-6 && local.x > gauge.step && local.x <= 3.25 + 1e-6)
      const lampPosition = diamond.worldToLocal(lamp.getWorldPosition(new Vector3()))
      assert.ok(Math.abs(lampPosition.z) < 0.55 && Math.abs(lampPosition.x - local.x) < 1e-6)
      assert.ok(Math.abs(lamp.rotation.y) < 1e-8)
    }
    const fixed = weight.quaternion.clone()
    const tips = pairs.map((p) => pos(p, 1))
    const x = rod.position.x,
      initial = lever.rotation.z
    assert.match(g.points(d.id), /Diverging/)
    g.s.elapsed += 0.275
    update()
    assert.ok(Math.abs(lever.rotation.z) < 1e-6 && Math.abs(rod.position.x) < 1e-6)
    assert.ok(Math.abs(Math.abs(lamp.rotation.y) - Math.PI / 4) < 1e-6)
    assert.ok(weight.quaternion.equals(fixed))
    const moved = pairs.filter((p, i) => pos(p, 1).distanceTo(tips[i]) > 0.05)
    assert.equal(moved.length, d.id === 'P3' ? 4 : 0)
    g.s.elapsed += 0.275
    update()
    assert.ok(Math.abs(lever.rotation.z + initial) < 1e-6 && Math.abs(rod.position.x + x) < 1e-6)
    assert.ok(Math.abs(Math.abs(lamp.rotation.y) - Math.PI / 2) < 1e-6)
    assert.ok(weight.quaternion.equals(fixed))
    if (d.id === 'P3') {
      assert.ok(Math.abs(obj('return rod').position.x + rod.position.x) < 1e-6)
      assert.ok(Math.abs(obj('rocker').rotation.y) > 0.1)
    }
    for (const p of moved) assert.ok(pos(p, 1).distanceTo(tips[pairs.indexOf(p)]) > 0.115)
  }
})
