import * as T from 'three'
import { tailboard } from '../tailboard'
import { Sound, type WorkSound } from '../audio'
import { desk, type Lever } from '../desk'
import { signaller } from '../flagman'
import { daylight } from '../sky'
import { engine, boxcar, tanker, fitHandbrake, pressBuffers, type Handwheel } from '../stock'
import { passengerUnit } from '../passenger'
import { flatCargo } from './cable'
import { electricLoco, timberWagon } from '../freight'
import { grainHopper } from '../grain'
import { hatchOffset } from '../sim'
import { worker } from '../worker'
import { stepAlong, stepX, dieselBrakeZ } from '../steps'
import { clamp } from '../track'
import { child, v, PI, iron, ivory, black } from '../kit'
import { world, size, get, powered, type Unit } from './layout'
import { pickBuilding } from './buildings'
import { trainAngle } from './places'
import { scenery } from './scenery'
import { Land } from './landform'
import { farPlane } from './distance'
import { makeWaypoint } from '../waypoint'
import { bodyPose, assignment, driverWindow, type Ground } from './ground'
import { beside, groundGesture, windowZ, windowX } from '../sight'
import { transferTime, type Shift } from './shift'
const up = v(0, 1, 0)

export function buildYard(canvas: HTMLCanvasElement, g: Shift, ground: Ground) {
  const s = g.s,
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(51, 1, 0.075, farPlane)
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const illuminate = daylight(scene, renderer, true)
  const land = new Land(g.map)
  const elevation = (w: { x: number; z: number }) => Math.max(0, land.height(w.z, -w.x) + 0.18)
  const decor = scenery(scene, g, land)
  ground.masts = land.masts
  const { diesel, electric, localTrain, parking, trackers, vehicles } = rollingStock(scene, g)
  const loco = diesel ?? electric ?? { m: localTrain!.unit }
  const cab = diesel?.m ?? child(scene)
  const controls = desk(cab, g.solo)
  if (g.solo) {
    // Put the working desk behind the leading windscreen at either end.
    cab.box(iron, 0, 1.81, 2.65, 3, 0.18, 2.95)
    cab.box(0x244962, 0, 2.25, 1.27, 3, 1.05, 0.15)
    cab.box(ivory, 0, 4.14, 2.66, 3, 0.17, 2.95)
    cab.box(iron, 0, 3.38, 1.27, 0.065, 1.42, 0.09)
    cab.box(black, 0, 3.97, 1.27, 3, 0.1, 0.11)
    cab.box(0x33536a, 0, 2.94, 4.06, 3, 2.24, 0.15)
    for (const d of [-1, 1]) {
      cab.box(0x33536a, d * 1.45, 2.28, 2.61, 0.14, 1.11, 2.82)
      cab.box(ivory, d * 1.41, 3.42, 1.28, 0.173, 1.29, 0.21)
      cab.box(black, d * 1.416, 3.42, 1.62, 0.085, 1.29, 0.12)
      cab.box(iron, d * 1.42, 3.42, 3.93, 0.137, 1.29, 0.24)
      cab.line(black, v(d * 0.98, 2.78, 1.149), v(d * 1.19, 3.35, 1.149), 0.024)
      cab.box(black, d * 1.22, 3.32, 1.149, 0.028, 0.79, 0.029)
    }
    cab.finish(false)
  }
  const driver = child(cab)
  const figure = worker(driver, 0, -0.84, 0, false)
  const drawWorker = signaller(scene),
    drawDriver = signaller(scene, false)
  const waypoint = makeWaypoint(scene, camera)
  const sound = new Sound(scene, loco.m)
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
  let style = 0,
    watching = false,
    flagZoom = 1,
    zoom = 30,
    pitch = 0.34,
    yaw = g.solo ? 1.09 : -2.33,
    lastDir = s.dir,
    lean = 0.69,
    eye = 0.69,
    driverLean = ground.driver ? 0 : driverWindow(g)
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
    const { id, end } = assignment(g)
    const u = g.unit(id),
      body = vehicles.get(id)!
    const w = s.crew.flagman
    const sign = ground.driver ? flag : s.crew.signal
    if (w) {
      walk.length = 0
      current = undefined
      lift = 0
      pos.set(w.x, elevation(w), w.z)
      const gesture = groundGesture(w, loco.m.position, driverWindow(g), loco.m.rotation.y)
      drawWorker({
        pos,
        side: sign ? gesture.side : s.side,
        end,
        visible: watching || style !== 2,
        elapsed: s.elapsed,
        yaw: sign ? gesture.yaw : w.yaw,
        sign,
        walking: !ground.driver && ground.moving,
        climb: 0,
        facing: 0,
      })
      return u
    }
    const z = end * stepAlong(size(u))
    const goal = local(u, s.side * stepX, 0, z)
    if (current?.car !== u || current.end !== end || current.side !== s.side) {
      const next: Corner = { car: u, side: s.side, end: end === 1 ? 1 : -1 }
      if (current) route(current, next)
      else if (lift === 0) pos.copy(local(u, s.side * 2.39, 0, z))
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
      visible: watching || style !== 2,
      elapsed: s.elapsed,
      yaw: lift ? body.rotation.y : view,
      walking,
      climb: lift,
      facing: face,
      sign: lift === 1 ? sign : undefined,
      watch: true,
    })
    return u
  }
  const externalOffset = () =>
    g.train.length === 1 ? 0 : (g.train.indexOf(g.engine.id) < g.train.length / 2 ? 1 : -1) * (g.solo ? 10 : 5)
  function view(dt: number, flag: ReturnType<Shift['guidance']>['flag'], aim?: import('./ground').Choice) {
    for (const update of trackers) update(dt)
    const w = ground.walker,
      look = ground.look,
      d = s.crew.driver
    driver.visible = (watching || style !== 1) && !d
    drawDriver({
      pos: d ? v(d.x, elevation(d), d.z) : pos,
      side: -1,
      end: 1,
      visible: !!d && (watching || style !== 1),
      elapsed: s.elapsed,
      yaw: d?.yaw ?? 0,
      walking: ground.driver && ground.moving,
      climb: 0,
      facing: 0,
    })
    const targetLean = ground.driver ? Math.sign(lean) * +(Math.abs(lean) > 1) : driverWindow(g)
    driverLean += clamp(targetLean - driverLean, -dt * 3.5, dt * 3.5)
    driver.position.set(driverLean * (windowX - 0.56), 2.62, windowZ)
    driver.rotation.z = -driverLean * 0.884
    if (g.solo) {
      for (const set of parking) set(s.handbrakes.includes(g.engine.id), dt)
      if (lastDir !== s.dir) {
        lastDir = s.dir
        if (!w) look.yaw = s.dir === 1 ? PI : 0
      }
      const lead = bodyPose(g, g.engine, localTrain ? s.dir * 8.8 : 0)
      cab.rotation.y = lead.yaw + (s.dir === 1 ? PI : 0)
      cab.position
        .set(0, -0.57, -((localTrain ? 8.8 : 7.3) + 1.28))
        .applyAxisAngle(up, cab.rotation.y)
        .add(v(lead.x, 0, lead.z))
      cab.visible = style === 1 && !w
      loco.m.visible = !cab.visible
      electric?.lights(
        s.dir === 1,
        (s.dir === 1 ? g.train.at(-1) : g.train[0]) === g.engine.id,
        g.tail.car === g.engine.id,
      )
    }
    for (const [i, pane] of (diesel?.panes ?? []).entries())
      pane.position.y = 3.201 - clamp((i ? 1 : -1) * driverLean * 1.8, 0, 1) * 1.15
    controls.update({
      ...s,
      running: true,
      air: 1,
      starter: 0,
      battery: true,
      parked: s.handbrakes.includes(g.engine.id),
    })
    diesel?.lights(true)
    if (diesel) diesel.hose.visible = g.train.at(-1) !== g.engine.id
    const u = g.solo
      ? g.train.length > 1
        ? g.unit(g.train.find((id) => id !== g.engine.id)!)
        : g.engine
      : rider(dt, flag)
    const toFlag = pos.clone().sub(loco.m.position).applyAxisAngle(up, -loco.m.rotation.y)
    figure.rotation.y = (ground.driver ? s.dir > 0 : toFlag.z > windowZ) ? -PI / 2 : PI / 2
    let centre = loco.m.position
    if (watching) {
      // Sight along the outside of the wagon so intervening cars on a curve
      // cannot hide the flag. Follow the person even while changing steps.
      const { end } = assignment(g)
      const angle = s.crew.flagman?.yaw ?? vehicles.get(u.id)!.rotation.y
      const side = s.crew.flagman ? 0 : s.side
      const along = s.crew.flagman ? 1 : -end
      centre = pos
      const offset = v(side * 0.82, 1.04, along * 4.95).applyAxisAngle(up, angle)
      const target = pos.clone().setY((s.crew.flagman ? pos.y : 0) + 1.04 + lift * 0.89)
      camera.position.copy(target).add(offset)
      camera.lookAt(target)
    } else if (style === 0 || style === 3) {
      if (style === 0 && w) centre = v(w.x, elevation(w), w.z)
      else if (style === 3) centre = vehicles.get(u.id)!.position
      else centre = local(g.engine, 0, 0, externalOffset())
      camera.position
        .set(
          Math.sin(yaw) * Math.cos(pitch) * zoom,
          Math.sin(pitch) * zoom,
          Math.cos(yaw) * Math.cos(pitch) * zoom,
        )
        .add(centre)
      camera.position.y = Math.max(camera.position.y, elevation(camera.position) + 1.1)
      camera.lookAt(centre.x, centre.y + 1.48, centre.z)
    } else if (w) {
      centre = camera.position.set(w.x, elevation(w) + 1.69, w.z)
      camera.rotation.set(w.pitch, w.yaw, 0, 'YXZ')
    } else if (style === 1) {
      eye += (lean - eye) * (1 - Math.exp(-10 * dt))
      const out = clamp((Math.abs(eye) - 0.77) / 1.24, 0, 1)
      camera.position
        .set(g.solo ? -eye * s.dir : eye, 3.49 - 0.29 * out, 3.087 + out * 0.29)
        .applyQuaternion(cab.quaternion)
        .add(cab.position)
      camera.rotation.set(
        look.pitch,
        g.solo ? cab.rotation.y + look.yaw - (s.dir === 1 ? PI : 0) : loco.m.rotation.y + look.yaw,
        0,
        'YXZ',
      )
    } else {
      centre = pos
      camera.position.copy(pos).setY(1.69 + 0.573 * lift)
      camera.rotation.set(look.pitch, vehicles.get(u.id)!.rotation.y + look.yaw, 0, 'YXZ')
    }
    camera.fov = watching ? (38 * flagZoom) / clamp(camera.aspect, 0.65, 1) : style === 1 || style === 2 ? 68 : 48
    camera.updateProjectionMatrix()
    // Avoid pointing back to a moving step while sighting the load.
    const spotting =
      aim?.kind === 'step' && !ground.driver && (s.v || s.power || s.service || g.transfers().length)
    waypoint(
      !watching && !spotting && aim && aim.distance > 2.1 ? v(aim.x, 0, aim.z) : undefined,
      aim?.kind === 'gate' ? 2.04 : aim?.kind === 'road' || aim?.kind === 'point' ? 1.62 : 1.32,
    )
    decor(camera.position)
    const riding = watching ? !s.crew.flagman : !w || style === 3
    illuminate(centre.x, centre.z, camera.position.distanceTo(centre) * 0.88, elevation(centre), riding)
    renderer.render(scene, camera)
    const head = w
      ? v(w.x, 1.69, w.z)
      : ground.driver
        ? g.solo
          ? v(-eye * s.dir, 3.49, 3.087)
              .applyQuaternion(cab.quaternion)
              .add(cab.position)
          : local(g.engine, eye, 3.49, 3.087)
        : pos.clone().setY(1.69 + 0.573 * lift)
    const ear = {
      x: head.x,
      y: head.y,
      z: head.z,
      yaw: w?.yaw ?? vehicles.get(ground.driver ? g.engine.id : u.id)!.rotation.y + look.yaw,
      cab: !w && ground.driver ? 1 - clamp((Math.abs(eye) - 1.08) / 0.4, 0, 1) : 0,
    }
    const work: WorkSound[] = []
    if (s.service) {
      const site = get(g.map.sites, s.service.site),
        kind = site.kind
      const t = s.service.time
      if (kind !== 'platform' && (kind !== 'grain' || Math.min(t, transferTime - t) >= 1.5)) {
        const p = world(g.map, site)
        work.push({
          kind: kind === 'cable' ? (g.unit(s.service.car).kind === 'hopper' ? 'grain' : 'timber') : kind,
          at: { ...beside(p, kind === 'grain' ? 0 : -site.side * 3.1, 0), y: kind === 'grain' ? 4.24 : 2 },
          speed: kind === 'timber' || kind === 'warehouse' ? 0.92 + 0.16 * Math.sin(2 * t) : 1,
        })
      }
    }
    sound.update(
      { electricDrive: g.solo, running: true, starter: 0, power: s.power, v: s.v, pressure: s.pressure, buffer: s.buffer },
      ear,
      work,
    )
  }
  let drag: { x: number; y: number; moved: boolean } | undefined
  let lastScroll = -Infinity
  let lever: ((l: Lever) => void) | undefined
  let visit: ((station: string) => void) | undefined
  function steer(horizontal: number, vertical: number) {
    if (watching || (!horizontal && !vertical)) return
    if (style === 1 || style === 2) ground.steer(horizontal, vertical)
    else {
      yaw += horizontal
      pitch = clamp(pitch - vertical, 0.095, 1.56)
      if (style === 0 && ground.walker) ground.walker.yaw = yaw
    }
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, moved: false }
  }
  canvas.onpointermove = (e) => {
    if (!drag || watching) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 3) return
    drag = { x: e.clientX, y: e.clientY, moved: true }
    const scale = style === 1 || style === 2 ? 0.005 : 0.006
    steer(-dx * scale, -dy * scale)
  }
  canvas.onpointerup = (e) => {
    const cabClick = style === 1 && !ground.walker
    if (!watching && (cabClick || style === 0 || style === 3) && drag && !drag.moved && e.button === 0) {
      const ray = new T.Raycaster(),
        b = canvas.getBoundingClientRect()
      ray.setFromCamera(
        new T.Vector2(((e.clientX - b.left) * 2) / b.width - 1, 1 - ((e.clientY - b.top) * 2) / b.height),
        camera,
      )
      if (cabClick) {
        const hit = ray.intersectObjects(controls.targets, false)[0],
          key = hit && controls.keys.get(hit.object)
        if (key) lever?.(key)
      } else {
        const hit = pickBuilding(scene, ray)
        const office = hit && g.offices.find((o) => o.lot === hit.lot)
        if (hit && office) {
          ray.far = hit.distance
          if (!ray.intersectObjects([...vehicles.values()]).length) visit?.(office.station.id)
        }
      }
    }
    drag = undefined
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    if (watching) {
      flagZoom = clamp(flagZoom * Math.exp(e.deltaY * 0.0015), 0.61, 1.92)
      return
    }
    if (style === 1 || style === 2) {
      // A single trackpad swipe produces a burst of inertial wheel events.
      if (ground.walker && e.deltaY) {
        if (e.timeStamp - lastScroll > 110) ground.cycleFitting(Math.sign(e.deltaY))
        lastScroll = e.timeStamp
      }
      return
    }
    zoom = clamp(zoom * Math.exp(e.deltaY * 0.0015), 5, 135)
  }
  return {
    view,
    steer,
    sound,
    setStation(fn: (id: string) => void) {
      visit = fn
    },
    setLever(fn: (l: Lever) => void) {
      lever = fn
    },
    camera(i: number) {
      if (g.solo && i === 2) return
      watching = false
      if (i === 1 || i === 2) ground.select(i === 1 ? 'driver' : 'flagman')
      style = i
      if (i === 3) {
        zoom = 13
        pitch = 0.28
        yaw = s.side * 1.31
      }
      if (i === 0) {
        zoom = ground.walker ? 8 : localTrain ? 33 : 30
        pitch = 0.31
        yaw = g.solo ? 1.09 : -2.33
        if (!ground.walker) {
          const p = bodyPose(g, g.engine)
          const offset = externalOffset()
          const target = { x: p.z + Math.cos(p.yaw) * offset, y: -p.x - Math.sin(p.yaw) * offset }
          if (localTrain || g.train.length > 1)
            zoom *= clamp((1.42 * canvas.clientHeight) / Math.max(1, canvas.clientWidth), 1, 1.8)
          const clear = trainAngle(
            g.map,
            g.offices.filter((o) => !o.placed).map((o) => o.lot),
            target,
            p.yaw,
            zoom,
            Math.max(12, Math.abs(offset) + size(g.engine) / 2),
            yaw,
          )
          pitch = clear.pitch
          yaw = clear.yaw
        }
      }
    },
    get mode() {
      return style
    },
    get watching() {
      return watching
    },
    watchFlag() {
      if (g.solo) return false
      watching = !watching
      flagZoom = 1
      return watching
    },
    dismount() {
      // During an automated change of step, take over at the current
      // position, even if the assigned wagon is several cars away.
      const onRoute = walk.length ? (lift && pos.distanceTo(walk[0]) < 1.5 ? walk[0] : pos) : undefined
      const result = ground.dismount(Math.abs(lean) > 1 && lean > 0 ? 1 : -1, onRoute)
      if (style === 0 && !watching && ground.walker) ground.walker.yaw = yaw
      return result
    },
    get walking() {
      return !s.crew.flagman && (!!walk.length || lift < 1)
    },
    window(dir: number) {
      if (style !== 1) return
      const side = dir * (Math.cos(ground.look.yaw) < 0 ? -1 : 1)
      lean = dir === 0 || lean * side < -1 ? 0.69 : side * 2.02
      s.crew.window = Math.abs(lean) > 1 ? (lean > 0 ? 1 : -1) : undefined
    },
    flip() {
      if (ground.walker) return ground.steer(PI, 0)
      ground.look.yaw += PI
      ground.look.pitch = -0.18
    },
    dispose() {
      resize.disconnect()
      releaseScene(scene, renderer)
    },
  }
}

