import * as T from 'three'
import { clamp } from '../track'
import { v } from '../kit'
import { Shift } from './shift'
import { geometry, type Box, type Layout, type Point, type Task } from './layout'
import { viewpoints } from './places'
import { Land } from './landform'
import { lotBox, type TownPiece } from './lots'
import { daylight } from '../sky'
import { scenery } from './scenery'
import { rollingStock, releaseScene } from './view'
import { btn, option } from './ui'
import { twoFingers } from './gesture'
import { farPlane } from './distance'

const maxRange = 640

// Build a fresh initial state. No shift is read, advanced or saved here.
export function previewYard(
  map: Layout,
  task: Task,
  focus: Point | Box,
  owner: string | undefined,
  part: string,
  selected: string,
  proposal: TownPiece[],
  actions: { edit: (id: string) => void; centre?: boolean } | { load: () => void },
) {
  const m = proposal.length ? { ...map, town: [...(map.town ?? []), ...proposal] } : map
  // Invalid curve drafts can have meaningless lengths. Do not construct a
  // rail mesh until its endpoints describe a possible route.
  for (const c of m.curves ?? []) {
    const path = geometry(m, c)
    if (path.reason) throw Error(c.id + ' · ' + path.reason)
  }
  const g = new Shift(m, task)
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(42, 1, 0.12, farPlane)
  const land = new Land(m)
  const decor = scenery(scene, g, land)
  const stock = rollingStock(scene, g)
  for (const update of stock.trackers) update(0)
  stock.diesel?.lights(true)
  const targets = viewpoints(m, task, focus, owner, part, selected, proposal, 'edit' in actions && actions.centre)

  const panel = document.createElement('dialog')
  const touch = matchMedia('(pointer: coarse)').matches
  panel.className = 'yardPreview'
  panel.setAttribute('aria-label', '3D preview')
  panel.innerHTML =
    '<header>' +
    btn('back', '‹ Plan') +
    ('load' in actions ? btn('use', 'Open in editor', 'gold') : '') +
    '<select aria-label="View location">' +
    targets.map((a, i) => option(String(i), a.name, '0')).join('') +
    '</select>' +
    '<span class="stretch"></span>' +
    btn('reset', 'Reset view') +
    btn('hide', 'Hide controls', '', 'Hide or show controls (H)') +
    '</header><canvas aria-label="Drag to orbit, Shift-drag to pan and scroll to zoom"></canvas>' +
    '<footer>' +
    (touch
      ? 'Drag to orbit · Use two fingers to pan and zoom'
      : 'Drag to orbit · Shift-drag to pan · Scroll to zoom') +
    ('edit' in actions && map.town?.length ? ' · ' + (touch ? 'Tap' : 'Click') + ' a town piece to edit' : '') +
    (touch ? '' : ' · Esc to return') +
    '</footer>'
  const canvas = panel.querySelector('canvas')!
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const light = daylight(scene, renderer, true)
  const target = v(0, 0, 0)
  const centre = v(0, 0, 0)
  // An aerial view needs the same contrast at its focal point as a
  // ground-level view. Move the start of the haze out with the lens.
  const fog = new T.Fog(scene.fog!.color, 0, 1100)
  scene.fog = fog
  let yaw = 0,
    pitch = 0,
    zoom = 0,
    eye = 0,
    frame = 0
  function render() {
    frame = 0
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    const high = T.MathUtils.smoothstep(zoom, 205, maxRange)
    const level = Math.max(0, land.height(target.z, -target.x))
    const slope = T.MathUtils.smoothstep(pitch, 0.18, 0.57)
    target.y = eye + level * (1 - 0.68 * high * slope)
    camera.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(zoom)
      .add(target)
    camera.position.y = Math.max(camera.position.y, land.height(camera.position.z, -camera.position.x) + 1.4)
    camera.lookAt(target)
    // At altitude the terrain under the eye is outside the viewport.
    // Keep detail and shadows on the part of the valley being inspected.
    fog.near = 469 * high
    fog.far = 1100 + 240 * high
    decor(centre.copy(camera.position).lerp(target, 0.82 * high))
    light(target.x, target.z, zoom * 0.97, level)
    renderer.render(scene, camera)
  }
  const invalidate = () => {
    if (!frame) frame = requestAnimationFrame(render)
  }
  const framing = () => clamp(Math.sqrt((1.22 * canvas.clientHeight) / canvas.clientWidth), 1, 1.8)
  let aspectScale = 1
  const jump = () => {
    const p = targets[Number(panel.querySelector('select')!.value)].view
    yaw = p.yaw ?? -2.32
    pitch = p.pitch ?? 0.264
    aspectScale = framing()
    zoom = Math.min(maxRange, (p.distance ?? 64) * aspectScale)
    eye = p.height ?? 1.7
    target.set(-p.y, eye, p.x)
    invalidate()
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    const scale = framing()
    zoom = clamp((zoom * scale) / aspectScale, 5, maxRange)
    aspectScale = scale
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3300000 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    invalidate()
  })
  const pan = (x: number, y: number) => {
    const scale = (zoom * 0.79) / canvas.clientHeight
    target.x += (-x * Math.cos(yaw) - y * Math.sin(yaw)) * scale
    target.z += (x * Math.sin(yaw) - y * Math.cos(yaw)) * scale
  }
  let drag: { x: number; y: number; pan: boolean; distance: number } | undefined
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, y: e.clientY, pan: e.shiftKey || e.button !== 0, distance: 0 }
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    drag.distance += Math.hypot(dx, dy)
    if (drag.pan) pan(dx, dy)
    else {
      yaw -= dx * 0.006
      pitch = clamp(pitch + dy * 0.004, 0.025, 1.53)
    }
    drag.x = e.clientX
    drag.y = e.clientY
    invalidate()
  }
  canvas.onpointercancel = () => {
    drag = undefined
  }
  twoFingers(
    canvas,
    () => {
      drag = undefined
    },
    (a, b) => {
      pan(b.clientX - a.clientX, b.clientY - a.clientY)
      zoom = clamp((zoom * a.span) / b.span, 5, maxRange)
      invalidate()
    },
  )
  canvas.onpointerup = (e) => {
    const click = drag && drag.distance < 5 && !drag.pan
    drag = undefined
    if (click && e.pointerType === 'touch' && panel.classList.contains('clean')) {
      toggle()
      return
    }
    if (!click || !('edit' in actions)) return
    const rect = canvas.getBoundingClientRect()
    const ray = new T.Raycaster()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        1 - ((e.clientY - rect.top) * 2) / rect.height,
      ),
      camera,
    )
    const hit = ray.intersectObjects(scene.children.filter((o) => o.userData.parcels))[0]
    if (!hit) return
    let root: T.Object3D = hit.object
    while (!root.userData.parcels && root.parent) root = root.parent
    const piece = (root.userData.parcels as TownPiece[]).find((p) => {
      const b = lotBox(p)
      return Math.abs(hit.point.z - b.x) <= b.w / 2 + 0.1 && Math.abs(hit.point.x + b.y) <= b.h / 2 + 0.1
    })
    if (piece && (map.town?.includes(piece) || g.offices.some((o) => o.lot === piece))) {
      panel.close()
      actions.edit(piece.id)
    }
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom = clamp(zoom * Math.exp(e.deltaY * 0.0017), 5, maxRange)
    invalidate()
  }
  const toggle = () => {
    panel.classList.toggle('clean')
    canvas.tabIndex = -1
    canvas.focus({ preventScroll: true })
  }
  panel.querySelector('select')!.onchange = jump
  panel.onclick = (e) => {
    const action = (e.target as HTMLElement).dataset.act
    if (action === 'back') panel.close()
    if (action === 'use' && 'load' in actions) {
      panel.close()
      actions.load()
    }
    if (action === 'reset') jump()
    if (action === 'hide') toggle()
  }
  panel.onkeydown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    e.stopPropagation()
    if (e.code === 'KeyH' && !e.repeat) toggle()
    if (e.code === 'KeyV' && !e.repeat) panel.close()
    if ((e.target as HTMLElement).tagName === 'SELECT') return
    if (e.code.startsWith('Arrow')) {
      e.preventDefault()
      pan(
        e.code === 'ArrowRight' ? -62 : e.code === 'ArrowLeft' ? 62 : 0,
        e.code === 'ArrowDown' ? -62 : e.code === 'ArrowUp' ? 62 : 0,
      )
      invalidate()
    }
  }
  panel.onclose = () => {
    resize.disconnect()
    cancelAnimationFrame(frame)
    releaseScene(scene, renderer)
    renderer.forceContextLoss()
    panel.remove()
  }
  document.body.append(panel)
  panel.showModal()
  resize.observe(canvas)
  jump()
}
