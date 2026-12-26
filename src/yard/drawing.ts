import { dieselPaint } from '../liveries'
import { crossingUnits } from './crossings'
import { aspectName, boundaryName, distantHeads, lowHeads, mainPosition, shuntLimit, signalName, type Lamp } from './signalling'
import { planPaint } from './symbols'
import { stationOffices, type Office } from './offices'
import { lots, lotBox, parked, type TownPiece } from './lots'
import type { Switch } from './layout'
import { beside } from '../sight'
import { trackSections } from './trackWires'
import { doubleSlip, leverSite, pointSymbol } from './ladder'
import { leverAlong, leverOffset } from '../gauge'
import {
  project,
  wired,
  junctions,
  incline,
  isTurn,
  turnSide,
  pointMark,
  runningRails,
  diagonalSections,
  wireRuns,
  planEnds,
  closeParallel,
  lineAt,
  centreline,
  geometry,
  directionArrow,
  type Geometry,
  type MainSignal,
  rotate,
  stationOf,
  joins,
  shedBox,
  gateHinge,
  gatePost,
  plan,
  heading,
  siteLength,
  footprint,
  ends,
  get,
  size,
  type Unit,
  type Rail,
  type Layout,
  type Box,
  type Point,
  type Position,
  type Side,
  type Task,
  type Facility,
  type Landscape,
} from './layout'
import { port } from './district'
import { riverWidth, riverPath, outline, edgeDistance, areaBox, farm } from './landform'
import { hillContours } from './contours'
import type { Shift } from './shift'
export const esc = (v: unknown) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const paint = {
  electric: '#2a5490',
  passenger: '#375e76',
  diesel: '#ce4129',
  hopper: '#18779c',
  box: '#a6472e',
  flat: '#207563',
  tank: '#cc8922',
}
export const unitPaint = (u: Unit) => u.livery ? dieselPaint[u.livery] : paint[u.kind]
export const siteColor = {
  grain: '#d58b24',
  mill: '#c48642', food: '#b95241', logging: '#567644', sawmill: '#42705a',
  furniture: '#9e6936', mine: '#6f5347', foundry: '#8b3c23', chemical: '#147974', port: '#366f94',
  cable: '#924933',
  warehouse: '#ac5238',
  timber: '#33785f',
  oil: '#28728a',
  platform: '#5c6d6a',
}
function extents(m: Layout) {
  const pts = runningRails(m).flatMap((t) => [plan(t, t.start), plan(t, t.end)])
  for (const c of m.curves ?? [])
    if (c.line && c.alignment) {
      const shape = geometry(m, c)
      if (shape.samples) pts.push(...shape.samples())
    }
  return pts
}
export function linePath(shape: Geometry) {
  return centreline(shape)
    .map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(2) + ' ' + p.y.toFixed(2))
    .join('')
}
export function bounds(m: Layout) {
  const lines = [...m.roads, ...(m.fences ?? []), ...(m.terrain ?? [])]
  const ends = extents(m)
  ends.push(...(m.stations ?? []))
  for (const p of m.town ?? []) {
    const { w, h } = lotBox(p)
    ends.push({ x: p.x - w / 2, y: p.y - h / 2 }, { x: p.x + w / 2, y: p.y + h / 2 })
  }
  const xs = ends.map((t) => t.x).concat(lines.flatMap((r) => [r.x, r.x2]))
  const ys = ends.map((t) => t.y).concat(lines.flatMap((r) => [r.y, r.y2]))
  if (!xs.length) return { x: m.stations?.[0]?.x ?? 120, y: m.stations?.[0]?.y ?? 0, w: 280, h: 126 }
  const a = Math.min(...xs),
    b = Math.max(...xs),
    c = Math.min(...ys),
    d = Math.max(...ys)
  return { x: (a + b) / 2, y: (c + d) / 2, w: Math.max(105, b - a + 37), h: Math.max(70, d - c + 46) }
}
export function fit(m: Layout) {
  const { x, y, w, h } = bounds(m)
  return [x - w / 2, y - h / 2, w, h].join(' ')
}
// The live panel follows rail extents, so long access roads do not shrink the train.
export function railFrame(m: Layout) {
  const ends = extents(m)
  const lo = Math.min(...ends.map((t) => t.x)) - 18,
    hi = Math.max(...ends.map((t) => t.x)) + 12
  const top = Math.min(...ends.map((t) => t.y)) - 17,
    bottom = Math.max(...ends.map((t) => t.y)) + 17
  return [lo, top, hi - lo, bottom - top].join(' ')
}
const tagWidth = (text: string, h: number) => Math.max(8, text.length * h * 0.42 + 3)
function tag(text: string, x: number, y: number, color = '#183c40', h = 6.1) {
  const w = tagWidth(text, h)
  return (
    '<g transform="translate(' +
    x +
    ' ' +
    y +
    ')"><rect x="' +
    -w / 2 +
    '" y="' +
    -h / 2 +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="1.3" fill="' +
    color +
    '"/><text font-size="' +
    h * 0.6 +
    '" fill="white" y=".34em">' +
    esc(text) +
    '</text></g>'
  )
}
// Fan the two names apart when staggered stands share a narrow gap.
function pointTag(site: ReturnType<typeof leverSite>, text: string, at: Point, color: string, h: number) {
  if (!site || !site.along || site.along === leverAlong) return tag(text, at.x, at.y, color, h)
  const shift = site.dir * Math.sign(site.along - leverAlong) * (tagWidth(text, h) / 2 + 0.8)
  const p = { x: at.x + Math.cos(site.yaw) * shift, y: at.y - Math.sin(site.yaw) * shift }
  return `<path d="${pathLine(at, p)}" stroke="${color}" stroke-width=".5"/>` + tag(text, p.x, p.y, color, h)
}
export function vehicle(m: Layout, u: Unit, selected = false, shift?: Shift) {
  const p = project(m, u),
    w = size(u)
  const cargo =
    u.kind === 'electric'
      ? '<path d="M-5 -1L-2 0 -5 1M5 -1L2 0 5 1" stroke="#ffe0a0" stroke-width=".7" fill="none"/>'
      : u.kind === 'passenger'
        ? '<path d="M-15 0h30" stroke-width="2" stroke="#fff4d5" stroke-dasharray="2 .6"/><path d="M0 -2v4" stroke="#102b37"/>'
        : u.kind === 'diesel'
          ? '<rect x=".8" y="-1.78" width="3" height="3.56" rx=".3" fill="#fff6d8"/><path d="M-4 -1.5v3m1-3v3" stroke="#fef8e5" stroke-width=".5"/>'
          : u.kind === 'hopper'
            ? [0, 1]
                .map((i) => {
                  const x = i ? -4.8 : 0.7
                  const fill = shift ? shift.fillLevel(u, i) : +u.loaded
                  return (
                    '<rect x="' +
                    x +
                    '" y="-1" width="4.1" height="2" rx=".3" fill="#163746" stroke="white" stroke-width=".22"/>' +
                    '<rect x="' +
                    x +
                    '" y="-1" width="' +
                    4.1 * fill +
                    '" height="2" rx=".3" fill="#ffce65"/>'
                  )
                })
                .join('')
            : u.loaded
              ? '<path d="M-4 -1h8v2h-8z" fill="#ffce65"/>'
              : '<path d="M-4 0h8" stroke="white" stroke-width=".4" stroke-dasharray="1 .5"/>'
  return (
    '<g data-unit="' +
    u.id +
    '" transform="translate(' +
    p.x +
    ' ' +
    p.y +
    ') rotate(' +
    (-p.yaw * 180) / Math.PI +
    ')">' +
    (selected ? '<rect x="-6.6" y="-3.1" width="13.2" height="6.2" rx="1.2" fill="#ffca37"/>' : '') +
    '<rect x="' +
    (-w / 2 + 0.2) +
    '" y="-2.1" width="' +
    (w - 0.4) +
    '" height="4.2" rx=".78" fill="' +
    unitPaint(u) +
    '" stroke="#172f34" stroke-width=".36"/>' +
    cargo +
    (shift?.s.handbrakes.includes(u.id)
      ? '<g transform="translate(-4.2 -1.9)"><title>Handbrake on</title><circle r="2.16" fill="#b72817" stroke="white" stroke-width=".34"/><text y=".34em" fill="white" font-size="3.3">P</text></g>'
      : '') +
    '<g transform="translate(0 5.65) rotate(' +
    (p.yaw * 180) / Math.PI +
    ')">' +
    tag(u.id, 0, 0, selected ? '#a83d1f' : '#28464a', 5.1) +
    '</g>' +
    '</g>'
  )
}
const wire = (path: string) =>
  '<path d="' +
  path +
  '" stroke="#177dbe" stroke-width="1.25" fill="none" stroke-dasharray="4 2" pointer-events="none"/>'
