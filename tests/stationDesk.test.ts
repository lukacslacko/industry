import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { readLayout, output, saveId } from '../src/yard/files'
import { copyStation, stationView } from '../src/yard/district'
import { drawStraight } from '../src/yard/blocks'
import { drawDiagonal, setSection } from '../src/yard/diagonal'
import { setTrackWire } from '../src/yard/trackWires'
import { blank, ends, get, rotate, geometry, type Layout } from '../src/yard/layout'
import { Network } from '../src/yard/network'
import { Shift } from '../src/yard/shift'
import { Ground, equipment } from '../src/yard/ground'
import { lineArrival } from '../src/yard/reception'
import { stationPlan } from '../src/yard/stationPlan'
import { stationDiagram } from '../src/yard/stationDiagram'
import { neighbours } from '../src/yard/stationDesk'
import { diagonalPanel, turnoutPanel } from '../src/yard/switchPanel'

const example = (name: string) => readLayout(readFileSync('yards/' + name + '.json', 'utf8'))
const start = (m: Layout) => new Shift(m, m.tasks[0])
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.001, a + ' differs from ' + b)

test('all example stations fit a landscape and portrait desk with one square per local ladder lever', () => {
  for (const file of readdirSync('yards').filter((s) => s.endsWith('.json'))) {
    const m = example(file.slice(0, -5))
    const g = start(m)
    for (const { station } of g.offices) {
      const local = stationView(m, m.stations?.length ? station.id : undefined)
      const controls = g.net.levers.filter((p) => local.switches.includes(p)).map((p) => p.id)
      for (const portrait of [false, true]) {
        const { html, frame } = stationDiagram(g, local, portrait)
        assert.ok(frame.every(Number.isFinite) && frame[2] > 0 && frame[3] > 0, file)
        assert.doesNotMatch(html, /NaN|Infinity|undefined/, file)
        const shown = [...html.matchAll(/data-act="point:([^"]+)"/g)].map((s) => s[1])
        assert.deepEqual(new Set(shown), new Set(controls), file)
      }
    }
  }
})

test('a ladder uses square steps across very long tracks, in every direction', () => {
  for (const heading of [0, 1, 2, 3])
    for (const side of [-1, 1]) {
      const m = blank()
      const pos = (n: number, dx = 0) => rotate(heading, 45 * n + dx, side * 9 * n)
      for (let i = 0; i < 4; i++) drawStraight(m, pos(i, -3012), pos(i, 2010))
      drawDiagonal(m, pos(0), pos(3))
      const net = new Network(m)
      const { tiles, tracks, links } = stationPlan(m, net)
      assert.equal(tiles.length, 4)
      assert.equal(tiles.filter((t) => t.double).length, 2)
      assert.equal(links.length, 1)
      for (const [i, tile] of tiles.entries()) {
        if (i) {
          near(Math.abs(tile.at.x - tiles[i - 1].at.x), 100)
          near(Math.abs(tile.at.y - tiles[i - 1].at.y), 100)
        }
        const { a, b } = tracks[i]
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 2000)
        assert.ok(links[0].points.some((p) => Math.hypot(p.x - tile.at.x, p.y - tile.at.y) < 0.001))
      }
    }
})
test('parallel 6 m and 9 m switches in the same column both meet their tiles at 45 degrees', () => {
  for (const order of [false, true]) {
    const m = blank()
    for (const y of [0, 6, 15, 24]) drawStraight(m, { x: -90, y }, { x: 120, y })
    for (const y of order ? [15, 0] : [0, 15]) {
      const gap = y ? 9 : 6
      drawDiagonal(m, { x: 0, y }, { x: gap * 5, y: y + gap })
    }
    const { links } = stationPlan(m, new Network(m))
    assert.equal(links.length, 2)
    for (const {
      points: [a, b],
    } of links) {
      near(Math.abs(b.x - a.x), Math.abs(b.y - a.y))
      assert.ok(Math.abs(b.y - a.y) > 99)
    }
  }
})

