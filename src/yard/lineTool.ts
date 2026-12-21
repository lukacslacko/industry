import { freeEnds, lineChoice, port } from './district'
import {
  directionArrow,
  geometry,
  lineCheck,
  stationOf,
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

// The two endpoints are the only user input. Test a route on hover or
// keyboard focus, and reuse it while the pointer stays on that end.
export class LineTool {
  readonly ends: MainSignal[]
  readonly first?: MainSignal
  private check?: ReturnType<typeof lineCheck>
  private choices = new Map<string, ReturnType<typeof lineChoice>>()
  constructor(
    readonly map: Layout,
    id: string,
  ) {
    this.ends = freeEnds(map)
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
  handles(metres: number) {
    const radius = Math.max(1.7, metres * 10)
    return this.ends
      .map((end) => {
        const at = port(this.map, end),
          active = this.first === end
        const angle = '→↓←↑'.indexOf(arrow(this.map, end)) * 90
        return `<g transform="translate(${at.x} ${at.y}) scale(${radius})" data-piece="${end.id}" data-endpoint="" style="cursor:pointer">
       <title>${esc(this.location(end) + ' · ' + this.title(end))}</title>
       <circle r="1" stroke="#fff9de" stroke-width=".15" fill="${active ? '#ba5623' : '#0e6258'}"/>
       <path d="M-.45 0H.46 M.07-.38L.46 0 .07 .38" transform="rotate(${angle})" fill="none" stroke="#fff9de" stroke-width=".21" stroke-linecap="round" stroke-linejoin="round"/>
     </g>`
      })
      .join('')
  }
  controls() {
    const first = this.first
    if (this.ends.length < 2)
      return (
        '<p>Leave two track ends free. Extend a track beyond the points or add a station.</p>' +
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
        ? '<h3>From</h3>' +
          item(first, this.location(first) + ' · Deselect') +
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
    for (const s of this.ends) {
      const q = port(this.map, s),
        d = Math.hypot(p.x - q.x, p.y - q.y)
      if (d < best) {
        best = d
        near = s
      }
    }
    return near
  }
  preview(metres: number, to?: MainSignal, cursor?: Point) {
    const first = this.first
    const dest = to ? port(this.map, to) : cursor
    const a = first && port(this.map, first)
    const result = first && to && to !== first ? this.choice(to) : undefined
    const { reason, c, length } = result ?? {}
    const path = c && !reason ? linePath(geometry(this.map, c)) : a && dest ? pathLine(a, dest) : ''
    const colour = reason ? '#a93822' : '#126958'
    const text =
      reason ||
      (to ? this.location(to) + ' · ' + this.title(to) + (length ? ' · ' + lineDistance(length) : '') : '')
    const html =
      (path
        ? `<path d="${path}" fill="none" stroke="${colour}" stroke-width="5" vector-effect="non-scaling-stroke" ${result && !reason ? '' : 'stroke-dasharray="6 6"'}/>`
        : '') +
      (to && dest
        ? `<circle cx="${dest.x}" cy="${dest.y}" r="${Math.max(2.4, metres * 14)}" fill="none" stroke="${colour}" stroke-width="3" vector-effect="non-scaling-stroke"/>`
        : '')
    return { html, text }
  }
}
