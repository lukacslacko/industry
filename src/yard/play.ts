import rules from '../../design/rules.md?raw'
import { Sound } from '../audio'
import { clamp, STEP } from '../track'
import { Ground, assignment } from './ground'
import { Shift, type Instruction } from './shift'
import { saveId } from './files'
import { by, btn, select, pair, dialog, format, field } from './ui'
import { diagram, esc, fit, paint, railFrame } from './drawing'
import { get, sites, vehicles, accepts, project, type Layout } from './layout'
import { buildYard } from './view'

const instructions =
  '<h3>Crew</h3><p>T switches between driver and flagman. Stop, then press E to climb down. Walk with WASD. Hold Shift to hurry. Drag or use the arrow keys to look. Q faces the marked target. Press E at the cab ladder as driver or at any corner step as flagman to board.</p>' +
  '<h3>Ground work</h3><p>On foot, select a route control on the plan or panel to mark it. Walk to the lever, gate post or yellow crossing cabinet and press E. Hold road turns the rail lamp green. Reopen the road once clear.</p>' +
  '<p>Use B beside a yellow wheel to apply or release a handbrake. Secure the wagons you will leave behind. At touching buffers use E or J to split or couple. Release the brake after coupling. On board, J couples and the scissors split with automatic handbrakes. B operates the diesel handbrake in the cab.</p>' +
  '<h3>Driving</h3><p>W adds power and releases the air brake. S reduces power. [ and ] select 20% steps. Space requests full brake. Stop with power off and at least 50% brake to reverse with X or work equipment. Use the plan or Route buttons for shortcuts while aboard.</p>' +
  '<p>C changes view. F looks back. In the cab use A and D to lean, Z to centre. U sends the flagman to the other side when aboard. Select a wagon and a destination, then Send flagman. Circles mean approach, low sweeps mean slow, raised means stop. R starts a six-second transfer.</p>' +
  '<p>O shows the order. Tab toggles the crew panel. M toggles the plan. Esc pauses. Positions save in this browser.</p>'
