import rules from '../../design/rules.md?raw'
import { Sound } from '../audio'
import { clamp, STEP } from '../track'
import { Shift, type Instruction } from './shift'
import { saveId } from './files'
import { by, btn, select, pair, dialog, format, field } from './ui'
import { diagram, esc, fit, paint, railFrame } from './drawing'
import { get, sites, vehicles, accepts, project, type Layout } from './layout'
import { buildYard } from './view'

const instructions =
  '<h3>Driving</h3><p>Right on the map is positive. W adds power and releases the brake. S reduces power. [ and ] select 20% brake steps. Space requests full brake. Stop with power off and at least 50% brake to reverse with X or work equipment.</p><p>Drag to look, scroll to zoom. C changes camera. F looks back. In the cab use A and D to lean, Z to centre. T looks from the flagman’s step. U changes side.</p><h3>Yard work</h3><p>Use the panel or select switches and crossings on the plan. Hold road traffic before moving across. Reopen the road once clear. Switches lock while occupied.</p><p>Choose a wagon and target, then send the flagman. You can also click the wagon and then a spot on the live plan. Circles mean approach, low sweeps mean slow, raised means stop. Brake early. E couples touching buffers. Click a joint to cut and secure the detached part. R starts work on an aligned wagon. Each visit takes six seconds. O shows the order.</p><p>Each task saves separately in this browser. Tab hides the crew panel. M toggles the plan. Esc pauses.</p>'
