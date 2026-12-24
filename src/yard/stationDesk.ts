import { esc } from './drawing'
import { btn } from './ui'
import { stationView } from './district'
import { keyboardPan, twoFingers } from './gesture'
import { heading, fromPort, get, project, stationOf, toPort, type Layout } from './layout'
import { aspectDetail, aspectName, signalName } from './signalling'
import type { Ground } from './ground'
import { stationDiagram } from './stationDiagram'
import type { Shift } from './shift'

export function neighbours(m: Layout, owner: string, turn = 0) {
  const links = new Map<string, { name: string; lines: string[]; arrow: string }>()
  for (const line of m.curves ?? []) {
    if (!line.line) continue
    for (const [here, there] of [
      [fromPort(line), toPort(line)],
      [toPort(line), fromPort(line)],
    ]) {
      if (stationOf(m, here.rail)?.id !== owner) continue
      const station = stationOf(m, there.rail)
      if (!station || station.id === owner) continue
      const direction = heading(get(m.tracks, here.rail)) + turn + (here.end > 0 ? 0 : 2)
      const link = links.get(station.id) ?? { name: station.name, lines: [], arrow: '→↓←↑'[direction % 4] }
      link.lines.push(line.id)
      links.set(station.id, link)
    }
  }
  return links
}

// Only request Escape while this modal is over a native fullscreen game.
// Other browsers (and users who decline keyboard lock) can always use Y.
function captureEscape(panel: HTMLDialogElement) {
  const keyboard = (
    navigator as Navigator & { keyboard?: { lock(keys: string[]): Promise<void>; unlock(): void } }
  ).keyboard
  if (!keyboard?.lock) return
  let requested = false
  const update = async () => {
    if (panel.open && document.fullscreenElement) {
      if (requested) return
      requested = true
      try {
        await keyboard.lock(['Escape'])
      } catch {
        requested = false
        return
      }
    } else if (!requested) return
    // A permission prompt can outlive the dialog. Do not retain a
    // late grant or release a newer desk's lock on a rapid reopen.
    if (!document.fullscreenElement || !document.querySelector('.stationDesk[open]')) {
      requested = false
      keyboard.unlock()
    }
  }
  document.addEventListener('fullscreenchange', update)
  panel.addEventListener(
    'close',
    () => {
      document.removeEventListener('fullscreenchange', update)
      void update()
    },
    { once: true },
  )
  void update()
}
// Show the aspect of the train's own exit, even when the desk is displaying
// the receiving station. A misaligned route may have no reachable exit.
export function requestDeparture(g: Shift, status: HTMLElement) {
  const message = g.request()
  const exit = !g.s.block && g.nextSignal()?.signal
  const clear = exit && g.clearSignal(exit)
  const title = document.createElement('strong')
  title.textContent = exit
    ? signalName(exit.id, 'Exit') + ' · ' + aspectName[g.exitLamp(exit)]
    : 'Departure blocked'
  status.className = clear ? 'departureReply cleared' : 'departureReply'
  status.replaceChildren(title, message)
  status.hidden = false
  return clear
}