export function way(path: string, active = false) {
  return (
    '<path d="' +
    path +
    '" fill="none" stroke="' +
    (active ? '#71cb99' : '#d1c9b4') +
    '" stroke-width="4.25"/><path d="' +
    path +
    '" fill="none" stroke="#98856f" stroke-dasharray=".48 .96" stroke-width="3.3"/><path d="' +
    path +
    '" stroke="' +
    (active ? '#076b49' : '#3b4c51') +
    '" fill="none" stroke-width="2.17"/><path d="' +
    path +
    '" stroke="' +
    (active ? '#9ae3a4' : '#dad4bf') +
    '" fill="none" stroke-width="1.07"/><path d="' +
    path +
    '" fill="none" stroke="transparent" stroke-width="6"/>'
  )
}
function sign(kind: Facility) {
  switch (kind) {
    case 'mine':
    case 'foundry':
      return '<path fill="#ed984c" d="M-8 -4h16v8h-16Z"/><path stroke="#512e1a" stroke-width="1" d="M-6 -4v8m4 -8v8m4 -8v8m4 -8v8"/>'
    case 'cable':
      return '<path d="M-8 -3h16v6h-16Z" stroke="#eca362" stroke-width="2"/>'
    case 'mill':
    case 'grain':
      return '<g fill="#fbf0c7" stroke="#77462d" stroke-width=".3"><circle cx="-5" cy="0" r="2.3"/><circle cx="0" cy="0" r="2.3"/><circle cx="5" cy="0" r="2.3"/></g>'
    case 'port':
    case 'chemical':
    case 'oil':
      return '<g fill="#e1f1ef"><circle cx="-4.3" r="3.5"/><circle cx="4.3" r="3.5"/></g>'
    case 'platform':
      return '<path stroke="#fff3c9" stroke-width=".6" d="M-16 1.8h32M-16 -1.8h32"/>'
    case 'food':
    case 'furniture':
    case 'warehouse':
      return '<path fill="none" stroke="#f1b283" stroke-width=".8" d="M-8 4v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8"/>'
    case 'logging':
    case 'sawmill':
    case 'timber':
      return '<path stroke="#fbbb66" stroke-width="1.5" d="M-8 0h16m-16 2.5h16M-8 -2.5h16"/>'
  }
}
// Edits clone the layout. Retain the paths of unchanged features across
// edits and bound the number kept during long editing sessions.
const terrainCache = new Map<string, string>()
function terrainPlan(a: Landscape) {
  const key = JSON.stringify(a)
  const cached = terrainCache.get(key)
  if (cached) return cached
  const svg = landscapeShape(a)
  if (terrainCache.size >= 300) terrainCache.delete(terrainCache.keys().next().value!)
  terrainCache.set(key, svg)
  return svg
}
export function landscapeShape(a: Landscape) {
  const b = areaBox(a)
  if (a.kind === 'field') {
    const { crop, vertical } = farm(a)
    const tint = { grain: '#e8c175', green: '#a7c271', soil: '#c59067' }[crop]
    const w = vertical ? b.h : b.w,
      h = vertical ? b.w : b.h
    const n = Math.min(42, Math.max(2, Math.floor(h / 5)))
    let rows = ''
    for (let j = 1; j < n; j++) rows += `M${-w / 2} ${h * (j / n - 0.5)}h${w}`
    return `<g transform="translate(${b.x} ${b.y}) rotate(${vertical ? 90 : 0})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1" fill="${tint}"/><path d="${rows}" stroke="#4e503a" opacity=".23" stroke-width="1" vector-effect="non-scaling-stroke"/></g>`
  }
  if (a.kind === 'river') {
    const d =
      'M' +
      riverPath(a)
        .map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1))
        .join('L')
    const width = riverWidth(a)
    return `<path d="${d}" stroke="#8ac4ca" stroke-width="${width + 3}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#589bbb" stroke-width="${width - 1}" stroke-linecap="round" fill="none"/>`
  }
  if (a.kind === 'hill') {
    const palette = ['#c4cd95', '#b9c488', '#b0bd7b', '#a5b372', '#99ab6e', '#93a164']
    return hillContours(a, [0.06, 0.22, 0.38, 0.54, 0.7, 0.86])
      .map((rings, i) => {
        if (!rings.length) return ''
        const d = rings
          .map((points) => 'M' + points.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L') + 'Z')
          .join('')
        return `<path d="${d}" fill="${palette[i]}" fill-rule="evenodd" stroke="#919f64" stroke-width=".75" vector-effect="non-scaling-stroke"/>`
      })
      .join('')
  }
  const area =
    'M' +
    outline(b)
      .map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1))
      .join('L') +
    'Z'
  if (a.kind === 'lake') return '<path d="' + area + '" stroke="#8ac4ca" stroke-width="2.6" fill="#589bbb"/>'
  const cols = Math.min(9, Math.floor(b.w / 14)),
    rows = Math.min(6, Math.floor(b.h / 14))
  let trees = ''
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const x = b.x - b.w / 2 + (b.w * (j + (i % 2 ? 0.62 : 0.38))) / cols
      const y = b.y - b.h / 2 + (b.h * (i + 0.5)) / rows
      if (edgeDistance(b, x, y) > -3) continue
      trees += 'M' + x + ' ' + y + 'm0 -5l-4 7h3v2h2v-2h3Z'
    }
  }
  return `<path d="${area}" fill="#a5c99a" fill-opacity="0.62" stroke="#7ea273" stroke-width="1" vector-effect="non-scaling-stroke"/><path fill="#63966b" d="${trees}"/>`
}
// On the network plan parallel tracks are often only a few pixels apart.
// Spread their controls in track order. The rail itself stays selectable
// at its exact position, including when a drag ends there.
export function markers(m: Layout, ends: MainSignal[], radius: number) {
  const items = ends.map((end) => {
    const at = port(m, end)
    const dir = '→↓←↑'.indexOf(directionArrow(m, mainPosition(m, end), end.end))
    const local = rotate(-dir, at.x, at.y)
    return { end, at, dir, local, point: at, station: stationOf(m, end.rail) }
  })
  const step = radius * 2.45
  const pending = new Set(items)
  const placed: Point[] = []
  const near = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y) < step - 1e-6
  for (const first of pending) {
    pending.delete(first)
    const group = [first]
    for (const a of group)
      for (const b of pending) {
        if (b.station !== a.station || b.dir !== a.dir || !near(a.at, b.at)) continue
        group.push(b)
        pending.delete(b)
      }
    group.sort((a, b) => a.local.y - b.local.y)
    const mid = (group[0].local.y + group.at(-1)!.local.y) / 2
    const x = Math.max(...group.map((a) => a.local.x)) + radius * 2.35
    for (const [i, a] of group.entries()) {
      const y = mid + (i - (group.length - 1) / 2) * step
      if (group.length > 1) a.point = rotate(a.dir, x, y)
      // Another station, or the other end of a very short track.
      for (let j = 0; placed.some((p) => near(a.point, p)); j++) {
        const row = (j % 2 ? 1 : -1) * Math.ceil(j / 2)
        a.point = rotate(a.dir, x, y + row * step)
      }
      placed.push(a.point)
    }
  }
  return items
}

