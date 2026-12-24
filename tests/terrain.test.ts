import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, DirectionalLight, Scene, InstancedMesh, Mesh, Vector3 } from 'three'
import { Model, paint, withSeed } from '../src/kit'
import { tree } from '../src/planting'
import { focusSun } from '../src/sky'
import { distantLand, tileSize } from '../src/yard/distance'
import { blank, geometry, problems, type Landscape } from '../src/yard/layout'
import { readLayout, output } from '../src/yard/files'
import { mainSignal, placeStation, linkStations } from '../src/yard/district'
import { Stream } from '../src/yard/stream'
import { Land, relief, riverPath, waterLevel } from '../src/yard/landform'
import { lineEquipment } from '../src/yard/line'
import { hillContours } from '../src/yard/contours'
import { Shift } from '../src/yard/shift'

const hill: Landscape = { id: 'Hill', kind: 'hill', x: -100, y: -100, x2: 100, y2: 100, height: 32 }
const river: Landscape = { id: 'River', kind: 'river', x: 10, y: -125, x2: 15, y2: 125, width: 20 }
const plot: Landscape = { id: 'Plot', kind: 'field', x: -72, y: -53, x2: 72, y2: 53 }

test('fields remember crop and row direction across edits, search and JSON import', async () => {
  const { farm, fieldAt, nearby } = await import('../src/yard/landform')
  const { landscapeShape } = await import('../src/yard/drawing')
  const { matches, places } = await import('../src/yard/find')
  const turn: Landscape = { ...plot, rows: 'y', crop: 'green', id: 'Plot2' }
  const expected = [plot, turn]
  const m = readLayout(output({ ...blank(), terrain: expected }))
  assert.deepEqual(m.terrain, expected)
  const land = new Land(m)
  assert.equal(farm(plot).vertical, false)
  assert.equal(farm({ ...plot, x2: -4 }).vertical, true)
  assert.equal(farm(turn).vertical, true)
  assert.equal(farm(plot).crop, 'grain')
  assert.equal(fieldAt(land.fields, 6, 18)?.crop, 'green')
  assert.equal(fieldAt(land.fields, 79, 0), undefined)
  assert.deepEqual(nearby(land.fields, 130, 4, 96), [])
  assert.equal(nearby(land.fields, 100, 4, 96).length, 2)
  assert.notEqual(landscapeShape(turn), landscapeShape({ ...turn, rows: 'x' }))
  assert.notEqual(landscapeShape(turn), landscapeShape({ ...turn, crop: 'soil' }))
  assert.deepEqual(
    matches(places(m, 0), 'wheat').map((p) => p.id),
    ['Plot'],
  )
  for (const props of [{ crop: '__proto__' }, { rows: 'z' }, { kind: 'hill', crop: 'grain' }]) {
    assert.throws(() => readLayout(JSON.stringify({ ...m, terrain: [{ ...plot, ...props }] })), /Invalid scenery/)
  }
})

test('raised crop rows follow the ground and leave space at water, woodland and infrastructure', async () => {
  const { furrows } = await import('../src/yard/crops')
  const { edgeDistance } = await import('../src/yard/landform')
  for (const rows of ['x', 'y'] as const) {
    const m = blank()
    m.terrain = [river, { ...plot, rows }, { kind: 'woods', id: 'W', x: -46, y: -46, x2: -24, y2: -20 }]
    m.tracks.push({ id: 'A', start: -96, end: 96, y: 0 })
    m.roads.push({ id: 'R', x: -90, x2: 90, y: 21, y2: 21 })
    m.town = [{ id: 'H', x: -28, y: 36, building: 'house', variant: 0, heading: 0 }]
    const land = new Land(m)
    const model = new Model()
    furrows(model, land, 0, 0, tileSize, land.fields)
    const mesh = model.children[0]
    assert.ok(mesh instanceof Mesh)
    const pos = mesh.geometry.attributes.position
    assert.ok(pos.count > 500)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getZ(i),
        y = -pos.getX(i)
      assert.ok(land.space(x, y, 0.6))
      assert.ok(edgeDistance(land.woods[0], x, y) > -2)
      assert.ok(Math.abs(pos.getY(i) - land.height(x, y)) < 1.6)
    }
  }
})

