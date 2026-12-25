import { esc } from './drawing'
import {
  diagonalSections,
  get,
  lineAt,
  plan,
  powered,
  rotate,
  sites,
  wired,
  wireRuns,
  type Layout,
  type Point,
  type Side,
} from './layout'
import { aspectDetail, aspectName, mainPosition, signalName, type Lamp } from './signalling'
import { normal, offset, stationPlan, vector, type PointTile } from './stationPlan'
import type { Shift } from './shift'

const xy = (p: Point) => Math.round(p.x * 100) / 100 + ' ' + Math.round(p.y * 100) / 100
const line = (points: Point[], cls: string) =>
  '<path class="' + cls + '" d="M' + points.map(xy).join('L') + '"/>'
const group = (p: Point, cls: string, content: string) =>
  '<g class="' + cls + '" transform="translate(' + xy(p) + ')">' + content + '</g>'
const rect = (w: number, h: number, r = 5) =>
  '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>'
const text = (name: string, x = 0) => '<text x="' + x + '" y="0.35em">' + esc(name) + '</text>'
const control = (cmd: string, title: string, cls: string, content: string, props = '') =>
  '<g role="button" tabindex="0" data-act="' +
  esc(cmd) +
  '" aria-label="' +
  esc(title) +
  '" class="' +
  cls +
  '" ' +
  props +
  '><title>' +
  esc(title) +
  '</title>' +
  content +
  '</g>'
const chip = (label: string) => Math.max(46, 18 + label.length * 11)
const shorten = (s: string) => (s.length > 10 ? s.slice(0, 9) + '…' : s)
const hand =
  '<path class="manual" d="M-6 0v-7a1.6 1.6 0 0 1 3.2 0v5-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v6-4a1.6 1.6 0 0 1 3.2 0v7q0 8-7 8-4 0-7-4l-4-5q-1-3 2-2Z"/>'
const lock = '<path class="locked" d="M-5-1v-3a5 5 0 0 1 10 0v3M-7-1h14v10h-14Z"/>'
const origin = { x: 0, y: 0 }

// Reserve space in diagram units, independently of zoom or train movements.
// Prefer the first open slot, but minimise overlap on a crowded throat.
function labels() {
  const taken: { p: Point; w: number; h: number; weight: number }[] = []
  function reserve(p: Point, w: number, h: number, weight = 1) {
    taken.push({ p, w, h, weight })
  }
  function place(w: number, h: number, choices: Point[]) {
    let best = choices[0],
      lowest = Infinity
    for (const pos of choices) {
      let cost = 0
      for (const b of taken) {
        const dx = (b.w + w) / 2 - Math.abs(pos.x - b.p.x)
        const dy = (b.h + h) / 2 - Math.abs(pos.y - b.p.y)
        if (dx > 0 && dy > 0) cost += dx * dy * b.weight
      }
      if (cost < lowest) {
        lowest = cost
        best = pos
      }
      if (!cost) break
    }
    reserve(best, w, h)
    return best
  }
  function frame(portrait: boolean) {
    const bounds = (dir: 1 | -1, k: 'x' | 'y') =>
      taken.reduce((max, b) => Math.max(max, b.p[k] * dir + (k === 'x' ? b.w : b.h) / 2), 0)
    const left = -bounds(-1, 'x'),
      top = -bounds(-1, 'y')
    const w = bounds(1, 'x') - left,
      h = bounds(1, 'y') - top
    const width = Math.max(portrait ? 280 : 620, w + 80),
      height = Math.max(portrait ? 620 : 290, h + 78)
    return [left + (w - width) / 2, top + (h - height) / 2, width, height]
  }
  return { place, reserve, frame }
}

