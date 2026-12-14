import * as T from 'three'
import { desk } from './desk'
import { lighting, landscape } from './landscape'
import { railways } from './rails'
import { street } from './street'
import { grounds } from './world'
import { engine, boxcar, place } from './stock'
import { Sim, onBranch } from './sim'

export function build(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(41, 1, 0.037, 420)
  const light = lighting(scene, renderer)
  const loco = engine(),
    controls = desk(loco.m),
    car = boxcar()
  scene.add(loco.m, car.m)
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
  function update(s: Sim) {
    const branch = onBranch(s)
    place(loco.m, s.s, branch, 2.93)
    place(car.m, s.car, branch, 3.75)
    loco.wheels.forEach((w) => (w.rotation.x = s.s / 0.46))
    car.wheels.forEach((w) => (w.rotation.x = s.car / 0.46))
    const dt = Math.max(0, s.elapsed - last)
    last = s.elapsed
    const step = (value: number, goal: number, rate: number) =>
      value + T.MathUtils.clamp(goal - value, -dt * rate, dt * rate)
    loco.link.rotation.x = step(loco.link.rotation.x, s.coupled ? -Math.PI / 2 : 0, 5)
    loco.hose.visible = s.coupled
    car.link.position.x = s.coupled ? 0.14 : 0
    car.handwheels.forEach((w) => (w.rotation.x = step(w.rotation.x, s.handbrake ? 0 : 7.78, 14)))
    car.door.position.z = -3.13 * s.door
    controls.update(s)
    switches(s)
    dock(s)
    traffic(s)
    light(loco.m.position.x, loco.m.position.z)
  }
  function cabDoor(side: number, amount: number) {
    loco.doors.forEach((door, i) => {
      const a = i === 0 ? -1 : 1
      const open = side === a ? amount : 0
      door.position.set(-a * Math.min(1, open * 6) * 0.157, 0, -1.11 * open)
    })
  }
  return { scene, renderer, camera, loco: loco.m, car: car.m, controls, update, cabDoor }
}
