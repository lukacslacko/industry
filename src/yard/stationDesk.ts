import { diagram, esc, railFrame } from './drawing'
import { btn, dialog, format, select } from './ui'
import { stationView } from './district'
import {
  directionArrow,
  fromPort,
  get,
  lineAt,
  project,
  samePort,
  size,
  stationOf,
  toPort,
  type MainSignal,
  type Side,
} from './layout'
import { lots } from './lots'
import { aspectDetail, aspectName, mainPosition, receivingEnd, type Aspect, type Lamp } from './signalling'
import { shuntRoute } from './shunting'
import { receivingRoads, lineArrival } from './reception'
import { permits, type Shift } from './shift'

function otherEnd(g: Shift, signal: MainSignal) {
  const line = lineAt(g.map, signal)
  if (!line) return
  const forward = samePort(signal, fromPort(line))
  const end = forward ? toPort(line) : fromPort(line)
  return { line, station: stationOf(g.map, end.rail), entry: receivingEnd(g.map, line, forward ? 1 : -1) }
}
const light = (lamp: Lamp) => `<span class="deskAspect ${lamp.toLowerCase()}">${aspectName[lamp]}</span>`

// Show the aspect of the train's own exit, even when the desk is displaying
// the receiving station. A misaligned route may have no reachable exit.
export function requestDeparture(g: Shift, status: HTMLElement) {
  const message = g.request()
  const exit = !g.s.block && g.nextSignal()?.signal
  const clear = exit && g.clearSignal(exit)
  const title = document.createElement('strong')
  title.textContent = exit ? exit.id + ' OUT · ' + (clear ? 'Green' : 'Red') : 'Departure blocked'
  status.className = clear ? 'departureReply cleared' : 'departureReply'
  status.replaceChildren(title, message)
  status.hidden = false
  return clear
}

function incomingPath(g: Shift, s: MainSignal, a: Aspect, lamp: Lamp) {
  const path = g.net.trace(mainPosition(g.map, s), -s.end as Side, g.s.points)
  let d = ''
  for (const span of path.spans) {
    const length = Math.min(span.length, a.extent - span.offset)
    if (length <= 0) continue
    const steps = g.net.rails.some((t) => t.id === span.rail) ? 1 : Math.min(180, Math.ceil(length / 2))
    for (let i = 0; i <= steps; i++) {
      const p = project(g.map, { rail: span.rail, x: span.start + (span.dir * length * i) / steps })
      d += (i ? 'L' : 'M') + p.x + ' ' + p.y
    }
  }
  const color =
    lamp === 'Green' ? '#10ce86' : lamp === 'RedWhite' ? '#fff' : lamp === 'Yellow' ? '#ffdb22' : '#ffa91a'
  return `<path d="${d}" fill="none" stroke="${color}" stroke-linecap="round" stroke-width="2.15" opacity=".8" pointer-events="none"/>`
}