test('a field can cross a ridge without putting raised rows on the rocky slope', async () => {
  const { furrows } = await import('../src/yard/crops')
  const m = blank()
  for (const height of [8, 155]) {
    m.terrain = [plot, { ...hill, height }]
    const land = new Land(m)
    const model = new Model()
    furrows(model, land, 20, 20, 18, land.fields)
    assert.equal(land.arable(20, 20, land.height(20, 20)), height === 8)
    assert.equal(model.children.length > 0, height === 8)
  }
})

test('distant branches keep their transforms and colours when approaching the same tree', () => {
  for (const poplar of [true, false]) {
    function parts(detail: true | 'canopy') {
      const m = new Model()
      withSeed(731, () => tree(m, 1, 2, 10, poplar, 0, detail))
      const result = new Set<string>()
      for (const mesh of m.finish().children as InstancedMesh[]) {
        for (let i = 0; i < mesh.count; i++) {
          const transform = mesh.instanceMatrix.array.slice(i * 16, i * 16 + 16)
          const colour = mesh.instanceColor!.array.slice(i * 3, i * 3 + 3)
          result.add(transform.join(',') + '/' + colour.join(','))
        }
      }
      return result
    }
    const near = parts(true)
    const canopy = parts('canopy')
    assert.ok(canopy.size >= 6 && near.size > canopy.size)
    for (const part of canopy) assert.ok(near.has(part))
  }
})

test('canopy shade meets across tile boundaries and survives changes in model detail', async () => {
  const { Woodland } = await import('../src/yard/woodland')
  const m = blank()
  m.terrain = [{ kind: 'woods', id: 'W', x: -180, y: -180, x2: 180, y2: 180 }]
  const wood = new Woodland(new Land(m))
  const original = wood.shade(0, 0, 2)
  const side = tileSize / 2 + 1
  assert.ok(original.some((v) => v > 0.3))
  assert.ok(original.every((v) => v >= 0 && v <= 0.5))
  const east = wood.shade(tileSize, 0, 2)
  const north = wood.shade(0, -tileSize, 2)
  for (let i = 0; i < side; i++) {
    assert.equal(original[i * side + side - 1], east[i * side])
    assert.equal(original[i], north[north.length - side + i])
  }
  for (const detail of [2, 1, 0]) {
    const model = new Model()
    wood.draw(model, 0, 0, detail)
    assert.ok(model.children.length > 0)
    assert.ok(model.children.every((tree) => tree.castShadow && tree.receiveShadow))
  }
  assert.deepEqual(original, wood.shade(0, 0, 2))
  assert.deepEqual(original, new Woodland(new Land(m)).shade(0, 0, 2))
})

test('contours follow separate summits without bridging the saddles between them', () => {
  const a = { ...hill, x: 11, x2: 700, y: 22, y2: 200 }
  const levels = [0.06, 0.38, 0.7]
  const rings = hillContours(a, levels)
  assert.equal(rings[0].length, 1)
  assert.ok(rings[2].length > 1)
  assert.deepEqual(rings, hillContours({ ...a, x: a.x2, x2: a.x, y: a.y2, y2: a.y }, levels))
  for (const lines of rings)
    for (const line of lines) {
      assert.ok(line.length >= 4)
      for (const [i, p] of line.entries()) {
        const q = line[(i + 1) % line.length]
        assert.ok(p.x > a.x && p.x < a.x2 && p.y > a.y && p.y < a.y2)
        assert.ok(Math.hypot(p.x - q.x, p.y - q.y) < 8)
      }
    }
})