// The plate points out of the station. A gold dot marks an
// existing line. The same geometry drives hit testing and route previews.
export function networkSignals(
  m: Layout,
  radius: number,
  picked = '',
  items = markers(m, m.signals ?? [], radius),
  free?: MainSignal[],
) {
  let leads = '',
    faces = ''
  for (const { end, at, point, dir, station } of items) {
    const active = picked === end.id
    const available = free ? free.includes(end) : !lineAt(m, end)
    const ink = active ? '#ab4c1b' : available ? '#086254' : '#355467'
    const name = signalName(end.id, 'Exit')
    const label = name.length <= 4 ? name : 'K'
    const title = [
      station?.name,
      end.rail,
      boundaryName(m, end),
      available ? 'Free exit' : lineAt(m, end)?.id,
    ]
      .filter(Boolean)
      .join(' · ')
    if (at !== point)
      leads += `<path d="${pathLine(at, point)}" stroke="${ink}" stroke-width="${radius * 0.13}"/><circle cx="${at.x}" cy="${at.y}" fill="${ink}" r="${radius * 0.26}"/>`
    faces += `<g transform="translate(${point.x} ${point.y}) scale(${radius})" data-piece="${esc(end.id)}" data-signal="${esc(name)}" data-free="${available}" ${free && available ? 'data-endpoint=""' : ''}>
      <title>${esc(title)}</title>
      <path d="M-.78-.87H.46L1.23 0 .46.87H-.78Q-1.03.87-1.03.62V-.62Q-1.03-.87-.78-.87Z" transform="rotate(${dir * 90})" fill="${ink}" stroke="#fffbea" stroke-width=".13"/>
      <text fill="white" text-anchor="middle" y=".34em" font-size="${label.length <= 2 ? 0.99 : label.length === 3 ? 0.8 : 0.64}" font-weight="700">${esc(label)}</text>
      ${available ? '' : '<circle r=".21" cx="-.84" cy="-.73" fill="#ffce5e" stroke="#fffbea" stroke-width=".1"/>'}
    </g>`
  }
  return '<g pointer-events="none">' + leads + '</g>' + faces
}

function thBoard(m: Layout, h: ReturnType<typeof distantHeads>[number]) {
  const { dir } = shuntLimit(h)
  const p = project(m, h)
  const x = p.x + 4.5 * dir * Math.sin(p.yaw)
  const y = p.y + 4.5 * dir * Math.cos(p.yaw)
  return `<g pointer-events="none" data-th="${esc(h.id)}"><path d="${pathLine(p, { x, y })}" stroke="#162f46" stroke-width=".52"/>
    <rect x="${x - 3.2}" y="${y - 1.94}" width="6.4" height="3.88" rx=".33" fill="#fffae7" stroke="#162f46" stroke-width=".4"/>
    <text x="${x}" y="${y + 0.97}" fill="#162f46" font-size="2.64" font-weight="700">TH</text></g>`
}