// The shift pauses like the order dialog. Refresh from the actual point
// settings after every action. A route preview never sets a signal aspect.
export function stationDesk(g: Shift, save: () => void, stationId?: string) {
  const { map: m, s } = g
  const arrival = () => g.indications().find((a) => a.kind === 'Entry')
  const home =
    stationOf(m, g.engine.rail) ?? stationOf(m, m.switches.find((p) => p.id === g.engine.rail)?.from ?? '')
  const approaching = arrival()
  const dest = approaching && stationOf(m, get(m.signals!, approaching.id).rail)
  const cab = project(m, g.engine)
  const near = (p: { x: number; y: number }) => Math.hypot(p.x - cab.x, p.y - cab.y)
  const fallback = [...g.offices].sort((a, b) => near(a.lot) - near(b.lot))[0]
  let owner = stationId ?? dest?.id ?? home?.id ?? fallback.station.id
  let entryId = ''
  const d = dialog('Station master', '<div class="deskBody"></div>', 'Back to train')
  d.classList.add('stationDesk')
  const body = d.querySelector<HTMLElement>('.deskBody')!
  const status = document.createElement('span')
  status.setAttribute('role', 'status')
  status.setAttribute('aria-atomic', 'true')
  d.querySelector('footer')!.prepend(status)
  function report(message: string) {
    status.className = ''
    status.textContent = message
  }
  let frame: number[] = []
  let box: number[] = []
  const updateBox = () => body.querySelector('svg')!.setAttribute('viewBox', box.join(' '))
  const zoom = (factor: number) => {
    const [x, y, w, h] = box
    const amount = (Math.max(Math.min(1, 45 / frame[2]), Math.min(1.3, (w * factor) / frame[2])) * frame[2]) / w
    box = [x + (w * (1 - amount)) / 2, y + (h * (1 - amount)) / 2, w * amount, h * amount]
    updateBox()
  }
  function localYard() {
    return m.stations?.length ? stationView(m, owner) : m
  }
  function draw(reset = false) {
    const office = g.offices.find((o) => o.station.id === owner)!
    const local = localYard()
    const signals = local.signals ?? []
    const ends = signals.filter((h) => lineAt(m, h))
    const readings = g.indications(),
      lights = g.lights(readings)
    const active = readings.find((a) => !a.head)
    const next = g.nextSignal()
    const expected = active?.id ?? (next && !s.block ? otherEnd(g, next.signal)?.entry?.id : undefined)
    const entry = ends.find((h) => h.id === entryId) ?? ends.find((h) => h.id === expected) ?? ends[0]
    entryId = entry?.id ?? ''
    const aspect = entry && (active?.id === entry.id ? active : g.reception(entry))
    const lamp = lights.main(entryId)
    const held = s.entryHolds?.includes(entryId)
    const lined = entry ? receivingRoads(g, entry) : []
    const levers = g.net.levers.filter((p) => local.switches.includes(p))
    const consist = g.train.reduce((n, id) => n + size(g.unit(id)), 0)
    const title = select(
      'deskStation',
      'Station',
      g.offices.map((o) => [o.station.id, o.station.name + ' · ' + lots[o.lot.building].name]),
      owner,
    )
    const line = entry
      ? select(
          'deskEntry',
          'Incoming line',
          ends.map((h) => {
            const o = otherEnd(g, h)!
            return [h.id, h.id + ' IN · ' + o.line.id + ' from ' + (o.station?.name ?? o.line.id)]
          }),
          entry.id,
        )
      : ''
    if (reset) {
      const visible = { ...local, terrain: [], fences: [], town: [] }
      const [x, y, w, h] = railFrame(visible).split(' ').map(Number)
      frame =
        Number.isFinite(w) && w > 0
          ? [x - 8, y - 2, w + 16, h + 4]
          : [office.lot.x - 50, office.lot.y - 30, 100, 60]
      box = [...frame]
    }
    const roads = local.roads.filter((r) => g.net.roads.some((c) => c.roads.includes(r.id)))
    const drawing = diagram({ ...local, roads, terrain: [], town: [] }, g.task, '', g.engine.id, g, false, m)
    const path = entry && aspect ? incomingPath(g, entry, aspect, lamp) : ''
    const map = `<div class="deskMap"><svg aria-label="Station plan" viewBox="${box.join(' ')}">${drawing}${path}</svg><div>${btn('out', '−', '', 'Zoom out') + btn('fit', 'Fit') + btn('in', '+', '', 'Zoom in')}</div></div>`
    const wait = readings.find((r) => !permits(r) && r.distance < (active?.distance ?? 0))
    const detail = held
      ? 'Held by station master'
      : active?.id !== entryId
        ? 'No train approaching'
        : wait
          ? 'Waiting at ' + wait.id
          : aspect?.reason || 'Clear for ' + g.engine.id
    const description =
      aspect && lamp === 'RedWhite'
        ? aspect.track + ' · ' + format(aspect.extent) + ' to ' + aspect.end
        : detail +
          (aspect && !detail.startsWith(aspect.track + ' ') ? ' · ' + aspect.track : '') +
          (aspect?.end ? ' to ' + aspect.end : '')
    const reception =
      entry && aspect
        ? `<section class="deskReceive"><div class="deskHeading"><h2>${esc(entry.id)} IN ${light(lamp)}</h2>
      ${btn('hold', held ? 'Release hold' : 'Hold at red', 'pale')}</div>
      <p>${esc(description)}</p>
      <p>${esc(entry.id)} ADV ${light(lights.distant(entry.id))}</p>
      <div class="deskRows">${lined
        .map(({ track, aspect: a, changes, issue }) => {
          const current = !changes.length
          const proposal =
            !current && a.occupiedBy && s.block && active?.id === entryId ? shuntRoute(g, changes) : undefined
          const target =
            proposal && typeof proposal !== 'string' && g.unit(proposal.target).rail === track.id
              ? proposal.target
              : undefined
          const restricted = current && lamp === 'RedWhite'
          const caption = restricted
            ? detail
            : issue ||
              [format(a.available) + ' usable', a.end ? 'to ' + a.end : '', a.slow ? '· 30 km/h' : '']
                .filter(Boolean)
                .join(' ')
          const controls = changes
            .map((id) => id + (s.points.includes(id) ? ' straight' : ' diverging'))
            .join(', ')
          const action = target ? 'shuntRoute:' : 'route:'
          return `<button data-act="${action}${track.id}" aria-pressed="${current}" class="${restricted ? 'restricted' : ''}" title="${esc(issue && !target ? caption : controls || 'Points set')}" ${issue && !target ? 'disabled' : ''}>
          <b>${esc(track.id)}</b><span>${track.through ? 'Through' : 'Shunting'} · ${track.wireBreaks?.length ? 'Part wired' : track.wired ? 'Wired' : 'Bare'}<small>${esc(caption)}</small></span>
          <strong>${target ? 'Shunt to ' + esc(target) : restricted ? 'Shunting' : current ? 'Lined' : issue ? 'Blocked' : 'Set route'}</strong></button>`
        })
        .join('')}</div></section>`
        : ''
    const departures = signals.length
      ? `<section class="deskDepart"><h2>Departure</h2>${signals
          .map((h) => {
            const destination = otherEnd(g, h)
            const primary = next?.signal === h && !s.block && !s.shunt && !!destination
            const clear = g.clearSignal(h)
            const action = primary
              ? btn(
                  clear ? 'cancelExit' : 'request',
                  clear ? 'Cancel departure' : 'J · Request departure',
                  clear ? 'pale' : 'gold',
                )
              : ''
            const end = destination?.station
            const remote =
              end && destination?.entry
                ? btn(
                    'visit:' + destination.entry.id,
                    esc(end.name) + ' →',
                    'deskLink',
                    'Open the receiving station',
                  )
                : 'No line'
            return `<div class="deskSignal"><b>${esc(h.id)} OUT</b>${light(clear ? 'Green' : 'Red')}<span>${remote}</span>${action}</div>`
          })
          .join('')}</section>`
      : ''
    const points = levers.length
      ? `<section class="deskLevers"><h2>Points</h2>
   <div>${levers
     .map((p) => {
       const diverging = g.net.isDiverging(s.points, p.id),
         issue = g.pointIssue(p.id)
       return `<button data-act="point:${p.id}" aria-pressed="${diverging}" ${issue ? 'disabled' : ''} title="${esc(issue || p.from + ' / ' + p.to)}">
        <b>${p.id}</b> ${diverging ? 'Diverging' : 'Straight'}
        <small>${esc(issue || (g.net.isDouble(p.id) ? 'Double slip · ' : '') + p.from + ' / ' + p.to)}</small></button>`
     })
     .join('')}</div></section>`
      : ''
    const heads = g.signalling.heads.filter((h) =>
      [...local.tracks, ...(local.diagonals ?? [])].some((t) => t.id === h.rail),
    )
    const red = readings.find((r) => !permits(r))
    const here = (id: string) => local.tracks.some((t) => t.id === id)
    const call =
      s.shunt && here(g.unit(s.shunt.target).rail)
        ? `<section class="deskShunt"><h2>Shunt to ${esc(s.shunt.target)}</h2>
           <p>10 km/h · Couple at up to 3 km/h</p>${s.shunt.used ? '' : btn('cancelShunt', 'Cancel shunt', 'pale')}</section>`
        : red?.occupiedBy && !s.authority && (red.head ? heads.includes(red.head) : red.id === entryId)
          ? `<section class="deskShunt"><h2>${esc(red.id)} · Shunting</h2><p>${esc(red.reason)}</p>
             ${btn('shunt', 'Request shunt', 'gold')}</section>`
          : ''
    const shunts = heads.length
      ? `<section class="deskLow"><h2>Shunting signals</h2>${heads
          .map((h) => {
            const detail = aspectDetail(lights.reading(h))
            return `<div class="deskSignal"><b>${esc(h.id)} · ${esc(h.rail)} ${directionArrow(m, h, h.dir)}</b>${light(lights.low(h))}<span>${esc(detail)}</span></div>`
          })
          .join('')}</section>`
      : ''
    const plain =
      !reception && !departures && !points && !shunts ? '<p>No switches or signals at this station.</p>' : ''
    const scroll = d.scrollTop
    body.innerHTML = `<div class="deskTools">${title}${line}<b>${esc(g.engine.id)} · ${format(consist)}</b></div>${map}<div class="deskPanels">${reception}<div>${call}${departures}${points}${shunts}${plain}</div></div>`
    d.scrollTop = reset ? 0 : scroll
  }
  function act(action: string) {
    const [cmd, id] = action.split(':')
    let result = '',
      reset = false
    switch (cmd) {
      case 'in':
        return zoom(0.65)
      case 'out':
        return zoom(1.5)
      case 'fit':
        box = [...frame]
        return updateBox()
      case 'entry':
        entryId = id
        break
      case 'visit': {
        const h = get(m.signals!, id)
        owner = stationOf(m, h.rail)!.id
        entryId = id
        reset = true
        break
      }
      case 'point':
        result = g.points(id)
        break
      case 'route':
        result = lineArrival(g, entryId, id)
        break
      case 'shuntRoute': {
        const route = receivingRoads(g, get(m.signals!, entryId)).find((r) => r.track.id === id)
        if (route) result = g.requestShunt(route.changes)
        break
      }
      case 'shunt':
        result = g.requestShunt()
        break
      case 'cancelShunt':
        result = g.cancelShunt()
        break
      case 'hold':
        result = g.holdEntry(entryId)
        break
      case 'cancelExit':
        result = g.cancelDeparture()
        break
      case 'request': {
        if (!requestDeparture(g, status)) break
        const incoming = arrival()
        if (incoming) {
          entryId = incoming.id
          owner = stationOf(m, get(m.signals!, entryId).rail)!.id
          reset = true
        }
        break
      }
      default:
        return
    }
    if (cmd !== 'request') report(result)
    if (result || cmd === 'request') save()
    draw(reset)
    const control = body.querySelector<HTMLButtonElement>('[data-act="' + action + '"]')
    if (!reset && control && !control.disabled) control.focus({ preventScroll: true })
    else d.focus({ preventScroll: true })
  }
  body.onchange = (e) => {
    const node = e.target as HTMLSelectElement
    report('')
    if (node.dataset.field === 'deskStation') {
      owner = node.value
      entryId = ''
      draw(true)
    } else if (node.dataset.field === 'deskEntry') {
      entryId = node.value
      draw()
    }
    body
      .querySelector<HTMLSelectElement>('[data-field="' + node.dataset.field + '"]')
      ?.focus({ preventScroll: true })
  }
  let drag: { x: number; y: number; atX: number; atY: number } | undefined,
    moved = false
  body.onpointerdown = (e) => {
    moved = false
    const svg = (e.target as Element).closest('svg')
    if (!svg) return
    drag = { x: e.clientX, y: e.clientY, atX: box[0], atY: box[1] }
  }
  body.onpointermove = (e) => {
    if (!drag || !e.buttons) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!moved && Math.hypot(dx, dy) < 5) return
    moved = true
    const svg = body.querySelector('svg')!
    svg.setPointerCapture(e.pointerId)
    const scale = svg.getScreenCTM()!.a
    box[0] = drag.atX - dx / scale
    box[1] = drag.atY - dy / scale
    updateBox()
  }
  body.onpointerup = body.onpointercancel = () => {
    drag = undefined
  }
  body.onclick = (e) => {
    if (moved) {
      moved = false
      return
    }
    const node = e.target as Element
    const action = node.closest<HTMLElement>('[data-act]')?.dataset.act
    if (action) return act(action)
    const h = node.closest<SVGElement>('[data-head]')?.dataset
    if (h) {
      if (h.kind === 'Entry') act('entry:' + h.head)
      else if (h.kind === 'Exit' && g.nextSignal()?.signal.id === h.head && !s.block && !s.authority)
        act('request')
      else report(h.head + ' · ' + aspectName[h.aspect as Lamp])
      return
    }
    const id = node.closest<SVGElement>('[data-piece]')?.dataset.piece
    if (!id) return
    if (g.net.levers.some((p) => p.id === id)) act('point:' + id)
    else if (entryId && body.querySelector('[data-act="route:' + id + '"]')) act('route:' + id)
  }
  d.onkeydown = (e) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.target instanceof HTMLSelectElement) return
    if (e.code === 'KeyJ') {
      e.preventDefault()
      e.stopPropagation()
      act(e.shiftKey ? 'shunt' : 'request')
    } else if (e.code === 'KeyY') {
      e.preventDefault()
      e.stopPropagation()
      d.close()
    }
  }
  draw(true)
}