test('terrain uses a continuous ridge with cuttings around the permanent way', () => {
  const map = blank()
  map.terrain = [hill]
  map.tracks.push({ id: 'A', start: -90, end: 90, y: 0 })
  map.roads.push({ id: 'R', x: -90, x2: 90, y: 50, y2: 50 })
  const land = new Land(map)
  for (const x of [-90, -65, 0, 45, 90]) {
    assert.equal(relief(hill, x, -100), 0)
    assert.equal(relief(hill, x, 100), 0)
    assert.ok(land.height(x, 0) < 0)
    assert.ok(land.height(x, 50) < 0)
  }
  assert.ok(land.height(0, -25) > 6)
  assert.ok(Math.abs(land.height(0, -25) - land.height(0.001, -25)) < 0.01)
  assert.ok(relief(hill, 0, 0) > 10)
  assert.equal(relief({ ...hill, height: 64 }, 0, 0), 2 * relief(hill, 0, 0))
})

test('moving an old river preserves its bends, changing its shape preserves its ends', async () => {
  const { nextShape, stretchArea } = await import('../src/yard/geography')
  const original = riverPath(river)
  const moved = stretchArea(river, 'move', { x: 4700, y: -993 })
  const points = riverPath(moved)
  for (const [i, p] of original.entries()) {
    assert.ok(Math.abs(points[i].x - p.x - 4700) < 1e-8)
    assert.ok(Math.abs(points[i].y - p.y + 993) < 1e-8)
  }
  const changed = riverPath({ ...moved, seed: nextShape(moved) })
  assert.deepEqual(changed[0], points[0])
  assert.deepEqual(changed.at(-1), points.at(-1))
  assert.ok(changed.some((p, i) => Math.abs(points[i].x - p.x) > 4))
  assert.equal(river.seed, undefined)
})

test('shape variations share contours, shorelines and woodland edges with the plan and round-trip', async () => {
  const { nextShape } = await import('../src/yard/geography')
  const { areaBox, outline, edgeDistance } = await import('../src/yard/landform')
  const { landscapeShape } = await import('../src/yard/drawing')
  for (const kind of ['lake', 'woods', 'hill', 'river'] as const) {
    const a = { kind, id: 'Lot', x: -350, y: -190, x2: -110, y2: -25 }
    const changed = { ...a, seed: nextShape(a) }
    assert.notEqual(landscapeShape(changed), landscapeShape(a))
    const map = readLayout(output({ ...blank(), terrain: [changed] }))
    assert.deepEqual(map.terrain, [changed])
    assert.equal(landscapeShape(changed), landscapeShape(map.terrain![0]))
    const land = new Land(map)
    if (kind === 'hill') assert.notEqual(relief(a, -230, -96), relief(changed, -230, -96))
    if (kind === 'lake' || kind === 'woods')
      for (const p of outline(areaBox(changed))) {
        const d = kind === 'lake' ? land.banks.distance(p.x, p.y) : edgeDistance(land.woods[0], p.x, p.y)
        assert.ok(Math.abs(d) < 1e-5)
      }
    for (const seed of [-1, 0x100000000, 2.5])
      assert.throws(() => readLayout(output({ ...map, terrain: [{ ...a, seed }] })), /scenery/)
  }
})

test('river endpoints, winding channel and level bridge clearance share a centreline', () => {
  const map = blank()
  map.terrain = [hill, river]
  const points = riverPath(river)
  const land = new Land(map)
  assert.deepEqual(points[0], { x: 10, y: -125 })
  assert.deepEqual(points.at(-1), { x: 15, y: 125 })
  assert.ok(points.some((p) => Math.abs(p.x - 12.5) > 4))
  for (const p of points) {
    assert.ok(land.height(p.x, p.y) < -1)
    assert.ok(land.banks.distance(p.x, p.y) <= -9.99)
    assert.ok(!land.space(p.x, p.y, 1))
  }
  assert.throws(() => readLayout(output({ ...map, terrain: [{ ...hill, height: -1 }] })), /scenery/)
  assert.throws(() => readLayout(output({ ...map, terrain: [{ ...river, width: 500 }] })), /scenery/)
})

