import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { blank, allParts, type Layout } from '../src/yard/layout'
import { stationFile, stationView, groupYard, moveStation, copyStation } from '../src/yard/district'
import { readLayout, output, restoreDraft, saveId } from '../src/yard/files'
import { lotBox, lots, type TownPiece } from '../src/yard/lots'
import { neighbourhoods, populate, townProblems, type Frontage, type DistrictStyle } from '../src/yard/town'
import { Land } from '../src/yard/landform'
import { lotIssue } from '../src/yard/town'
import { diagram, lotPlan, townPlan } from '../src/yard/drawing'
import { planPaint, townSymbols } from '../src/yard/symbols'

const settings: Frontage = { style: 'mixed', density: 'high', side: 'both', seed: 42 }
function town() {
  const m = blank()
  m.roads.push({ id: 'R', x: 0, y: 0, x2: 540, y2: 0 })
  m.tracks.push({ id: 'T', start: 0, end: 540, y: 64 })
  return m
}
const sajo = () => readLayout(readFileSync('yards/sajo.json', 'utf8'))
test('each palette entry has a plan symbol, selected outline and variant preview', () => {
  const defs = townSymbols()
  assert.doesNotMatch(defs, /undefined|NaN/)
  for (const building of Object.keys(lots) as TownPiece['building'][]) {
    const p = { id: 'Lot', x: -40, y: 1, heading: 3, building, variant: 0 }
    assert.equal(defs.split('id="lot-' + building + '"').length, 2)
    const shape = lotPlan(p)
    assert.ok(shape.includes('href="#lot-' + building + '"'))
    assert.ok(shape.includes('rotate(270)'))
    assert.notEqual(shape, lotPlan(p, 'picked'))
    assert.notEqual(shape, lotPlan(p, 'proposed'))
    assert.notEqual(shape, lotPlan(p, 'invalid'))
    if (['coach', 'lorry', 'car', 'station', 'house', 'workshop'].includes(building)) {
      const shades = new Set(Array.from({ length: 6 }, (_, variant) => planPaint({ ...p, variant })))
      assert.equal(shades.size, 6)
    }
  }
})

