import { wallTime } from '../time'
import { serviceSummary, timetablePanel } from './timetablePanel'
import { driverHint } from './passenger'
import { cargoNames, outputOf, dockLabel, processLabel } from './industries'
import { listedTracks } from './numbering'
import { shiftHelp, shiftKeys } from './help'
import { gameFullscreen } from './gesture'
import { requestDeparture, stationDesk } from './stationDesk'
import { chooseEngine } from './engines'
import { clamp, STEP } from '../track'
import { directionLabel } from '../desk'
import { viewDot } from '../viewDot'
import { Ground, driverSight, driverWindow } from './ground'
import { Shift, transferTime, permits, type Service, type Instruction, type Indication } from './shift'
import { aspectDetail, aspectName, signalName } from './signalling'
import { flagButtons, flags, flagFor, flagLabel, type Flag } from '../flags'
import { clearShift, saveId } from './files'
import { by, btn, select, pair, dialog, format, field } from './ui'
import { pointSymbol, slipLabel } from './ladder'
import { diagram, esc, fit, unitPaint, railFrame } from './drawing'
import {
  local,
  get,
  sites,
  vehicles,
  serves,
  powered,
  cargoLabel,
  project,
  stationOf,
  directionArrow,
  type Layout,
} from './layout'
import { buildYard } from './view'