// The editor uses the same vehicles, cargo and axle placement as a live
// shift. A draft can have wagons but no active locomotive yet.
export function rollingStock(scene: T.Scene, g: Shift) {
  const s = g.s,
    active = s.stock.find((u) => u.id === s.activeEngine)
  const diesel = active?.kind === 'diesel' ? engine(active.id) : undefined
  const electric = active?.kind === 'electric' ? electricLoco() : undefined
  const localTrain = active?.kind === 'passenger' ? passengerUnit(scene, active.id) : undefined
  const parking: Handwheel[] = []
  if (electric) {
    for (const side of [-1, 1]) fitHandbrake(electric.m, side, parking, dieselBrakeZ)
    electric.m.finish()
  }
  const vehicles = new Map<string, T.Group>()
  function stroke(u: Unit) {
    if (!s.buffer) return 0
    if (s.buffer.other === u.id) return s.buffer.otherEnd * Math.abs(s.buffer.offset)
    return u.id === (s.dir === 1 ? g.train.at(-1) : g.train[0]) ? s.buffer.offset : 0
  }
  function markers(u: Unit, parents: T.Group[], half: number) {
    const boards = [-1, 1].map((d, i) => tailboard(parents[i] ?? parents[0], half, d))
    return () => {
      for (const [i, b] of boards.entries())
        b.visible = s.boards.some((a) => a.car === u.id && a.end === (i ? 1 : -1))
    }
  }
  const trackers = s.stock.map((u) => {
    const box = u.kind === 'box' ? boxcar(u.id) : null,
      hopper = u.kind === 'hopper' ? grainHopper(u.id) : null,
      flat = u.kind === 'flat' ? timberWagon(u.id) : null
    if (u.kind === 'passenger') {
      const train = u === active ? localTrain! : passengerUnit(scene, u.id)
      const { unit, cars, doors, steps, bogies } = train
      vehicles.set(u.id, unit)
      const board = markers(u, cars, 8.8)
      return () => {
        board()
        const centre = bodyPose(g, u)
        unit.position.set(centre.x, 0, centre.z)
        unit.rotation.y = centre.yaw
        for (const [i, car] of cars.entries()) {
          pressBuffers(car, stroke(u))
          const offset = i === 0 ? -8.8 : 8.8
          const p = bodyPose(g, u, offset)
          car.position.set(p.x - centre.x, 0, p.z - centre.z).applyAxisAngle(up, -centre.yaw)
          car.rotation.y = p.yaw - centre.yaw
          for (const [j, z] of [-7, -5, 5, 7].entries()) {
            const wheel = bogies[4 * i + j]
            const at = world(g.map, g.net.offset(u, offset + z, s.points))
            wheel.position.set(at.x - p.x, 0.442, at.z - p.z).applyAxisAngle(up, -p.yaw)
            wheel.rotation.set(u === active ? s.travel / 0.442 : 0, at.yaw - p.yaw, 0, 'YXZ')
          }
        }
        for (const lamp of train.lamps) lamp.light.visible = u === active && lamp.end === s.dir
        const call = s.service?.car === u.id ? s.service : undefined
        const platform = call ? (u.reversed ? 1 : -1) * get(g.map.sites, call.site).side : 0
        const open = call ? clamp(Math.min(call.time, transferTime - call.time) * 1.4, 0, 1) : 0
        for (const { door, side, dir, z } of doors)
          door.position.z = z + dir * (0.385 + (side === platform ? 0.699 * open : 0))
        for (const { tread, side } of steps) {
          tread.visible = side === platform && open > 0
          tread.scale.x = open
        }
      }
    }
    const cargo = flat ? flatCargo(flat.m, g, u) : undefined
    const spare =
      u === active
        ? undefined
        : u.kind === 'electric'
          ? electricLoco()
          : u.kind === 'diesel'
            ? engine(u.id)
            : undefined
    const wheels: Handwheel[] = []
    if (spare) {
      if (u.kind === 'electric') {
        for (const side of [-1, 1]) fitHandbrake(spare.m, side, wheels, dieselBrakeZ)
        spare.m.finish()
      }
      if ('back' in spare && u.kind === 'electric') spare.lights(false, false, false)
      else spare.lights(false)
    }
    const obj = box ?? hopper ?? flat ?? spare ?? (u === active ? (diesel ?? electric!) : tanker(u.id))
    const m = obj.m
    vehicles.set(u.id, m)
    scene.add(m)
    // Lift only one screw per joint, from the negative-Z end towards the
    // preceding vehicle. The diesel's usual link is on its opposite end.
    const board = markers(u, [m], size(u) / 2)
    const link = powered(u) ? m.getObjectByName('Hood coupling')! : obj.link
    let first = true
    return (dt: number) => {
      pressBuffers(m, stroke(u))
      const at = (offset: number) => world(g.map, g.net.offset(u, offset, s.points))
      const { x, z, yaw } = bodyPose(g, u)
      m.position.set(x, 0, z)
      m.rotation.y = yaw
      for (const { axle, offset } of obj.wheels) {
        const a = at(offset),
          dx = a.x - m.position.x,
          dz = a.z - m.position.z
        axle.position.set(dx * Math.cos(yaw) - dz * Math.sin(yaw), 0.46, dz * Math.cos(yaw) + dx * Math.sin(yaw))
        axle.rotation.set((active && g.train.includes(u.id) ? s.travel : 0) / 0.46, a.yaw - yaw, 0, 'YXZ')
      }
      const cut = g.cut(u.id)
      const turn = (part: T.Object3D, goal: number, rate: number) => {
        const x = part.rotation.x
        part.rotation.x = first ? goal : x + clamp(goal - x, -dt * rate, dt * rate)
      }
      board()
      for (const set of wheels) set(s.handbrakes.includes(u.id), first ? 1 : dt)
      turn(link, cut.indexOf(u.id) > 0 ? PI / 2 : 0, 5)
      if ('handwheels' in obj) for (const set of obj.handwheels) set(s.handbrakes.includes(u.id), first ? 1 : dt)
      first = false
      const service = s.service?.car === u.id ? s.service : null
      const motion = service ? Math.min(1, service.time, transferTime - service.time) : 0
      if (box) {
        box.crates.visible = u.loaded
        const side = service ? (u.reversed ? -1 : 1) * get(g.map.sites, service.site).side : 0
        box.door.position.z = side === 1 ? -3.13 * motion : 0
        box.otherDoor.position.z = side === -1 ? -3.13 * motion : 0
      }
      if (hopper)
        for (const [i, l] of hopper.lids.entries()) {
          const z = hatchOffset(i)
          const open = service?.hatch === undefined || service.hatch === i
          l.position.z = z - (open ? Math.sign(z) * 2.011 * motion : 0)
          hopper.showFill(i, g.fillLevel(u, i))
        }
      if (flat) {
        const sawn = s.history.some((a) => a.car === u.id && a.action === 'load')
        cargo!()
        flat.logs.visible = u.loaded && !u.cargo && !sawn
        flat.boards.visible = u.loaded && !u.cargo && sawn
      }
    }
  })
  return { diesel, electric, localTrain, parking, trackers, vehicles }
}

export function releaseScene(scene: T.Scene, renderer: T.WebGLRenderer) {
  scene.traverse((node) => {
    if (node instanceof T.DirectionalLight) node.shadow.dispose()
    if (node instanceof T.InstancedMesh) node.dispose()
    if (node instanceof T.Mesh) {
      node.geometry.dispose()
      for (const mat of [node.material].flat()) {
        mat.map?.dispose()
        if (mat instanceof T.ShaderMaterial)
          for (const cell of Object.values(mat.uniforms)) if (cell.value instanceof T.Texture) cell.value.dispose()
        mat.dispose()
      }
    }
  })
  renderer.dispose()
}