test('a large street draws intersecting footprints and keeps a distant selection readable', () => {
  const lot: TownPiece = { id: 'Lot', building: 'flats', x: 119, y: 0, heading: 1, variant: 4 }
  const pieces = [lot, { ...lot, id: 'Corner', x: 110, heading: 0 }, { ...lot, id: 'Centre', x: 8 }]
  const frame = { x: 0, y: 0, w: 200, h: 140 }
  const detail = townPlan(pieces, { frame })
  assert.doesNotMatch(detail, /data-piece="Lot"/)
  assert.match(detail, /data-piece="Corner"/)
  assert.match(detail, /data-piece="Centre"/)
  assert.equal((detail.match(/<use /g) ?? []).length, 2)
  const far = townPlan(pieces, { compact: true, chosen: 'Centre' })
  assert.match(far, /data-piece="Lot" x="111" y="-15" width="16" height="30"/)
  assert.match(far, /data-piece="Centre" class="picked"/)
  assert.equal((far.match(/<use /g) ?? []).length, 1)
  for (const compact of [false, true]) {
    const preview = townPlan(pieces, { proposed: true, frame, compact })
    assert.doesNotMatch(preview, /data-piece/)
    assert.match(preview, /#11785d/)
  }
})

test('street roofs share a material and tile pitch across building sizes and still batch by geometry', async () => {
  const { Model, surfaceMaterials } = await import('../src/kit')
  const { hip, tiledHip, tiledPanel } = await import('../src/roofs')
  const { InstancedMesh } = await import('three')
  const a = tiledHip(4.89, 2.45, 12.88)
  const b = tiledHip(3.89, 1.98, 4.38)
  assert.equal(a, tiledHip(4.89, 2.45, 12.88))
  assert.equal(surfaceMaterials.get(a), surfaceMaterials.get(b))
  for (const side of [-1, 1]) {
    const g = tiledPanel(24.39, 5.04, side)
    assert.equal(surfaceMaterials.get(g), surfaceMaterials.get(a))
    for (let i = 0; i < g.attributes.uv.count; i++)
      assert.equal(g.attributes.uv.getY(i) === 0, g.attributes.position.getZ(i) * side > 0)
  }
  assert.equal(hip.attributes.uv, undefined)
  for (const [g, length] of [
    [a, 12.88],
    [b, 4.38],
  ] as const) {
    const { uv, position } = g.attributes
    assert.equal(uv.count, position.count)
    assert.ok(Array.from(uv.array).every(Number.isFinite))
    assert.ok(Math.abs((uv.getX(8) - uv.getX(6)) / (length * 2) - 1 / (0.32 * 16)) < 1e-6)
  }
  const row = new Model()
  for (let j = 0; j < 20; j++) row.part(a, 0xbc6039, 0, 0, j * 30)
  row.finish()
  assert.equal(row.children.length, 1)
  const mesh = row.children[0]
  assert.ok(mesh instanceof InstancedMesh)
  assert.equal(mesh.count, 20)
  assert.equal(mesh.material, surfaceMaterials.get(a))
  assert.ok(mesh.material.map.generateMipmaps)
})

test('a station building faces its platform on every heading and remains a separate lot', async () => {
  const { stationBuilding } = await import('../src/yard/town')
  const { plan } = await import('../src/yard/layout')
  for (const h of [0, 1, 2, 3])
    for (const side of [-1, 1] as const) {
      const m = blank()
      const t = { id: 'B', start: -90, end: 91, y: 7, heading: h }
      m.tracks.push(t)
      groupYard(m)
      const site = { id: 'P', kind: 'platform' as const, rail: t.id, x: 5, side }
      m.sites.push(site)
      const building = stationBuilding(m, site)!
      assert.ok(building)
      assert.equal(building.station, m.stations![0].id)
      assert.equal(building.heading, (h + (side > 0 ? 0 : 2)) % 4)
      assert.deepEqual({ x: building.x, y: building.y }, plan(t, 5, 7 + side * 18))
      assert.equal(m.town?.length ?? 0, 0)
      m.town = [building]
      assert.deepEqual(townProblems(m), [])
      assert.equal(stationBuilding(m, site), building)
      m.town[0] = { ...building, building: 'workshop' }
      assert.equal(stationBuilding(m, site), undefined)
    }
})

test('road styles, density and orientation are deterministic and respect cleared space', () => {
  const m = town()
  const proposal = (settings: Frontage) => populate(m, m.roads, settings)
  for (const style of Object.keys(neighbourhoods) as DistrictStyle[]) {
    const counts = (['low', 'medium', 'high'] as const).map((density) => {
      const pieces = proposal({ ...settings, style, density })
      assert.deepEqual(townProblems({ ...m, town: pieces }), [])
      assert.ok(new Set(pieces.map((p) => p.building)).size >= 2)
      return pieces.length
    })
    assert.ok(counts[0] < counts[1] && counts[1] < counts[2])
  }
  const a = proposal(settings)
  assert.deepEqual(a, proposal(settings))
  assert.notDeepEqual(a, proposal({ ...settings, seed: 109 }))
  assert.equal(m.town, undefined)
  assert.ok(proposal({ ...settings, side: 'left' }).every((p) => p.y < 0 && p.heading === 2))
  m.roads[0] = { id: 'R', x: 0, y: 400, x2: 0, y2: 0 }
  assert.ok(proposal({ ...settings, side: 'right' }).every((p) => p.x > 0 && p.heading === 3))
})
test('lots clear the railway, work sites, fences, junctions and winding water', () => {
  const m = town()
  m.roads.push({ id: 'R2', x: 120, y: -90, x2: 120, y2: 30 })
  m.tracks.push({ id: 'A', start: -80, end: 80, y: -50, heading: 1 })
  m.sites.push({ id: 'P', rail: 'A', kind: 'platform', x: 15, side: 1 })
  m.fences = [{ id: 'F', x: 210, y: -18, x2: 275, y2: -18 }]
  m.terrain = [{ id: 'W', kind: 'river', x: 300, y: -80, x2: 342, y2: 180 }]
  const land = new Land(m)
  for (const [x, y] of [
    [50, 20],
    [120, -18],
    [43, 15],
    [243, -17],
    [310, 0],
  ]) {
    const p: TownPiece = { id: 'B', x, y, building: 'house', heading: 0, variant: 0 }
    assert.ok(lotIssue(land, p))
  }
  m.town = populate(m, m.roads, settings)
  assert.ok(m.town.length > 8)
  assert.deepEqual(townProblems(m), [])
  assert.equal(populate(m, m.roads, settings).length, 0)
  const p = m.town[0]
  m.town.push({ ...p, id: 'New' })
  assert.match(townProblems(m)[0], /New/)
})
test('independent pieces survive edit, save, copy, station move and export', () => {
  const m = town()
  m.town = populate(m, m.roads, settings)
  groupYard(m)
  const original = m.stations![0]
  const p = m.town[0],
    x = p.x,
    y = p.y
  p.variant = 4
  const data = readLayout(output(m))
  assert.equal(data.town![0].variant, 4)
  assert.match(diagram(data, data.tasks[0]), /data-piece="Bld1"/)
  const station = copyStation(m, m, original.id, { x: 2000, y: 3000 })
  const copy = stationView(m, station)
  assert.equal(copy.town!.length, m.town.length / 2)
  assert.equal(copy.town![0].station, station)
  assert.equal(new Set(allParts(m).map((a) => a.id)).size, allParts(m).length)
  moveStation(m, original, { x: original.x + 30, y: original.y - 60 })
  assert.equal(p.x, x + 30)
  assert.equal(p.y, y - 60)
  assert.deepEqual(townProblems(m), [])
  const saved = readLayout(output(stationFile(m, station)))
  assert.equal(saved.town!.length, copy.town!.length)
  assert.equal(saved.town![0].variant, 4)
  const rotated = lotBox({ ...p, building: 'flats', heading: 1 })
  assert.equal(rotated.w, lots.flats.h)
  assert.equal(rotated.h, lots.flats.w)
})
test('Sajó migrates only its unchanged bare draft and preserves task saves', () => {
  const m = sajo()
  assert.deepEqual(townProblems(m), [])
  const bare = structuredClone(m)
  delete bare.town
  const records = new Map([[saveId(bare, 1), 'saved']])
  const storage = {
    getItem: (k: string) => records.get(k) ?? null,
    setItem: (k: string, v: string) => records.set(k, v),
  }
  assert.deepEqual(restoreDraft(output(bare), m, storage), m)
  assert.equal(records.get(saveId(m, 1)), 'saved')
  bare.name = 'Other'
  assert.deepEqual(restoreDraft(output(bare), m, storage), bare)
})
test('town import checks type, rotation, variant, station, coordinates and unique IDs', () => {
  const m = sajo()
  const p = m.town![0]
  for (const invalid of [
    { building: 'unknown' },
    { heading: 4 },
    { variant: -1 },
    { x: Infinity },
    { station: 'ST99' },
    { id: 'A' },
  ]) {
    const bad: Layout = { ...m, town: [{ ...p, ...invalid } as TownPiece] }
    assert.throws(() => readLayout(output(bad)))
  }
})

test('parked vehicles follow the near lane, stay out of junctions and cannot cover the railway', async () => {
  const { parkAt } = await import('../src/yard/town')
  const { parked } = await import('../src/yard/lots')
  const m = town()
  m.roads.push({ id: 'V', x: 200, x2: 200, y: -55, y2: 106 })
  const pieces = populate(m, m.roads, { ...settings, vehicles: true })
  const cars = pieces.filter((p) => parked(p.building))
  assert.ok(cars.length > 8)
  for (const p of cars) {
    if (p.heading % 2) {
      assert.ok(Math.abs(p.x - 200) > 7)
      assert.equal(p.y, p.heading === 1 ? 1.95 : -1.95)
    } else {
      assert.ok(Math.abs(p.y) > 7)
      assert.ok(Math.abs(p.y - 64) > 9)
      assert.equal(p.x, p.heading === 2 ? 198.05 : 201.95)
    }
  }
  assert.deepEqual(townProblems({ ...m, town: pieces }), [])
  const bus: TownPiece = { id: 'Bus', x: 0, y: 0, heading: 1, building: 'coach', variant: 0 }
  const a = parkAt(bus, { x: 85.7, y: -0.88 }, m.roads)
  assert.deepEqual(a, { ...bus, x: 86, y: -1.95, heading: 3 })
  const visiting = { ...bus, station: 'Mine' }
  const hidden = m.roads.map((r) => ({ ...r, station: 'Other' }))
  assert.deepEqual(parkAt(visiting, { x: 85.7, y: -0.88 }, hidden), visiting)
  const b = parkAt(bus, { x: 199, y: 64 }, m.roads)
  assert.match(lotIssue(new Land(m), b), /railway/)
  assert.match(lotIssue(new Land({ ...m, town: [a] }), a), /overlap/)
  assert.match(lotIssue(new Land(m), { ...a, building: 'house' }), /road/)
})
test('Riverside line has two independent stations, connected over 2 km, with valid tasks and clear lots', async () => {
  const { geometry, problems } = await import('../src/yard/layout')
  const m = readLayout(readFileSync('yards/riverside.json', 'utf8'))
  assert.ok(geometry(m, m.curves![0]).length > 2000)
  assert.deepEqual(townProblems(m), [])
  for (const t of m.tasks) assert.deepEqual(problems(m, t), [])
  for (const s of m.stations!) {
    const local = stationView(m, s.id)
    assert.ok(local.town!.length >= 20)
    assert.equal(local.curves?.length, 0)
    assert.ok(local.town!.every((p) => p.station === s.id))
    assert.deepEqual(townProblems(stationFile(m, s.id)), [])
  }
})