// Draw through the true line alignment without adding it to the station's
// editable objects, snapping candidates or bounds. Loops get one path.
function stationLines(m: Layout, district: Layout) {
  const local = new Set(m.tracks.map((t) => t.id))
  const lines = district.curves?.filter((p) => p.line && (local.has(p.from) || local.has(p.to))) ?? []
  if (!lines.length) return ''
  const heads = distantHeads({ ...district, curves: lines })
  return lines
    .map((p) => {
      const shape = geometry(district, p)
      const path = linePath(shape)
      let names = ''
      if (p.shunting) {
        const a = shape.at(shape.length / 2)
        const dest = local.has(p.from) ? p.to : p.from
        const title = p.id + ' · Shunt · ' + (stationOf(district, dest)?.name ?? dest)
        names = tag(title, a.z, -a.x, '#86501b', 4.4)
      }
      for (const h of heads.filter((h) => h.rail === p.id)) {
        if (!m.signals?.some((s) => s.id === h.id)) continue
        const far = h.dir === 1 ? p.from : p.to
        const name = stationOf(district, far)?.name ?? far
        const at = project(district, h)
        const dx = Math.sin(at.yaw) * h.dir,
          dy = Math.cos(at.yaw) * h.dir
        const label = p.id + ' · ' + (name.length > 19 ? name.slice(0, 18) + '…' : name)
        const width = tagWidth(label, 4.4)
        const lead = 12 + width / 2
        const a = shape.at(h.dir === 1 ? shape.length - lead : lead)
        const destination = tag(label, a.z, -a.x, '#39736f', 4.4)
        if (h.advance > 17 + width)
          names +=
            Math.abs(Math.sin(a.yaw)) > 0.7
              ? `<g transform="rotate(-90 ${a.z} ${-a.x})">${destination}</g>`
              : destination
        names +=
          thBoard(district, h) +
          tag(signalName(h.id, 'Distant'), at.x + dx * 4.5, at.y + dy * 4.5, '#70541b', 4)
      }
      return `<g pointer-events="none" data-line-context="${esc(p.id)}">
      <path d="${path}" fill="none" stroke="#84b4aa" stroke-width="5.1"/>
      <path d="${path}" fill="none" stroke="#eff4df" stroke-width="3.2"/>
      <path d="${path}" fill="none" stroke="#497b75" stroke-width=".8" stroke-dasharray="2.2 1.7"/>
      ${wired(district, p.id) ? wire(path) : ''}${names}</g>`
    })
    .join('')
}