test('a multi-kilometre line and station tracks round-trip, validate and support a shift', () => {
  const m = blank()
  placeStation(m, { x: -12000, y: 7000 })
  placeStation(m, { x: 16000, y: 7500 })
  mainSignal(m, m.tracks[0], 1)
  mainSignal(m, m.tracks[1], -1)
  linkStations(m, { rail: 'T1', end: 1 }, { rail: 'T2', end: -1 })
  m.tracks[0].start = -20000
  m.tasks[0].stock.push({ id: 'D', kind: 'diesel', rail: 'T1', x: -12000, loaded: false })
  const map = readLayout(output(m))
  assert.deepEqual(problems(map, map.tasks[0]), [])
  const line = geometry(map, map.curves![0])
  assert.ok(line.length > 27840)
  const land = new Land(map)
  const mid = line.at(line.length / 2)
  assert.ok(!land.space(mid.z, -mid.x, 1))
  assert.ok(land.space(mid.z, -mid.x + 25, 1))
  const g = new Shift(map, map.tasks[0])
  assert.equal(g.limit().stop, 'Signal K1')
  m.tracks[0].start = -25001
  assert.throws(() => readLayout(output(m)), /25000/)
})

test('ordinary unwired track gets a supported deck only over water', () => {
  for (const kind of ['river', 'lake', 'woods'] as const) {
    const map = blank()
    map.tracks.push({ id: 'A', start: -125, end: 125, y: 0 })
    map.terrain = [kind === 'river' ? river : { ...river, kind, x: -40, x2: 40 }]
    const scene = new Scene(),
      stream = new Stream(scene)
    lineEquipment(scene, new Shift(map, map.tasks[0]), new Land(map), stream)
    stream.update(0, 0)
    const b = new Box3().setFromObject(scene)
    if (kind === 'woods') assert.ok(b.isEmpty())
    else {
      assert.ok(b.min.y < waterLevel && b.max.y > 0.8)
      assert.ok(b.min.z > -60 && b.max.z < 60)
      assert.ok(b.min.x > -2.8 && b.max.x < 2.8)
    }
  }
})

test('the scenery stream releases old buffers and only builds sections near the camera', () => {
  const scene = new Scene(),
    stream = new Stream(scene)
  let builds = 0,
    disposed = 0
  for (let i = 0; i < 100; i++)
    stream.add(i * 1000, 0, 400, (m) => {
      builds++
      m.box(0, i * 1000, 0, 0, 1, 1, 1)
    })
  stream.update(0, 0)
  scene.traverse((n) => {
    if (n instanceof InstancedMesh) n.addEventListener('dispose', () => disposed++)
  })
  stream.update(30, 0)
  assert.equal(builds, 1)
  stream.update(9000, 0)
  assert.equal(disposed, 1)
  assert.equal(builds, 2)
  assert.equal(scene.children.length, 1)
})

test('distant ground has a watertight two-metre rim and covers exactly one tile', () => {
  const m = blank()
  m.terrain = [hill, river]
  const model = new Model(),
    land = new Land(m)
  distantLand(model, land, 0, 0)
  const ground = model.children[0]
  assert.ok(ground instanceof Mesh)
  assert.ok(model.children.every((surface) => surface.receiveShadow))
  const pos = ground.geometry.attributes.position
  const index = ground.geometry.index!
  const rim = new Set<string>()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getZ(i),
      y = -pos.getX(i)
    if (Math.max(Math.abs(x), Math.abs(y)) !== tileSize / 2) continue
    assert.equal(x % 2 === 0 && y % 2 === 0, true)
    assert.equal(pos.getY(i), Math.fround(land.height(x, y)))
    rim.add(x + ',' + y)
  }
  assert.equal(rim.size, (4 * tileSize) / 2)
  let area = 0
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [index.getX(i), index.getX(i + 1), index.getX(i + 2)]
    const signed =
      ((pos.getZ(b) - pos.getZ(a)) * (pos.getX(c) - pos.getX(a)) -
        (pos.getX(b) - pos.getX(a)) * (pos.getZ(c) - pos.getZ(a))) /
      2
    assert.ok(signed > 0)
    area += signed
  }
  assert.equal(area, tileSize ** 2)
})

