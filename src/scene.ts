import { makeWaypoint } from './waypoint'
import { tailboard } from './tailboard'
import { passengerService } from './passenger'
import { electricPath, electricForward, electricVisible, serviceWait, passenger } from './service'
import { farCoupling, grainState, transferState } from './sim'
import { MILL, PUMP, SILO, inbound } from './track'
import type { WorkSound } from './audio'
import * as T from 'three'
import { liquidDepot } from './depot'
import { flagman } from './flagman'
import { shed } from './shed'
import { desk } from './desk'
import { lighting, landscape } from './landscape'
import { railways } from './rails'
import { street } from './street'
import { grounds } from './world'
import { engine, boxcar, tanker, place, roll, pressBuffers } from './stock'
import { grainElevator, grainHopper } from './grain'
import { timberYard, timberWagon, electricLoco } from './freight'
import {
  Sim,
  clamp,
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
  const waypoint = makeWaypoint(scene, camera)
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
  const markers = [car.m, flat.m, hopper.m].map((body) => [-1, 1].map((d) => tailboard(body, WAGON / 2, d)))
  const lightEngine = [-1, 1].map((d) => tailboard(electric.m, 14.6 / 2, d))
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
    const stroke = s.buffer?.offset ?? 0
    const moving = electricMove(s) ? electric : s.coupled ? active : loco
    const standing = farCoupling(s) || s.coupled ? (freight(s) ? flat : parked) : active
    for (const body of [loco, electric, active, flat, parked])
      pressBuffers(body.m, body === moving ? stroke : body === standing ? -stroke : 0)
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
      flat.link.position.x = s.paired ? 0.14 : 0
    }
    const linked = electric.m.visible && freightLinked(s)
    const rear = farCoupling(s) ? 0 : 1
    for (const [i, boards] of markers.entries())
      for (const [j, plate] of boards.entries())
        plate.visible = linked && j === rear && i === (grainJob(s) ? 2 : rear)
    for (const [i, plate] of lightEngine.entries()) plate.visible = !linked && i === (electricForward(s) ? 0 : 1)
    if (electric.m.visible) {
      const path = electricPath(s)
      place(electric.m, s.electric, path, 4.04)
      roll(electric, s.electric, path)
      electric.lights(electricForward(s), true, !linked)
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
    loco.handwheels.forEach((set) => set(s.parked, dt))
    flat.handwheels.forEach((set) => set(s.tailBrake, dt))
    parked.handwheels.forEach((set) => set(true, dt))
    active.handwheels.forEach((set) => set(s.handbrake, dt))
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
  function machines(s: Sim) {
    const sounds: WorkSound[] = []
    if (grainState(s).flow) sounds.push({ kind: 'grain', at: { ...track(SILO, 'grain'), y: 4.24 } })
    const pump = transferState(s)
    if (pump.time >= 3 && pump.time < 15) sounds.push({ kind: 'oil', at: { ...track(PUMP, 'oil', 3.3), y: 1.3 } })
    const mill = s.phase === 'processing' ? 15 - s.timer * 0.6 : inbound(s) ? s.millTime : 0
    if (mill > 0 && mill < 15)
      sounds.push({
        kind: 'timber',
        at: { ...track(MILL, true, 2.1), y: 4 },
        speed: 0.85 + 0.23 * Math.sin(mill * 0.9),
      })
    if (s.door > 0.85) {
      const t =
        s.phase === 'processing'
          ? s.timer > 15
            ? 6.2 - clamp((s.timer - 16) / 2, 0, 6.2)
            : clamp((s.timer - 2) / 2, 0, 6.2)
          : s.timer
      if (t > 0 && t < 6.2)
        sounds.push({
          kind: 'warehouse',
          at: {
            x: -23.513 + 4.226 * (clamp(t / 3, 0, 1) - clamp((t - 3.2) / 3, 0, 1)),
            z: track(s.car).z,
            y: 2.1,
          },
          speed: 0.92 + 0.17 * Math.sin(t * 2),
        })
    }
    return sounds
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
    machines,
  }
}