const cameras = ['External', 'Cab', 'Flagman', 'Wagon']
export function play(map: Layout, index: number, saved: string, back: () => void) {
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
  const s = g.s,
    root = document.createElement('div')
  root.id = 'openShift'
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
    btn('crew', 'Crew') +
    btn('mute', 'Sound') +
    btn('help', '?', 'mini', 'Controls') +
    btn('pause', 'Ⅱ', 'mini', 'Pause') +
    '</div>' +
    '<div class="workbench"><section id="driving"><div id="stage"><canvas aria-label="Open shift. Drag to look around." id="custom"></canvas><div id="cameraButtons">' +
    cameras.map((a, i) => btn('cam:' + i, a)).join('') +
    '</div><div id="status" role="status" hidden></div><div id="readout"></div><div id="throttle">' +
    btn('reverse', 'X · →') +
    btn('down', '−', 'mini', 'Reduce power') +
    btn('up', '+', 'mini', 'Increase power') +
    btn('less', '[', 'mini', 'Reduce brake') +
    btn('stop', 'Brake', 'stopKey', 'Space') +
    btn('more', ']', 'mini', 'Increase brake') +
    '</div></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="' +
    railFrame(map) +
    '"></svg><span id="planNote"></span></div></section>' +
    '<aside id="crewPanel"><div id="flag"></div><div id="team"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>'
  document.body.append(root)
  const canvas = by<HTMLCanvasElement>('custom')
  let yard: ReturnType<typeof buildYard>
  try {
    yard = buildYard(canvas, g)
  } catch (e) {
    root.remove()
    throw e
  }
  const sound = new Sound(),
    abort = new AbortController(),
    signal = abort.signal
  let time = performance.now(),
    acc = 0,
    nextSave = 0,
    nextPlan = 0,
    frame = 0,
    until = 0
  const control = (name: string) => root.querySelector<HTMLButtonElement>('[data-act="' + name + '"]')!
  const show = (msg: string) => {
    if (!msg) return
    const status = by('status')
    status.hidden = false
    status.textContent = msg
    until = performance.now() + 2800
  }
  function save() {
    try {
      if (s.finished) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(s))
    } catch {
      show('Browser storage full. This shift could not be saved.')
    }
    nextSave = s.elapsed + 2
  }
  function leave() {
    save()
    abort.abort()
    cancelAnimationFrame(frame)
    sound.close()
    yard.dispose()
    root.remove()
    back()
  }
  function pause() {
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
            .map((op, i) => line((op.action === 'load' ? 'Load' : 'Unload') + ' at ' + op.site, i < p.count))
            .join('') +
          (goal.rail
            ? line('Finish on ' + goal.rail + (goal.x !== undefined ? ' at ' + format(goal.x) : ''), p.place)
            : '') +
          (goal.loaded !== undefined ? line(goal.loaded ? 'Loaded' : 'Empty', p.load) : '') +
          (goal.group ? line('Coupled group ' + goal.group, p.grouped) : '') +
          (g.unit(goal.car).kind !== 'diesel' ? line('Detached and secured', p.detached) : '')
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
          : '<p>No fixed goals. Use the crew panel to split and assemble trains.</p>') +
        (s.history.length
          ? '<h3>Completed work</h3>' +
            s.history.map((h) => '<div>' + h.car + ' · ' + h.action + ' · ' + h.site + '</div>').join('')
          : ''),
    )
  }
  function camera(mode: number) {
    yard.camera(mode)
    cameras.forEach((_, i) => control('cam:' + i).classList.toggle('active', i === mode))
  }
  function plan() {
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
  function crewForm(car = s.command.car, target = s.command.target + ':' + s.command.id) {
    const list = g.train.map((id) => [id, id])
    const u = g.unit(car)
    const targets = [
      ...map.sites
        .filter((a) => accepts[a.kind] === u.kind)
        .map((a) => ['site:' + a.id, a.id + ' · ' + sites[a.kind]]),
      ['couple:', 'Buffer contact'],
      ...map.tracks.map((r) => ['track:' + r.id, 'Spot on ' + r.id]),
      ...map.switches.filter((p) => !g.net.links.includes(p.id)).map((p) => ['clear:' + p.id, 'Clear ' + p.id]),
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
      btn('side', 'Other side', 'pale', 'Change side at rest (U)') +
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
    s.command = a
    crewForm()
    return 'Flagman · ' + g.guidance().label
  }
  function hud() {
    const h = g.guidance(),
      service = s.service,
      limit = h.ahead
    const name = yard.walking ? 'Walking' : h.flag === 'stop' ? 'Stop' : h.flag === 'slow' ? 'Slow' : 'Approach'
    const label = service
      ? service.car + ' · ' + service.action + ' · ' + Math.ceil(6 - service.time) + ' s'
      : h.label
    const gap = Number.isFinite(h.delta)
      ? (h.delta < -0.05 ? '← ' : h.delta > 0.05 ? '→ ' : '') + format(Math.abs(h.delta))
      : s.command.target === 'couple'
        ? 'No contact ahead'
        : 'Check route'
    const reason =
      h.reason === 'Reverse'
        ? 'Reverse'
        : h.reason
          ? 'Limit · ' + h.reason + ' · ' + format(limit.distance)
          : 'Limit · ' + limit.stop + ' · ' + format(limit.distance)
    fill(
      'flag',
      '<div class="reading"><b>⚑ ' +
        name +
        '</b><span>' +
        esc(gap) +
        '</span></div><strong>' +
        esc(label) +
        '</strong><div>' +
        esc(reason) +
        '</div>',
    )
    fill(
      'readout',
      '<div class="speed">' +
        (Math.abs(s.v) * 3.6).toFixed(1) +
        ' <span>km/h</span></div><div><small>Power ' +
        s.power +
        '</small><i><em style="width:' +
        s.power * 20 +
        '%"></em></i></div><div><small>Cylinder ' +
        Math.round(s.pressure * 100) +
        '%</small><i><em style="background:#f78756;width:' +
        s.pressure * 100 +
        '%"></em></i></div>',
    )
    control('reverse').textContent = 'X · ' + (s.dir === 1 ? 'REV →' : '← FWD')
    control('stop').textContent = 'Brake ' + Math.round(s.brake * 100) + '%'
    fill(
      'controls',
      '<h3>Route</h3><div class="routes">' +
        map.switches
          .filter((p) => !g.net.links.includes(p.id))
          .map((p) => {
            const active = s.points.includes(p.id),
              block = g.net.occupied(p, s.stock)
            return btn(
              'point:' + p.id,
              '<b>' + p.id + '</b> ' + (active ? '↗ ' + p.to : '┃ ' + p.from) + (block ? ' · ' + block.id : ''),
              active ? 'lined' : '',
              block ? 'Locked by ' + block.id : 'Switch ' + p.from + ' / ' + p.to,
            )
          })
          .join('') +
        [...new Set(g.net.crossings.map((r) => r.id))]
          .map((id) =>
            btn(
              'road:' + id,
              id + (s.closed.includes(id) ? ' · Open road' : ' · Hold road'),
              s.closed.includes(id) ? 'lined' : '',
            ),
          )
          .join('') +
        '</div>',
    )
    const line = (cut: string[], live: boolean) =>
      '<div class="cut">' +
      cut
        .map(
          (id, i) =>
            (i > 0 && live ? btn('cut:' + i, '✂', 'joint', 'Secure and split ' + cut[i - 1] + ' / ' + id) : '') +
            '<button data-act="watch:' +
            id +
            '" title="' +
            (g.unit(id).loaded ? 'Loaded' : 'Empty') +
            '" class="chip" style="background:' +
            paint[g.unit(id).kind] +
            '">' +
            id +
            (g.unit(id).loaded ? ' •' : '') +
            '</button>',
        )
        .join('') +
      '</div>'
    const loose = s.cuts.filter((c) => c !== g.train)
    const canJoin = [1, -1] as const
    fill(
      'stock',
      '<h3>Consist · cut at a joint</h3>' +
        line(g.train, true) +
        canJoin
          .map((d) => {
            const edge = g.limit(d)
            return edge.contact && edge.distance <= 0.02
              ? btn('join:' + d, 'Couple ' + edge.contact + ' · E', 'gold')
              : ''
          })
          .join('') +
        (loose.length ? '<h3>Secured</h3>' + loose.map((c) => line(c, false)).join('') : ''),
    )
    fill(
      'ops',
      service
        ? '<p>' + esc(label) + '</p>'
        : g
            .available()
            .map((a, i) =>
              btn(
                'service:' + i,
                (a.action === 'load' ? 'Load ' : 'Unload ') + a.car + ' at ' + a.site + (i === 0 ? ' · R' : ''),
                'gold',
              ),
            )
            .join(''),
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
  function action(input: string) {
    sound.start()
    const [a, id] = input.split(':')
    let msg = ''
    switch (a) {
      case 'exit':
        leave()
        return
      case 'pause':
        pause()
        return
      case 'mute':
        sound.muted = !sound.muted
        control('mute').textContent = sound.muted ? 'Muted' : 'Sound'
        break
      case 'order':
        order()
        return
      case 'help':
        dialog('Open shift controls', instructions + '<p>L opens the yard rules.</p>')
        return
      case 'rules': {
        const text = rules
          .slice(rules.indexOf('## Yard editor'))
          .trim()
          .split(/\n\n+/)
          .map((p) => (p.startsWith('## ') ? '<h2>' + esc(p.slice(3)) + '</h2>' : '<p>' + esc(p) + '</p>'))
          .join('')
        dialog('Yard rulebook', text)
        return
      }
      case 'crew':
        root.classList.toggle('noCrew')
        break
      case 'map':
        root.classList.toggle('noMap')
        break
      case 'cam':
        camera(Number(id))
        break
      case 'view':
        camera((yard.mode + 1) % 4)
        break
      case 'turn':
        yard.flip()
        break
      case 'window':
        yard.window(Number(id))
        break
      case 'side':
        if (g.free) msg = g.free
        else s.side = s.side === 1 ? -1 : 1
        break
      case 'point':
        msg = g.points(id)
        break
      case 'road':
        msg = g.road(id)
        break
      case 'watch':
        if (g.train.includes(id)) {
          crewForm(id)
          root.classList.remove('noCrew')
          by('crewPanel').scrollTop = 0
          msg = 'Choose a move for ' + id
        } else {
          const c = g.unit(id),
            p = project(map, c)
          msg = id + ' · ' + c.rail + ' · ' + format(p.x) + (c.loaded ? ' · Loaded' : ' · Empty')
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
      case 'cut':
        msg = g.split(Number(id))
        crewForm()
        break
      case 'join':
        msg = g.join(
          id
            ? (Number(id) as 1 | -1)
            : g.limit().distance <= 0.02 && g.limit().contact
              ? s.dir
              : s.dir === 1
                ? -1
                : 1,
        )
        crewForm()
        break
      case 'service':
        msg = g.start(g.available()[Number(id || 0)])
        break
      case 'up':
        msg = yard.walking ? 'Wait for the flagman to board.' : g.throttle(1)
        break
      case 'down':
        msg = g.throttle(-1)
        break
      case 'stop':
        g.brake()
        break
      case 'less':
      case 'more':
        g.brake(clamp(Math.round(s.brake * 5) + (a === 'more' ? 1 : -1), 0, 5) / 5)
        break
      case 'reverse':
        msg = g.reverse()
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
  yard.setLever((l) => {
    if (l === 'Horn') {
      sound.start()
      sound.tone(220, 0.5)
      return
    }
    const cmd = { Brake: 'stop', Power: 'up', Reverser: 'reverse', Order: 'order', Radio: 'service' }[l as string]
    if (cmd) action(cmd)
  })
  // Give the driver a spot directly from the plan. Project through the SVG
  // viewBox so the reading stays in metres even with letterboxing.
  const planSvg = root.querySelector<SVGSVGElement>('#live')!
  function spot(ev: MouseEvent) {
    const id = (ev.target as Element).closest<SVGElement>('[data-piece]')?.dataset.piece
    const rail = map.tracks.find((r) => r.id === id)
    if (!rail) return
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(planSvg.getScreenCTM()!.inverse())
    return { rail: rail.id, x: clamp(Math.round(p.x), rail.start, rail.end) }
  }
  planSvg.onpointerdown = () => {
    nextPlan = s.elapsed + 0.5
  }
  planSvg.onpointermove = (e) => {
    const p = spot(e)
    by('planNote').textContent = p ? value('car') + ' → ' + p.rail + ' · ' + format(p.x) : ''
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
    const car = target.closest<SVGElement>('[data-unit]')?.dataset.unit
    if (car) action('watch:' + car)
    else if (piece) {
      if (map.switches.some((p) => p.id === piece)) action('point:' + piece)
      else if (g.net.crossings.some((r) => r.id === piece)) action('road:' + piece)
      else if (map.tracks.some((t) => t.id === piece)) {
        const p = spot(e)
        if (p) show(send({ car: value('car'), target: 'track', id: p.rail, x: p.x }))
      } else if (map.sites.some((a) => a.id === piece)) {
        const site = get(map.sites, piece)
        const car = [value('car'), ...g.train].find((id) => g.unit(id).kind === accepts[site.kind])
        if (car) {
          crewForm(car, 'site:' + site.id)
          action('send')
        } else show('No compatible wagon in the consist.')
      }
    }
  }
  const keys: Record<string, string> = {
    Space: 'stop',
    KeyX: 'reverse',
    KeyW: 'up',
    KeyS: 'down',
    KeyU: 'side',
    KeyO: 'order',
    KeyR: 'service',
    KeyE: 'join',
    KeyC: 'view',
    KeyT: 'cam:2',
    KeyF: 'turn',
    KeyM: 'map',
    KeyK: 'send',
    KeyA: 'window:-1',
    KeyD: 'window:1',
    KeyZ: 'window:0',
    BracketLeft: 'less',
    BracketRight: 'more',
    Escape: 'pause',
    KeyL: 'rules',
    KeyH: 'help',
    Tab: 'crew',
  }
  window.addEventListener(
    'keydown',
    (ev) => {
      if (
        document.querySelector('dialog[open]') ||
        /INPUT|SELECT/.test((ev.target as Element).tagName) ||
        ev.altKey ||
        ev.metaKey ||
        ev.ctrlKey
      )
        return
      if (keys[ev.code]) {
        ev.preventDefault()
        if (!ev.repeat) action(keys[ev.code])
      }
    },
    { signal },
  )
  window.addEventListener('pagehide', save, { signal })
  window.addEventListener(
    'blur',
    () => {
      if ((s.power || s.v) && !document.querySelector('dialog[open]')) pause()
    },
    { signal },
  )
  function render(now: number) {
    const paused = !!document.querySelector('dialog[open]')
    const dt = clamp((now - time) / 1000, 0, 0.1)
    time = now
    if (!paused) {
      acc += dt
      while (acc >= STEP) {
        g.tick()
        acc -= STEP
      }
      yard.view(dt, g.guidance().flag)
      if (g.message) {
        show(g.message)
        g.message = ''
      }
      if (now > until) by('status').hidden = true
      if (nextPlan < s.elapsed) plan()
      hud()
      if (nextSave <= s.elapsed) save()
    }
    sound.update({ ...s, running: true, starter: 0 }, paused)
    frame = requestAnimationFrame(render)
  }
  crewForm()
  camera(0)
  plan()
  hud()
  frame = requestAnimationFrame(render)
  if (saved) {
    yard.view(0, g.guidance().flag)
    pause()
  }
  return true
}
