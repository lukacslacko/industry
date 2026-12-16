import * as T from 'three'
import { desk, type Lever } from '../desk'
import { signaller } from '../flagman'
import { lighting } from '../landscape'
import { engine, boxcar, tanker } from '../stock'
import { timberWagon } from '../freight'
import { grainHopper } from '../grain'
import { worker } from '../worker'
import { stepAlong, stepX } from '../steps'
import { clamp } from '../track'
import { v, PI } from '../kit'
import { world, size, get, type Unit } from './layout'
import { scenery } from './scenery'
import type { Shift } from './shift'

export function buildYard(canvas: HTMLCanvasElement, g: Shift) {
  const s = g.s,
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(51, 1, 0.075, 410)
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const illuminate = lighting(scene, renderer)
  const decor = scenery(scene, g)
  const loco = engine(g.engine.id),
    controls = desk(loco.m)
  const driver = worker(loco.m, 0, 1.74, 3.17, false)
  const drawWorker = signaller(scene)
  const vehicles = new Map<string, T.Group>()
  const trackers = s.stock.map((u) => {
    const box = u.kind === 'box' ? boxcar(u.id) : null,
      hopper = u.kind === 'hopper' ? grainHopper(u.id) : null,
      flat = u.kind === 'flat' ? timberWagon(u.id) : null
    const obj = box ?? hopper ?? flat ?? (u.kind === 'diesel' ? loco : tanker(u.id))
    const m = obj.m
    vehicles.set(u.id, m)
    scene.add(m)
    return () => {
      const at = (offset: number) => world(g.map, g.net.offset(u, offset, s.points))
      const base = u.kind === 'diesel' ? 2.93 : 3.75,
        p = at(-base),
        q = at(base)
      m.position.set((p.x + q.x) / 2, 0, (p.z + q.z) / 2)
      const yaw = (m.rotation.y = Math.atan2(q.x - p.x, q.z - p.z))
      for (const { axle, offset } of obj.wheels) {
        const a = at(offset),
          dx = a.x - m.position.x,
          dz = a.z - m.position.z
        axle.position.set(dx * Math.cos(yaw) - dz * Math.sin(yaw), 0.46, dz * Math.cos(yaw) + dx * Math.sin(yaw))
        axle.rotation.set((g.train.includes(u.id) ? s.travel : 0) / 0.46, a.yaw - yaw, 0, 'YXZ')
      }
      const cut = g.cut(u.id)
      obj.link.rotation.x = cut.indexOf(u.id) > 0 ? -PI / 2 : 0
      if ('handwheels' in obj) for (const w of obj.handwheels) w.rotation.x = cut === g.train ? 7.78 : 0
      const service = s.service?.car === u.id ? s.service : null
      const motion = service ? Math.min(1, service.time, 6 - service.time) : 0
      if (box) {
        box.crates.visible = u.loaded
        const side = service ? get(g.map.sites, service.site).side : 0
        box.door.position.z = side === 1 ? -3.13 * motion : 0
        box.otherDoor.position.z = side === -1 ? -3.13 * motion : 0
      }
      if (hopper)
        for (const [i, l] of hopper.lids.entries()) l.position.z = (i === 0 ? 1 : -1) * (2.75 - 1.99 * motion)
      if (flat) {
        const sawn = s.history.some((a) => a.car === u.id && a.action === 'load')
        flat.logs.visible = u.loaded && !sawn
        flat.boards.visible = u.loaded && sawn
      }
    }
  })
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, Math.sqrt(2600000 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  })
  resize.observe(canvas)
  const local = (u: Unit, x: number, y: number, z: number) => {
    const body = vehicles.get(u.id)!
    return v(x, y, z).applyQuaternion(body.quaternion).add(body.position)
  }
  const target = () => {
    const a = s.command,
      train = g.train
    if (a.target === 'couple') return g.unit(s.dir > 0 ? train.at(-1)! : train[0])
    if (a.target === 'clear') return g.unit(s.dir > 0 ? train[0] : train.at(-1)!)
    return g.unit(a.car)
  }
  let style = 0,
    zoom = 30,
    pitch = 0.34,
    yaw = -2.33,
    look = PI,
    tilt = -0.21,
    lean = 0.69,
    eye = 0.69
  const pos = v(0, 0, 0)
  type Corner = { car: Unit; end: 1 | -1; side: 1 | -1 }
  let current: Corner | undefined,
    face = s.dir === 1 ? PI : 0,
    lift = 1
  const walk: T.Vector3[] = []
  // Sample alongside the track between footboards, including the reverse
  // curves. A change of side goes around the nearer free buffer.
  function route(from: Corner, to: Corner) {
    function alongside(a: Corner, b: Corner) {
      const start = a.end * stepAlong(size(a.car))
      const finish = b.end * stepAlong(size(b.car))
      const d = g.net.pathDistance(a.car, b.car, s.points) + finish - start
      if (Number.isFinite(d)) {
        const n = Math.ceil(Math.abs(d) / 3)
        for (let j = 0; j < n; j++) {
          const p = world(g.map, g.net.offset(a.car, start + (d * j) / n, s.points))
          walk.push(v(p.x + a.side * 2.39 * Math.cos(p.yaw), 0, p.z - a.side * 2.39 * Math.sin(p.yaw)))
        }
      }
      walk.push(local(b.car, b.side * 2.39, 0, finish))
    }
    if (from.side === to.side) {
      alongside(from, to)
      return
    }
    const candidates = ([1, -1] as const).map((end) => {
      const car = g.unit(end > 0 ? g.train.at(-1)! : g.train[0])
      const score =
        Math.abs(g.net.pathDistance(from.car, car, s.points)) +
        Math.abs(g.net.pathDistance(car, to.car, s.points)) +
        (g.limit(end).contact && g.limit(end).distance < 2 ? 10000 : 0)
      return { car, end, score }
    })
    const { car, end } = candidates.sort((a, b) => a.score - b.score)[0]
    alongside(from, { car, end, side: from.side })
    for (const side of [from.side, to.side]) walk.push(local(car, side * 2.39, 0, end * (size(car) / 2 + 1.3)))
    alongside({ car, end, side: to.side }, to)
  }
  const rider = (dt: number, flag: ReturnType<Shift['guidance']>['flag']) => {
    const u = target(),
      body = vehicles.get(u.id)!
    const end =
      u === g.engine
        ? s.command.target === 'clear'
          ? -s.dir
          : s.dir
        : g.train.indexOf(u.id) < g.train.indexOf(g.engine.id)
          ? -1
          : 1
    const z = end * stepAlong(size(u))
    const goal = local(u, s.side * stepX, 0, z)
    if (current?.car !== u || current.end !== end || current.side !== s.side) {
      const next: Corner = { car: u, side: s.side, end: end === 1 ? 1 : -1 }
      if (current) route(current, next)
      current = next
    }
    const dest = walk[0]
    let walking = false
    if (dest) {
      lift = Math.max(0, lift - dt * 3)
      const d = pos.distanceTo(dest)
      if (d < 0.07) walk.shift()
      else if (!lift) {
        walking = true
        pos.lerp(dest, Math.min(1, (dt * 3.6) / d))
      }
    } else {
      lift = Math.min(1, lift + dt * 3)
      if (lift === 1) pos.copy(goal)
      else pos.lerp(goal, Math.min(1, dt * 8))
    }
    const view = dest ? Math.atan2(pos.x - dest.x, pos.z - dest.z) : body.rotation.y
    const delta = (s.dir > 0 ? PI : 0) - face
    face += clamp(delta, -dt * 5.9, dt * 5.9)
    drawWorker({
      pos,
      side: s.side,
      end,
      visible: style !== 2,
      elapsed: s.elapsed,
      yaw: lift ? body.rotation.y : view,
      walking,
      climb: lift,
      facing: face,
      sign: lift === 1 ? flag : undefined,
      watch: true,
    })
    return u
  }
  function view(dt: number, flag: ReturnType<Shift['guidance']>['flag']) {
    for (const update of trackers) update()
    decor()
    driver.visible = style !== 1
    driver.rotation.y = s.dir === 1 ? -PI / 2 : PI / 2
    controls.update({ ...s, running: true, air: 1, starter: 0, battery: true, parked: false })
    loco.lights(true)
    loco.hose.visible = g.train.at(-1) !== g.engine.id
    const u = rider(dt, flag)
    let centre = loco.m.position
    if (style === 0 || style === 3) {
      if (style === 3) centre = vehicles.get(u.id)!.position
      else
        centre = local(
          g.engine,
          0,
          0,
          g.train.length > 1 ? (g.train.indexOf(g.engine.id) < g.train.length / 2 ? 5 : -5) : 0,
        )
      camera.position
        .set(
          Math.sin(yaw) * Math.cos(pitch) * zoom,
          Math.sin(pitch) * zoom,
          Math.cos(yaw) * Math.cos(pitch) * zoom,
        )
        .add(centre)
      camera.lookAt(centre.x, 1.48, centre.z)
    } else if (style === 1) {
      eye += (lean - eye) * (1 - Math.exp(-10 * dt))
      const out = clamp((Math.abs(eye) - 0.77) / 1.24, 0, 1)
      for (const [i, pane] of loco.panes.entries())
        pane.position.y = 3.201 - clamp((i ? 1 : -1) * eye - 0.9, 0, 1) * 1.15
      camera.position.copy(local(g.engine, eye, 3.49 - 0.29 * out, 3.087 + out * 0.29))
      camera.rotation.set(tilt, loco.m.rotation.y + look, 0, 'YXZ')
    } else {
      centre = pos
      camera.position.copy(pos).setY(1.69 + 0.573 * lift)
      camera.rotation.set(tilt, vehicles.get(u.id)!.rotation.y + look, 0, 'YXZ')
    }
    camera.fov = style === 1 || style === 2 ? 68 : 48
    camera.updateProjectionMatrix()
    illuminate(centre.x, centre.z)
    renderer.render(scene, camera)
  }
  let drag: { x: number; y: number; moved: boolean } | undefined
  let lever: ((l: Lever) => void) | undefined
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, moved: false }
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 3) return
    drag = { x: e.clientX, y: e.clientY, moved: true }
    if (style === 1 || style === 2) {
      look -= dx * 0.005
      tilt = clamp(tilt - dy * 0.005, -1.38, 1.2)
    } else {
      yaw -= dx * 0.006
      pitch = clamp(pitch + dy * 0.006, 0.095, 1.56)
    }
  }
  canvas.onpointerup = (e) => {
    if (style === 1 && drag && !drag.moved) {
      const ray = new T.Raycaster(),
        b = canvas.getBoundingClientRect()
      ray.setFromCamera(
        new T.Vector2(((e.clientX - b.left) * 2) / b.width - 1, 1 - ((e.clientY - b.top) * 2) / b.height),
        camera,
      )
      const hit = ray.intersectObjects(controls.targets, false)[0],
        key = hit && controls.keys.get(hit.object)
      if (key) lever?.(key)
    }
    drag = undefined
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom = clamp(zoom * Math.exp(e.deltaY * 0.0015), 5, 135)
  }
  return {
    view,
    setLever(fn: (l: Lever) => void) {
      lever = fn
    },
    camera(i: number) {
      style = i
      look = s.dir > 0 ? PI : 0
      tilt = -0.18
      if (i === 3) {
        zoom = 13
        pitch = 0.28
        yaw = s.side * 1.31
      }
      if (i === 0) {
        zoom = 30
        pitch = 0.34
        yaw = -2.33
      }
    },
    get mode() {
      return style
    },
    get walking() {
      return !!walk.length || lift < 1
    },
    window(dir: number) {
      if (style !== 1) return
      const side = dir * (Math.cos(look) < 0 ? -1 : 1)
      lean = dir === 0 || lean * side < -1 ? 0.69 : side * 2.02
    },
    flip() {
      look += PI
      tilt = -0.18
    },
    dispose() {
      resize.disconnect()
      scene.traverse((node) => {
        if (node instanceof T.InstancedMesh) node.dispose()
        if (node instanceof T.Mesh) {
          node.geometry.dispose()
          for (const mat of [node.material].flat()) {
            mat.map?.dispose()
            mat.dispose()
          }
        }
      })
      renderer.dispose()
    },
  }
}