function tile(g: Shift, t: PointTile, place: ReturnType<typeof labels>['place']) {
  const { id, at, straight, branch, turn, slip, double } = t
  const diverging = g.net.isDiverging(g.s.points, id)
  const local = g.net.localPoints.has(id)
  const issue = g.pointIssue(id)
  const name = shorten(id),
    icon = local ? hand : issue ? lock : ''
  const w = chip(name) + (icon ? 20 : 0) + 17
  const aspect = diverging ? (slip ? 'X' : '-') : '|'
  const strokes = diverging ? (slip ? 'M-5-5L5 5M-5 5L5-5' : 'M-6 0H6') : 'M0-6V6'
  const glyph = group({ x: 12 - w / 2, y: 0 }, 'pointAspect', '<path d="' + strokes + '"/>')
  const side = branch.y * turn > 0 ? -1 : 1
  const normalSide = normal(straight)
  const site = place(
    w + 3,
    28,
    [side, -side]
      .map((i) => offset(at, normalSide, 46 * i))
      .concat([
        { x: at.x, y: at.y - 46 },
        { x: at.x, y: at.y + 46 },
        { x: at.x - 48, y: at.y },
        { x: at.x + 48, y: at.y },
      ]),
  )
  const label = group(
    site,
    'pointID',
    rect(w, 24) + glyph + text(name, icon ? -1 : 9) + (icon ? group({ x: w / 2 - 13, y: 0 }, '', icon) : ''),
  )
  const a = offset(origin, straight, -turn * 32),
    b = offset(origin, straight, turn * 32)
  const c = offset(origin, branch, turn * 32),
    d = offset(origin, branch, -turn * 32)
  const curve = (a: Point, b: Point) => '<path class="route" d="M' + xy(a) + ' Q0 0 ' + xy(b) + '"/>'
  const pattern = diverging
    ? curve(a, c) + (double ? curve(d, b) : '')
    : line([a, b], 'route') + (slip ? line([d, c], 'route') : '')
  const symbol = group(
    at,
    'lever',
    rect(62, 62, 8) + line([a, b], 'unused') + line([slip ? d : origin, c], 'unused') + pattern,
  )
  const title =
    id +
    (double ? ' · Double slip' : slip ? ' · Single slip' : '') +
    (diverging ? ' · Diverging' : ' · Straight') +
    (issue ? ' · ' + issue.replace(id + ' · ', '') : diverging ? ' · Set straight' : ' · Set diverging')
  return control(
    'point:' + id,
    title,
    'deskPoint' + (local ? ' local' : ''),
    symbol + label,
    'data-piece="' +
      esc(id) +
      '" data-symbol="' +
      aspect +
      '" aria-pressed="' +
      diverging +
      '" data-blocked="' +
      !!issue +
      '"',
  )
}

function lamp(color: Lamp, x: number) {
  const dual = color === 'RedWhite'
  const bulb = (at: number, shade: string) => '<circle cx="' + at + '" r="7.5" class="bulb ' + shade + '"/>'
  return dual ? bulb(x - 7, 'Red') + bulb(x + 8, 'White') : bulb(x, color)
}