test('shadow texels stay fixed on moving stock and on scenery while panning', () => {
  const sun = new DirectionalLight()
  sun.shadow.mapSize.set(2048, 2048)
  function sample(z: number, riding: boolean) {
    focusSun(sun, 32, z, 48, 0, riding)
    sun.updateMatrixWorld()
    sun.target.updateMatrixWorld()
    sun.shadow.updateMatrices(sun)
    return new Vector3(31, 3.2, (riding ? z : 0) + 2.7).applyMatrix4(sun.shadow.matrix).multiplyScalar(2048)
  }
  for (const riding of [true, false]) {
    const start = sample(0, riding)
    for (let i = 1; i < 150; i++) {
      const diff = sample(i * 0.013, riding).sub(start)
      for (const d of [diff.x, diff.y]) assert.ok(Math.abs(d - (riding ? 0 : Math.round(d))) < 1e-8)
    }
  }
  focusSun(sun, 5000, 1000, 95.95, 4, false)
  const before = sun.shadow.camera.right
  focusSun(sun, 5000, 1000, 96.05, 4, false)
  assert.ok(Math.abs(before - sun.shadow.camera.right) < 0.11)
})

test('streamed models share complementary coverage each frame and release both versions', () => {
  const scene = new Scene(),
    stream = new Stream(scene)
  const log: string[] = []
  const record = (name: string) => (m: Model) => {
    log.push(name)
    m.name = name
    m.box(0, 0, 0, 0, 1, 1, 1)
  }
  stream.add(0, 0, 400, record('full'), record('far'))
  const visible = () => scene.children.filter((model) => model.visible).map((model) => model.name)
  for (const x of [900, 600]) {
    stream.update(x, 0)
    assert.deepEqual(visible(), ['far'])
  }
  stream.update(375, 0)
  assert.deepEqual(visible(), ['full'])
  stream.update(418, 0)
  assert.deepEqual(visible(), ['full', 'far'])
  let disposed = 0
  const [near, far] = scene.children.map((model) => {
    const mesh = model.children[0] as InstancedMesh
    assert.ok(mesh.castShadow && mesh.receiveShadow)
    const shader = { uniforms: {}, fragmentShader: '#include <clipping_planes_fragment>' }
    assert.notEqual(mesh.material, paint)
    mesh.material.addEventListener('dispose', () => disposed++)
    mesh.material.onBeforeCompile(shader)
    assert.match(shader.fragmentShader, /detailCoverage/)
    const depth = { uniforms: {}, fragmentShader: '#include <clipping_planes_fragment>' }
    assert.ok(mesh.customDepthMaterial)
    mesh.customDepthMaterial.onBeforeCompile(depth)
    mesh.customDepthMaterial.addEventListener('dispose', () => disposed++)
    assert.equal(depth.uniforms.detailCoverage, shader.uniforms.detailCoverage)
    assert.match(depth.fragmentShader, /detailCoverage/)
    return shader.uniforms.detailCoverage
  })
  const initial = near.value
  assert.ok(initial < 1 && initial > 0)
  stream.update(419, 0)
  assert.ok(near.value < initial)
  assert.ok(Math.abs(near.value - far.value - 1) < 1e-6)
  stream.update(432, 0)
  assert.deepEqual([near.value, far.value], [0.5, -0.5])
  stream.update(482, 0)
  assert.equal(disposed, 4)
  assert.deepEqual(visible(), ['far'])
  for (const model of scene.children) {
    assert.equal((model.children[0] as InstancedMesh).material, paint)
    assert.equal(model.children[0].customDepthMaterial, undefined)
  }
  stream.update(1000, 0)
  assert.deepEqual(visible(), ['far'])
  stream.update(1230, 0)
  assert.equal(scene.children.length, 0)
  assert.deepEqual(log, ['far', 'full', 'far'])
})

test('ballast follows the sampled curve, slopes away from level sleepers and joins adjoining sections', async () => {
  const { ballast } = await import('../src/ballast')
  const { Mesh } = await import('three')
  const scene = new Scene()
  const at = (s: number, side: number) => ({
    x: 50 - (50 - side) * Math.cos(s / 50),
    z: (50 - side) * Math.sin(s / 50),
  })
  ballast(scene, 0, 45, at)
  ballast(scene, 45, 51.25, at)
  const [a, b] = scene.children.map((child) => {
    assert.ok(child instanceof Mesh)
    assert.equal(child.userData.tile, true)
    const { position, normal } = child.geometry.attributes
    for (let i = 0; i < position.count; i++) {
      assert.ok(normal.getY(i) > 0.94)
      assert.ok(position.getY(i) < -0.15)
    }
    assert.ok(position.getY(0) < position.getY(1))
    return position
  })
  for (let j = 0; j < 4; j++) {
    assert.equal(a.getX(a.count - 4 + j), b.getX(j))
    assert.equal(a.getZ(a.count - 4 + j), b.getZ(j))
  }
})

