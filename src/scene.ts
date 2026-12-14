import * as T from 'three'
import { desk } from './desk'
import { lighting, landscape } from './landscape'
import { railways } from './rails'
import { street } from './street'
import { grounds } from './world'
import { engine, boxcar, tanker, place } from './stock'
import { Sim, route, TANKER, WAGON } from './sim'

export function build(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(41, 1, 0.037, 420)
  const light = lighting(scene, renderer)
  const loco = engine(),
    controls = desk(loco.m),
    car = boxcar()
  const tank = tanker()
  place(tank.m, TANKER, 'three', 3.75)
  const tailHose = loco.hose.clone()
  tailHose.position.z = WAGON / 2
  car.m.add(tailHose)
  scene.add(loco.m, car.m, tank.m)
  landscape(scene)
  const switches = railways(scene)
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
    place(car.m, s.car, branch, 3.75)
    loco.wheels.forEach((w) => (w.rotation.x = s.s / 0.46))
    car.wheels.forEach((w) => (w.rotation.x = s.car / 0.46))
    const dt = lastJob !== s.job || s.elapsed <= 0 || s.elapsed < last ? 1 : s.elapsed - last
    lastJob = s.job
    last = s.elapsed
    const step = (value: number, goal: number, rate: number) =>
      value + T.MathUtils.clamp(goal - value, -dt * rate, dt * rate)
    loco.link.rotation.x = step(loco.link.rotation.x, s.coupled ? -Math.PI / 2 : 0, 5)
    loco.hose.visible = s.coupled
    car.tail.rotation.x = step(car.tail.rotation.x, s.joined ? -Math.PI / 2 : 0, 5)
    tank.link.position.x = s.joined ? 0.14 : 0
    tailHose.visible = s.joined
    car.link.position.x = s.coupled ? 0.14 : 0
    car.handwheels.forEach((w) => (w.rotation.x = step(w.rotation.x, s.handbrake ? 0 : 7.78, 14)))
    car.door.position.z = -3.13 * s.door
    controls.update(s)
    switches(s)
    dock(s)
    traffic(s)
    const focus = s.phase === 'done' ? car.m : loco.m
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
  return { scene, renderer, camera, loco: loco.m, car: car.m, tank: tank.m, controls, update, cabDoor }
}
