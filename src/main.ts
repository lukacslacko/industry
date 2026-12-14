import { Raycaster, Vector2 } from 'three'
import { build } from './scene'
import {
  initial,
  tick,
  setPower,
  setBrake,
  reverse,
  groundAction,
  radio,
  stopped,
  clamp,
  speedLimit,
  onBranch,
  STEP,
} from './sim'
import { Player, work } from './player'
import { guide, help, order } from './guidance'
import { Sound } from './audio'
import type { Lever } from './desk'

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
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
const sound = new Sound()
const s = initial()
world.update(s)
let p = new Player(world.camera, world.loco, world.car)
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
const saveKey = 'industry/order-07/v1'
function save() {
  try {
    if (s.phase === 'request') return
    if (s.phase === 'done') localStorage.removeItem(saveKey)
    else localStorage.setItem(saveKey, JSON.stringify({ sim: s, seated: p.seated }))
  } catch {
    /* Storage may be blocked in private browsing. */
  }
  lastSave = s.elapsed
}
function restore() {
  try {
    const raw = localStorage.getItem(saveKey)
    if (!raw) return
    const { sim, seated } = JSON.parse(raw)
    if (
      !sim ||
      !Object.keys(initial()).every((k) => typeof sim[k] === typeof s[k as keyof typeof s]) ||
      !['approach', 'draw', 'setting', 'shove', 'protect', 'spot', 'withdraw'].includes(sim.phase) ||
      !Array.isArray(sim.traffic) ||
      sim.traffic.length !== 3 ||
      !sim.traffic.every(Number.isFinite)
    )
      return
    Object.assign(s, sim)
    world.update(s)
    p.board(s, true)
    p.update(0, s, keys)
    if (!seated && stopped(s)) p.leave(s, work(s))
    openPanel('saved')
  } catch {
    /* New shifts also work without a saved order. */
  }
}
function restart() {
  closePanel()
  Object.assign(s, initial())
  accumulated = 0
  noticeTime = 0
  world.update(s)
  p = new Player(world.camera, world.loco, world.car)
  lastSave = 0
  try {
    localStorage.removeItem(saveKey)
  } catch {
    /* No stored shift. */
  }
}
function closePanel() {
  panel.close()
  keys.clear()
  lastTime = performance.now()
  sound.update(s, false)
}
type Sheet = 'order' | 'controls' | 'pause' | 'restart' | 'saved'
function openPanel(type: Sheet) {
  const done = s.phase === 'done'
  const titles = {
    order: done ? 'Delivery record' : 'Shunting order 07',
    controls: 'Controls',
    pause: 'Paused',
    restart: 'Restart order 07?',
    saved: 'Saved shift',
  }
  const content = {
    order: order(s),
    controls: help,
    pause: '<p>' + guide(s, p).objective + '</p><p>Order 07 · B17 · Warehouse W</p>',
    restart: '<p>Restarting clears your progress on this delivery.</p>',
    saved: order(s),
  }
  fill(el('heading'), titles[type])
  el('content').innerHTML = content[type]
  fill(
    primary,
    type === 'restart' ? 'Restart' : type === 'controls' ? 'Close' : done ? 'View warehouse' : 'Resume',
  )
  primary.onclick = type === 'restart' ? restart : closePanel
  secondary.hidden = false
  if (type === 'restart') {
    fill(secondary, 'Cancel')
    secondary.onclick = closePanel
  } else if (type === 'pause' || type === 'saved' || done) {
    fill(secondary, 'Restart order')
    secondary.onclick = done ? restart : () => openPanel('restart')
  } else {
    fill(secondary, type === 'order' ? 'Controls' : 'Order 07')
    secondary.onclick = () => openPanel(type === 'order' ? 'controls' : 'order')
  }
  keys.clear()
  save()
  sound.update(s, true)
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
  if (setPower(s, notch)) sound.tone(122, 0.053, 0.09)
  else
    note(
      s.phase === 'request'
        ? 'Request track 2 by radio.'
        : s.handbrake
          ? 'Release B17’s handbrake first.'
          : 'Wait for the route.',
    )
}
function respond(code: string) {
  sound.start()
  if (panel.open) {
    if (['Escape', 'KeyO', 'KeyH'].includes(code)) closePanel()
    return
  }
  if (code === 'KeyM') {
    sound.muted = !sound.muted
    if (!sound.muted) sound.start()
    el('wave').setAttribute('d', sound.muted ? 'M16 9l6 6m0-6-6 6' : 'M16 9q3 3 0 6m3-9q6 6 0 12')
    return
  }
  if (code === 'Escape') return openPanel('pause')
  if (code === 'KeyH') return openPanel('controls')
  if (code === 'KeyO') return openPanel('order')
  if (p.busy) return
  if (code === 'KeyC') return p.toggle()
  if (p.dock) return
  const task = work(s)
  if (!p.seated) {
    if (code !== 'KeyE') return
    if (!task) {
      p.board(s)
      return
    }
    if (!p.near(task, s)) return p.approach(task, s)
    if (groundAction(s)) {
      sound.tone(184, 0.18)
      sound.tone(77, 0.32)
      const next = work(s)
      if (next) p.approach(next, s)
      save()
    }
    return
  }
  switch (code) {
    case 'KeyG':
    case 'KeyE':
      if (!stopped(s)) return note('Stop and set the brake to climb down.')
      p.leave(s, task)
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
      if (!reverse(s)) note(!stopped(s) ? 'Stop and brake before reversing.' : 'Movement locked. Check the order.')
      else sound.tone(146)
      return
    case 'KeyF':
      return p.turn()
    case 'KeyB':
      sound.tone(392, 0.74, 0.33)
      sound.tone(311, 0.75, 0.32)
      return
    case 'KeyR':
      if (radio(s)) {
        sound.tone(774, 0.14)
        note(
          s.phase === 'approach' ? 'Track 2 clear. Press F to look back.' : 'Points J → W. Wait for the signal.',
        )
        save()
      } else note('Stop clear of the points before calling.')
      return
  }
}
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-key]')) {
  button.onclick = () => respond(button.dataset.key!)
}
action.onclick = () => respond(guide(s, p).key)
window.addEventListener('keydown', (e) => {
  if (
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    !/^(Key[WASDEGRCOHXFBM]|Arrow(Up|Down|Left|Right)|ShiftLeft|Space|Escape)$/.test(e.code)
  )
    return
  if (panel.open && !['KeyO', 'Escape', 'KeyH'].includes(e.code)) return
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
  if (document.hidden && !panel.open && s.phase !== 'request' && !p.dock) openPanel('pause')
})
window.addEventListener('pagehide', save)

