import { passengerService } from './passenger'
import { electricPath, electricForward, electricVisible, serviceWait, passenger } from './service'
import { farCoupling } from './sim'
import * as T from 'three'
import { liquidDepot } from './depot'
import { flagman } from './flagman'
import { shed } from './shed'
import { desk } from './desk'
import { lighting, landscape } from './landscape'
import { railways } from './rails'
import { street } from './street'
import { grounds } from './world'
import { engine, boxcar, tanker, place, roll } from './stock'
import { grainElevator, grainHopper } from './grain'
import { timberYard, timberWagon, electricLoco } from './freight'
import {
  Sim,
  oilJob,
  grainJob,
  electricPickup,
  route,
  track,
  TANKER,
  WAGON,
  carRoute,
  tailRoute,
  freight,
  freightLinked,
  electricMove,
} from './sim'

export function build(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(41, 1, 0.092, 390)
  const marker = new T.Group()
  const arrow = new T.Group()
  const shape = new T.Shape(
    [
      [-0.124, 0.985],
      [0.124, 0.985],
      [0.124, 0.462],
      [0.365, 0.462],
      [0, 0],
      [-0.365, 0.462],
      [-0.124, 0.462],
    ].map(([x, y]) => new T.Vector2(x, y)),
  )
  const arrowBody = new T.ExtrudeGeometry(shape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 1,
  })
  const ink = new T.MeshBasicMaterial({ color: 0x132b32 })
  const gold = new T.MeshBasicMaterial({ color: 0xffca31 })
  const edge = new T.Mesh(arrowBody, ink)
  edge.scale.set(1.23, 1.11, 0.85)
  edge.position.y = -0.048
  arrow.add(edge, new T.Mesh(arrowBody, [gold, ink]))
  const ring = new T.Mesh(new T.RingGeometry(0.349, 0.392, 32), gold)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.028
  marker.add(arrow, ring)
  scene.add(marker)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  function waypoint(at?: T.Vector3) {
    marker.visible = !!at
    if (!at) return
    marker.position.set(at.x, 0, at.z)
    arrow.position.y = 0.474 + (reduced.matches ? 0 : 0.119 * Math.sin(performance.now() * 0.004))
    arrow.rotation.y = Math.atan2(camera.position.x - at.x, camera.position.z - at.z)
  }
  const light = lighting(scene, renderer)
  const loco = engine(),
    controls = desk(loco.m),
    car = boxcar()
  const tank = tanker()
  const hopper = grainHopper(),
    elevator = grainElevator(scene, hopper)
  scene.add(hopper.m)
  const flat = timberWagon(),
    electric = electricLoco()
  const timber = timberYard(scene, flat)
  scene.add(flat.m, electric.m)
  const worker = flagman(scene)
  place(tank.m, TANKER, 'three', 3.75)
  const tailHose = loco.hose.clone()
  tailHose.position.z = WAGON / 2
  car.m.add(tailHose)
  scene.add(loco.m, car.m, tank.m)
  landscape(scene)
  const depot = shed(scene),
    oil = liquidDepot(scene)
  const switches = railways(scene)
  const local = passengerService(scene)
  const dock = grounds(scene),
    traffic = street(scene)
  const resize = () => {
    const w = innerWidth,
      h = innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, Math.sqrt(2860000 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)
  let last = 0
  let lastJob: Sim['job'] | undefined
  function update(s: Sim) {
    const branch = route(s)
    place(loco.m, s.s, branch, 2.93)
    const active = grainJob(s) ? hopper : oilJob(s) ? tank : car
    const parked = oilJob(s) ? car : tank
    const path = carRoute(s)
    place(active.m, s.car, path, 3.75)
    hopper.m.visible = grainJob(s)
    car.m.visible = !grainJob(s)
    tank.m.visible = !freight(s) && !grainJob(s)
    flat.m.visible = freight(s)
    electric.m.visible = electricVisible(s)
    if (freight(s)) {
      place(flat.m, s.tail, tailRoute(s), 3.75)
      roll(flat, s.tail, tailRoute(s))
      flat.handwheels.forEach((w) => (w.rotation.x = s.tailBrake ? 0 : 7.78))
      flat.link.position.x = s.paired ? 0.14 : 0
    }
    if (electric.m.visible) {
      const path = electricPath(s)
      place(electric.m, s.electric, path, 4.04)
      roll(electric, s.electric, path)
      electric.lights(electricForward(s))
      electric.link.rotation.x = freightLinked(s) && !farCoupling(s) ? -Math.PI / 2 : 0
      electric.back.position.x = freightLinked(s) && farCoupling(s) ? 0.14 : 0
      flat.back.rotation.x = freightLinked(s) && farCoupling(s) ? -Math.PI / 2 : 0
    }
    timber(s)
    elevator(s)
    place(parked.m, TANKER, 'three', 3.75)
    roll(loco, s.s, branch)
    roll(active, s.car, path)
    roll(parked, TANKER, 'three')
    const dt = lastJob !== s.job || s.elapsed <= 0 || s.elapsed < last ? 1 : s.elapsed - last
    lastJob = s.job
    last = s.elapsed
    const step = (value: number, goal: number, rate: number) =>
      value + T.MathUtils.clamp(goal - value, -dt * rate, dt * rate)
    loco.link.rotation.x = step(loco.link.rotation.x, s.coupled ? -Math.PI / 2 : 0, 5)
    loco.hose.visible = s.coupled
    car.tail.rotation.x = step(car.tail.rotation.x, s.joined || s.paired ? -Math.PI / 2 : 0, 5)
    parked.link.position.x = s.joined ? 0.14 : 0
    tailHose.visible = s.joined || s.paired
    active.link.position.x = s.coupled || (freightLinked(s) && !farCoupling(s)) ? 0.14 : 0
    parked.handwheels.forEach((w) => (w.rotation.x = 0))
    active.handwheels.forEach((w) => (w.rotation.x = step(w.rotation.x, s.handbrake ? 0 : 7.78, 14)))
    car.door.position.z = -3.13 * s.door
    loco.lights(s.battery)
    controls.update(s)
    switches(s)
    depot(s)
    oil(s)
    dock(s)
    traffic(s)
    local(s)
    if (serviceWait(s)) {
      const local = passenger(s)!
      const p = track(local.z, local.path)
      light(p.x, p.z)
      return
    }
    const focus = electricMove(s)
      ? electric.m
      : electricPickup(s) && s.phase === 'done'
        ? loco.m
        : (s.phase === 'done' || s.phase === 'transfer') && s.job !== 'shed'
          ? active.m
          : loco.m
    light(focus.position.x, focus.position.z)
  }
  function cabDoor(side: number, amount: number, head: number) {
    loco.doors.forEach((door, i) => {
      const a = i === 0 ? -1 : 1
      const open = side === a ? amount : 0
      const low = T.MathUtils.smoothstep(head * a, 1.08, 1.35)
      loco.panes[i].position.y = 3.201 - low * 1.14
      door.position.set(-a * Math.min(1, open * 6) * 0.157, 0, -1.11 * open)
    })
  }
  return {
    scene,
    renderer,
    camera,
    loco: loco.m,
    car: car.m,
    hopper: hopper.m,
    tank: tank.m,
    flat: flat.m,
    electric: electric.m,
    worker,
    waypoint,
    controls,
    update,
    cabDoor,
  }
}