const cameras = ['External', 'Driver', 'Flagman', 'Wagon']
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
  const ground = new Ground(g),
    heldKeys = new Set<string>()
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
    '</div><div id="footPad"><span>WASD · Walk<br>Shift · Run</span>' +
    ['A', 'W', 'S', 'D']
      .map((k) => '<button data-walk="Key' + k + '" aria-label="Walk ' + k + '">' + k + '</button>')
      .join('') +
    '</div></div><div id="actions"></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="' +
    railFrame(map) +
    '"></svg><span id="planNote"></span></div></section>' +
    '<aside id="crewPanel"><div id="flag"></div><div id="team"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>'
  document.body.append(root)
  const canvas = by<HTMLCanvasElement>('custom')
  let yard: ReturnType<typeof buildYard>
  try {
    yard = buildYard(canvas, g, ground)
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
    heldKeys.clear()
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
    if (s.crew.flagman) return 'Board a step before sending the flagman.'
    delete s.crew.perch
    s.command = a
    crewForm()
    return 'Flagman · ' + g.guidance().label
  }
  function crewActions(limit: ReturnType<Shift['limit']>, options: ReturnType<Ground['choices']>) {
    const { primary, joint, brake, board, target } = options,
      w = ground.walker
    root.classList.toggle('onFoot', !!w)
    const toggle = btn('swap', 'T · ' + (ground.driver ? 'Flagman' : 'Driver'), 'swap')
    const who = '<strong>' + ground.role + '</strong>'
    if (w) {
      const mark = target
        ? btn(
            'face',
            'Q · Face ' + target.id + ' · ' + Math.ceil(target.distance) + ' m',
            'face',
            'Face ' + target.id,
          )
        : btn('return', 'Find train', 'face')
      fill(
        'actions',
        who +
          toggle +
          '<div class="options">' +
          (primary
            ? btn('use', 'E · ' + primary.label, 'gold')
            : target
              ? '<span class="toward">' + esc(target.label) + '</span>'
              : '') +
          (brake && brake !== primary ? btn('hand', 'B · ' + brake.label) : '') +
          (joint && joint !== primary ? btn('join', 'J · ' + joint.label) : '') +
          (board && board !== primary ? btn('board', 'G · ' + board.label) : '') +
          '</div>' +
          mark,
      )
    } else {
      const [kind, id] = limit.stop.split(' ')
      const brake = g.held(g.train)
      const barrier = kind === 'Road' || kind === 'Gate'
      const quick = brake
        ? brake === g.engine.id
          ? btn('hand', 'B · Release diesel brake', 'gold')
          : 'Handbrake on ' + brake
        : s.crew.driver
          ? 'Driver on foot'
          : !s.v && barrier
            ? btn(
                (kind === 'Road' ? 'road:' : 'gate:') + id,
                id + (kind === 'Road' ? ' · Hold road' : ' · Open gate'),
                'gold',
              )
            : !s.v && limit.contact && limit.distance <= 0.02
              ? btn('join', 'J · Couple ' + limit.contact, 'gold')
              : ''
      fill(
        'actions',
        who + toggle + (!s.v ? btn('use', 'E · Climb down') : '') + '<span class="stretch"></span>' + quick,
      )
    }
  }
  function hud(options = ground.choices()) {
    const h = g.guidance(),
      service = s.service,
      limit = h.ahead
    crewActions(limit, options)
    const name = s.crew.flagman
      ? 'On foot'
      : !g.train.includes(assignment(g).id)
        ? 'Off train'
        : yard.walking
          ? 'Walking'
          : h.flag === 'stop'
            ? 'Stop'
            : h.flag === 'slow'
              ? 'Slow'
              : 'Approach'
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
      '<h3>Route' +
        (ground.walker ? ' · Mark a control' : '') +
        '</h3><div class="routes">' +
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
        (map.gates ?? [])
          .map((a) =>
            btn(
              'gate:' + a.id,
              a.id + (s.openGates.includes(a.id) ? ' · Close gate' : ' · Open gate'),
              s.openGates.includes(a.id) ? 'lined' : '',
            ),
          )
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
            (s.handbrakes.includes(id) ? ' · Handbrake on' : '') +
            '" class="chip" style="background:' +
            paint[g.unit(id).kind] +
            '">' +
            id +
            (g.unit(id).loaded ? ' •' : '') +
            (s.handbrakes.includes(id) ? ' ⓑ' : '') +
            '</button>',
        )
        .join('') +
      '</div>'
    const loose = s.cuts.filter((c) => c !== g.train)
    const canJoin = [1, -1] as const
    fill(
      'stock',
      (ground.walker
        ? '<h3>Mark a brake or joint</h3>' + btn('return', ground.driver ? 'Find cab ladder' : 'Find step', 'pale')
        : '<h3>Consist · cut at a joint</h3>') +
        line(g.train, true) +
        canJoin
          .map((d) => {
            const edge = g.limit(d)
            return edge.contact && edge.distance <= 0.02
              ? btn(
                  'join:' + d,
                  (ground.walker ? 'Find joint · ' : 'Couple ') + edge.contact + (ground.walker ? '' : ' · J'),
                  'gold',
                )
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
  function interact(key: 'primary' | 'brake' | 'joint' | 'board') {
    const before = s.cuts.length
    const flag = s.crew.active === 'flagman'
    const result = ground.walker ? ground.use(key) : yard.dismount()
    if (!s.v && (ground.walker || key === 'board' || key === 'primary')) {
      if (!ground.walker) heldKeys.clear()
      const view = flag ? 2 : 1
      if (yard.mode !== view) camera(view)
    }
    if (s.cuts.length !== before) crewForm()
    return result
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
      case 'swap':
        camera(ground.driver ? 2 : 1)
        break
      case 'use':
      case 'board':
        msg = interact(a === 'board' ? 'board' : 'primary')
        break
      case 'hand':
        msg = ground.walker ? interact('brake') : g.handbrake(g.engine.id)
        break
      case 'return': {
        const dest = ground.returnTo()
        msg = ground.aim(dest.kind, dest.id)
        break
      }
      case 'face':
        if (ground.walker) {
          if (yard.mode !== 1 && yard.mode !== 2) camera(ground.driver ? 1 : 2)
          ground.face()
        }
        break
      case 'view':
        camera(ground.walker ? (yard.mode === 0 ? (ground.driver ? 1 : 2) : 0) : (yard.mode + 1) % 4)
        break
      case 'turn':
        yard.flip()
        break
      case 'window':
        yard.window(Number(id))
        break
      case 'side':
        if (g.free) msg = g.free
        else if (s.crew.flagman) msg = 'Walk around the train to change sides.'
        else s.side = s.side === 1 ? -1 : 1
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
        if (ground.walker) {
          msg = ground.aim('brake', id)
          break
        }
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
        if (ground.walker) {
          msg = ground.aim('joint', g.train[Number(id) - 1])
          break
        }
        msg = g.split(Number(id))
        crewForm()
        break
      case 'join':
        if (ground.walker) {
          if (id) msg = ground.aim('joint', Number(id) === 1 ? g.train.at(-1)! : g.limit(-1).contact)
          else msg = interact('joint')
          break
        }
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
      else if (map.gates?.some((q) => q.id === piece)) action('gate:' + piece)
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
    KeyE: 'use',
    KeyG: 'board',
    KeyB: 'hand',
    KeyJ: 'join',
    KeyQ: 'face',
    KeyC: 'view',
    KeyT: 'swap',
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
      if (ground.walker && /^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(ev.code)) {
        ev.preventDefault()
        if (!ev.repeat) heldKeys.add(ev.code)
        return
      }
      if (keys[ev.code]) {
        ev.preventDefault()
        if (!ev.repeat) action(keys[ev.code])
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
    const paused = !!document.querySelector('dialog[open]')
    const dt = clamp((now - time) / 1000, 0, 0.1)
    time = now
    if (paused) heldKeys.clear()
    if (!paused) {
      if (ground.walker) {
        const axis = (a: string, b: string) => +heldKeys.has(a) - +heldKeys.has(b)
        ground.steer(axis('ArrowLeft', 'ArrowRight') * dt * 2.2, axis('ArrowUp', 'ArrowDown') * dt * 1.65)
        ground.walk(
          dt,
          axis('KeyW', 'KeyS'),
          axis('KeyD', 'KeyA'),
          heldKeys.has('ShiftLeft') || heldKeys.has('ShiftRight'),
        )
      }
      acc += dt
      while (acc >= STEP) {
        g.tick()
        acc -= STEP
      }
      const options = ground.choices()
      yard.view(dt, g.guidance().flag, options.target)
      if (g.message) {
        show(g.message)
        g.message = ''
      }
      if (now > until) by('status').hidden = true
      if (nextPlan < s.elapsed) plan()
      hud(options)
      if (nextSave <= s.elapsed) save()
    }
    sound.update({ ...s, running: true, starter: 0 }, paused)
    frame = requestAnimationFrame(render)
  }
  crewForm()
  camera(ground.walker || !ground.driver ? (ground.driver ? 1 : 2) : 0)
  plan()
  hud()
  frame = requestAnimationFrame(render)
  if (saved) {
    yard.view(0, g.guidance().flag, ground.choices().target)
    pause()
  }
  return true
}
