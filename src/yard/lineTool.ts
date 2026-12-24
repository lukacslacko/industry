import { freeEnds, lineChoice, port, withoutLine, type LineChange } from './district'
import {
  directionArrow,
  geometry,
  lineAt,
  lineCheck,
  stationOf,
  type Curve,
  type Port,
  type Layout,
  type Point,
  type MainSignal,
} from './layout'
import { signalName } from './signalling'
import { esc, linePath, markers, networkSignals, pathLine } from './drawing'
import { btn, format } from './ui'

export const lineDistance = (metres: number) =>
  metres >= 1000 ? (metres / 1000).toFixed(2) + ' km' : format(metres)
export const arrow = (m: Layout, p: Port) => directionArrow(m, { rail: p.rail, x: 0 }, p.end)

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
    return signalName(p.id, 'Exit') + ' · ' + p.rail + ' ' + arrow(this.map, p)
  }
  private location(p: MainSignal) {
    return stationOf(this.map, p.rail)?.name ?? p.rail
  }
  private positions(metres: number) {
    const radius = Math.max(1.7, metres * 11)
    if (this.controlsAt?.radius !== radius)
      this.controlsAt = { radius, items: markers(this.map, this.map.signals ?? [], radius) }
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
    return networkSignals(this.map, radius, this.first?.id, items, this.ends)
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
        '<p>Place an exit signal at each end first. Open a station, choose Signal and click the track end.</p>' +
        (this.map.stations ?? []).map((s) => btn('zoom:' + s.id, esc(s.name) + ' · Edit', 'pale')).join('') +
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
        : '<h3>Free exit signals</h3>') +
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
    // At network scale a neighbouring bare track can sit well inside
    // the snap radius. A click on a rail belongs only to that rail.
    if (hit && !this.map.tracks.some((t) => t.id === hit)) return
    let near: MainSignal | undefined,
      best = Math.max(2.4, metres * 14)
    for (const { end, at, point } of this.positions(metres).items) {
      if (hit && end.rail !== hit) continue
      const d = Math.min(Math.hypot(p.x - at.x, p.y - at.y), Math.hypot(p.x - point.x, p.y - point.y))
      if (d < best) {
        best = d
        near = end
      }
    }
    if (near && this.ends.includes(near)) return near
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