// The desk pauses the shift. Preserve the current view across lever throws.
// Only visiting another station or pressing Fit reframes the drawing.
export function stationDesk(g: Shift, ground: Ground, save: () => void, stationId?: string) {
  const { map: m, s } = g
  const arrival = () => {
    const a = g.indications().find((a) => a.kind === 'Entry')
    return a && stationOf(m, get(m.signals!, a.id).rail)
  }
  const home =
    (g.lineShunt && stationOf(m, get(m.signals!, g.lineShunt.signal).rail)) ??
    stationOf(m, g.engine.rail) ??
    stationOf(m, m.switches.find((p) => p.id === g.engine.rail)?.from ?? '')
  const cab = project(m, g.engine)
  const near = (p: { x: number; y: number }) => Math.hypot(p.x - cab.x, p.y - cab.y)
  const fallback = [...g.offices].sort((a, b) => near(a.lot) - near(b.lot))[0]
  let owner = stationId ?? arrival()?.id ?? home?.id ?? fallback.station.id
  const d = document.createElement('dialog')
  d.className = 'yardDialog stationDesk'
  d.setAttribute('aria-label', 'Station master')
  d.innerHTML = `<div class="deskTop"><h1></h1><div class="deskLinks" role="navigation" aria-label="Neighbouring stations"></div>
    <div class="deskKey"><span class="through">Through</span><span>Shunting</span><span class="wired">Wired</span></div>
    <div class="deskZoom">${btn('out', '−', '', 'Zoom out') + btn('fit', 'Fit', '', 'Fit station') + btn('in', '+', '', 'Zoom in')}</div>
    <button type="button" class="deskClose" data-act="close" title="Back to train · Y" aria-label="Close">×</button></div>
    <div class="deskMap"><svg role="group" aria-label="Station plan" tabindex="-1"></svg>
    <div role="status" aria-atomic="true" hidden></div></div>`
  document.body.append(d)
  const svg = d.querySelector('svg')!
  const portrait = matchMedia('(max-aspect-ratio: 4/5)')
  const status = d.querySelector<HTMLElement>('[role="status"]')!
  let timer = 0
  function report(message: string) {
    status.className = ''
    status.textContent = message
    status.hidden = !message
    timeout()
  }
  function timeout() {
    clearTimeout(timer)
    timer = window.setTimeout(() => (status.hidden = true), 4500)
  }
  let box: number[] = [],
    frame: number[] = []
  const update = () => svg.setAttribute('viewBox', box.join(' '))
  function draw(reset = false) {
    const local = m.stations?.length ? stationView(m, owner) : m
    const plan = stationDiagram(g, local, portrait.matches)
    if (reset) {
      const name = g.offices.find((o) => o.station.id === owner)!.station.name
      const heading = d.querySelector('h1')!
      heading.title = heading.textContent = name
      d.querySelector('.deskLinks')!.innerHTML = [...neighbours(m, owner, plan.turn)]
        .map(([id, link]) =>
          btn(
            'visit:' + id,
            '<span>' + link.arrow + '</span>' + esc(link.name),
            'deskLink',
            'Open ' + link.name + ' · ' + link.lines.join(' / '),
          ),
        )
        .join('')
      frame = plan.frame
      box = [...frame]
      update()
    }
    svg.innerHTML = plan.html
  }
  function pan(dx: number, dy: number) {
    const scale = svg.getScreenCTM()!.a
    box[0] += dx / scale
    box[1] += dy / scale
    update()
  }
  function zoom(factor: number, client?: { clientX: number; clientY: number }) {
    const [x, y, w, h] = box
    const p = client
      ? new DOMPoint(client.clientX, client.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
      : { x: x + w / 2, y: y + h / 2 }
    const amount = Math.max(150, Math.min(frame[2] * 1.3, w * factor)) / w
    box = [p.x + (x - p.x) * amount, p.y + (y - p.y) * amount, w * amount, h * amount]
    update()
  }
  function act(action: string, focus = false, shift = false) {
    const [cmd, id, dir] = action.split(':')
    let reset = false
    status.hidden = true
    switch (cmd) {
      case 'close':
        return d.close()
      case 'in':
        return zoom(0.75)
      case 'out':
        return zoom(1 / 0.75)
      case 'fit':
        box = [...frame]
        return update()
      case 'visit':
        owner = id
        draw(true)
        svg.focus({ preventScroll: true })
        return
      case 'point': {
        if (ground.walker && g.net.localPoints.has(id)) {
          report(ground.aim('point', id))
          break
        }
        const before = s.points.includes(id)
        const msg = g.points(id)
        if (before === s.points.includes(id)) return report(msg)
        break
      }
      case 'road':
        report(
          ground.walker && g.net.roads.some((r) => r.id === id && !r.remote)
            ? ground.aim('road', id)
            : g.road(id),
        )
        break
      case 'hold':
        report(g.holdEntry(id))
        break
      case 'shunt':
        report(g.requestShunt())
        break
      case 'cancelShunt':
        if (id && !s.shunt?.signals.some((h) => h.id === id) && g.lineShunt?.signal !== id)
          return report('Select the engine holding this shunt.')
        report(g.cancelShunt())
        break
      case 'head': {
        const h = g.signalling.heads.find((h) => h.id === id && h.dir === Number(dir))!
        const lights = g.lights()
        return report(id + ' · ' + aspectName[lights.low(h)] + ' · ' + aspectDetail(lights.reading(h)))
      }
      case 'exit':
        if (s.authority === id) {
          report(g.cancelDeparture())
          break
        }
        if (g.nextSignal()?.signal.id !== id || s.block)
          return report(signalName(id, 'Exit') + ' · This exit is not ahead of your train.')
        if (shift) {
          // A request at K is specifically for the line. An occupied
          // approach needs its own request to the wagon instead.
          const stop = g.indications().find((a) => !a.clear)
          if (stop) return report(signalName(stop.id, stop.kind) + ' · ' + stop.reason)
          report(g.requestShunt())
          break
        }
      // The red exit ahead makes exactly the same request as J.
      case 'request': {
        const granted = requestDeparture(g, status)
        timeout()
        const next = granted && arrival()
        if (next && next.id !== owner) {
          owner = next.id
          reset = true
        }
        break
      }
      default:
        return
    }
    save()
    draw(reset)
    const target = focus && !reset && svg.querySelector<SVGElement>('[data-act="' + CSS.escape(action) + '"]')
    ;(target || svg).focus({ preventScroll: true })
  }
  let drag: { x: number; y: number; atX: number; atY: number } | undefined,
    moved = false
  twoFingers(
    svg,
    () => {
      drag = undefined
      moved = true
    },
    (a, b) => {
      zoom(a.span / b.span, a)
      pan(a.clientX - b.clientX, a.clientY - b.clientY)
    },
  )
  svg.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(Math.max(-0.35, Math.min(0.35, e.deltaY * (e.deltaMode ? 0.08 : 0.002)))), e)
  }
  svg.onpointerdown = (e) => {
    if (e.button !== 0) return
    moved = false
    drag = { x: e.clientX, y: e.clientY, atX: box[0], atY: box[1] }
  }
  svg.onpointermove = (e) => {
    if (!drag || !e.buttons) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!moved && Math.hypot(dx, dy) < 5) return
    moved = true
    svg.setPointerCapture(e.pointerId)
    const scale = svg.getScreenCTM()!.a
    box[0] = drag.atX - dx / scale
    box[1] = drag.atY - dy / scale
    update()
  }
  svg.onpointerup = svg.onpointercancel = () => {
    drag = undefined
  }
  d.onclick = (e) => {
    const node = e.target as Element
    if (moved && svg.contains(node) && e.detail) return
    const action = node.closest<HTMLElement | SVGElement>('[data-act]')?.dataset.act
    if (action) act(action, e.detail === 0, e.shiftKey)
  }
  const keys = keyboardPan(() => d.open, pan)
  d.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || keys.keydown(e)) return
    let action
    if (e.key === 'Escape' || e.code === 'KeyY') action = 'close'
    else if (e.code === 'KeyJ') action = e.shiftKey ? 'shunt' : 'request'
    else if (e.key === '+' || e.key === '=') action = 'in'
    else if (e.key === '-') action = 'out'
    else if (e.key === '0') action = 'fit'
    else if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof SVGElement)
      action = e.target.dataset.act
    if (!action) return
    e.preventDefault()
    e.stopPropagation()
    if (!e.repeat) act(action, true, e.shiftKey)
  }
  const refit = () => draw(true)
  portrait.addEventListener('change', refit)
  d.onclose = () => {
    portrait.removeEventListener('change', refit)
    keys.stop()
    clearTimeout(timer)
    d.remove()
  }
  draw(true)
  d.showModal()
  svg.focus({ preventScroll: true })
  captureEscape(d)
}