const ray = new Raycaster(),
  mouse = new Vector2()
const tooltip = el('tooltip')
function picked(e: PointerEvent) {
  if (!p.seated || p.busy || p.outside || panel.open) return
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
  } else p.drag(e.clientX - grab.x, e.clientY - grab.y)
  grab.x = e.clientX
  grab.y = e.clientY
}
canvas.onpointerup = (e) => {
  if (grab?.id !== e.pointerId) return
  const { control, moved } = grab
  grab = undefined
  if (!moved && control && !panel.open) {
    respond(
      { Power: 'KeyW', Brake: 'Space', Reverser: 'KeyX', Radio: 'KeyR', Horn: 'KeyB', Order: 'KeyO' }[control],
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
  if (p.outside) p.zoom = clamp(p.zoom + e.deltaY * 0.0012, 0.51, 2.42)
}

const caption = action.querySelector('b')!,
  key = action.querySelector('kbd')!
const look = el('look').querySelector('button')!
function hud() {
  const { objective, key: code, hint, metres } = guide(s, p)
  const driving = p.seated && !p.busy
  fill(el('objective'), objective)
  el('distance').hidden = metres === undefined
  if (metres !== undefined) fill(el('distance'), metres.toFixed(metres < 10 ? 1 : 0) + ' m')
  el('drive').hidden = el('instruments').hidden = el('look').hidden = !driving
  el('groundhelp').hidden = p.seated || p.busy || p.dock || p.outside || !!work(s)
  el('notice').hidden = noticeTime <= 0 || p.busy || p.dock
  if (!driving || p.outside) tooltip.hidden = true
  if (driving) {
    fill(el('speed'), (Math.abs(s.v) * 3.6).toFixed(1))
    fill(el('limit'), 'Max ' + Number(speedLimit(s).toFixed(1)) + ' km/h')
    fill(el('direction'), s.dir === 1 ? 'REV' : 'FWD')
    el('power').style.width = s.power * 20 + '%'
    el('brake').style.width = Math.round(100 * s.pressure) + '%'
    el('leave').hidden = !stopped(s)
    fill(look, p.rear ? 'Look ahead' : 'Look back')
  }
  action.disabled = !code
  key.hidden = !code
  fill(caption, hint)
  fill(key, code.replace('Key', ''))
}

function frame(time: number) {
  const dt = clamp((time - lastTime) / 1000, 0, 0.16)
  lastTime = time
  if (!panel.open) {
    accumulated += dt
    const phase = s.phase,
      holds = s.holds
    while (accumulated >= STEP) {
      tick(s)
      accumulated -= STEP
    }
    if (phase !== s.phase) {
      if (s.phase === 'done') p.finish(s)
      if (s.phase === 'shove') {
        note('Route W set. Check the signal.')
        sound.tone(780, 0.18)
      }
      if (s.phase === 'spot') note('Road clear. Gate open.')
      save()
    }
    if (holds !== s.holds) note('Movement limit reached. Brake applied.')
    if (s.phase !== 'request' && !p.dock && s.elapsed - lastSave > 1) save()
    noticeTime -= dt
    sound.update(s, false)
    world.update(s)
    p.update(dt, s, keys)
    world.cabDoor(onBranch(s) ? 1 : -1, p.doorOpen)
    hud()
    world.renderer.render(world.scene, world.camera)
    loading.hidden = true
    el('hud').hidden = false
  }
  requestAnimationFrame(frame)
}
restore()
if (panel.open) {
  world.renderer.render(world.scene, world.camera)
  loading.hidden = true
  el('hud').hidden = false
  hud()
}
requestAnimationFrame(frame)
