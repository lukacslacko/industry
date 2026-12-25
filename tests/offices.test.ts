import './meshCanvas'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { blank, local, plan } from '../src/yard/layout'
import { readLayout, openNetwork, output, saveId } from '../src/yard/files'
import { placeStation, copyStation, moveStation, stationFile, stationView } from '../src/yard/district'
import { officeKinds, lotBox } from '../src/yard/lots'
import { staffOffice, stationOffices } from '../src/yard/offices'
import { lotIssue } from '../src/yard/town'
import * as T from 'three'
import { buildingModel, pickBuilding, townModels } from '../src/yard/buildings'
import { Stream } from '../src/yard/stream'
import { Land } from '../src/yard/landform'
import { Shift } from '../src/yard/shift'
import { diagram } from '../src/yard/drawing'
import { viewpoints } from '../src/yard/places'

test('a station master can move to another existing building without removing the tower or affecting other stations', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8'))
  const selected = (map = m) => stationOffices(map).map((o) => o.lot.id)
  assert.deepEqual(selected(), ['Tower', 'Hut'])
  const count = m.town!.length
  staffOffice(
    m,
    m.town!.find((p) => p.id === 'Station')!,
  )
  assert.deepEqual(selected(readLayout(output(m))), ['Station', 'Hut'])
  assert.equal(m.town!.length, count)
  staffOffice(
    m,
    m.town!.find((p) => p.id === 'Hall')!,
  )
  assert.deepEqual(selected(), ['Station', 'Hut'])
  const single = stationFile(m, 'ST2')
  assert.deepEqual(selected(single), ['Station'])
  assert.ok(single.town!.find((p) => p.id === 'Tower'))
})
test('every station starts with a clear, staffed building facing its tracks, without adding a signal or a permanent lot', () => {
  for (const h of [0, 1, 2, 3]) {
    const m = blank()
    assert.deepEqual(stationOffices(m), [])
    const id = placeStation(m, { x: 51, y: 33 }, h)
    const t = m.tracks[0]
    assert.equal(m.signals?.length ?? 0, 0)
    const key = saveId(m, 0),
      original = output(m)
    const [office] = stationOffices(m)
    assert.equal(office.station.id, id)
    assert.equal(office.lot.building, 'hut')
    assert.equal(office.lot.heading, (h + 2) % 4)
    assert.equal(office.placed, false)
    assert.equal(local(t, office.lot).y, t.y - 12)
    assert.equal(lotIssue(new Land(m), office.lot), '')
    assert.equal(new Shift(m, m.tasks[0]).offices[0].station.id, id)
    assert.equal(saveId(m, 0), key)
    assert.equal(output(m), original)
    // Place a track right through the original hut. The office relocates
    // automatically, instead of making the new row invalid.
    m.tracks.push({ ...t, id: 'T2', y: t.y - 9 })
    const next = stationOffices(m)[0]
    assert.notDeepEqual(next.lot, office.lot)
    assert.equal(lotIssue(new Land(m), next.lot), '')
    m.sites.push({ kind: 'platform', x: (t.end + t.start) / 2, side: 1, rail: t.id, id: 'F1' })
    const platform = stationOffices(m)[0].lot
    assert.equal(platform.building, 'station')
    const p = plan(t, (t.end + t.start) / 2, t.y + 18)
    assert.deepEqual({ x: platform.x, y: platform.y }, p)
    assert.equal(platform.heading, h)
  }
})

test('the chosen building survives station export, relocation, duplication, JSON and a return to automatic placement', () => {
  const m = blank()
  const id = placeStation(m, { x: 0, y: 0 })
  const st = m.stations![0]
  st.office = 'tower'
  const [o] = stationOffices(m)
  assert.equal(o.lot.building, 'tower')
  m.town = [{ ...o.lot, id: 'B1', building: 'station', x: 30, y: -24 }]
  assert.equal(stationOffices(m)[0].lot, m.town[0])
  moveStation(m, st, { x: 600, y: 300 })
  const file = stationFile(m, id)
  assert.deepEqual(stationOffices(file)[0].lot, { ...m.town[0], x: 30, y: -24 })
  const id2 = copyStation(m, file, id, { x: 1500, y: 1500 })
  const back = readLayout(output(m))
  assert.equal(stationOffices(back).length, 2)
  assert.equal(stationOffices(back)[1].lot.x, 1530)
  assert.equal(stationOffices(back)[1].station.id, id2)
  back.town!.splice(0, 1)
  const restored = stationOffices(back)
  assert.equal(restored[0].lot.building, 'tower')
  assert.equal(restored[1].lot.building, 'station')
  assert.equal(restored[1].placed, true)
  assert.throws(() => readLayout(output(back).replace('"tower"', '"workshop"')), /Invalid station building/)
})

test('the hut, tower and station each show one uniformed master at the desk and have a dedicated 3D view', () => {
  const m = blank()
  const id = placeStation(m, { x: 0, y: 0 })
  for (const kind of officeKinds) {
    m.stations![0].office = kind
    const [o] = stationOffices(m)
    const model = buildingModel(o.lot, false, 'Test')
    assert.equal(model.getObjectsByProperty('name', 'Station master').length, 1)
    assert.equal(model.getObjectsByProperty('name', 'Station clock').length, 1)
    assert.equal(buildingModel(o.lot, true, 'Test').getObjectsByProperty('name', 'Station master').length, 0)
    const views = viewpoints(m, m.tasks[0], { x: 0, y: 0 }, id, id, '', [])
    const target = views.find((t) => t.name === 'Station master · Station 1')!
    assert.equal(target.view.y, o.lot.y)
    assert.deepEqual(views[0].view, target.view)
  }
})

test('a 3D click identifies the specific staffed roof in a shared town mesh', () => {
  const m = readLayout(readFileSync('yards/freight.json', 'utf8')),
    offices = stationOffices(m)
  const scene = new T.Scene(),
    stream = new Stream(scene)
  townModels(stream, m.town!, m.roads, offices)
  for (const office of offices) {
    const lot = office.lot
    stream.update(-lot.y, lot.x)
    scene.updateMatrixWorld(true)
    const ray = new T.Raycaster(new T.Vector3(-lot.y, 42, lot.x), new T.Vector3(0, -1, 0))
    const hit = pickBuilding(scene, ray)
    assert.equal(hit?.lot, lot)
    assert.ok(hit!.distance < 42)
    ray.far = 0.1
    assert.equal(pickBuilding(scene, ray), undefined)
  }
})
test('staff existing lots once and keep the station projection local on every bundled network', () => {
  const dir = new URL('../yards/', import.meta.url)
  for (const name of readdirSync(dir).filter((s) => s.endsWith('.json'))) {
    const m = readLayout(readFileSync(new URL(name, dir), 'utf8'))
    if (!m.stations?.length) assert.equal(stationOffices(m).length, 1)
    openNetwork(m)
    const original = output(m)
    const offices = stationOffices(m)
    const land = new Land(m)
    assert.equal(offices.length, m.stations!.length)
    for (const { station, lot, placed } of offices) {
      assert.equal(lot.station, station.id)
      if (placed) assert.ok(m.town!.includes(lot))
      else {
        assert.equal(lotIssue(land, lot), '')
        land.hard.box(lotBox(lot))
      }
      const view = stationView(m, station.id)
      const svg = diagram(view, view.tasks[0], '', '', undefined, false, m)
      assert.equal(svg.match(/data-office=/g)?.length, 1)
      assert.ok(svg.includes('data-office="' + station.id + '"'))
    }
    assert.equal(output(m), original)
  }
})