test('the desk separates track use from wiring at each straight break and ladder section', () => {
  for (const heading of [0, 1, 2, 3]) {
    const m = blank()
    const p = (x: number, y: number) => rotate(heading, x, y)
    for (const y of [0, 6, 15, 27]) drawStraight(m, p(-120, y), p(240, y))
    drawDiagonal(m, p(0, 0), p(135, 27))
    m.tasks[0].stock.push({ id: 'D1', kind: 'diesel', rail: 'T1', x: -87, loaded: false })
    m.tracks[0].through = m.tracks[0].wired = true
    setTrackWire(m, m.tracks[1], 1, true)
    const d = m.diagonals![0]
    setSection(m, d, 0, { wired: true, through: true })
    setSection(m, d, 1, { wired: false, through: true })
    setSection(m, d, 2, { wired: true, through: false })
    const g = start(readLayout(output(m)))
    for (const portrait of [true, false]) {
      const { html } = stationDiagram(g, g.map, portrait)
      const runs = [...html.matchAll(/data-track="(.*?)" data-use="(.*?)" data-wired="(.*?)">(.*?)<\/g>/g)]
      const status = (id: string) => runs.filter((a) => a[1] === id).map((a) => [a[2], a[3] === 'true'])
      assert.deepEqual(status('T1'), [['Through', true]])
      assert.deepEqual(status('T2'), [
        ['Shunting', false],
        ['Shunting', true],
      ])
      assert.deepEqual(status('T3'), [['Shunting', false]])
      assert.deepEqual(status('X1'), [
        ['Through', true],
        ['Through', false],
        ['Shunting', true],
      ])
      for (const [, , use, wire, drawing] of runs) {
        assert.equal(drawing.includes('class="diagramWire"'), wire === 'true')
        assert.equal(drawing.includes('class="diagramRail through"'), use === 'Through')
      }
      assert.match(html, /data-piece="P1" data-symbol="\|"/)
      assert.match(html, /data-piece="P2" data-symbol="\|"/)
    }
    g.points('P1')
    g.points('P2')
    const lined = stationDiagram(g, g.map).html
    assert.match(lined, /data-piece="P1" data-symbol="-"/)
    assert.match(lined, /data-piece="P2" data-symbol="X"/)
    assert.equal((lined.match(/class="pointAspect"/g) ?? []).length, 4)
  }
})