export function diagram(
  m: Layout,
  task: Task,
  chosen = '',
  unit = '',
  g?: Shift,
  network = false,
  district = m,
  geography = false,
  linking = false,
  section = -1,
  offices?: Office[],
  switchMarks = '',
) {
  let rails = '',
    top = '',
    yards = '',
    roads = '',
    stock = ''
  // Only draw equipment belonging to this layout when given a station view.
  const local =
    g && m !== g.map ? new Set([...m.tracks, ...(m.diagonals ?? []), ...joins(m)].map((p) => p.id)) : undefined
  const picked = new Set([chosen])
  if (!g && chosen) {
    const d = m.diagonals?.find((d) => d.id === chosen || m.switches.some((p) => p.id === chosen && p.to === d.id))
    if (d) {
      picked.add(d.id)
      for (const p of m.switches) if (p.to === d.id) picked.add(p.id)
    }
  }
  const group = (id: string, inner: string) =>
    '<g data-piece="' + id + '" ' + (picked.has(id) ? 'class="picked"' : '') + '>' + inner + '</g>'
  const protectedRail = (path: string) =>
    network ? '' : `<path d="${path}" fill="none" stroke="#487eb2" opacity=".63" stroke-width="5.6"/>`
  const layer = { hill: 0, field: 1, woods: 2, lake: 3, river: 4 }
  const land = [...(m.terrain ?? [])]
    .sort((a, b) => layer[a.kind] - layer[b.kind])
    .map((a) => group(a.id, terrainPlan(a)))
    .join('')
  if (!g) yards = '<g data-lots="">' + townPlan(m.town ?? [], { chosen, compact: network }) + '</g>'
  for (const r of m.roads) {
    const d = 'M' + r.x + ' ' + r.y + 'L' + r.x2 + ' ' + r.y2
    roads += group(
      r.id,
      '<path d="' +
        d +
        '" stroke="#858e89" stroke-width="7"/><path d="' +
        d +
        '" stroke="#fff4cc" stroke-width=".47" stroke-dasharray="3.4 2"/>',
    )
  }
  const junctionList = junctions(m)
  // Group labels at the shared end of parallel rows, including tracks
  // drawn in opposite directions. A switch on a stub occupies that end.
  const columns = new Map<string, number>()
  function column(t: Rail, x: number, dir: Side) {
    if (network || t.start === t.end) return
    const h = heading(t),
      sign = h < 2 ? 1 : -1
    const key = [t.station, h % 2, dir * sign, Math.round(x * sign * 100)].join('/')
    columns.set(key, (columns.get(key) ?? 0) + 1)
    return key
  }
  const axes = m.tracks.map((r) => {
    const axis = planEnds(r, junctionList)
    const a = axis.start === r.start ? column(r, r.start, -1) : undefined
    const b = axis.end === r.end ? column(r, r.end, 1) : undefined
    return { r, axis, a, b }
  })
  for (const { r, axis, a, b } of axes) {
    const { start, end } = g ? r : axis
    const path = pathLine(plan(r, start), plan(r, end))
    if (start !== end) {
      let highlight = '',
        power = ''
      if (!g) {
        if (section >= 0 && picked.has(r.id)) {
          const s = trackSections(m, r, junctionList)[section]
          if (s) {
            const target = pathLine(plan(r, s.start), plan(r, s.end))
            highlight = `<path data-track-section="${section}" d="${target}" stroke="#f4b52f" stroke-width="7" stroke-linecap="round"/>`
          }
        }
        for (const s of wireRuns({ ...r, start, end }))
          if (s.wired) power += wire(pathLine(plan(r, s.start), plan(r, s.end)))
      }
      rails += group(r.id, highlight + (r.through ? protectedRail(path) : '') + way(path) + power)
    }
    if (r.start === r.end) {
      const p = plan(r, r.start)
      if (!g && !network && joins(district).filter((c) => c.from === r.id || c.to === r.id).length < 2)
        rails += group(
          r.id,
          `<circle cx="${p.x}" cy="${p.y}" r="2" fill="#faf6dd" stroke="#1b6262" stroke-width=".79"/>`,
        )
      continue
    }
    if (!network) {
      const offset = Math.max(6, r.id.length * 1.3 + 3.5)
      const first = a ? columns.get(a)! : 0,
        last = b ? columns.get(b)! : 0
      let x = first > last || (first === last && heading(r) < 2) ? r.start - offset : r.end + offset
      if (!a && !b) {
        const points = [
          axis.start,
          ...junctionList.filter((j) => j.h === r && j.through).map((j) => j.x),
          axis.end,
        ].sort((a, b) => a - b)
        let room = 0
        for (let i = 1; i < points.length; i++)
          if (points[i] - points[i - 1] > room) {
            room = points[i] - points[i - 1]
            x = points[i] - room / 2
          }
      }
      const label = plan(r, x)
      const end = Math.min(r.end, Math.max(r.start, x))
      const narrow = closeParallel(m, r, end, 1) || closeParallel(m, r, end, -1)
      const name = tag(r.id, label.x, label.y, r.through ? '#285689' : undefined, narrow ? 5.2 : 6.1)
      top += group(
        r.id,
        narrow && heading(r) % 2 ? `<g transform="rotate(-90 ${label.x} ${label.y})">${name}</g>` : name,
      )
    }
    for (const x of [r.start, r.end]) {
      if (joins(district).some((p) => ends(district, p).some((n) => n.rail === r && x === n.x && n.stub))) continue
      const dir = x === r.start ? -1 : 1
      const path = pathLine(plan(r, x, r.y - 2.3), plan(r, x, r.y + 2.3))
      const draggable = !g && !network && !district.gates?.some((g) => g.rail === r.id && g.shed === -dir)
      const handle = draggable
        ? `<path data-buffer="${r.id}" data-end="${dir}" class="${heading(r) % 2 ? 'vertical' : 'horizontal'}" d="${path}" stroke="transparent" stroke-width="4"/>`
        : ''
      rails += group(r.id, `<path d="${path}" stroke="#bc432d" stroke-width="1.4"/>` + handle)
    }
  }
  for (const d of m.diagonals ?? []) {
    const parts = diagonalSections(m, d, junctionList)
    const { start, end } = g ? d : planEnds(d, junctionList)
    if (parts.length) {
      parts[0].start = start
      parts.at(-1)!.end = end
    }
    if (!parts.length) rails += group(d.id, way(pathLine(plan(d, start), plan(d, end))))
    for (const [i, s] of parts.entries()) {
      const path = pathLine(plan(d, s.start), plan(d, s.end))
      const active = picked.has(d.id) && (section < 0 || section === i)
      const label =
        s.from.id +
        ' – ' +
        s.to.id +
        (s.wired ? ' · Wired' : ' · Bare') +
        (s.through ? ' · Through' : ' · Shunting')
      rails +=
        '<g data-piece="' +
        d.id +
        '" data-section="' +
        i +
        '"' +
        (active ? ' class="picked"' : '') +
        '>' +
        '<title>' +
        esc(label) +
        '</title>' +
        (active && section === i
          ? `<path d="${path}" stroke="#f4b52f" stroke-width="7" stroke-linecap="round"/>`
          : '') +
        (s.through ? protectedRail(path) : '') +
        way(path) +
        (!g && s.wired ? wire(path) : '') +
        '</g>'
    }
    const mid = plan(d, (start + (parts[0]?.end ?? end)) / 2)
    if (!network) top += group(d.id, tag(d.id, mid.x, mid.y, '#365776', 3.8))
  }
  for (const z of junctionList)
    for (const b of z.marks) {
      top +=
        '<g transform="translate(' +
        b.x +
        ' ' +
        b.y +
        ') rotate(' +
        (-b.yaw * 180) / Math.PI +
        ')"><rect x="-.55" y="-1.85" width="1.1" height="3.7" fill="white" stroke="#1b292e" stroke-width=".17"/><path d="M0 -.85v1.7" stroke="#1b292e" stroke-width="1.16"/></g>'
    }
  const lined = (id: string) => g?.net.isDiverging(g.s.points, id) ?? false
  for (const p of joins(m).sort((a, b) => Number(lined(a.id)) - Number(lined(b.id)))) {
    const [a, b] = ends(m, p)
    const d = incline(m, p)
    if (d && !g) continue
    const steps = Math.max(30, Math.min(240, Math.ceil(a.length / 3)))
    const path = p.line
      ? linePath(geometry(m, p))
      : Array.from({ length: steps + 1 }, (_, i) => {
          const pt = project(m, { rail: p.id, x: (i * a.length) / steps })
          return (i ? 'L' : 'M') + pt.x + ' ' + pt.y
        }).join('')
    const set = (!a.stub || !b.stub) && lined(p.id)
    rails += group(
      g?.net.leverId(p.id) ?? p.id,
      ('through' in p && p.through ? protectedRail(path) : '') +
        (p.line ? `<path d="${path}" fill="none" stroke="#207565" stroke-width="7.5"/>` : '') +
        (network && p.line
          ? `<path d="${path}" fill="none" stroke="#207565" stroke-width="3" vector-effect="non-scaling-stroke"/>`
          : '') +
        way(path, set) +
        (!g && wired(m, p.id) ? wire(path) : ''),
    )
    if (d) {
      const r = p as Switch,
        t = get(m.tracks, r.from)
      const junction = junctionList.find((j) => j.arms.includes(r))
      const lever = junction && leverSite(m, r, junction)
      const shared = junction && doubleSlip(junction)
      if (shared && !lever) continue
      const at = lever && beside(lever, lever.offset * lever.flip, lever.along * lever.dir)
      const toe = lever ? { x: lever.z, y: -lever.x } : plan(t, r.at)
      const mark = at ? { x: at.z, y: -at.x } : plan(t, r.at - 3 * r.dir, t.y - r.dir * Math.sign(d.slope) * 4.4)
      if (!g || !a.stub || !b.stub)
        top += group(
          p.id,
          '<path stroke="#283d44" stroke-width=".58" d="' +
            pathLine(toe, mark) +
            '"/><circle cx="' +
            toe.x +
            '" cy="' +
            toe.y +
            '" r="1.25" fill="' +
            (set ? '#ffcd46' : '#e7e2cd') +
            '" stroke="#123739" stroke-width=".48"/>' +
            pointTag(
              lever,
              p.id +
                (g ? ' ' + pointSymbol(!!junction?.through, set) : '') +
                (g?.net.localPoints.has(p.id) ? ' · Local' : ''),
              mark,
              set ? '#00744e' : '#445760',
              4.2,
            ),
        )
      continue
    }
    if (!('at' in p) && !g) {
      const q = project(m, { rail: p.id, x: a.length / 2 })
      top += group(
        p.id,
        (network && p.line ? `<g data-badge="${q.x} ${q.y}">` : '') +
          tag(
            p.line
              ? p.id + (p.shunting ? ' · Shunt' : '') +
                  ' · ' +
                  (a.length >= 1000 ? (a.length / 1000).toFixed(2) + ' km' : Math.round(a.length) + ' m')
              : p.id,
            network && p.line ? 0 : q.x,
            (network && p.line ? 0 : q.y) - (p.line ? 10 : 5),
            p.shunting ? '#86501b' : '#426d66',
            p.line ? 10 : 5,
          ) +
          (network && p.line ? '</g>' : ''),
      )
    }
    for (const n of [a, b])
      if (!n.stub) {
        const side = isTurn(p) ? -turnSide(m, p) : n.rail.y < (n === a ? b : a).rail.y ? -1 : 1
        const clearance = pointMark(m, p)
        const x = n.x + n.dir * clearance.straight
        const y = n.rail.y + side * clearance.x
        const bar = plan(n.rail, x, y),
          toe = plan(n.rail, n.x),
          mark = plan(n.rail, n.x, n.rail.y + side * leverOffset)
        top += `<g transform="translate(${bar.x} ${bar.y}) rotate(${heading(n.rail) * 90 + (side * n.dir * clearance.yaw * 180) / Math.PI})"><title>Clearance · ${p.id}</title><rect x="-.55" y="-1.85" width="1.1" height="3.7" fill="white" stroke="#1b292e" stroke-width=".17"/><path d="M0 -.85v1.7" stroke="#1b292e" stroke-width="1.16"/></g>`
        top += group(
          p.id,
          '<circle cx="' +
            toe.x +
            '" cy="' +
            toe.y +
            '" r="1.36" stroke="#ffda6a" stroke-width=".59" fill="' +
            (set ? '#087950' : '#213e41') +
            '"/>' +
            tag(
              p.id + (g ? ' ' + pointSymbol(false, set) : '') + ('remote' in p && p.remote === false ? ' · Local' : ''),
              mark.x,
              mark.y,
              set ? '#12714e' : '#805529',
            ),
        )
      }
  }
  if (!g && !network)
    for (const j of junctionList) {
      const a = plan(j.h, j.x)
      const lever = j.arms[0] && leverSite(m, j.arms[0], j)
      const title = j.through
        ? ['Diamond', 'Single slip', 'Double slip'][j.arms.length]
        : lever
          ? 'Switch'
          : 'Curve'
      const point = plan(j.h, j.x, j.h.y - (lever?.flip ?? j.side) * leverOffset)
      top += group(
        lever ? j.arms[0].id : j.d.id,
        (lever
          ? pointTag(
              lever,
              j.arms[0].id + (j.arms.some((p) => p.remote === false) ? ' · Local' : ''),
              point,
              '#445760',
              3.8,
            )
          : '') +
          `<circle cx="${a.x}" cy="${a.y}" r="1.45" fill="#faf6dd" stroke="#1b4141" stroke-width=".5"><title>${title} · ${esc(j.h.id)}</title></circle>`,
      )
    }
  for (const s of m.sites) {
    const p = footprint(m, s),
      r = get(m.tracks, s.rail)
    const w = siteLength(s),
      h = s.kind === 'platform' ? 6 : 13
    yards += group(
      s.id,
      `<g transform="translate(${p.x} ${p.y})"><g transform="rotate(${90 * heading(r)})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1" stroke="white" stroke-width=".5" fill="${siteColor[s.kind]}"/>${sign(s.kind)}</g>${tag(s.id, 0, 0, '#213d3f', 5.3)}</g><path stroke="#db8521" stroke-width=".83" d="${pathLine(plan(r, s.x, r.y - 2.7), plan(r, s.x, r.y + 2.7))}"/>`,
    )
  }
  for (const r of g?.net.roads ?? crossingUnits(m)) {
    if (local && !r.tracks.some((t) => local.has(t.rail))) continue
    const colour = g?.roadClear(r.id) ? '#167e4b' : g?.s.closed.includes(r.id) ? '#a7610e' : '#b33d27'
    const x = r.along ? r.first - 7 : r.at,
      y = r.along ? r.at : r.first - 7
    const length = r.last - r.first + 14
    const title = r.id + ' · ' + r.tracks.map((p) => p.rail).join(' / ')
    const marks = `<path d="M-3.5 0h7M-3.5 ${length}h7" stroke="${colour}" stroke-width="1.25"/><rect x="-3.6" width="7.2" height="${length}" fill="${colour}" opacity=".16"/>`
    top += group(
      r.id,
      `<title>${esc(title)}</title><g transform="translate(${x} ${y}) rotate(${r.along ? -90 : 0})">${marks}</g>` +
        tag(r.id + (r.remote ? '' : ' · Local'), x + (r.along ? -1 : 0), y - (r.along ? 6 : 1), colour, 5.6),
    )
  }
  if (g && !network && !local)
    for (const [i, lane] of g.net.lanes.entries()) {
      const at = g.s.traffic[i].at,
        x = lane.unit.along ? at : lane.offset,
        y = lane.unit.along ? lane.offset : at
      const shade = ['#22648b', '#327470', '#ba5737'][lane.type]
      top += `<g pointer-events="none" transform="translate(${x} ${y}) rotate(${(lane.unit.along ? 0 : 90) + (lane.dir > 0 ? 0 : 180)})"><rect x="${-lane.length / 2}" y="-1.12" width="${lane.length}" height="2.24" rx=".45" stroke="#fff9ee" stroke-width=".28" fill="${shade}"/><path stroke="#fff9ee" stroke-width=".43" d="M${lane.length / 2 - 1} -.88v1.76"/></g>`
    }
  for (const f of m.fences ?? []) top += group(f.id, fenceLine({ x: f.x, y: f.y }, { x: f.x2, y: f.y2 }))
  for (const gate of m.gates ?? []) {
    const r = get(m.tracks, gate.rail),
      deg = heading(r) * 90,
      door = plan(r, gate.x),
      open = g?.s.openGates.includes(gate.id)
    if (gate.shed) {
      const f = shedBox(m, gate)
      yards += group(gate.id, `<g transform="rotate(${deg} ${f.x} ${f.y})">${shedPlan(f.x, f.y, gate.shed)}</g>`)
      top += group(
        gate.id,
        `<g transform="translate(${door.x} ${door.y}) rotate(${deg}) scale(${gate.shed} 1)"><path d="${open ? 'M0 -3h3 M0 3h3' : 'M0 -3v6'}" stroke="#146554" stroke-width="1.55"/></g>` +
          tag(gate.id, f.x, f.y - 7, open ? '#167e4b' : '#973623', 5.5),
      )
      continue
    }
    const radius = gateHinge(m, gate)
    const narrow = radius < gatePost
    const name = narrow
      ? plan(r, gate.x - 1.5 - tagWidth(gate.id, 4.7) / 2)
      : plan(r, gate.x, r.y - 7)
    const badge = tag(gate.id, name.x, name.y, open ? '#167e4b' : '#b33d27', narrow ? 4.7 : 5.6)
    const leaves = open ? `M0 -${radius}h${radius}M0 ${radius}h${radius}` : `M0 -${radius}v${2 * radius}`
    top += group(
      gate.id,
      `<g transform="translate(${door.x} ${door.y}) rotate(${deg})">` +
        '<path stroke="#233638" stroke-width="2" d="' +
        leaves +
        '"/><path stroke="#ffebac" stroke-width="1.3" stroke-dasharray="1 1" d="' +
        leaves +
        '"/>' +
        [-radius, radius]
          .map((y) => `<circle cy="${y}" r=".84" fill="#fcd46a" stroke="#183c40" stroke-width=".46"/>`)
          .join('') +
        '</g>' +
        (narrow && deg % 180 ? `<g transform="rotate(-90 ${name.x} ${name.y})">${badge}</g>` : badge),
    )
  }
  for (const c of g?.s.stock ?? task.stock)
    if (!local || local.has(c.rail)) stock += vehicle(m, c, c.id === unit, g)
  let target = ''
  if (g && !local) {
    const a = g.s.command
    const t = a.target === 'site' ? get(m.sites, a.id) : a.target === 'track' ? { rail: a.id, x: a.x! } : undefined
    if (t) {
      const r = get(m.tracks, t.rail),
        p = plan(r, t.x, r.y - 2.9)
      target = `<path pointer-events="none" fill="#ffcc3e" stroke="#294044" stroke-width=".58" transform="translate(${p.x} ${p.y}) rotate(${heading(r) * 90})" d="M0 0l-3 -4h1.65v-3h2.7v3h1.65z"/>`
    }
  }
  if (g && !local)
    for (const role of ['driver', 'flagman'] as const) {
      const w = g.s.crew[role]
      if (!w) continue
      const fill = role === g.s.crew.active ? '#ffca31' : '#fff'
      target +=
        '<g pointer-events="none" transform="translate(' +
        w.z +
        ' ' +
        -w.x +
        ') rotate(' +
        (180 - (w.yaw * 180) / Math.PI) +
        ')" stroke="#102f33" stroke-width=".52" fill="' +
        fill +
        '"><path d="M0 -1.4L4.8 0 0 1.4Z"/><circle r="1.8"/></g>'
    }
  let badges = ''
  if (!network && !geography) {
    for (const { station, lot } of offices ?? g?.offices ?? (m.stations?.length ? stationOffices(district) : [])) {
      if (m.stations?.length && !m.stations.some((s) => s.id === station.id)) continue
      const id = g ? station.id : lot.id
      const { x, y } = lot
      const { w, h } = lots[lot.building]
      const roof = g
        ? `<g transform="translate(${x} ${y}) rotate(${90 * lot.heading})">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1.1" fill="#bd623d" stroke="#fff9ed" stroke-width=".58"/>
      <path d="M${-w / 2} 0H${w / 2}V${h / 2}H${-w / 2}Z" fill="#934528"/></g>`
        : m.town?.includes(lot)
          ? ''
          : lotPlan(lot, chosen === id ? 'picked' : 'normal')
      yards += group(
        id,
        `<g data-office="${station.id}"><title>${esc(station.name)} · Station master</title>${roof}
        <g transform="translate(${x} ${y})" stroke="#163c3f" stroke-width=".52"><circle r="2.29" fill="#ffffec"/><path d="M0 -1.7V.06L1.18 .72" fill="none"/></g></g>`,
      )
    }
  }
  for (const st of (network || (g && !local) ? m.stations : []) ?? []) {
    const ts = m.tracks.filter((r) => r.station === st.id)
    const ys = ts.flatMap((t) => [plan(t, t.start).y, plan(t, t.end).y])
    const y = Math.min(st.y, ...ys)
    badges += group(
      st.id,
      (network ? `<g data-badge="${st.x} ${y}" transform="translate(${st.x} ${y})">` : '') +
        tag(
          st.name,
          network ? 0 : st.x,
          network ? -24 : y - 22,
          st.id === chosen ? '#905024' : '#173e40',
          network ? 12 : 7,
        ) +
        (network ? '</g>' : ''),
    )
  }
  const lights = g?.lights()
  function face(
    id: string,
    at: Position,
    dir: Side,
    kind: 'Exit' | 'Entry' | 'Shunt' | 'Distant',
    lamp: Lamp,
    piece = id,
    protects = '',
  ) {
    const p = project(m, at)
    const tilt = (-p.yaw * 180) / Math.PI + (dir === 1 ? 0 : 180)
    const flip = Math.cos((tilt * Math.PI) / 180) < -0.01
    const low = kind === 'Shunt'
    const distant = kind === 'Distant'
    const text = esc(signalName(id, kind))
    const width = Math.max(5.2, text.length * 1.51 + 1)
    const ink = piece === chosen ? '#ae5318' : low ? '#364451' : distant ? '#5a481a' : '#124e51'
    const clear = lamp === 'Green' || lamp === 'Yellow' || lamp === 'White'
    const pair = lamp === 'RedWhite' || lamp === 'ExpectSlow'
    const colors = {
      Red: '#ff4331',
      Green: '#26f391',
      Yellow: '#ffd22d',
      White: '#fffef2',
      RedWhite: '#ff4331',
      ExpectStop: '#ffd22d',
      ExpectSlow: '#ffd22d',
      ExpectClear: '#fffef2',
    }
    const color = g ? colors[lamp] : low ? '#e7edf5' : '#ffd78b'
    // On 6 m rows fit the plate into the gap. Point its tip at the
    // signal so that two opposing heads can share the same chainage.
    const track = m.tracks.find((t) => t.id === at.rail)
    const narrow = track && closeParallel(m, track, at.x, dir)
    const plate = narrow ? 'translate(-3.7 3) scale(1 .8)' : 'translate(0 4.5)'
    const title =
      kind + ' ' + signalName(id, kind) + (protects ? ' · Protects ' + protects : '') + (g ? ' · ' + aspectName[lamp] : '')
    return group(
      piece,
      `<g data-head="${esc(id)}" data-kind="${kind}" data-dir="${dir}" data-clear="${clear}" data-aspect="${lamp}"
      transform="translate(${p.x} ${p.y}) rotate(${tilt})">
      <title>${esc(title)}</title>
      <path d="M0 1.15V${narrow ? 3 : 4.4}" stroke="${ink}" stroke-width=".58"/>
      <g transform="${plate}">
        <path d="M${-width - 2} -2.13 H1.35 L3.7 0 1.35 2.13 H${-width - 2}Z" fill="${ink}" stroke="#fff5db" stroke-width=".28"/>
        <circle cy="${pair ? -0.96 : 0}" r="${pair ? 0.96 : 1.27}" stroke="#17282a" stroke-width=".28" fill="${color}"/>
        ${pair ? '<circle cy=".96" r=".96" stroke="#17282a" stroke-width=".28" fill="#fffef2"/>' : ''}
        <text transform="translate(${-width / 2 - 1.7} 0) rotate(${flip ? 180 : 0})" y=".34em" font-size="2.53" fill="white">${text}</text>
      </g></g>`,
    )
  }
  if (!network)
    for (const h of g?.signalling.heads ?? lowHeads(m)) {
      if (local && !local.has(h.rail)) continue
      const targets = [...new Set(h.routes.map((r) => r.target))]
      const select = targets.includes(chosen) ? chosen : targets[0]
      badges += face(h.id, h, h.dir, 'Shunt', lights?.low(h) ?? 'Red', select, targets.join(' / '))
    }
  if (g && lights && !network)
    for (const h of g.signalling.distants) {
      if (local && !local.has(h.rail)) continue
      badges += face(h.id, h, h.dir, 'Distant', lights.distant(h.id), h.rail)
      badges += thBoard(m, h)
    }
  if (network && !linking)
    badges += '<g data-network-signals="">' + networkSignals(m, 3.2, chosen) + '</g>'
  if (!network)
    for (const s of m.signals ?? []) {
      const position = mainPosition(m, s)
      badges += face(s.id, position, s.end, 'Exit', g?.exitLamp(s) ?? 'Red')
      if (lineAt(district, s)) badges += face(s.id, position, -s.end as Side, 'Entry', lights?.main(s.id) ?? 'Red')
    }
  return (
    (network || geography ? land : '<g pointer-events="none">' + land + '</g>') +
    (geography ? '<g pointer-events="none" opacity=".66">' : '') +
    roads +
    yards +
    (!g && !network && !geography && m !== district ? stationLines(m, district) : '') +
    rails +
    switchMarks +
    top +
    (network ? '' : stock) +
    target +
    badges +
    (geography ? '</g>' : '')
  )
}
export function shedPlan(x: number, y: number, dir: number) {
  return `<g transform="translate(${x} ${y}) scale(${dir} 1)"><rect x="-11" y="-3.8" width="22" height="7.6" fill="#efd4ab"/><path d="M10.7 -3.4h-21v6.8h21" stroke="#994735" stroke-width="1.3" fill="none"/><path d="M-9 -3.4h18M-9 3.4h18" stroke="#f8eaca" stroke-width=".76" stroke-dasharray="2 2"/></g>`
}
export function fenceLine(a: Point, b: Point) {
  const d = pathLine(a, b)
  return `<path d="${d}" stroke-width="4" stroke="transparent"/><path d="${d}" stroke-width=".94" stroke="#40675e"/><path d="${d}" stroke="#173c36" stroke-width="1.69" stroke-dasharray=".49 2.1"/>`
}
export const pathLine = (a: Point, b: Point) => 'M' + a.x + ' ' + a.y + ' L' + b.x + ' ' + b.y