test('tall ridges taper beyond the close-up clearance grid without a cliff beside the track', () => {
  const map = blank()
  map.tracks.push({ id: 'A', start: -600, end: 600, y: 0 })
  map.terrain = [{ ...hill, x: -450, x2: 450, y: -420, y2: 420, height: 185 }]
  const land = new Land(map)
  for (const x of [-60, -10, 5, 45]) {
    let z = land.height(x, 0)
    for (let y = 1; y <= 70; y++) {
      const n = land.height(x, y)
      assert.ok(n - z < 1.3, 'abrupt rise at ' + y)
      z = n
    }
    assert.ok(z > 27)
  }
})

test('lake and woodland boundaries are closed, irregular and shared with site clearance', async () => {
  const { outline, edgeDistance } = await import('../src/yard/landform')
  const { lineBox } = await import('../src/yard/layout')
  const m = blank()
  const lake: Landscape = { kind: 'lake', id: 'Lake1', x: -80, y: -65, x2: 80, y2: 65 }
  m.terrain = [lake]
  const land = new Land(readLayout(output(m)))
  const b = lineBox(lake),
    points = outline(b)
  assert.ok(land.height(0, 0) < -1.6)
  assert.ok(!land.space(0, 0, 1))
  assert.ok(land.space(-80, -65, 5))
  assert.ok(new Set(points.map((p) => Math.round(Math.hypot(p.x, p.y)))).size > 10)
  for (const p of points) {
    assert.ok(Math.abs(edgeDistance(b, p.x, p.y)) < 1e-5)
    assert.ok(Math.abs(land.banks.distance(p.x, p.y)) < 1e-5)
  }
})

test('road handles stay on axis and snap to the nearest other street without moving lots', async () => {
  const { stretchArea, snapRoad, handles } = await import('../src/yard/geography')
  const r = { id: 'R', station: 'West', x: -18, y: 30, x2: 90, y2: 30 }
  const side = { id: 'Spur', x: 113, y: -3, x2: 113, y2: 66 }
  const curb = { ...side, id: 'Access', x: 110, x2: 110 }
  const corner = snapRoad([side, curb, r], { x: 112, y: 29 })
  assert.deepEqual(corner, { x: 113, y: 30 })
  assert.deepEqual(snapRoad([r], { x: 112, y: 29 }, r), { x: 112, y: 29 })
  assert.deepEqual(stretchArea(r, 'end', { x: 113, y: 32 }), { ...r, x2: 113 })
  assert.deepEqual(stretchArea(side, 'start', { x: 89, y: -46 }), { ...side, y: -46 })
  assert.deepEqual(stretchArea(r, 'move', { x: 9, y: -6 }), { ...r, x: -9, y: 24, x2: 99, y2: 24 })
  assert.doesNotMatch(handles(r, 1), /rect/)
  assert.match(handles(r, 1), /data-handle="end"/)
})

test('moving an area preserves its dimensions and river joins snap only to other ends', async () => {
  const { stretchArea, joinBank, fitsArea } = await import('../src/yard/geography')
  const moved = stretchArea(hill, 'move', { x: 80, y: 120 })
  assert.equal(moved.x, -20)
  assert.equal(moved.y2, 220)
  assert.equal(fitsArea(stretchArea(moved, 'end', { x: -20, y: 20 })), false)
  const q = { x: 14, y: 126 }
  assert.deepEqual(joinBank([river, hill], q, 3), { x: 15, y: 125 })
  assert.deepEqual(joinBank([river], q, 3, river), q)
  assert.deepEqual(joinBank([river], q, 1), q)
})