test('the desk uses local rails, one tile per slip, and the same live indications as the driver', () => {
  const g = start(example('freight'))
  const east = stationView(g.map, 'ST2')
  const diagram = () => stationDiagram(g, east)
  const before = JSON.stringify(g.s)
  const { html, frame } = diagram()
  assert.equal(JSON.stringify(g.s), before)
  assert.deepEqual(
    [...html.matchAll(/data-act="point:([^"]+)"/g)].map((m) => m[1]),
    ['P1', 'P2', 'P4', 'P6'],
  )
  assert.doesNotMatch(html, /S1 OUT|V43|A1<|data-act="route:/)
  assert.match(html, /data-track="L\d+" data-use="Through" data-wired="true"/)
  assert.match(html, /data-head="S2" data-kind="Entry" data-aspect="Red"/)
  g.s.boards = [{ ...g.tail, engine: g.engine.id }]
  g.request()
  g.points('P1')
  g.points('P4')
  const lined = diagram()
  assert.deepEqual(lined.frame, frame)
  assert.match(lined.html, /data-head="S2" data-kind="Entry" data-aspect="Yellow"/)
  assert.match(lined.html, /data-act="point:P4".*?aria-pressed="true"/)
  assert.match(lined.html, /Expect 30 km\/h/)
  g.holdEntry('S2')
  assert.match(diagram().html, /Release hold/)
})
test('a vehicle on either slip arc follows its drawn route and remains visible over the lever', () => {
  const m = example('freight')
  const g = start(m)
  const local = stationView(m, 'ST2')
  for (const portrait of [true, false]) {
    const { at } = stationPlan(local, g.net, portrait)
    for (const rail of ['P4', 'P5']) {
      const [a, b] = ends(m, get(m.switches, rail))
      const from = at({ rail: a.rail.id, x: a.x })
      const to = at({ rail: b.rail.id, x: b.x })
      assert.deepEqual(at({ rail, x: 0 }), from)
      assert.deepEqual(at({ rail, x: b.length }), to)
      const mid = at({ rail, x: a.length / 2 })
      assert.notDeepEqual(mid, at({ rail, x: a.length / 2 + 1 }))
      Object.assign(g.unit('M1'), { rail, x: a.length / 2 })
      const { html } = stationDiagram(g, local, portrait)
      assert.ok(html.indexOf('class="axle"') > html.lastIndexOf('class="lever"'))
    }
  }
})
test('a shunt can be cancelled on its red and white signal without a list of routes', () => {
  const m = example('freight')
  const g = new Shift(
    m,
    m.tasks.find((t) => t.name === 'Shunt to B17')!,
  )
  const desk = () => stationDiagram(g, stationView(m, 'ST2')).html
  assert.match(g.requestShunt(), /permitted to B17/)
  assert.match(desk(), /data-act="cancelShunt:H-P1:1"[^>]+data-aspect="RedWhite"/)
  assert.match(g.cancelShunt(), /cancelled/)
  assert.doesNotMatch(desk(), /cancelShunt|RedWhite/)
})
test('only adjacent stations get links, in either direction and including the branch around the bend', () => {
  const m = example('junction')
  const list = neighbours(m, 'ST1')
  assert.deepEqual(
    [...list.values()].map((n) => n.name),
    ['West', 'East', 'Lakeside'],
  )
  for (const id of list.keys()) assert.ok(neighbours(m, id).has('ST1'))
  assert.equal(neighbours(m, 'ST4').size, 1)
  const g = start(m)
  const local = stationView(m, 'ST1')
  const { links, at, roads } = stationPlan(local, g.net)
  const bend = links.find((c) => c.id === 'C1')!
  const length = geometry(m, get(m.curves!, 'C1')).length
  assert.deepEqual(at({ rail: 'C1', x: length / 2 }), bend.points[12])
  assert.equal(roads.length, 1)
  const render = () => stationDiagram(g, local).html
  assert.equal((render().match(/data-act="road:R1"/g) ?? []).length, 1)
  g.road('R1')
  assert.match(render(), /R1 · Road held/)
  assert.doesNotMatch(render(), /NaN|Infinity|undefined/)
  assert.equal(stationPlan(local, g.net).tiles.length, 5, 'fixed curved ends have no levers')
})
test('a local slip cannot be thrown using the other arc, a route, or a shunt, but still carries trains', () => {
  const m = example('freight')
  get(m.switches, 'P5').remote = false
  const g = start(readLayout(output(m)))
  const before = JSON.stringify(g.s)
  for (const message of [
    g.points('P4'),
    g.points('P5'),
    g.throwPoints(['P1', 'P4']),
    g.requestShunt(['P1', 'P4']),
    lineArrival(g, 'S2', 'T3'),
  ])
    assert.match(message, /P4 · Local only/)
  assert.equal(JSON.stringify(g.s), before)
  const diagram = stationDiagram(g, stationView(g.map, 'ST2'))
  assert.match(diagram.html, /class="deskPoint local"/)
  const feet = new Ground(g)
  feet.dismount()
  feet.aim('point', 'P5')
  assert.equal(feet.choices().target!.id, 'P4')
  assert.ok(feet.choices().target!.distance > 2.1)
  assert.equal(g.s.points.includes('P4'), false)
  const stand = equipment(g).find((p) => p.kind === 'point' && p.id === 'P4')!
  Object.assign(feet.walker!, { x: stand.x + 1, z: stand.z })
  assert.match(feet.use(), /P4 · Diverging/)
  assert.match(lineArrival(g, 'S2', 'T3'), /Set for T3/)
  assert.ok(g.s.points.includes('P1'))
  Object.assign(g.unit('M1'), { rail: 'T3', x: 30 })
  assert.match(feet.use(), /axles must clear/)
  assert.ok(g.s.points.includes('P4'))
})
test('local equipment survives file and station copies, legacy controls stay remote and bad flags are rejected', () => {
  const m = example('junction')
  const key = saveId(m, 0)
  const g = start(m)
  assert.equal(g.net.localPoints.size, 0)
  assert.match(g.points('P1'), /Diverging/)
  assert.match(g.road('R1'), /Road held/)
  const d = get(m.diagonals!, 'X1')
  const panel = () => diagonalPanel(m, d, 'X1', '')
  assert.equal((panel().match(/data-field="remote:/g) ?? []).length, 3)
  assert.doesNotMatch(panel(), /remote:P3|remote:P5/)
  get(m.switches, 'P1').remote = false
  get(m.roads, 'R1').remote = false
  assert.notEqual(saveId(m, 0), key)
  assert.match(panel(), /remote:P1"[^<]*>.*?value="0" selected>Local only/)
  const copy = blank()
  const id = copyStation(copy, readLayout(output(m)), 'ST1', { x: 0, y: 0 })
  const net = new Network(stationView(copy, id))
  assert.equal(net.localPoints.size, 1)
  assert.equal(net.roads[0].remote, false)
  const invalid = JSON.parse(output(m))
  invalid.switches[0].remote = 'false'
  assert.throws(() => readLayout(JSON.stringify(invalid)), /Invalid remote control on P1/)
  delete invalid.switches[0].remote
  invalid.roads[0].remote = 0
  assert.throws(() => readLayout(JSON.stringify(invalid)), /Invalid remote control on R1/)
  const classic = example('bend')
  const p = classic.switches[0]
  assert.match(turnoutPanel(classic, p, ''), /remote:P1/)
  assert.equal(stationPlan(classic, new Network(classic)).tiles.length, 1)
})
