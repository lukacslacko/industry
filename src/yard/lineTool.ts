import { freeEnds, lineChoice, port, withoutLine, type LineChange } from './district'
import {
  directionArrow,
  geometry,
  lineAt,
  lineCheck,
  rotate,
  stationOf,
  type Curve,
  type Port,
  type Layout,
  type Point,
  type MainSignal,
} from './layout'
import { esc, linePath, pathLine } from './drawing'
import { btn, format } from './ui'

export const lineDistance = (metres: number) =>
  metres >= 1000 ? (metres / 1000).toFixed(2) + ' km' : format(metres)
export const arrow = (m: Layout, p: Port) => directionArrow(m, { rail: p.rail, x: 0 }, p.end)

// On the network plan parallel tracks are often only a few pixels apart.
// Spread their controls in track order. The rail itself stays selectable
// at its exact position, including when a drag ends there.
function markers(m: Layout, ends: MainSignal[], radius: number) {
  const items = ends.map((end) => {
    const at = port(m, end)
    const dir = '→↓←↑'.indexOf(arrow(m, end))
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

// The two endpoints are the only user input. Test a route on hover or
// keyboard focus, and reuse it while the pointer stays on that end.
export class LineTool {
  change?: LineChange
  searching?: MainSignal
  readonly map: Layout
  readonly ends: MainSignal[]
  readonly first?: MainSignal
  private check?: ReturnType<typeof lineCheck>
  private controlsAt?: { radius: number; items: ReturnType<typeof markers> }
  private choices = new Map<string, ReturnType<typeof lineChoice>>()
  constructor(
    map: Layout,
    id: string,
    readonly previous?: Curve,
  ) {
    this.map = withoutLine(map, previous)
    this.ends = freeEnds(map)
    if (previous) {
      const fixed = map.signals?.find((s) => s.id === id && lineAt(map, s) === previous)
      if (fixed) this.ends.unshift(fixed)
    }
    this.first = this.ends.find((p) => p.id === id)
  }
  choice(to: MainSignal) {
    if (!this.choices.has(to.id)) {
      this.check ??= lineCheck(this.map)
      this.choices.set(to.id, lineChoice(this.map, this.first!, to, this.check))
    }
    return this.choices.get(to.id)!
  }
  private title(p: MainSignal) {
    return p.rail + ' ' + arrow(this.map, p) + (p.id.startsWith('~') ? '' : ' · ' + p.id)
  }
  private location(p: MainSignal) {
    return stationOf(this.map, p.rail)?.name ?? p.rail
  }
  private positions(metres: number) {
    const radius = Math.max(1.7, metres * 11)
    if (this.controlsAt?.radius !== radius)
      this.controlsAt = { radius, items: markers(this.map, this.ends, radius) }
    return this.controlsAt
  }
  handles(metres: number) {
    if (this.change) {
      const { link, moved, map } = this.change
      const stroke = (c: Curve, colour: string, dash: string) => {
        const path = linePath(geometry(map, c))
        return `<path d="${path}" fill="none" stroke="#fffbea" stroke-width="8" vector-effect="non-scaling-stroke"/>
        <path d="${path}" fill="none" stroke="${colour}" stroke-width="4" stroke-dasharray="${dash}" vector-effect="non-scaling-stroke"/>`
      }
      return (
        '<g pointer-events="none">' + stroke(moved, '#b55218', '9 4') + stroke(link, '#086557', 'none') + '</g>'
      )
    }
    const { radius, items } = this.positions(metres)
    const leads = items
      .filter((a) => a.at !== a.point)
      .map(({ end, at, point }) => {
        const ink = this.first === end ? '#ba5623' : '#0e6258'
        return `<path d="${pathLine(at, point)}" stroke="${ink}" stroke-width="${radius * 0.155}"/><circle cx="${at.x}" cy="${at.y}" fill="${ink}" r="${radius * 0.26}"/>`
      })
      .join('')
    return (
      '<g pointer-events="none">' +
      leads +
      '</g>' +
      items
        .map(({ end, at, point, dir }) => {
          const active = this.first === end
          const label = point !== at && end.rail.length <= 3
          return `<g transform="translate(${point.x} ${point.y}) scale(${radius})" data-piece="${end.id}" data-endpoint="" style="cursor:pointer">
       <title>${esc(this.location(end) + ' · ' + this.title(end))}</title>
       <circle r="1" stroke="#fff9de" stroke-width=".15" fill="${active ? '#ba5623' : '#0e6258'}"/>
       ${label ? `<text fill="#fff9de" text-anchor="middle" y=".34" font-size="${end.rail.length === 3 ? 0.85 : 1}" font-weight="700">${esc(end.rail)}</text>` : `<path d="M-.45 0H.46 M.07-.38L.46 0 .07 .38" transform="rotate(${dir * 90})" fill="none" stroke="#fff9de" stroke-width=".21" stroke-linecap="round" stroke-linejoin="round"/>`}
     </g>`
        })
        .join('')
    )
  }
  changeControls({ map, moved, link }: LineChange) {
    const name = (c: Curve) =>
      esc((stationOf(map, c.from)?.name ?? c.from) + ' ↔ ' + (stationOf(map, c.to)?.name ?? c.to))
    const old = this.map.curves!.find((c) => c.id === moved.id)!
    const length = (c: Curve) => lineDistance(geometry(map, c).length)
    return (
      '<h2>Reroute ' +
      esc(moved.id) +
      ' for ' +
      esc(link.id) +
      '?</h2>' +
      '<p>Both ends of ' +
      esc(moved.id) +
      ' stay connected. Only its path changes.</p>' +
      '<h3 style="color:#9e4211">Dashed · ' +
      esc(moved.id) +
      '</h3><p>' +
      name(moved) +
      '<br>' +
      length(old) +
      ' → ' +
      length(moved) +
      '</p>' +
      '<h3>Solid · ' +
      esc(link.id) +
      '</h3><p>' +
      name(link) +
      '<br>' +
      length(link) +
      '</p>' +
      btn('applyLines', 'Reroute ' + esc(moved.id) + ' and connect', 'gold') +
      btn('cancelLines', 'Choose another end', 'pale') +
      btn('cancel', 'Cancel', 'back')
    )
  }
  controls() {
    const first = this.first
    if (this.ends.length < 2)
      return (
        (this.previous
          ? '<p>No other track end is free.</p>'
          : '<p>Leave two track ends free. Extend a track beyond the points or add a station.</p>') +
        btn('tool:station', '+ Add station', 'pale')
      )
    const item = (p: MainSignal, sub: string) =>
      btn(
        'port:' + p.id,
        '<strong>' + esc(this.title(p)) + '</strong><span>' + esc(sub) + '</span>',
        'item',
        this.location(p) + ' · ' + this.title(p),
      )
    const groups = new Map<string, MainSignal[]>()
    for (const p of this.ends) {
      if (p === first) continue
      const station = stationOf(this.map, p.rail)!
      if (!groups.has(station.id)) groups.set(station.id, [])
      groups.get(station.id)!.push(p)
    }
    return (
      (first
        ? (this.previous ? '<h3>Keep connected</h3>' : '<h3>From</h3>') +
          item(first, this.location(first) + (this.previous ? ' · Cancel' : ' · Deselect')) +
          '<p id="routePreview" aria-live="polite"></p><h3>Connect to</h3>'
        : '<h3>Free track ends</h3>') +
      [...groups.values()]
        .map(
          (group) =>
            '<strong class="endStation">' +
            esc(this.location(group[0])) +
            '</strong>' +
            group
              .map((p) => {
                const loop = first && stationOf(this.map, p.rail) === stationOf(this.map, first.rail)
                return item(p, loop ? 'Return loop' : first ? 'Connect' : 'Select')
              })
              .join(''),
        )
        .join('')
    )
  }
  nearest(p: Point, metres: number, hit?: string) {
    const direct = this.ends.find((s) => s.id === hit)
    if (direct) return direct
    let near: MainSignal | undefined,
      best = Math.max(2.4, metres * 14)
    for (const { end, at, point } of this.positions(metres).items) {
      const d = Math.min(Math.hypot(p.x - at.x, p.y - at.y), Math.hypot(p.x - point.x, p.y - point.y))
      if (d < best) {
        best = d
        near = end
      }
    }
    return near
  }
  preview(metres: number, to?: MainSignal, cursor?: Point) {
    if (this.change) return { html: '', text: '' }
    if (this.searching) return { html: '', text: 'Checking other routes to ' + this.title(this.searching) + '…' }
    const first = this.first
    const dest = to ? port(this.map, to) : cursor
    const mark = to && this.positions(metres).items.find((a) => a.end === to)
    const a = first && port(this.map, first)
    const result = first && to && to !== first ? this.choice(to) : undefined
    const { reason, c, length } = result ?? {}
    const path = c && !reason ? linePath(geometry(this.map, c)) : a && dest ? pathLine(a, dest) : ''
    const colour = reason ? '#a93822' : '#126958'
    const text = reason
      ? reason + (this.map.curves?.some((c) => c.line) ? ' Click to check for a reroute.' : ' Try another end.')
      : to
        ? this.location(to) + ' · ' + this.title(to) + (length ? ' · ' + lineDistance(length) : '')
        : ''
    const html =
      (path
        ? `<path d="${path}" fill="none" stroke="${colour}" stroke-width="5" vector-effect="non-scaling-stroke" ${result && !reason ? '' : 'stroke-dasharray="6 6"'}/>`
        : '') +
      (mark
        ? `<circle cx="${mark.point.x}" cy="${mark.point.y}" r="${Math.max(2.4, metres * 14)}" fill="none" stroke="${colour}" stroke-width="3" vector-effect="non-scaling-stroke"/>`
        : '')
    return { html, text }
  }
}