export function stationDiagram(g: Shift, m: Layout, portrait = false) {
  const { s } = g
  const { tracks, links, tiles, roads, at, map, along, turn } = stationPlan(m, g.net, portrait)
  const rails = new Set([
    ...tracks.map((r) => r.t.id),
    ...links.map((l) => l.id),
    ...m.switches.map((p) => p.id),
  ])
  const labelsHere = labels()
  const { place, reserve } = labelsHere
  let base = '',
    ways = '',
    markers = '',
    points = '',
    trains = '',
    occupancy = '',
    heads = ''
  function rail(path: Point[], id: string, through: boolean, electric: boolean, label = id) {
    const use = through ? 'Through' : 'Shunting'
    const title = label + ' · ' + use + (electric ? ' · Wired' : ' · Bare')
    ways +=
      '<g data-track="' +
      esc(id) +
      '" data-use="' +
      use +
      '" data-wired="' +
      electric +
      '">' +
      '<title>' +
      esc(title) +
      '</title>' +
      line(path, through ? 'diagramRail through' : 'diagramRail') +
      (electric ? line(path, 'diagramWire') : '') +
      '</g>'
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i]
      const n = Math.max(1, Math.ceil(Math.hypot(a.x - b.x, a.y - b.y) / 14))
      for (let j = 0; j <= n; j++)
        reserve({ x: a.x + ((b.x - a.x) * j) / n, y: a.y + ((b.y - a.y) * j) / n }, 14, 14, 0.3)
    }
  }
  // Use the same boundaries as the editor and contact wires. A ladder may
  // change track use, electrification, or both at any of its intersections.
  for (const { t, start, end } of tracks)
    for (const run of wireRuns({ ...t, start, end }))
      if (run.start < run.end)
        rail([map(plan(t, run.start)), map(plan(t, run.end))], t.id, !!t.through, run.wired)
  for (const { id, points, positions } of links) {
    const d = m.diagonals?.find((d) => d.id === id)
    if (d && positions) {
      const sections = diagonalSections(m, d, g.net.junctions)
      for (let i = 1; i < points.length; i++) {
        // Use chainage, since the desk compresses each span independently.
        const mid = (positions[i - 1] + positions[i]) / 2
        const s = sections.find((s) => mid < s.end) ?? sections.at(-1)
        const label = s ? id + ' · ' + s.from.id + ' – ' + s.to.id : id
        rail([points[i - 1], points[i]], id, s?.through ?? !!d.through, s?.wired ?? !!d.wired, label)
      }
    } else {
      const p = m.switches.find((p) => p.id === id)
      rail(points, id, !!p?.through, wired(g.map, id, undefined, g.net.junctions))
    }
  }
  for (const t of tiles) reserve(t.at, 68, 68, 8)
  for (const t of tiles) points += tile(g, t, place)

  const readings = g.indications(),
    lights = g.lights(readings)
  for (const signal of m.signals ?? []) {
    const id = signal.id,
      pos = mainPosition(m, signal),
      a = at(pos)
    const v = along(get(m.tracks, signal.rail), signal.end)
    const lineTo = lineAt(g.map, signal)
    if (lineTo) {
      rail([a, offset(a, v, 52)], lineTo.id, !lineTo.shunting, wired(g.map, lineTo.id), 'Line ' + lineTo.id)
      const users = s.lineShunts?.filter((p) => p.line === lineTo.id) ?? []
      const here = users.find((p) => p.signal === id)
      const board = offset(a, v, 97)
      reserve(board, 44, 30)
      const title =
        lineTo.id +
        (lineTo.shunting ? ' · Shunting line · 10 km/h' : ' · TH · ' +
          Math.round(g.signalling.distants.find((h) => h.id === id)!.advance) +
          ' m from ' + signalName(id, 'Exit')) +
        (users.length ? ' · Shunting · ' + users.map((p) => p.engine).join(' / ') : '')
      ways += line([offset(a, v, 55), offset(a, v, 84)], 'lineEnd' + (users.length ? ' occupied' : ''))
      markers += group(
        board,
        (lineTo.shunting ? 'shuntingLink' : 'limitBoard') + (here ? ' reserved' : ''),
        '<title>' + esc(title) + '</title>' + rect(36, 24, 3) + text(lineTo.shunting ? '10' : 'TH'),
      )
    }
    for (const entry of lineTo ? [true, false] : [false]) {
      const kind = entry ? 'Entry' : 'Exit'
      const held = entry && s.entryHolds?.includes(id)
      const color = entry ? lights.main(id) : g.exitLamp(signal)
      const name = shorten(signalName(id, kind))
      const w = chip(name) + 24 + (held ? 17 : 0) + (color === 'RedWhite' ? 14 : 0)
      const face = entry ? -1 : 1
      const horiz = !!v.x
      const offsetMain = horiz ? w / 2 - 6 : 28
      const sites = [offsetMain, offsetMain + 34, -offsetMain].flatMap((n) =>
        [24, 50].map((d) => offset(offset(a, v, n), normal(v), face * (horiz ? d : d + w / 2 - 10))),
      )
      const center = place(w + 4, 32, sites)
      const current = entry && readings.find((a) => a.kind === 'Entry' && a.id === id)
      const detail = current ? ' · ' + aspectDetail(current) : ''
      const cancel = color === 'RedWhite' && (!entry || (current && current.callOn))
      const title =
        name +
        ' · ' +
        aspectName[color] +
        detail +
        (entry
          ? (lineTo?.shunting ? ' · Shunting line' : ' · ' +
            signalName(id, 'Distant') +
            ' · ' +
            aspectName[lights.distant(id)]) +
            (held ? ' · Release hold' : cancel ? ' · Cancel shunt' : ' · Hold at red')
          : g.passengers.exit(id) ? ' · Reserved for ' + g.passengers.exit(id) : g.clearSignal(signal)
            ? ' · Cancel departure'
            : cancel
              ? ' · Cancel line shunt'
              : lineTo
                ? lineTo.shunting ? ' · Request line shunt' : ' · Request departure · Shift-click to shunt to TH'
                : ' · No line connected')
      const arrow = group(
        { x: w / 2 - 11, y: 0 },
        '',
        '<path transform="rotate(' +
          (Math.atan2(v.y * face, v.x * face) * 180) / Math.PI +
          ')" d="M-3 -6L4 0 -3 6Z"/>',
      )
      const plate = group(
        center,
        'mainPlate',
        rect(w, 28, 6) +
          lamp(color, -w / 2 + (color === 'RedWhite' ? 21 : 14)) +
          text(name, (held ? -5 : 3) + (color === 'RedWhite' ? 7 : 0)) +
          arrow +
          (held ? group({ x: w / 2 - 26, y: 0 }, 'holdIcon', '<path d="M-4-6h3v12h-3zm6 0h3v12h-3z"/>') : ''),
      )
      ways += line([a, center], 'signalStem')
      heads += control(
        (cancel ? 'cancelShunt:' : entry ? 'hold:' : 'exit:') + id,
        title,
        'deskSignal' + (held ? ' held' : ''),
        plate,
        'data-head="' + esc(id) + '" data-kind="' + kind + '" data-aspect="' + color + '"',
      )
    }
  }

  for (const r of roads) {
    const hits = r.tracks.filter((c) => rails.has(c.rail)).map(at)
    const v = rotate(turn, r.along ? 1 : 0, r.along ? 0 : 1)
    const a = offset(hits[0], v, -28),
      b = offset(hits.at(-1)!, v, 28)
    const status = g.roadClear(r.id) ? 'Green' : s.closed.includes(r.id) ? 'Yellow' : 'Red'
    const title =
      r.id +
      ' · ' +
      (status === 'Green'
        ? 'Road held · Open road'
        : status === 'Yellow'
          ? 'Clearing · Cancel'
          : 'Road open · Hold road') +
      (r.remote ? '' : ' · Local only')
    const w = chip(r.id) + (r.remote ? 23 : 45)
    const center = place(
      w + 3,
      34,
      [-1, 1].flatMap((dir) =>
        [19, 47].map((n) => offset(dir === -1 ? a : b, v, dir * (n + (v.x ? w / 2 : 0)))),
      ),
    )
    const body = line([a, b], 'crossingBody') + line([a, b], 'crossingDash')
    base += group(origin, 'crossing', body)
    const tag = group(
      center,
      'roadPlate',
      rect(w, 30) +
        lamp(status, 14 - w / 2) +
        text(r.id, r.remote ? 10 : 1) +
        (!r.remote ? group({ x: w / 2 - 12, y: 0 }, '', hand) : ''),
    )
    markers += control(
      'road:' + r.id,
      title,
      'deskRoad' + (r.remote ? '' : ' local'),
      line([a, b], 'crossingHit') +
        [a, b]
          .map((p) =>
            line(
              [-1, 1].map((i) => offset(p, normal(v), i * 13)),
              'bar ' + status,
            ),
          )
          .join('') +
        tag,
      'data-piece="' +
        esc(r.id) +
        '" aria-pressed="' +
        s.closed.includes(r.id) +
        '" data-blocked="' +
        !r.remote +
        '"',
    )
  }
  for (const h of g.signalling.heads) {
    if (!rails.has(h.rail)) continue
    const a = at(h),
      v = vector(a, at({ ...h, x: h.x + h.dir }))
    const color = lights.low(h)
    const w = color === 'RedWhite' ? 46 : 32
    const q = place(
      w + 3,
      w + 1,
      [22, -22, 40, -40].flatMap((d) => [0, -19, 19].map((x) => offset(offset(a, v, x), normal(v), d))),
    )
    const title =
      h.id +
      ' · ' +
      aspectName[color] +
      ' · ' +
      aspectDetail(lights.reading(h)) +
      (color === 'RedWhite' ? ' · Cancel shunt' : '')
    const path = '<path d="M' + -w / 2 + '-11h' + (w - 10) + 'l10 11-10 11h-' + (w - 10) + 'Z"/>'
    const rot = 'rotate(' + (Math.atan2(v.y, v.x) * 180) / Math.PI + ')'
    ways += line([a, q], 'signalStem')
    heads += control(
      (color === 'RedWhite' ? 'cancelShunt:' : 'head:') + h.id + ':' + h.dir,
      title,
      'deskSignal',
      group(q, 'lowPlate', '<g transform="' + rot + '">' + path + lamp(color, -4) + '</g>'),
      'data-head="' + esc(h.id) + '" data-kind="Shunting" data-aspect="' + color + '"',
    )
  }

  for (const { a, b, t, start, end } of tracks) {
    if (t.start === t.end) continue
    const v = along(t)
    const name = shorten(t.id),
      w = chip(name)
    const choices: Point[] = []
    for (const dir of (v.x + v.y > 0 ? [-1, 1] : [1, -1]) as Side[]) {
      const p = dir < 0 ? a : b
      const connected = g.net.nodes.some((n) => n.rail === t && n.stub && n.dir === dir)
      if (connected || m.signals?.some((h) => h.rail === t.id && h.end === dir)) continue
      ways += line(
        [-1, 1].map((i) => offset(p, normal(v), i * 12)),
        'buffer',
      )
      choices.push(offset(p, v, dir * (v.x ? w / 2 + 14 : 30)))
    }
    for (const fraction of [0.5, 0.3, 0.7, 0.15, 0.85])
      for (const dir of [-1, 1])
        choices.push(
          offset(map(plan(t, start + (end - start) * fraction)), normal(v), dir * (v.y ? w / 2 + 14 : 24)),
        )
    const label = place(w + 4, 32, choices)
    markers += group(
      label,
      'trackID' + (t.through ? ' through' : ''),
      '<title>' +
        esc(t.id) +
        (t.through ? ' · Through' : ' · Shunting') +
        (t.wireBreaks?.length ? ' · Part wired' : t.wired ? ' · Wired' : '') +
        '</title>' +
        rect(w, 28) +
        text(name),
    )
  }
  for (const site of m.sites) {
    const v = along(get(m.tracks, site.rail))
    const q = offset(at(site), normal(v), site.side * 11)
    const width = site.kind === 'platform' ? 37 : 14
    base += group(
      origin,
      'siteMark',
      '<title>' +
        esc(site.id) +
        ' · ' +
        sites[site.kind] +
        '</title>' +
        line(
          [-1, 1].map((i) => offset(q, v, i * width)),
          site.kind,
        ),
    )
  }
  for (const gate of m.gates ?? []) {
    const q = at(gate),
      v = along(get(m.tracks, gate.rail))
    const open = s.openGates.includes(gate.id)
    markers += group(
      origin,
      'gateMark',
      '<title>' +
        esc(gate.id) +
        (open ? ' · Open' : ' · Closed') +
        '</title>' +
        line(
          [-1, 1].map((i) => offset(q, normal(v), i * 12)),
          'bar ' + (open ? 'Green' : 'Red'),
        ),
    )
  }

  // A cut gets one identification plate. Keep every switch clickable even
  // with an engine on top of it or the rest of the train across the boundary.
  for (const cut of s.cuts) {
    const cars = cut.map((id) => g.unit(id)).filter((c) => rails.has(c.rail))
    if (!cars.length) continue
    const active = cut.includes(g.engine.id)
    const unit = cars.find((c) => c.id === g.engine.id) ?? cars.find(powered) ?? cars[0]
    const positions = cars.map(at)
    const name = shorten(unit.id) + (cars.length > 1 ? ' +' + (cars.length - 1) : '')
    const center = positions[Math.floor(positions.length / 2)]
    const v = vector(at(unit), at({ ...unit, x: unit.x + 1 }))
    const run = g.passengers.run(unit.id)
    const dir = active ? s.dir : run?.auto ? run.drive.dir : 0
    const w = chip(name) + (dir ? 21 : 0)
    const plate = place(
      w + 4,
      32,
      [0, 25, -25, 46, -46].flatMap((d) =>
        [0, 38, -38].map((x) => offset(offset(center, normal(v), d), v, x)),
      ),
    )
    const arrow = dir
      ? group(
          { x: w / 2 - 13, y: 0 },
          '',
          '<path transform="rotate(' +
            ((Math.atan2(v.y, v.x) * 180) / Math.PI + ((unit.reversed ? -1 : 1) * dir === 1 ? 0 : 180)) +
            ')" d="M-6-8L7 0-6 8Z"/>',
        )
      : ''
    const hull = group(plate, 'trainID', rect(w, 30, 7) + text(name, dir ? -9 : 0) + arrow)
    const cls = 'diagramTrain' + (active ? ' active' : '')
    trains += group(
      origin,
      cls,
      '<title>' + esc(cut.join(' · ')) + '</title>' + line([center, plate], 'leader') + hull,
    )
    // Draw the dots over the switch face without taking its hit area.
    occupancy += group(
      origin,
      cls + ' occupancy',
      positions.map((p) => group(p, 'axle', '<circle r="9"/>')).join(''),
    )
  }
  return {
    html: base + ways + markers + trains + heads + points + occupancy,
    frame: labelsHere.frame(portrait),
    turn,
  }
}
