import { inbound } from './track'
import { canStep, stepWarning } from './steps'
import { Raycaster, Vector2 } from 'three'
import { flagLabel, flagButtons, flagKey, flagFor } from './flags'
import { Crew, wagonWork } from './crew'
import rules from '../design/rules.md?raw'
import { illustrateSlips } from './slipGuide'
import { build } from './scene'
import { directionLabel } from './desk'
import {
  oilJob,
  grainJob,
  electricPickup,
  restoreSim,
  railGreen,
  insideWorks,
  wagonCode,
  atLocalPoints,
  inspectJ3,
  park,
  ignition,
  sighting,
  canMove,
  servicing,
  freight,
  electricMove,
  handover,
  initial,
  tick,
  setPower,
  setBrake,
  reverse,
  radio,
  stopped,
  clamp,
  speedLimit,
  type Job,
  collecting,
  STEP,
} from './sim'
import { Player } from './player'
import { diagram } from './diagram'
import { guide, help, order } from './guidance'
import { Sound } from './audio'
import { viewDot } from './viewDot'
import type { Lever } from './desk'

export function orders() {
  const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
  const toggleDot = viewDot(el('hud'))
  const fill = (node: HTMLElement, value: string) => {
    if (node.textContent !== value) node.textContent = value
  }
  const canvas = el<HTMLCanvasElement>('game')
  const loading = el('loading')
  function init() {
    try {
      return build(canvas)
    } catch (e) {
      loading.textContent = 'The yard needs WebGL 2. Check hardware acceleration and reload.'
      throw e
    }
  }
  const world = init()
  const sound = new Sound(world.scene, world.loco)
  const s = initial()
  world.update(s)
  const driver = () =>
    new Player(
      world.camera,
      world.loco,
      grainJob(s) ? world.hopper : oilJob(s) ? world.tank : world.car,
      freight(s) ? world.flat : oilJob(s) ? world.car : world.tank,
      s,
      world.electric,
    )
  let p = driver()
  let crew = new Crew(driver(), s)
  const view = () => crew.view(p, s)
  const guidance = () => guide(s, view(), crew, p.seated && !p.busy)
  const keys = new Set<string>()
  const panel = el<HTMLDialogElement>('panel'),
    action = el<HTMLButtonElement>('action')
  const primary = el('primary'),
    secondary = el('secondary')
  let noticeTime = 0,
    lastSave = 0,
    accumulated = 0,
    lastTime = performance.now()
  function note(text: string, duration = 2.4) {
    fill(el('notice'), text)
    noticeTime = duration
  }

  const jobs: Record<Job, { num: string; name: string; desc: string; next?: Job }> = {
    delivery: { num: '07', name: 'Deliver B17', desc: 'Track 4 → Warehouse W · 8 pallets', next: 'collection' },
    collection: { num: '08', name: 'Collect B17', desc: 'Warehouse W → Track 3 · Couple to T21', next: 'shed' },
    shed: {
      num: '09',
      name: 'Shunt from the shed',
      desc: 'Cold start · Stage B17 on track 4 · Shut down',
      next: 'oil',
    },
    oil: {
      num: '10',
      name: 'Deliver T21',
      desc: 'Track 4 → Oil depot L · 24 t of vegetable oil',
      next: 'inbound',
    },
    inbound: {
      num: '11',
      name: 'Receive a freight',
      desc: 'Track 3 → Timber yard F and warehouse W · G32 and B17',
      next: 'outbound',
    },
    outbound: {
      num: '12',
      name: 'Make up the return freight',
      desc: 'W and F → Track 3 · Electric pickup',
      next: 'grain',
    },
    grain: {
      num: '13',
      name: 'Load the grain hopper',
      desc: 'Storage → Grain elevator M → Track 3 · 32 t of wheat',
      next: 'roundtrip',
    },
    roundtrip: {
      num: '14',
      name: 'Turn the freight around',
      desc: 'Receive on 3 · Serve F and W · Run around via 4 · Return on 2',
    },
  }
  const number = (job: Job) => jobs[job].num
  const saveKey = (job: Job) => 'industry/order-' + number(job) + '/v1'
  const activeKey = 'industry/last-order'
  function save() {
    try {
      localStorage.setItem(activeKey, s.job)
      if (
        s.phase === 'done' ||
        (s.phase === 'request' &&
          !servicing(s) &&
          !crew.manual &&
          !s.signalling &&
          !p.seated &&
          !crew.changingSide &&
          !crew.moved) ||
        (s.phase === 'cold' && !p.seated && !s.battery && !crew.moved && s.elapsed === 0)
      )
        localStorage.removeItem(saveKey(s.job))
      else
        localStorage.setItem(
          saveKey(s.job),
          JSON.stringify({
            sim: s,
            crew: crew.save(),
            seated: p.seated,
            position: p.pos.toArray(),
            yaw: p.yaw,
            pitch: p.pitch,
            stance: p.stance,
          }),
        )
    } catch {
      /* Private mode. */
    }
    lastSave = s.elapsed
  }
  function snapshot(job: Job) {
    try {
      const raw = localStorage.getItem(saveKey(job))
      if (!raw) return
      const data = JSON.parse(raw)
      // Older order 07 saves predate the second job and wagon-to-wagon coupling.
      const sim = restoreSim(job, data.sim)
      if (
        sim.job !== job ||
        !Object.keys(initial()).every(
          (k) => typeof sim[k as keyof typeof sim] === typeof s[k as keyof typeof s],
        ) ||
        ![
          'arrival',
          'processing',
          'bypass',
          'clearLoop',
          'runround',
          'mill',
          'fetch',
          'stow',
          'dispatch',
          'departure',
          'line',
          'throw',
          'pump',
          'transfer',
          'clearI2',
          'hatch',
          'filling',
          'cold',
          'request',
          'stage',
          'shutdown',
          'approach',
          'draw',
          'returnGate',
          'neck',
          'setting',
          'shove',
          'protect',
          'spot',
          'assemble',
          'withdraw',
        ].includes(sim.phase) ||
        !Array.isArray(sim.traffic) ||
        sim.traffic.length !== 3 ||
        !sim.traffic.every(Number.isFinite)
      )
        return
      return { ...data, sim }
    } catch {
      return
    }
  }
  function startJob(job: Job, resume = true) {
    closePanel()
    const data = resume ? snapshot(job) : undefined
    sound.reset()
    Object.assign(s, initial(job), data?.sim)
    accumulated = noticeTime = 0
    lastSave = s.elapsed
    world.update(s)
    p = driver()
    crew = new Crew(driver(), s)
    crew.restore(data?.crew)
    document.title = 'Industry · Order ' + number(job)
    fill(el('wagonCode'), freight(s) ? 'B17 + G32' : wagonCode(s))
    fill(el('orderNumber'), 'Order ' + number(job))
    if (data) {
      if (data.seated || !stopped(s)) p.board(s, true)
      else {
        p.pos.copy(p.destination('ladder', s))
        if (Array.isArray(data.position) && data.position.length === 3 && data.position.every(Number.isFinite))
          p.restorePosition(data.position, !data.crew?.corner)
        p.fov = 65
      }
      if (Number.isFinite(data.yaw) && Number.isFinite(data.pitch)) {
        p.yaw = data.yaw
        p.pitch = data.pitch
        if (p.seated && [-2, -1, 0, 1, 2].includes(data.stance)) p.stance = data.stance
      }
    }
    view().update(0, s, keys)
    world.worker(s, crew, view().external, p)
    world.cabDoor(p.side(s), p.doorOpen, view() === crew.person && p.seated ? crew.window * 2 : p.headX)
    save()
    if (data) {
      world.renderer.render(world.scene, world.camera)
      hud()
      openPanel('saved')
    }
  }
  function restore() {
    let job: Job = 'delivery'
    try {
      const last = localStorage.getItem(activeKey)
      if (last && Object.hasOwn(jobs, last)) job = last as Job
    } catch {
      /* use order 07 */
    }
    startJob(job)
  }
  function closePanel() {
    panel.close()
    keys.clear()
    lastTime = performance.now()
    sound.pause(false)
  }

  type Sheet = 'rules' | 'order' | 'controls' | 'pause' | 'restart' | 'saved' | 'jobs'
  function openPanel(type: Sheet) {
    const done = s.phase === 'done',
      pickup = collecting(s)
    const current = 'Order ' + number(s.job)
    const titles = {
      rules: 'Yard rulebook',
      order: done
        ? servicing(s)
          ? 'Shed record'
          : pickup
            ? 'Departure record'
            : 'Delivery record'
        : 'Shunting order ' + number(s.job),
      controls: 'Controls',
      pause: 'Paused',
      restart: 'Restart order ' + number(s.job) + '?',
      saved: 'Saved shift',
      jobs: 'Shunting jobs',
    }
    fill(el('heading'), titles[type])
    const content = el('content')
    const list = type === 'jobs'
    panel.classList.toggle('rules', type === 'rules')
    if (type === 'rules') {
      content.replaceChildren()
      const link = document.createElement('a')
      link.href = import.meta.env.DEV
        ? './docs/yard-rulebook.pdf'
        : location.pathname.endsWith('/play/') || location.pathname.endsWith('/play/index.html')
          ? '../yard-rulebook.pdf'
          : 'https://lukacslacko.github.io/industry/yard-rulebook.pdf'
      link.target = '_blank'
      link.rel = 'noopener'
      link.textContent = 'Illustrated rulebook (PDF)'
      content.append(link)
      content.insertAdjacentHTML('beforeend', diagram(s))
      for (const line of rules.trim().split(/\n\n+/).slice(1)) {
        const heading = line.startsWith('## ')
        const item = document.createElement(heading ? 'h2' : 'p')
        const swatch = line.startsWith('Red above')
          ? 'red'
          : line.startsWith('Vertical white')
            ? 'rail'
            : line.startsWith('One yellow flag')
              ? 'flag'
              : ''
        if (swatch) {
          const icon = document.createElement('span')
          icon.className = 'swatch ' + swatch
          item.append(icon)
        }
        item.append(line.replace(/^## /, ''))
        content.append(item)
      }
      illustrateSlips(content)
    } else if (list) {
      content.innerHTML = ''
      const editor = document.createElement('button')
      editor.className = 'choice'
      editor.innerHTML = '<strong>Yard editor</strong><b>Open</b><span>Draw a layout or drive an open shift</span>'
      editor.onclick = () => el('yards').click()
      content.append(editor)
      for (const job of Object.keys(jobs) as Job[]) {
        const button = document.createElement('button')
        button.className = 'choice'
        const active = job === s.job
        const status = active ? (done ? 'Complete' : 'Current') : snapshot(job) ? 'Resume' : 'Start'
        const { name: title, desc } = jobs[job]
        button.innerHTML = `<strong>${number(job)} · ${title}</strong><b>${status}</b><span>${desc}</span>`
        button.onclick = () => (active ? closePanel() : startJob(job))
        content.append(button)
      }
    } else
      content.innerHTML =
        type === 'controls'
          ? help
          : type === 'pause'
            ? '<p>' + current + ' · ' + guidance().objective + '</p>'
            : type === 'restart'
              ? '<p>This clears your progress on ' + current + '.</p>'
              : order(s)
    const next = done && type === 'order' ? jobs[s.job].next : undefined
    fill(
      primary,
      type === 'restart'
        ? 'Restart'
        : type === 'controls' || type === 'rules' || list
          ? 'Close'
          : next
            ? next === 'collection'
              ? 'Collect B17'
              : 'Start order ' + number(next)
            : done
              ? 'Return to yard'
              : 'Resume',
    )
    primary.onclick = type === 'restart' ? () => startJob(s.job, false) : next ? () => startJob(next) : closePanel
    secondary.hidden = false
    if (type === 'rules' || type === 'controls') {
      fill(secondary, type === 'rules' ? 'Controls' : 'Rulebook')
      secondary.onclick = () => openPanel(type === 'rules' ? 'controls' : 'rules')
    } else if (type === 'restart') {
      fill(secondary, 'Cancel')
      secondary.onclick = closePanel
    } else if (type === 'pause' || type === 'saved' || list || done) {
      fill(secondary, 'Restart order')
      secondary.onclick = done ? () => startJob(s.job, false) : () => openPanel('restart')
    } else {
      fill(secondary, type === 'order' ? 'Controls' : current)
      secondary.onclick = () => openPanel(type === 'order' ? 'controls' : 'order')
    }
    keys.clear()
    save()
    sound.pause(true)
    el('tooltip').hidden = true
    if (!panel.open) panel.showModal()
    panel.scrollTop = 0
    primary.focus({ preventScroll: true })
  }
  panel.oncancel = (e) => {
    e.preventDefault()
    closePanel()
  }
  panel.onclick = (e) => {
    if (e.target === panel && !panel.matches(':hover')) closePanel()
  }
  function power(notch: number) {
    if (s.overrun?.direction === s.dir && notch) return note('Reverse and move back clear first.')
    if ((crew.returning || crew.changingSide || crew.person.busy) && notch)
      return note('Wait for the flagman to board.')
    if (setPower(s, notch)) sound.tone(122, 0.053, 0.09)
    else
      note(
        s.parked
          ? 'Release the engine handbrake first.'
          : s.phase === 'request'
            ? 'Call by radio first.'
            : s.handbrake && s.coupled
              ? 'Release ' + wagonCode(s) + '’s handbrake first.'
              : 'Wait for the route.',
      )
  }
  function respond(code: string) {
    sound.start()
    if (panel.open) {
      if (code === 'KeyL' && !panel.classList.contains('rules')) openPanel('rules')
      else if (code === 'KeyJ' && el('heading').textContent !== 'Shunting jobs') openPanel('jobs')
      else if (['Escape', 'KeyO', 'KeyH', 'KeyJ', 'KeyL'].includes(code)) closePanel()
      return
    }
    if (code === 'Period') return toggleDot()
    if (code === 'KeyM') {
      sound.muted = !sound.muted
      if (!sound.muted) sound.start()
      el('wave').setAttribute('d', sound.muted ? 'M16 9l6 6m0-6-6 6' : 'M16 9q3 3 0 6m3-9q6 6 0 12')
      return
    }
    if (code === 'Escape') return openPanel('pause')
    if (code === 'KeyL') return openPanel('rules')
    if (code === 'KeyH') return openPanel('controls')
    if (code === 'KeyO') return openPanel('order')
    // Changing the active camera is independent of authorisation to move
    // rolling stock. Finish an interrupted climb on the inactive character.
    if (code === 'KeyT') {
      crew.swap(s)
      keys.clear()
      grab = undefined
      noticeTime = 0
      save()
      return
    }
    if (view().busy) return
    if (code === 'KeyC') return view().toggle()
    if (code === 'KeyG') noticeTime = 0
    if (code === 'KeyJ') return openPanel('jobs')
    if (s.phase === 'done') return
    if (code === 'KeyU') {
      if (crew.manual || s.signalling) {
        if (!p.seated || p.busy) return note('The driver must be in the cab.')
        crew.otherWindow()
        note(crew.checkSignal(s) || crew.sight(s) || 'Flag in sight')
        save()
        return
      }
      if (crew.changeSide(s)) {
        keys.clear()
        save()
      } else note(stopped(s) ? 'No clear path around the train.' : 'Stop and set the brake first.')
      return
    }
    if (code === 'KeyK') {
      if (crew.assign(s)) {
        keys.clear()
        save()
      } else note('No work to assign here.')
      return
    }
    if (crew.changingSide && code !== 'Space') return
    const task = view().workHere(s)
    if (s.signalling || crew.manual) {
      const stepped = s.signalling && (code === 'KeyW' || code === 'KeyS')
      const flag = stepped ? flagFor(code === 'KeyW' ? 'normal' : 'slow', s.dir, crew.toward()) : flagKey(code)
      if (flag) {
        if (!p.seated || p.busy) return note('The driver must be in the cab.')
        const reason = crew.signal(s, flag)
        if (reason) note(reason)
        else sound.tone(488, 0.13)
        return
      }
      if (code === 'KeyX') return note('Signal toward with 1–3 or away with 4–6.')
    }
    if (s.signalling) {
      if (code === 'KeyF') return crew.person.watchDriver()
      if (code === 'KeyE') return note('Press G to step down.')
      if (code === 'KeyG') {
        if (crew.stepDown(s)) {
          keys.clear()
          save()
        } else note(!canStep(s.v) ? stepWarning : 'Move the step clear of the obstruction.')
        return
      }
      if (!p.seated || p.busy || code !== 'KeyR') return
    }
    if (crew.manual && code === 'KeyR' && p.seated && !p.busy && radio(s)) {
      sound.tone(774, 0.14)
      save()
      return
    }
    if (
      crew.auto &&
      !['KeyV', 'KeyI', 'KeyF', 'KeyA', 'KeyD', 'KeyZ', 'LeftWindow', 'RightWindow', 'Space'].includes(code)
    )
      return
    if (!p.seated || crew.manual) {
      const person = view()
      const dest = person.destinationNow(s)
      if (code === 'KeyQ') return person.face(dest, s)
      if (code !== 'KeyE' && code !== 'KeyG') return
      if (person.outside) return note('Press C to return to first person.')
      if (code === 'KeyG') {
        if (crew.manual) {
          if (!crew.board(s)) return note(!canStep(s.v) ? stepWarning : 'Stand beside a clear corner step.')
        } else {
          if (!person.near('ladder', s)) return note('Move closer to the cab ladder.')
          if (!stopped(s)) return note('Stop and set the brake to board.')
          person.board(s)
          if (!person.seated) return note(s.gateMotion ? 'Wait for the gate.' : 'Use E at the shed chain first.')
        }
        keys.clear()
        save()
        return
      }
      if (s.gateMotion || dest === 'path' || dest === 'bend') return
      if (s.phase === 'protect' && !railGreen(s)) return note('Wait for crossing green.')
      if (!person.near(dest, s)) return note('Walk closer. Q faces the marker.')
      if (dest === 'step' || dest === 'ladder') return note('Press G to board.')
      if (task && !crew.clearsDeparture(s)) return note('Step down from the departing train first.')
      if (task && person.operate(s)) {
        if (task === 'reopen') note('Road traffic released.')
        sound.tone(184, 0.18)
        sound.tone(77, 0.32)
        save()
      }
      return
    }
    if (
      electricMove(s) &&
      !['KeyE', 'KeyG', 'KeyF', 'KeyA', 'KeyD', 'KeyZ', 'LeftWindow', 'RightWindow'].includes(code)
    )
      return
    if (s.phase === 'transfer' || s.phase === 'filling' || (s.phase === 'throw' && !s.v)) return
    switch (code) {
      case 'KeyP':
        if (!park(s)) note(stopped(s) ? 'Check diesel and air pressure.' : 'Brake to a stop first.')
        else {
          sound.tone(110)
          save()
        }
        return
      case 'BatterySwitch':
      case 'EngineSwitch':
        if (!servicing(s) || !['cold', 'shutdown'].includes(s.phase))
          return note('Use the shed for start and shutdown.')
        if ((code === 'BatterySwitch') !== (s.phase === 'cold' ? !s.battery : !s.running))
          return note(
            s.phase === 'cold'
              ? s.battery
                ? 'Use the starter.'
                : 'Connect the battery first.'
              : s.running
                ? 'Stop the diesel first.'
                : 'Isolate the battery.',
          )
      case 'KeyY':
        if (ignition(s)) {
          sound.tone(176)
          save()
        } else if (s.phase === 'shutdown' && !s.parked) note('Set the engine handbrake first.')
        return
      case 'BracketLeft':
      case 'BracketRight':
        setBrake(s, Math.round(s.brake * 100 + (code === 'BracketRight' ? 20 : -20)) / 100)
        sound.tone(93, 0.069)
        return
      case 'KeyI':
        return p.toggleBuffers()
      case 'KeyV':
        return p.togglePoints()
      case 'KeyA':
      case 'KeyD':
        return p.shift(p.viewSide(code === 'KeyA' ? -1 : 1), keys.has('ShiftLeft') || keys.has('ShiftRight'))
      case 'KeyZ':
        return p.shift(0)
      case 'LeftWindow':
        return p.shift(p.viewSide(-1), true)
      case 'RightWindow':
        return p.shift(p.viewSide(1), true)
      case 'KeyE':
        return note('Press G to climb down.')
      case 'KeyG':
        if (!stopped(s)) return note('Stop and set the brake to climb down.')
        if (s.phase === 'setting') return note('Wait for the signal.')
        if (!p.canLeave(s)) return note('Move the cab clear of the crossing.')
        p.leave(s)
        save()
        return
      case 'KeyW':
        power(s.power + 1)
        return
      case 'KeyS':
        power(s.power - 1)
        return
      case 'Space':
        setBrake(s)
        sound.tone(82, 0.15)
        return
      case 'KeyX':
        if (!reverse(s))
          note(!stopped(s) ? 'Stop and brake before reversing.' : 'Movement locked. Check the order.')
        else sound.tone(146)
        return
      case 'KeyF':
        return p.turn()
      case 'KeyB':
        sound.horn()
        return
      case 'KeyR': {
        const loading = s.phase === 'hatch'
        if (radio(s)) {
          sound.tone(774, 0.14)

          note(
            s.phase === 'runround'
              ? 'Track 4 reserved. C to follow the electric.'
              : loading
                ? 'Spout lowering. Keep the brake set.'
                : electricMove(s)
                  ? 'Track 3 reserved for the electric. C for a lineside view.'
                  : s.phase === 'approach'
                    ? collecting(s)
                      ? wagonCode(s) + ' released. Check the rear window.'
                      : p.rear
                        ? 'Track 4 clear.'
                        : 'Track 4 clear. Press F to look back.'
                    : s.phase === 'draw'
                      ? 'Reversing neck clear.'
                      : 'Setting points. Wait for the signal.',
          )
          save()
        } else
          note(
            s.phase === 'hatch'
              ? 'Align the hatch under the spout and stop with at least 50% brake.'
              : 'Stop clear of the points before calling.',
          )
        return
      }
    }
  }
  el('flags').querySelector('.flagKeys')!.innerHTML = flagButtons('order')
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-key]')) {
    button.onclick = () => respond(button.dataset.key!)
  }
  action.onclick = () => respond(guidance().key)
  window.addEventListener('keydown', (e) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      !/^(Key[WASDEGRCOHXFBMJZQVPIYTCLKU]|Digit[1-6]|Period|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(
        e.code,
      )
    )
      return
    if (panel.open && !['KeyO', 'Escape', 'KeyH', 'KeyJ', 'KeyL'].includes(e.code)) return
    e.preventDefault()
    if (e.repeat) return
    keys.add(e.code)
    respond(e.code)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('blur', () => {
    keys.clear()
    if (!panel.open && (s.power || s.v)) openPanel('pause')
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !panel.open && s.phase !== 'request' && s.phase !== 'done') openPanel('pause')
  })
  window.addEventListener('pagehide', save)

  const ray = new Raycaster(),
    mouse = new Vector2()
  const tooltip = el('tooltip')
  function picked(e: PointerEvent) {
    if (
      !p.seated ||
      crew.occupied ||
      s.signalling ||
      p.busy ||
      p.external ||
      Math.abs(p.headX) > 1.29 ||
      panel.open
    )
      return
    mouse.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight)
    ray.setFromCamera(mouse, world.camera)
    const first = ray.intersectObjects(world.controls.targets, false)[0]
    return first && world.controls.keys.get(first.object)
  }
  let grab:
    | {
        id: number
        x: number
        y: number
        start: number
        control?: Lever
        notch: number
        brake: number
        moved: boolean
      }
    | undefined
  canvas.onpointerdown = (e) => {
    if (grab || e.button !== 0 || panel.open) return
    sound.start()
    canvas.setPointerCapture(e.pointerId)
    grab = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      start: e.clientY,
      control: picked(e),
      notch: s.power,
      brake: s.brake,
      moved: false,
    }
    tooltip.hidden = true
  }
  canvas.onpointermove = (e) => {
    if (!grab) {
      const lever = picked(e)
      canvas.style.cursor = lever ? 'pointer' : 'grab'
      tooltip.hidden = !lever
      if (lever) {
        fill(tooltip, lever + (lever === 'Power' || lever === 'Brake' ? ' · Drag' : ''))
        tooltip.style.left = Math.min(innerWidth - 130, e.clientX) + 'px'
        tooltip.style.top = Math.min(innerHeight - 52, e.clientY) + 'px'
      }
      return
    }
    if (e.pointerId !== grab.id || panel.open) return
    const dy = e.clientY - grab.start,
      unit = Math.max(13, innerHeight * 0.027)
    if (grab.control) {
      grab.moved ||= Math.abs(dy) > 4
      if (grab.moved && grab.control === 'Power') {
        const notch = clamp(grab.notch - Math.round(dy / unit), 0, 5)
        if (s.power !== notch) power(notch)
      }
      if (grab.moved && grab.control === 'Brake') setBrake(s, grab.brake + dy / (4 * unit))
    } else view().drag(e.clientX - grab.x, e.clientY - grab.y)
    grab.x = e.clientX
    grab.y = e.clientY
  }
  canvas.onpointerup = (e) => {
    if (grab?.id !== e.pointerId) return
    const { control, moved } = grab
    grab = undefined
    if (!moved && control && !panel.open) {
      respond(
        {
          Power: 'KeyW',
          Brake: 'Space',
          Reverser: 'KeyX',
          Radio: 'KeyR',
          Horn: 'KeyB',
          Order: 'KeyO',
          Handbrake: 'KeyP',
          Battery: 'BatterySwitch',
          Diesel: 'EngineSwitch',
        }[control],
      )
    }
  }
  canvas.onlostpointercapture = () => {
    grab = undefined
  }
  canvas.onpointerleave = () => {
    tooltip.hidden = true
  }
  canvas.onwheel = (e) => {
    if (view().outside) view().zoom = clamp(view().zoom + e.deltaY * 0.0012, 0.51, 2.42)
  }

  const caption = action.querySelector('b')!,
    key = action.querySelector('kbd')!

  const forward = el('forward')
  forward.onpointerdown = (e) => {
    forward.setPointerCapture(e.pointerId)
    keys.add('KeyW')
  }
  forward.onlostpointercapture = () => keys.delete('KeyW')
  const look = el('turn')
  function hud() {
    const { objective, key: code, hint, metres } = guidance()
    const done = s.phase === 'done'
    const person = view()
    const inCab =
      p.seated &&
      !p.busy &&
      !done &&
      !crew.manual &&
      s.phase !== 'processing' &&
      s.phase !== 'transfer' &&
      s.phase !== 'filling' &&
      !electricMove(s)
    const driving = inCab && !s.signalling
    const walking =
      !crew.changingSide &&
      (!p.seated || crew.manual) &&
      !person.busy &&
      !person.outside &&
      !done &&
      !s.gateMotion &&
      !(s.phase === 'protect' && !railGreen(s))
    const showFlag = crew.showingFlag(s)
    el('crew').hidden = false
    const operator = crew.manual || s.signalling
    const nearStep = crew.manual && person.nearestStep(s)
    el('assign').hidden = !wagonWork(s) || crew.auto || crew.changingSide || crew.person.busy
    const flank = el('flank')
    fill(flank, operator ? 'U · Other window' : 'U · Change side')
    flank.title = operator ? 'Send the driver to the other window (U)' : 'Walk around the stopped train (U)'
    flank.hidden = operator
      ? !p.seated || p.busy || done || electricMove(s)
      : done ||
        !stopped(s) ||
        crew.changingSide ||
        crew.auto ||
        crew.person.busy ||
        s.gateMotion !== 0 ||
        (electricMove(s) && !handover(s)) ||
        (crew.deployed && !nearStep)
    el('step').hidden =
      done || !operator || person.busy || crew.changingSide || !canStep(s.v) || (!nearStep && !s.signalling)
    fill(el('step'), s.signalling ? 'G · Step down' : 'G · Board step')
    fill(el('swap'), operator ? 'T · Driver' : 'T · Flagman')
    const aspect = el('aspect')
    aspect.hidden = !showFlag
    if (!aspect.hidden) {
      const flag = crew.aspect(s)
      if (aspect.dataset.flag !== flag) aspect.dataset.flag = flag
      fill(
        aspect.querySelector('span')!,
        flagLabel(flag) + (operator || !sighting(s) ? '' : ' · ' + sighting(s)!.name),
      )
    }
    const flags = el('flags')
    flags.hidden = !operator || !p.seated || p.busy || !canMove(s) || !!wagonWork(s) || crew.changingSide
    if (!flags.hidden) {
      for (const b of flags.querySelectorAll<HTMLButtonElement>('button'))
        b.setAttribute('aria-pressed', String(s.flagControl && flagKey(b.dataset.key!) === s.flag))
      const blocked = crew.sight(s)
      fill(
        el('sight'),
        (blocked || 'In sight') +
          ' · ' +
          directionLabel(s) + ' ' +
          (Math.abs(s.v) * 3.6).toFixed(1) +
          ' km/h',
      )
      el('sight').classList.toggle('blind', !!blocked)
    }
    el('park').setAttribute('aria-pressed', String(s.parked))
    el('buffers').setAttribute('aria-pressed', String(p.buffers))
    fill(el('buffers'), p.buffers ? 'Cab' : 'Buffers')
    fill(el('objective'), objective)
    const crossing = el('crossing')
    crossing.hidden = !(s.heldRoad || s.phase === 'returnGate' || s.phase === 'shove' || insideWorks(s))
    if (!crossing.hidden) {
      const green = railGreen(s)
      crossing.classList.toggle('clear', green)
      const gate = s.gateMotion ? (s.gateMotion > 0 ? 'opening' : 'closing') : s.worksGate ? 'open' : 'closed'
      fill(
        crossing,
        (green ? 'Crossing green' : s.heldRoad ? 'Red · Road clearing' : 'Red · Road open') + ' · Gate ' + gate,
      )
    }
    el('distance').hidden = metres === undefined
    if (metres !== undefined) fill(el('distance'), metres.toFixed(metres < 10 ? 1 : 0) + ' m')
    el('drive').hidden = !driving || crew.auto || ['cold', 'shutdown'].includes(s.phase)
    el('instruments').hidden = !inCab
    el('look').hidden = !driving && !s.signalling
    el('points').hidden = el('buffers').hidden = !driving
    el('leave').hidden = !driving || !p.canLeave(s) || crew.auto
    if (s.signalling && !inCab) fill(look, 'Change view')
    el('windows').hidden = !driving || p.external
    el('groundhelp').hidden = el('walk').hidden = !walking
    const task = view().workHere(s)
    el('inspect').hidden = crew.auto || !walking || !task || !person.near(task, s)
    const dest = person.destinationNow(s)
    world.waypoint(
      walking &&
        s.phase !== 'throw' &&
        !crew.auto &&
        !person.near(dest, s) &&
        (dest !== 'step' || (stopped(s) && !['request', 'dispatch', 'hatch', 'filling'].includes(s.phase)))
        ? person.destination(dest, s)
        : undefined,
    )
    el('notice').hidden = noticeTime <= 0 || p.busy
    if (!driving || p.external || Math.abs(p.headX) > 1.29) tooltip.hidden = true
    if (inCab) {
      fill(el('amount'), Math.round(100 * s.brake) + '%')
      el('points').setAttribute('aria-pressed', String(p.points))
      fill(
        el('points'),
        p.crossing
          ? 'Cab'
          : p.points
            ? 'Frog'
            : atLocalPoints(s)
              ? grainJob(s)
                ? 'Points I2'
                : 'Points I1'
              : inspectJ3(s)
                ? 'Points J3'
                : 'Points J',
      )
      for (const [i, id] of ['left', 'desk', 'right'].entries())
        el(id).setAttribute('aria-pressed', String(Math.sign(p.stance) === p.viewSide(i - 1)))
      fill(el('speed'), (Math.abs(s.v) * 3.6).toFixed(1))
      fill(el('limit'), 'Guide ' + Number(speedLimit(s).toFixed(1)) + ' km/h')
      el('speed').classList.toggle('above', Math.abs(s.v) * 3.6 > speedLimit(s) + 0.05)
      fill(el('direction'), s.parked ? 'PARK' : directionLabel(s))
      el('power').style.width = s.power * 20 + '%'
      el('brake').style.width = Math.round(100 * s.pressure) + '%'
      const lookingAtDriver =
        person.corner.vehicle === 'engine' && person.corner.end < 0 ? person.rear : !person.rear
      fill(
        look,
        s.signalling
          ? lookingAtDriver
            ? 'Look along track'
            : 'Look at driver'
          : p.rear
            ? 'Look ahead'
            : 'Look back',
      )
    }
    action.disabled = !code
    key.hidden = !code
    fill(caption, hint)
    fill(
      key,
      code === 'BracketRight'
        ? ']'
        : code === 'LeftWindow'
          ? 'A ×2'
          : code === 'RightWindow'
            ? 'D ×2'
            : code.replace(/^(Key|Digit)/, ''),
    )
  }

  function frame(time: number) {
    const dt = clamp((time - lastTime) / 1000, 0, 0.16)
    lastTime = time
    if (!panel.open) {
      accumulated += dt
      const phase = s.phase,
        holds = s.holds,
        violations = s.violations,
        penalty = s.penalty
      while (accumulated >= STEP) {
        tick(s)
        if (crew.update(s, STEP)) {
          sound.tone(184, 0.16)
          save()
        }
        accumulated -= STEP
      }
      if (crew.blocked) {
        note('Flagman blocked. Press T to take over.')
        crew.blocked = false
      }
      if (phase !== s.phase) {
        if (s.phase === 'transfer' || s.phase === 'done') p.points = p.crossing = p.buffers = false
        if (s.phase === 'done') {
          if (!servicing(s) && !oilJob(s) && !electricPickup(s))
            note('C · ' + (collecting(s) ? 'View departure pair' : 'View unloading'), 7)
          sound.tone(780, 0.21)
        }
        if (s.phase === 'approach' && phase === 'processing') note('Loads ready. Collect B17, then G32.')
        if (s.phase === 'clearLoop') note('Works lead set. Move the diesel clear of track 4.')
        if (s.phase === 'approach' && inbound(s)) note('Electric clear. Collect both wagons on track 3.')
        if (s.phase === 'shove' || s.phase === 'assemble' || s.phase === 'stow') {
          note(
            (collecting(s) ? 'Track 3' : oilJob(s) || inbound(s) ? 'Works lead' : 'Route W') +
              ' set. Check the signal.',
          )
          sound.tone(780, 0.18)
        }
        if (s.phase === 'hatch')
          note(s.bays ? '16 t loaded. Advance to hatch 2.' : 'I2 set for M. Stop at hatch 1.')
        if (s.phase === 'returnGate' && grainJob(s)) note('32 t loaded. Spout clear.')
        if (s.phase === 'pump') note('I1 set for L. Horizontal bar.')
        if (phase === 'protect' && (s.phase === 'spot' || s.phase === 'neck')) note('Crossing clear. Gate open.')
        save()
      }
      if (penalty !== s.penalty) {
        sound.tone(54, 0.35, 0.58)
        note(
          (s.violations !== violations
            ? s.incident
            : holds === s.holds
              ? 'Hard buffer contact'
              : 'Movement limit exceeded') +
            ' · −' +
            (s.penalty - penalty) +
            ' points',
          4,
        )
      } else if (holds !== s.holds) note('Movement limit reached. Brake applied.')
      if (s.phase !== 'done' && s.elapsed - lastSave > 1) save()
      noticeTime -= dt
      world.update(s)
      const inactive = view() === p ? crew.person : p
      if (inactive.busy) inactive.update(dt, s, new Set())
      view().update(dt, s, crew.changingSide && crew.manual ? new Set() : keys)
      const lost = crew.checkSignal(s)
      if (lost) note(lost, 4)
      world.worker(s, crew, view().external, p)
      world.cabDoor(p.side(s), p.doorOpen, view() === crew.person && p.seated ? crew.window * 2 : p.headX)
      hud()
      world.renderer.render(world.scene, world.camera)
      sound.update(s, view().listener(s), world.machines(s))
      loading.hidden = true
      el('hud').hidden = false
    }
    requestAnimationFrame(frame)
  }
  restore()
  if (panel.open) {
    loading.hidden = true
    el('hud').hidden = false
  }
  requestAnimationFrame(frame)
}