const cameras = ['External', 'Driver', 'Flagman', 'Wagon']
export function play(
  map: Layout,
  index: number,
  saved: string,
  back: () => void,
  handover?: { immersive: number; fullscreen: ReturnType<typeof gameFullscreen>; mode: number; muted: boolean; classes: string[] },
) {
  const t = map.tasks[index],
    key = saveId(map, index)
  let g: Shift
  try {
    g = new Shift(map, t, saved)
  } catch {
    dialog(
      'Unreadable shift',
      '<p>The saved progress could not be loaded. Start again from the task positions?</p>',
      'Restart',
      () => {
        localStorage.removeItem(key)
        by('launch').querySelector('button')!.click()
      },
    )
    return false
  }
  const ground = new Ground(g),
    heldKeys = new Set<string>()
  const s = g.s,
    root = document.createElement('div')
  root.id = 'openShift'
  const toggleDot = viewDot(root)
  root.innerHTML =
    '<div class="yardTop">' +
    btn('exit', '‹ Editor') +
    '<div class="name"><small>' +
    esc(map.name) +
    '</small><strong>' +
    esc(t.name) +
    '</strong></div><span class="stretch"></span>' +
    btn('order', 'Order · O') +
    btn('map', 'Plan · M') +
    btn('station', 'Station · Y', '', 'Station master') +
    (g.passengers.runs.length ? btn('timetable', 'Timetable', '', 'Timetable · Shift + T') : '') +
    btn('crew', g.solo ? 'Service · Tab' : 'Crew · Tab') +
    btn('immersive', 'Full screen · I', '', 'Full screen with keys, hide keys, restore panels (I)') +
    btn('mute', 'Sound') +
    btn('help', '?', 'mini', 'Controls (H)') +
    btn('pause', 'Ⅱ', 'mini', 'Pause') +
    '</div>' +
    '<div class="workbench"><section id="driving"><div id="stage"><canvas aria-label="Open shift. Drag to look around." id="custom"></canvas><div id="bindings" hidden></div><div id="cameraButtons">' +
    cameras.map((a, i) => btn('cam:' + i, a)).join('') +
    btn('zoom', 'Flagman zoom · V', '', 'Watch the flagman (V)') +
    '</div><div id="status" role="status" aria-atomic="true" hidden></div><div id="operation"></div>' +
    '<div id="flagControls"><div class="signalLine"><strong id="visibility"></strong>' +
    btn('side', 'U · Other window', '', 'Driver to other window') +
    '<span id="signalSpeed"></span></div><div class="flagKeys">' +
    flagButtons('yard') +
    '</div></div><div id="readout"></div><div id="throttle">' +
    btn('reverse', 'X · ' + directionLabel(s), '', 'Change direction relative to the cab (X)') +
    btn('down', '−', 'mini', 'Reduce power') +
    btn('up', '+', 'mini', 'Increase power') +
    btn('less', '[', 'mini', 'Reduce brake') +
    btn('stop', 'Brake', 'stopKey', 'Space') +
    btn('more', ']', 'mini', 'Increase brake') +
    '</div><div id="footPad"><span>WASD · Walk<br>Shift · Run</span>' +
    ['A', 'W', 'S', 'D']
      .map((k) => '<button data-walk="Key' + k + '" aria-label="Walk ' + k + '">' + k + '</button>')
      .join('') +
    '</div></div><div id="actions"></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="' +
    railFrame(map) +
    '"></svg><span id="planNote"></span></div></section>' +
    '<aside id="crewPanel">' +
    (t.stock.filter(powered).length > 1 ? btn('engines', 'N · Choose engine · ' + esc(g.engine.id), 'pale') : '') +
    '<div id="nextStop"></div><div id="flag"></div><div id="team"></div><div id="dispatch"></div><div id="indications"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>'
  const board = g.passengers.runs.length ? timetablePanel(root,g) : undefined
  document.body.append(root)
  const canvas = by<HTMLCanvasElement>('custom')
  let yard: ReturnType<typeof buildYard>
  try {
    yard = buildYard(canvas, g, ground)
  } catch (e) {
    root.remove()
    throw e
  }
  const sound = yard.sound,
    abort = new AbortController(),
    signal = abort.signal
  let time = performance.now(),
    acc = 0,
    nextSave = 0,
    nextPlan = 0,
    frame = 0,
    until = 0
  const control = (name: string) => root.querySelector<HTMLButtonElement>('[data-act="' + name + '"]')!
  if (g.solo) {
    control('zoom').hidden = true
    control('cam:2').hidden = true
    control('cam:3').hidden = g.engine.kind === 'passenger'
  }
  const status = by('status')
  const show = (msg: string) => {
    if (!msg) return
    status.className = ''
    status.hidden = false
    status.textContent = msg
    until = performance.now() + 2800
  }
  const loadName = (id: string) => {
    const half = s.half[id]
    const source = s.halfSource[id]
    const cargo = source && outputOf(get(map.sites, source))
    return half !== undefined ? (cargo ? cargoNames[cargo] : 'Grain') + ' · Hatch ' + (half + 1) + ' full' : cargoLabel(g.unit(id))
  }
  function save() {
    try {
      if (s.finished) clearShift(key, localStorage)
      else localStorage.setItem(key, JSON.stringify(s))
    } catch {
      show('Browser storage full. This shift could not be saved.')
    }
    nextSave = s.elapsed + 2
  }
  // Keep the plan and panel preferences intact across both live views.
  let immersive = 0
  const fullscreen = handover?.fullscreen ?? gameFullscreen()
  fullscreen.onExit = () => screen(0)
  let hideCursorAt = 0
  canvas.addEventListener(
    'pointermove',
    () => {
      if (!immersive) return
      canvas.classList.remove('idle')
      hideCursorAt = performance.now() + 1600
    },
    { signal },
  )
  function screen(mode: number) {
    immersive = mode
    canvas.classList.toggle('idle', !!mode)
    hideCursorAt = 0
    root.classList.toggle('immersive', !!mode)
    by('bindings').hidden = mode !== 1
    if (mode === 1) fullscreen.enter()
    if (!mode) fullscreen.leave()
  }
  function bindings(options: ReturnType<Ground['choices']>) {
    const hints = ground.walker
      ? ['WASD Walk', 'Shift Run', 'E ' + (options.primary?.label ?? 'Use'), 'G Board', 'Q Face']
      : ground.driver
        ? ['W S Power', '[ ] Brake', 'X Reverse', 'A D Lean', 'Z Desk', 'G Dismount']
        : ['G Dismount']
    if (!ground.driver) hints.push('1–3 Toward', '4–6 Away', 'U Window')
    else if (!g.solo) hints.push('V Flagman')
    else if (!ground.walker) hints.push('Shift+X Cab')
    if (map.signals?.length) hints.push('J Departure')
    if (!ground.walker && ground.driver)
      hints.push('P Handbrake', ...(t.stock.filter(powered).length > 1 ? ['N Engines'] : []))
    hints.push('Space Stop', g.engine.kind === 'passenger' ? 'R Doors' : 'R Transfer')
    if (!g.solo) hints.push(ground.driver ? 'T Flagman' : 'T Driver')
    if (g.automatic) hints.splice(0,hints.length,'N Engines','A D Lean','Z Desk')
    if (board) hints.push('Shift+T Timetable')
    hints.push('I Hide')
    fill(
      'bindings',
      hints
        .map((h) => {
          const split = h.startsWith('E ') ? 1 : h.lastIndexOf(' ')
          return '<span><kbd>' + h.slice(0, split) + '</kbd> ' + esc(h.slice(split + 1)) + '</span>'
        })
        .join(''),
    )
  }
  function detach(changing = false) {
    if (!changing) screen(0)
    save()
    abort.abort()
    cancelAnimationFrame(frame)
    sound.close()
    yard.dispose()
    root.remove()
  }
  function leave() {
    detach()
    back()
  }
  function pause() {
    sound.pause(true)
    save()
    dialog(
      'Shift paused',
      '<p>' +
        esc(t.name) +
        ' · ' +
        Math.floor(s.elapsed / 60) +
        ' min ' +
        Math.floor(s.elapsed % 60) +
        ' s</p><div class="controls">' +
        btn('restart', 'Restart shift', 'remove') +
        btn('exit', 'Return to editor', 'pale') +
        '</div>',
      'Resume',
    )
    const d = document.querySelector<HTMLDialogElement>('dialog[open]')!
    d.querySelector<HTMLButtonElement>('[data-act="exit"]')!.onclick = () => {
      d.close()
      leave()
    }
    d.querySelector<HTMLButtonElement>('[data-act="restart"]')!.onclick = () => {
      d.close()
      dialog(
        'Restart shift?',
        '<p>Clear progress for this task and restore its starting positions?</p>',
        'Restart',
        () => {
          s.finished = true
          leave()
          by('launch').querySelector('button')!.click()
        },
      )
    }
  }
  function order() {
    const rows = t.goals
      .map((goal) => {
        const p = g.progress(goal)
        const line = (text: string, done: boolean) =>
          '<div class="criterion ' +
          (done ? 'met' : '') +
          '">' +
          (done ? '✓' : '○') +
          ' &nbsp;' +
          esc(text) +
          '</div>'
        return (
          '<h3>' +
          goal.car +
          ' · ' +
          vehicles[g.unit(goal.car).kind] +
          '</h3>' +
          goal.work
            .map((op, i) =>
              line(
                (op.action === 'stop' ? 'Call' : op.action === 'load' ? 'Load' : 'Unload') +
                  ' at ' +
                  op.site +
                  (i === p.count && s.half[goal.car] !== undefined ? ' · ' + loadName(goal.car) : ''),
                i < p.count,
              ),
            )
            .join('') +
          (goal.rail
            ? line('Finish on ' + goal.rail + (goal.x !== undefined ? ' at ' + format(goal.x) : ''), p.place)
            : '') +
          (goal.loaded !== undefined ? line(goal.loaded ? 'Loaded' : 'Empty', p.load) : '') +
          (goal.group ? line('Coupled group ' + goal.group, p.grouped) : '') +
          (!powered(g.unit(goal.car)) ? line('Detached and secured', p.detached) : '')
        )
      })
      .join('')
    dialog(
      t.name,
      '<p>' +
        esc(map.name) +
        ' · ' +
        Math.floor(s.elapsed / 60) +
        ' min ' +
        Math.floor(s.elapsed % 60) +
        ' s · ' +
        s.penalty +
        ' penalty points</p><svg class="orderPlan" viewBox="' +
        fit(map) +
        '">' +
        diagram(map, t, '', s.command.car, g) +
        '</svg>' +
        (rows
          ? '<p>Finish stopped with the road open. Work in any order across wagons.</p>' + rows
          : '<p>No fixed goals. Use E at the handwheels and couplings on foot.</p>') +
        (s.history.length
          ? '<h3>Completed work</h3>' +
            s.history.map((h) => '<div>' + h.car + ' · ' + h.action + ' · ' + h.site + '</div>').join('')
          : ''),
    )
  }
  function camera(mode: number) {
    heldKeys.clear()
    yard.camera(mode)
    cameraButtons()
  }
  function cameraButtons() {
    const zoom = control('zoom')
    root.classList.toggle('watchFlag', yard.watching)
    zoom.classList.toggle('active', yard.watching)
    zoom.setAttribute('aria-pressed', String(yard.watching))
    cameras.forEach((_, i) => control('cam:' + i).classList.toggle('active', !yard.watching && i === yard.mode))
  }
  const networkFrame = railFrame(map).split(' ').map(Number)
  function plan() {
    // At district scale the train is a pixel. Follow the active crew on the
    // live strip and retain the whole network in the order window.
    if (networkFrame[2] > Math.max(360, by('live').clientWidth * 0.53) || networkFrame[3] > 440) {
      const p = ground.walker ? { x: ground.walker.z, y: -ground.walker.x } : project(map, g.engine)
      const live = by('live')
      const w = clamp((120 * live.clientWidth) / Math.max(1, live.clientHeight), 220, 580)
      live.setAttribute('viewBox', [p.x - w / 2, p.y - 60, w, 120].join(' '))
    }
    by('live').innerHTML = diagram(map, t, '', s.command.car, g)
    nextPlan = s.elapsed + 0.13
  }
  function fill(id: string, html: string) {
    const node = by(id)
    if (node.dataset.mark !== html) {
      node.innerHTML = html
      node.dataset.mark = html
    }
  }
  function indication(a: Indication, readings: Indication[], lights = g.lights(readings)) {
    const waiting = !a.head && readings.find((b) => b.distance < a.distance && !permits(b))
    const color = a.head ? lights.low(a.head) : lights.main(a.id)
    const reason = waiting ? 'Held at ' + signalName(waiting.id, waiting.kind) : aspectDetail(a)
    const length = a.head || a.callOn ? '' : format(a.available) + ' usable · ' + format(a.required) + ' train'
    const title = a.kind + ' ' + signalName(a.id, a.kind) + ' · ' + aspectName[color] + ' · ' + format(a.distance)
    return { title, reason, length, color }
  }
  function signalsAhead(readings: Indication[]) {
    const lights = g.lights(readings)
    const entry = readings.find((a) => !a.head)
    const shunt = readings.find((a) => a.head)
    const stop = readings.find((a) => !permits(a))
    const request =
      stop?.occupiedBy && !s.authority && !s.crew.driver && !s.shunt
        ? btn('shunt', 'Shift + J · Request shunt', 'gold')
        : ''
    const restricted = readings.filter((a) => a.callOn)
    const call = s.shunt
      ? '<div class="signalStatus RedWhite"><strong>Shunt to ' +
        esc(s.shunt.target) +
        ' · 10 km/h</strong>' +
        restricted
          .map(
            (a) =>
              '<div>' + esc(signalName(a.id, a.kind)) + ' · Red + white · ' + format(a.distance) + '</div>',
          )
          .join('') +
        '<div>Couple at up to 3 km/h</div>' +
        (s.shunt.used ? '' : btn('cancelShunt', 'Cancel shunt', 'pale')) +
        '</div>'
      : request
    return (
      call +
      readings
        .filter((a) => !a.callOn && (a === entry || a === shunt || a === stop))
        .map((a) => {
          const { title, reason, length, color } = indication(a, readings, lights)
          const advance =
            a.advance && a.distance >= a.advance
              ? signalName(a.id, 'Distant') + ' · ' + aspectName[lights.distant(a.id)] + ' · ' + format(a.distance - a.advance)
              : ''
          return (
            '<div class="signalStatus ' +
            color +
            '"><strong>' +
            esc(title) +
            '</strong><div>' +
            esc(reason) +
            '</div>' +
            (length ? '<div>' + esc(length) + '</div>' : '') +
            (advance ? '<div class="advance">' + esc(advance) + '</div>' : '') +
            '</div>'
          )
        })
        .join('')
    )
  }
  function crewForm(car = s.command.car, target = s.command.target + ':' + s.command.id) {
    if (g.solo) return
    const list = g.train.map((id) => [id, id])
    const u = g.unit(car)
    const targets = [
      ...map.sites.filter((a) => serves(a, u.kind)).map((a) => ['site:' + a.id, a.id + ' · ' + (a.berth ? dockLabel(a.kind, a.berth) : sites[a.kind])]),
      ['couple:', 'Buffer contact'],
      ...listedTracks(map).map((r) => ['track:' + r.id, 'Spot on ' + r.id]),
      ...g.net.levers.map((p) => ['clear:' + p.id, 'Clear ' + p.id]),
    ]
    if (!targets.some((a) => a[0] === target)) target = targets[0][0]
    let pos = ''
    if (target.startsWith('track:')) {
      const r = get(map.tracks, target.slice(6))
      pos = field(
        'place',
        'Centre on ' + r.id + ' (m)',
        s.command.target === 'track' && s.command.id === r.id ? s.command.x! : Math.round((r.start + r.end) / 2),
        'number',
      )
    }
    by('team').innerHTML =
      '<h3>Flagman</h3>' +
      pair(select('car', 'Vehicle', list, car), select('target', 'Move to', targets, target)) +
      pos +
      '<div class="controls">' +
      btn('send', 'Send flagman', 'pale') +
      btn('side', ground.driver ? 'Other side' : 'Other window', 'pale crewSide') +
      '</div>'
  }
  const value = (name: string) => root.querySelector<HTMLInputElement>('[data-field="' + name + '"]')!.value
  root.onchange = (ev) => {
    const field = (ev.target as HTMLElement).dataset.field
    if (field === 'car' || field === 'target') crewForm(value('car'), value('target'))
  }
  const send = (a: Instruction) => {
    if (g.free) return g.free
    if (a.target === 'track') {
      const r = get(map.tracks, a.id)
      if (!Number.isFinite(a.x) || a.x! < r.start || a.x! > r.end)
        return 'Enter a position between ' + r.start + ' and ' + r.end + ' m.'
    }
    if (!s.crew.flagman) delete s.crew.perch
    s.command = a
    crewForm()
    return 'Flagman · ' + g.guidance().label
  }
  function crewActions(limit: ReturnType<Shift['limit']>, options: ReturnType<Ground['choices']>) {
    const { primary, board, plate, target, fittings } = options,
      w = ground.walker
    root.classList.toggle('onFoot', !!w)
    const toggle = g.solo ? '' : btn('swap', 'T · ' + (ground.driver ? 'Flagman' : 'Driver'), 'swap')
    const who = '<strong>' + ground.role + '</strong>'
    if (g.automatic) {
      fill('actions', '<strong>Automatic · ' + esc(g.engine.id) + '</strong>' +
        btn('timetable','Shift + T · Timetable') +
        (g.passengers.run()?.handover ? '<span>Manual at next stop</span>' : ''))
      return
    }
    if (w) {
      const fitting = target && (target.kind === 'joint' || target.kind === 'brake') ? ' ' + target.kind : ''
      const mark = target
        ? btn(
            'face',
            'Q · Face ' + target.id + fitting + ' · ' + Math.ceil(target.distance) + ' m',
            'face',
            'Face ' + target.id + fitting,
          )
        : btn('return', 'Find train', 'face')
      fill(
        'actions',
        who +
          toggle +
          '<div class="options">' +
          (primary
            ? btn(primary === plate ? 'plate' : 'use', 'E · ' + esc(primary.label), 'gold')
            : target && !board && !plate
              ? '<span class="toward">' + esc(target.label) + '</span>'
              : '') +
          (plate && plate !== primary ? btn('plate', esc(plate.label), '', 'Use the tail board at this buffer') : '') +
          (fittings && fittings.length > 1
            ? btn('nextFitting', 'Next fitting', '', 'Choose another fitting in reach · Scroll')
            : '') +
          (board ? btn('board', 'G · ' + board.label, primary ? '' : 'gold') : '') +
          '</div>' +
          mark,
      )
    } else {
      const [kind, id] = limit.stop.split(' ')
      const brake = g.held(g.train)
      let quick = ''
      if (brake) quick = 'Handbrake on ' + brake
      else if (s.crew.driver) quick = 'Driver on foot'
      else if (kind === 'Road' && s.closed.includes(id)) quick = id + ' · Wait for traffic to clear'
      else if (kind === 'Road' && g.net.roads.some((r) => r.id === id && !r.remote))
        quick = id + ' · Local only · E at the cabinet'
      else if (!s.v && kind === 'Road') quick = btn('road:' + id, id + ' · Hold road', 'gold')
      else if (!s.v && kind === 'Gate') {
        const shed = map.gates?.some((a) => a.id === id && a.shed)
        quick = btn('gate:' + id, id + (shed ? ' · Open shed' : ' · Open gate'), 'gold')
      } else if (s.buffer) quick = 'Wait for the buffers to settle'
      else if (g.stopped && limit.contact && limit.distance <= 0.02) quick = 'Climb down to couple ' + limit.contact
      fill(
        'actions',
        who +
          toggle +
          (ground.canDismount ? btn('board', 'G · Climb down') : '') +
          (g.solo && !s.v ? btn('cab', 'Shift+X · Other cab', '', 'Change cabs and keep the selected direction') : '') +
          '<span class="stretch"></span>' +
          quick,
      )
    }
  }
  const serviceLabel = (op: Service) =>
    op.action === 'stop'
      ? 'Doors · ' + op.site
      : (op.action === 'load' ? 'Load ' + cargoNames[outputOf(get(map.sites, op.site))!].toLowerCase() : 'Unload ' + cargoLabel(g.unit(op.car)).toLowerCase()) + ' · ' +
        op.car +
        (op.hatch === undefined ? '' : ' · Hatch ' + (op.hatch + 1)) +
        ' at ' +
        op.site
  function loadingPrompt() {
    if (g.automatic) {
      fill('operation', '')
      fill('ops', '')
      return
    }
    const nearby = g.transfers()
    const a = s.service
    const ready = nearby.filter((t) => t.aligned)
    let message = ''
    if (a) {
      const pct = Math.min(100, Math.floor((100 * a.time) / transferTime))
      message =
        '<span>' +
        serviceLabel(a) +
        ' · ' +
        Math.ceil(transferTime - a.time) +
        ' s</span><i><em style="width:' +
        pct +
        '%"></em></i>'
    } else if (ready.length) {
      const name = serviceLabel(ready[0].op)
      message = g.free
        ? '<span>' + name + ' · ' + (s.v || s.power ? 'Stop and brake' : 'Brake to 50%') + '</span>'
        : btn('service', 'R · ' + name, 'gold')
    } else if (nearby.length) {
      const { op, delta, can } = nearby[0]
      const offset = directionArrow(map, g.unit(op.car), delta) + ' ' + Math.abs(delta).toFixed(2) + ' m'
      const where = op.hatch === undefined ? 'Centre' : 'Hatch ' + (op.hatch + 1)
      message =
        '<span>' +
        op.car +
        ' · ' +
        (can
          ? where + ' at ' + op.site + ' · ' + offset + (delta * s.dir < 0 ? ' · Reverse' : '')
          : esc(nearby[0].reason)) +
        '</span>'
    }
    fill('operation', message)
    fill(
      'ops',
      a
        ? '<p>' + serviceLabel(a) + '</p>'
        : ready
            .map(({ op }, i) => btn('service:' + i, serviceLabel(op) + (i === 0 ? ' · R' : ''), 'gold'))
            .join(''),
    )
  }
  function routePanel(limit: ReturnType<Shift['limit']>) {
    const location = stationOf(map, g.engine.rail)
    const tasks = t.goals
      .map((goal) => {
        const c = g.unit(goal.car),
          p = g.progress(goal),
          op = goal.work[p.count]
        const target = op ? get(map.sites, op.site) : goal.rail ? { rail: goal.rail, x: goal.x } : undefined
        const d =
          target?.x !== undefined
            ? g.net.pathDistance(c, { rail: target.rail, x: target.x }, s.points, s.dir)
            : Infinity
        const gap = Number.isFinite(d) ? directionArrow(map, c, d) + ' ' + format(Math.abs(d)) : ''
        const station = target ? stationOf(map, target.rail)?.name : ''
        const label = op
          ? op.action === 'stop'
            ? 'Call at ' + op.site
            : op.action === 'load'
              ? 'Load at ' + op.site
              : 'Unload at ' + op.site
          : !p.place
            ? 'Park on ' + goal.rail
            : !p.detached
              ? s.block
                ? 'Clear ' + s.block
                : 'Secure and uncouple'
              : !p.grouped
                ? 'Form group ' + goal.group
                : p.done
                  ? 'Complete'
                  : 'Check final load'
        return (
          '<div class="serviceRow"><div class="reading"><b>' +
          c.id +
          (powered(c) ? '' : ' · ' + loadName(c.id)) +
          '</b><span>' +
          (!p.done ? gap : '✓') +
          '</span></div>' +
          esc(label) +
          (station && !p.done ? ' · ' + esc(station) : '') +
          '</div>'
        )
      })
      .join('')
    fill('team', tasks)
    return (
      '<div class="reading"><b>' +
      esc(vehicles[g.engine.kind]) +
      '</b><span>' +
      esc(location?.name ?? g.engine.rail) +
      '</span></div><strong>' +
      esc(limit.stop || 'Open circuit') +
      (Number.isFinite(limit.distance) ? ' · ' + format(limit.distance) : '') +
      '</strong>'
    )
  }
  function hud(options = ground.choices()) {
    const h = g.guidance(),
      service = s.service,
      limit = h.ahead
    crewActions(limit, options)
    const run = g.passengers.run()
    root.classList.toggle('automatic',g.automatic)
    fill('nextStop',run ? serviceSummary(g,run) : '')
    root.classList.toggle('signalling', !ground.driver)
    const sideButton = root.querySelector<HTMLButtonElement>('.crewSide')!
    const sideLabel = ground.driver ? 'Other side' : 'Other window'
    if (sideButton && sideButton.textContent !== sideLabel) sideButton.textContent = sideButton.title = sideLabel
    if (!ground.driver) {
      const blocked = driverSight(g)
      const status = by('visibility')
      status.classList.toggle('blind', !!blocked)
      status.textContent =
        (blocked || 'In sight') +
        (s.crew.driver ? '' : ' · ' + (driverWindow(g) === 1 ? 'Upper' : 'Lower') + ' window on plan')
      by('signalSpeed').textContent = (Math.abs(s.v) * 3.6).toFixed(1) + ' km/h'
      for (const f of flags) {
        const b = control('signal:' + f)
        b.setAttribute('aria-pressed', String(s.crew.signal === f))
      }
    }
    loadingPrompt()
    const name = !ground.driver
      ? s.crew.signal
        ? flagLabel(s.crew.signal)
        : 'Signal'
      : yard.walking
        ? 'Walking'
        : flagLabel(h.flag)
    const label = service ? serviceLabel(service) + ' · ' + Math.ceil(transferTime - service.time) + ' s' : h.label
    const gap = h.blocked
      ? format(h.distance)
      : (Math.abs(h.delta) > 0.05 ? directionArrow(map, g.unit(s.command.car), h.delta) + ' ' : '') +
        format(Math.abs(h.delta))
    const reason = h.point
      ? 'Stop short · ' + h.reason
      : h.reason || (limit.stop ? 'Limit · ' + limit.stop + ' · ' + format(limit.distance) : 'Open circuit')
    fill(
      'flag',
      g.solo
        ? routePanel(limit)
        : '<div class="reading"><b>⚑ ' +
            name +
            '</b><span>' +
            esc(gap) +
            '</span></div><strong>' +
            esc(label) +
            '</strong><div>' +
            esc(reason) +
            '</div>',
    )
    const readings = g.indications()
    const speed = g.speedLimit(readings, limit.distance)
    const speedSign =
      speed && speed.distance < 500
        ? '<span class="speedSign" title="' +
          esc(speed.at) +
          '">' +
          speed.kmh +
          (speed.distance > 0 ? ' in ' + format(speed.distance) : ' km/h limit') +
          '</span>'
        : ''
    fill(
      'readout',
      '<div class="speed">' +
        (Math.abs(s.v) * 3.6).toFixed(1) +
        ' <span>km/h</span>' +
        speedSign +
        '</div><div><small>Power ' +
        s.power +
        '</small><i><em style="width:' +
        s.power * 20 +
        '%"></em></i></div><div><small>Cylinder ' +
        Math.round(s.pressure * 100) +
        '%</small><i><em style="background:#f78756;width:' +
        s.pressure * 100 +
        '%"></em></i></div>',
    )
    control('reverse').textContent = 'X · ' + directionLabel(s)
    control('stop').textContent = 'Brake ' + Math.round(s.brake * 100) + '%'
    const next = map.signals?.length ? g.nextSignal() : undefined
    const permit = g.lineShunt
    const returning = permit && permit.dir !== s.dir
    const block = permit
      ? permit.line +
        ' · ' +
        (returning
          ? 'Return · ' + format(g.distanceToClear()) + ' to clear'
          : (permit.entered ? '' : signalName(permit.signal, 'Exit') + ' · Red + white · ') +
            (g.fullLineShunt ? (permit.entered ? format(g.distanceToClear()) + ' to clear' : 'Shunt to next station') :
              format(g.distanceToTH()) + ' to TH'))
      : s.block
        ? 'Line ' + s.block + ' · ' + format(g.distanceToClear()) + ' to clear'
        : next
          ? 'Exit ' +
            signalName(next.signal.id, 'Exit') +
            ' · ' +
            aspectName[g.exitLamp(next.signal)] +
            (next.destination ? ' · ' + next.destination : ' · No connection')
          : ''
    const canRequest = !g.automatic && !s.block && !s.shunt && !permit && next?.line && !s.authority && !ground.walker
    const departure = block
      ? '<h3>' +
        (permit ? 'Line shunt · 10 km/h' : s.block ? 'On line' : 'Departure') +
        '</h3><div class="departure">' +
        esc(block) +
        '</div>' +
        (canRequest ? btn('request', next?.line?.shunting ? 'J · Request line shunt' : 'J · Request departure', 'gold') : '') +
        (canRequest && !next?.line?.shunting && readings.every(permits) ? btn('shunt', 'Shift + J · Shunt to TH', 'pale') : '') +
        (permit && !permit.entered ? btn('cancelShunt', 'Cancel line shunt', 'pale') : '')
      : ''
    const bins = map.sites.some(a => a.kind !== 'platform')
      ? btn('freight', 'Freight · Stock and deliveries', 'pale') : ''
    fill('dispatch', (permit || g.automatic ? '' : boardPanel(!!next?.line)) + departure)
    fill('indications', signalsAhead(readings))
    fill(
      'controls',
      bins +
        (g.net.levers.length || map.gates?.length || g.net.crossings.length
          ? '<h3>Route' +
            (ground.walker ? ' · Mark a control' : '') +
            '</h3><div class="routes">' +
            g.net.levers
              .map((p) => {
                const active = s.points.includes(p.id),
                  joint = g.net.junctions.find((j) => j.arms.includes(p)),
                  block = g.routeLock(p.id) ?? g.net.occupied(p, s.stock)?.id
                return btn(
                  'point:' + p.id,
                  '<b>' +
                    p.id +
                    '</b> ' +
                    pointSymbol(!!joint?.through, active) + ' ' +
                    (g.net.isDouble(p.id)
                      ? (active ? 'Diverging · ' : 'Straight · ') + p.from + ' / ' + p.to
                      : joint
                        ? (active ? 'Curve · ' : 'Straight · ') + slipLabel(map, p)
                        : active ? p.to : p.from) +
                    (g.net.localPoints.has(p.id) ? ' · Local only' : '') +
                    (block ? ' · Locked · ' + block : ''),
                  active ? 'lined' : '',
                  block ? 'Locked by ' + block : 'Switch ' + p.from + ' / ' + p.to,
                )
              })
              .join('') +
            (map.gates ?? [])
              .map((a) =>
                btn(
                  'gate:' + a.id,
                  a.id + (s.openGates.includes(a.id) ? ' · Close ' : ' · Open ') + (a.shed ? 'shed' : 'gate'),
                  s.openGates.includes(a.id) ? 'lined' : '',
                ),
              )
              .join('') +
            g.net.roads
              .map(({ id, tracks, remote }) =>
                btn(
                  'road:' + id,
                  id +
                    (tracks.length > 1 ? ' · ' + tracks.length + ' tracks' : '') +
                    (remote ? '' : ' · Local only') +
                    (g.roadClear(id)
                      ? ' · Open road'
                      : s.closed.includes(id)
                        ? ' · Clearing · Cancel'
                        : ' · Hold road'),
                  g.roadClear(id) ? 'lined' : '',
                ),
              )
              .join('') +
            '</div>'
          : ''),
    )
    const line = (cut: string[]) =>
      '<div class="cut">' +
      cut
        .map(
          (id, i) =>
            (i > 0 && ground.walker
              ? btn('markJoint:' + cut[i - 1], '↔', 'joint', 'Mark joint ' + cut[i - 1] + ' / ' + id)
              : '') +
            '<button data-act="watch:' +
            id +
            '" title="' +
            loadName(id) +
            (s.handbrakes.includes(id) ? ' · Handbrake on' : '') +
            '" class="chip" style="background:' +
            unitPaint(g.unit(id)) +
            '">' +
            id +
            (g.unit(id).loaded ? ' •' : s.half[id] !== undefined ? ' ½' : '') +
            (s.handbrakes.includes(id) ? ' · Brake' : '') +
            '</button>',
        )
        .join('') +
      '</div>'
    const others = s.cuts.filter(c => c !== g.train)
    const loose = others.filter(c => !g.passengers.run(c[0])?.auto)
    const automatic = others.filter(c => g.passengers.run(c[0])?.auto)
    const canJoin = ground.walker ? ([1, -1] as const) : []
    fill(
      'stock',
      (ground.driver && !ground.walker && !g.automatic
        ? btn(
            'hand',
            'P · ' + (s.handbrakes.includes(g.engine.id) ? 'Release' : 'Set') + ' ' + g.engine.id + ' handbrake',
            s.handbrakes.includes(g.engine.id) ? 'gold' : 'pale',
          )
        : '') +
        (ground.walker
          ? '<h3>Mark a brake or joint</h3>' +
            btn('return', ground.driver ? 'Find cab ladder' : 'Find step', 'pale')
          : '<h3>Consist</h3>') +
        line(g.train) +
        canJoin
          .map((d) => {
            const edge = g.limit(d)
            return edge.contact && edge.distance <= 0.02
              ? btn(
                  'markJoint:' + (d === 1 ? g.train.at(-1)! : g.train[0]) + ':' + d,
                  'Find joint · ' + edge.contact,
                  'gold',
                )
              : ''
          })
          .join('') +
        (loose.length ? '<h3>Secured</h3>' + loose.map(line).join('') : '') +
        (automatic.length ? '<h3>Automatic</h3>' + automatic.map(line).join('') : ''),
    )
    const count = t.goals.filter((a) => g.progress(a).done).length
    fill(
      'record',
      g.complete
        ? btn('finish', 'Finish shift', 'gold')
        : btn(
            'order',
            t.goals.length ? count + ' / ' + t.goals.length + ' goals · View order' : 'Free shunt · View record',
            'pale',
          ) + (count && count === t.goals.length && s.closed.length ? '<p>Reopen the road to finish.</p>' : ''),
    )
  }
  function boardPanel(departing: boolean) {
    if (s.block) return ''
    const front = g.boardAt(g.head)
    const rear = g.boardAt(g.tail)
    const fitted = front ?? rear ?? g.fittedBoard
    const carrier = g.boardCarrier
    const walking = ground.walker
    if (!fitted && !carrier && !departing && !(walking && map.signals?.length)) return ''
    let text = ''
    if (front) {
      const advice = s.shunt
        ? 'Remove before coupling'
        : rear || g.redTailLights
          ? 'Remove before departure'
          : 'X to reverse'
      text = 'Tail board at front · ' + esc(front.car) + ' · ' + advice
    } else if (rear) text = 'Tail board fitted · ' + esc(rear.car)
    else if (g.redTailLights) text = 'Red tail lights · ' + esc(g.tail.car)
    else if (fitted) text = 'Tail board on ' + esc(fitted.car) + ' · Detached'
    else if (carrier) text = (carrier === 'driver' ? 'Driver' : 'Flagman') + ' carrying tail board'
    if (walking) {
      if (fitted)
        return '<div>' + text + '</div>' + btn('findBoard', 'Find tail board · ' + esc(fitted.car), 'pale')
      const beam = (key: string, label: string, end: Shift['tail']) =>
        btn(key, label + ' · ' + esc(end.car) + ' ' + directionArrow(map, g.unit(end.car), end.end), 'pale')
      return (
        '<h3>' +
        (text || 'Fit tail board') +
        '</h3><div class="routes">' +
        beam('findBoard', 'Find rear', g.tail) +
        beam('findFront', 'Find front', g.head) +
        '</div>'
      )
    }
    return text || 'For departure · G to fit the tail board'
  }
  function interact(key: 'primary' | 'board' | 'plate') {
    if (!ground.walker && key !== 'board') return 'Press G to climb down.'
    const before = s.cuts.length
    const walking = !!ground.walker
    const result = ground.walker ? ground.use(key) : yard.dismount()
    if (walking !== !!ground.walker) heldKeys.clear()
    if (s.cuts.length !== before) crewForm()
    return result
  }
  function action(input: string) {
    sound.start()
    const [a, id] = input.split(':')
    if (g.solo && ['signal', 'swap', 'side', 'send', 'zoom'].includes(a)) return
    if (g.automatic && ['board','reverse','cab','request','shunt','up','down','less','more','stop','service','hand'].includes(a))
      return show(driverHint)
    let msg = ''
    switch (a) {
      case 'timetable':
        if (!board) return show('No passenger timetable in this task.')
        board.toggle()
        return
      case 'operator':
        msg = g.passengers.toggle(id)
        board?.refresh(true)
        save()
        break
      case 'ride':
        if (g.handoverBlock) return show(g.handoverBlock)
        if (!g.automatic && !s.handbrakes.includes(g.engine.id)) g.handbrake(g.engine.id)
        return action('drive:' + id)
      case 'station':
        heldKeys.clear()
        status.hidden = true
        stationDesk(g, ground, save, id)
        return
      case 'engines':
        if (t.stock.filter(powered).length === 1) return show('Only one engine in this task.')
        heldKeys.clear()
        chooseEngine(g, (engine) => action('drive:' + engine))
        return
      case 'drive': {
        msg = g.takeOver(id)
        if (!msg) {
          // Rebind the cab, sound source, crew and cameras to the new driver.
          const save = JSON.stringify(s)
          const prefs = {
            immersive,
            fullscreen,
            mode: yard.mode === 1 ? 1 : 0,
            muted: sound.muted,
            classes: ['noMap', 'noCrew'].filter((c) => root.classList.contains(c)),
          }
          detach(true)
          play(map, index, save, back, prefs)
          return
        }
        break
      }
      case 'findFront':
      case 'findBoard': {
        const { car, end } =
          a === 'findFront' ? g.head : g.boardAt(g.head) ?? g.boardAt(g.tail) ?? g.fittedBoard ?? g.tail
        msg = ground.aim('board', car, end)
        break
      }
      case 'request':
        requestDeparture(g, status)
        until = performance.now() + 6500
        break
      case 'shunt':
        msg = g.requestShunt()
        break
      case 'cancelShunt':
        msg = g.cancelShunt()
        break
      case 'exit':
        leave()
        return
      case 'pause':
        pause()
        return
      case 'horn':
        if (ground.driver && !ground.walker) sound.horn()
        break
      case 'mute':
        sound.muted = !sound.muted
        control('mute').textContent = sound.muted ? 'Muted' : 'Sound'
        break
      case 'freight': {
        const works = new Map<string, Layout['sites']>()
        for (const site of map.sites) {
          if (site.kind === 'platform') continue
          const key = g.production.key(site.id)
          if (!works.has(key)) works.set(key, [])
          works.get(key)!.push(site)
        }
        dialog('Freight', [...works.values()].map(points => {
          const first = points[0]
          const name = [stationOf(map, first.rail)?.name, first.plant, sites[first.kind]].filter(Boolean).join(' · ')
          return '<h3>' + esc(name) + '</h3><div>' + processLabel(first.kind) + '</div>' +
            points.map(p => '<div>' + p.id + ' · ' + p.rail + (p.berth ? ' · ' + dockLabel(p.kind, p.berth) : '') + '</div>').join('') +
            '<p><b>' + g.production.status(first) + '</b></p>'
        }).join(''))
        return
      }
      case 'order':
        order()
        return
      case 'help':
      case 'rules':
        shiftHelp(a === 'rules', !!ground.walker, g.solo)
        return
      case 'zoom':
        yard.watchFlag()
        cameraButtons()
        break
      case 'immersive':
        screen((immersive + 1) % 3)
        break
      case 'crew':
        root.classList.toggle('noCrew')
        break
      case 'map':
        root.classList.toggle('noMap')
        break
      case 'cam':
        camera(Number(id))
        break
      case 'swap':
        camera(ground.driver ? 2 : 1)
        break
      case 'nextFitting':
        ground.cycleFitting()
        break
      case 'use':
      case 'plate':
      case 'board':
        msg = interact(a === 'use' ? 'primary' : a)
        break
      case 'hand':
        if (!ground.walker && ground.driver) msg = g.handbrake(g.engine.id)
        break
      case 'return': {
        const dest = ground.returnTo()
        msg = ground.aim(dest.kind, dest.id)
        break
      }
      case 'face':
        if (ground.walker) {
          if (yard.watching || (yard.mode !== 1 && yard.mode !== 2)) camera(ground.driver ? 1 : 2)
          ground.face()
        }
        break
      case 'view':
        camera(
          ground.walker
            ? yard.mode === 0
              ? ground.driver
                ? 1
                : 2
              : 0
            : g.solo
              ? yard.mode === 0
                ? 1
                : yard.mode === 1 && g.engine.kind !== 'passenger'
                  ? 3
                  : 0
              : (yard.mode + 1) % 4,
        )
        break
      case 'dot':
        toggleDot()
        break
      case 'turn':
        yard.flip()
        break
      case 'window':
        yard.window(Number(id))
        break
      case 'side':
        if (!ground.driver) msg = g.otherWindow()
        else if (g.free) msg = g.free
        else if (s.crew.flagman) msg = 'Walk around the train to change sides.'
        else {
          s.side = s.side === 1 ? -1 : 1
          delete s.crew.window
        }
        break
      case 'point':
        msg = ground.walker ? ground.aim('point', id) : g.points(id)
        break
      case 'road':
        msg = ground.walker ? ground.aim('road', id) : g.road(id)
        break
      case 'gate':
        msg = ground.walker ? ground.aim('gate', id) : g.gate(id)
        break
      case 'watch':
        if (g.engine.kind === 'passenger' && id === g.engine.id && ground.walker) {
          msg = ground.aim('cab', id)
          break
        }
        if (ground.walker) {
          msg = ground.aim('brake', id)
          break
        }
        if (!g.solo && g.train.includes(id)) {
          crewForm(id)
          root.classList.remove('noCrew')
          by('crewPanel').scrollTop = 0
          msg = 'Choose a move for ' + id
        } else {
          const c = g.unit(id)
          msg = id + ' · ' + c.rail + ' · ' + format(c.x) + ' · ' + loadName(id)
        }
        break
      case 'send': {
        const [target, which] = value('target').split(':')
        msg = send({
          car: value('car'),
          target: target as Instruction['target'],
          id: which,
          x: target === 'track' ? Number(value('place')) : undefined,
        })
        break
      }
      case 'markJoint':
        if (ground.walker) msg = ground.aim('joint', id, input.endsWith(':-1') ? -1 : 1)
        break
      case 'service':
        msg = g.start(g.available()[Number(id || 0)])
        if (s.service) msg = ''
        break
      case 'signal':
        msg = yard.walking && id !== 'stop' ? 'Wait for the flagman to board.' : g.signal(id as Flag)
        break
      case 'up':
        msg = yard.walking
          ? 'Wait for the flagman to board.'
          : ground.driver
            ? g.throttle(1)
            : g.signal(flagFor('normal', s.dir, g.toward()))
        break
      case 'down':
        msg = ground.driver
          ? g.throttle(-1)
          : yard.walking
            ? 'Wait for the flagman to board.'
            : g.signal(flagFor('slow', s.dir, g.toward()))
        break
      case 'stop':
        if (ground.driver) g.brake()
        else msg = g.signal('stop')
        break
      case 'less':
      case 'more':
        if (ground.driver) g.brake(clamp(Math.round(s.brake * 5) + (a === 'more' ? 1 : -1), 0, 5) / 5)
        else msg = 'Use 1 or 4 to creep, Space to stop.'
        break
      case 'reverse':
        msg = ground.driver ? g.reverse() : 'Signal toward with 1–3 or away with 4–6.'
        if (!msg && status.classList.contains('departureReply')) status.hidden = true
        break
      case 'cab':
        msg = ground.changeCab()
        break
      case 'finish':
        if (!g.complete) break
        s.finished = true
        save()
        dialog(
          'Shift complete',
          '<p>' +
            esc(t.name) +
            ' · ' +
            Math.floor(s.elapsed / 60) +
            ' min ' +
            Math.floor(s.elapsed % 60) +
            ' s</p><p>' +
            s.history.length +
            ' operations · ' +
            s.penalty +
            ' penalty points · Score ' +
            Math.max(0, 100 - s.penalty) +
            '/100</p>',
          'Return to editor',
        )
        document.querySelector('dialog[open]')!.addEventListener('close', leave, { once: true })
        return
    }
    if (msg) show(msg)
    hud()
    plan()
  }
  yard.setStation((id) => action('station:' + id))
  yard.setLever((l) => {
    if (l === 'Horn') {
      sound.start()
      sound.horn()
      return
    }
    const cmd = {
      Brake: 'stop',
      Power: 'up',
      Reverser: 'reverse',
      Order: 'order',
      Radio: 'service',
      Handbrake: 'hand',
    }[l as string]
    if (cmd) action(cmd)
  })
  // Give the driver a spot directly from the plan. Project through the SVG
  // viewBox so the reading stays in metres even with letterboxing.
  const planSvg = root.querySelector<SVGSVGElement>('#live')!
  function signalNote(head: DOMStringMap) {
    const readings = g.indications()
    if (!head.head) return ''
    if (head.kind === 'Distant')
      return signalName(head.head, 'Distant') + ' · ' + aspectName[g.lights(readings).distant(head.head)]
    if (head.kind === 'Exit') {
      const next = g.nextSignal()
      const name = signalName(head.head, 'Exit')
      if (!next || head.head !== next.signal.id) return name + ' · Select the exit ahead.'
      const color = g.exitLamp(next.signal)
      if (color !== 'Red') return name + ' · ' + aspectName[color]
      return name + (next.line?.shunting ? ' · J to shunt to the next station' : next.line ? ' · J to depart · Shift + J to shunt to TH' : ' · No line connected')
    }
    const a = readings.find(
      (i) => i.kind === head.kind && i.id === head.head && (!i.head || i.head.dir === Number(head.dir)),
    )
    if (!a && head.kind === 'Shunt') {
      const h = g.signalling.heads.find((h) => h.id === head.head && h.dir === Number(head.dir))
      if (!h) return ''
      const lights = g.lights(readings)
      return 'Shunt ' + h.id + ' · ' + aspectName[lights.low(h)] + ' · ' + aspectDetail(lights.reading(h))
    }
    if (!a) return signalName(head.head, head.kind === 'Entry' ? 'Entry' : 'Shunt') + ' · Red · No approach in this direction'
    const { title, reason, length } = indication(a, readings)
    const request = a.occupiedBy && !a.callOn && !s.authority ? 'Shift + J to request a shunt' : ''
    return [title, reason, length, request].filter(Boolean).join(' · ')
  }
  function spot(ev: MouseEvent) {
    const id = (ev.target as Element).closest<SVGElement>('[data-piece]')?.dataset.piece
    const rail = map.tracks.find((r) => r.id === id)
    if (!rail) return
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(planSvg.getScreenCTM()!.inverse())
    return { rail: rail.id, x: clamp(Math.round(local(rail, p).x), rail.start, rail.end) }
  }
  planSvg.onpointerdown = () => {
    nextPlan = s.elapsed + 0.5
  }
  planSvg.onpointermove = (e) => {
    const head = (e.target as Element).closest<SVGElement>('[data-head]')?.dataset
    if (head) {
      by('planNote').textContent = signalNote(head)
      return
    }
    const p = spot(e)
    by('planNote').textContent = p
      ? (g.solo ? g.engine.id : value('car')) + ' → ' + p.rail + ' · ' + format(p.x)
      : ''
  }
  planSvg.onpointerleave = () => {
    by('planNote').textContent = ''
  }
  root.onclick = (e) => {
    const target = e.target as HTMLElement
    const cmd = target.closest<HTMLElement>('[data-act]')?.dataset.act
    if (cmd) {
      action(cmd)
      return
    }
    const piece = target.closest<SVGElement>('[data-piece]')?.dataset.piece
    const head = target.closest<SVGElement>('[data-head]')?.dataset
    if (head) {
      if (head.kind === 'Exit' && g.nextSignal()?.signal.id === head.head) action('request')
      else show(signalNote(head))
      return
    }
    const car = target.closest<SVGElement>('[data-unit]')?.dataset.unit
    if (car) action('watch:' + car)
    else if (piece) {
      if (g.offices.some((o) => o.station.id === piece)) action('station:' + piece)
      else if (map.switches.some((p) => p.id === piece)) action('point:' + piece)
      else if (map.gates?.some((q) => q.id === piece)) action('gate:' + piece)
      else if (g.roadId(piece)) action('road:' + g.roadId(piece))
      else if (map.signals?.some((s) => s.id === piece)) {
        if (g.nextSignal()?.signal.id === piece) action('request')
        else show('Select the departure in your direction.')
      } else if (g.solo) return
      else if (map.tracks.some((t) => t.id === piece)) {
        const p = spot(e)
        if (p) show(send({ car: value('car'), target: 'track', id: p.rail, x: p.x }))
      } else if (map.sites.some((a) => a.id === piece)) {
        const site = get(map.sites, piece)
        const car = [value('car'), ...g.train].find((id) => serves(site, g.unit(id).kind))
        if (car) {
          crewForm(car, 'site:' + site.id)
          action('send')
        } else show('No compatible wagon in the consist.')
      }
    }
  }
  window.addEventListener(
    'keydown',
    (ev) => {
      if (
        document.querySelector('dialog[open]') ||
        (/INPUT|SELECT/.test((ev.target as Element).tagName) && ev.code !== 'Tab' && ev.code !== 'KeyI') ||
        ev.altKey ||
        ev.metaKey ||
        ev.ctrlKey
      )
        return
      if (ev.code.startsWith('Arrow') || (ground.walker && /^(Key[WASD]|Shift(Left|Right))$/.test(ev.code))) {
        ev.preventDefault()
        if (!ev.repeat) heldKeys.add(ev.code)
        return
      }
      if (board?.visible && ev.code === 'Escape') {
        ev.preventDefault()
        if (!ev.repeat) board.toggle()
        return
      }
      if (immersive && ev.code === 'Escape') {
        ev.preventDefault()
        // A held Escape can repeat on the stage after it dismissed a dialog.
        if (!ev.repeat) screen(0)
        return
      }
      const command = (ev.shiftKey && shiftKeys['Shift+' + ev.code]) || shiftKeys[ev.code]
      if (command) {
        ev.preventDefault()
        if (!ev.repeat) action(command)
      }
    },
    { signal },
  )
  window.addEventListener('keyup', (e) => heldKeys.delete(e.code), { signal })
  for (const b of root.querySelectorAll<HTMLElement>('[data-walk]')) {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId)
      heldKeys.add(b.dataset.walk!)
    }
    b.onlostpointercapture = () => heldKeys.delete(b.dataset.walk!)
  }
  window.addEventListener('pagehide', save, { signal })
  window.addEventListener(
    'blur',
    () => {
      heldKeys.clear()
      if ((s.power || s.v) && !document.querySelector('dialog[open]')) pause()
    },
    { signal },
  )
  function render(now: number) {
    if (hideCursorAt && now > hideCursorAt) {
      canvas.classList.add('idle')
      hideCursorAt = 0
    }
    const paused = !!document.querySelector('dialog[open]')
    const dt = clamp((now - time) / 1000, 0, 0.1)
    time = now
    if (paused) heldKeys.clear()
    if (!paused) {
      const axis = (a: string, b: string) => +heldKeys.has(a) - +heldKeys.has(b)
      yard.steer(axis('ArrowLeft', 'ArrowRight') * dt * 2.2, axis('ArrowUp', 'ArrowDown') * dt * 1.65)
      if (ground.walker) {
        ground.walk(
          dt,
          axis('KeyW', 'KeyS'),
          axis('KeyD', 'KeyA'),
          heldKeys.has('ShiftLeft') || heldKeys.has('ShiftRight'),
        )
      }
      acc += dt
      const clock = wallTime()
      while (acc >= STEP) {
        g.tick(clock - acc + STEP)
        acc -= STEP
      }
      board?.refresh()
      const options = ground.choices()
      yard.view(dt, g.guidance().flag, immersive ? undefined : options.target)
      if (g.message) {
        show(g.message)
        g.message = ''
      }
      if (!status.hidden && (now > until || (status.classList.contains('cleared') && !s.authority)))
        status.hidden = true
      if (!immersive) {
        if (nextPlan < s.elapsed) plan()
        hud(options)
      } else if (immersive === 1) bindings(options)
      if (nextSave <= s.elapsed) save()
    }
    sound.pause(paused)
    frame = requestAnimationFrame(render)
  }
  if (handover) {
    root.classList.add(...handover.classes)
    screen(handover.immersive)
    sound.muted = handover.muted
    control('mute').textContent = sound.muted ? 'Muted' : 'Sound'
  }
  sound.start()
  crewForm()
  camera(ground.walker || !ground.driver ? (ground.driver ? 1 : 2) : 0)
  plan()
  hud()
  frame = requestAnimationFrame(render)
  if (handover) {
    camera(handover.mode)
    show(g.engine.id + ' · ' + (g.automatic ? 'Automatic · Shift + T for timetable' :
      (g.solo ? 'Driver' : 'Driver + flagman') + (s.handbrakes.includes(g.engine.id) ? ' · P to release handbrake' : '')))
  } else if (saved) {
    yard.view(0, g.guidance().flag, ground.choices().target)
    sound.pause(true)
    pause()
  }
  return true
}