export function townPlan(
  pieces: TownPiece[],
  {
    chosen,
    compact,
    frame,
    proposed,
  }: { chosen?: string; compact?: boolean; frame?: Box; proposed?: boolean } = {},
) {
  let html = ''
  for (const p of pieces) {
    const b = lotBox(p)
    if (frame && (Math.abs(p.x - frame.x) * 2 > b.w + frame.w || Math.abs(p.y - frame.y) * 2 > b.h + frame.h))
      continue
    const picked = p.id === chosen
    const attr = proposed ? '' : ' data-piece="' + esc(p.id) + '"'
    if (compact && !picked) {
      const style = proposed ? 'stroke="#11785d" stroke-width="1.2"' : 'opacity=".72"'
      html += `<rect${attr} x="${b.x - b.w / 2}" y="${b.y - b.h / 2}" width="${b.w}" height="${b.h}" fill="${planPaint(p)}" ${style}/>`
    } else if (proposed) html += lotPlan(p, 'proposed')
    else
      html +=
        '<g' + attr + (picked ? ' class="picked"' : '') + '>' + lotPlan(p, picked ? 'picked' : 'normal') + '</g>'
  }
  return html
}

export function lotPlan(p: TownPiece, mode: 'normal' | 'picked' | 'proposed' | 'invalid' = 'normal') {
  const { w, h, name } = lots[p.building]
  const green = ['park', 'garden', 'poplar', 'tree'].includes(p.building)
  const stroke = { normal: '#ffffff', picked: '#f5ab23', proposed: '#11785d', invalid: '#d42f1b' }[mode]
  const paint = mode === 'invalid' ? '#ff8b6a' : planPaint(p)
  const front = parked(p.building) || ['poplar', 'tree', 'lamp'].includes(p.building)
    ? ''
    : `<path d="M-1.42 1.74L0 0L1.42 1.74Z" fill="#244447" stroke="#fff9dc" stroke-width=".27" transform="translate(0 ${-h / 2})"/>`
  return `<g transform="translate(${p.x} ${p.y}) rotate(${90 * p.heading})">
  <title>${name} · ${esc(p.id)} · Variant ${p.variant + 1}</title>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx=".65" fill="${green ? '#b7d198' : '#d7cdb5'}"/>
  <use href="#lot-${p.building}" color="${paint}" pointer-events="none"/>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx=".65" fill="none" stroke="${stroke}" stroke-width="${mode === 'normal' ? 0.45 : 1.18}"/>${front}</g>`
}
