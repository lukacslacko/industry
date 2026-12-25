import * as T from 'three'
import { receiveSun } from './shadows'
import { child, v, PI, Model, yellow, ivory, green, steel, iron, black, red, glass } from './kit'
import { clamp } from './track'
import { TRANSFER_END } from './sim'
import { workerBody } from './worker'

// The operator approaches the parked hose, carries the nozzle to the wagon
// and walks it back. All joints use the same clock as the saved transfer.
function hoseOperator(m: Model) {
  const person = workerBody(m, 0, -0.051, 0, true)
  const uniform = 0x233d64,
    reach = 0.34,
    shoulder = 1.3
  const limbs = [-1, 1].map((side) => {
    const leg = child(person, 0, 0.8, side * 0.12)
    leg.box(uniform, 0, -0.34, 0, 0.213, 0.734, 0.176)
    leg.box(ivory, 0, -0.51, 0, 0.216, 0.046, 0.182)
    leg.box(black, 0.045, -0.72, 0, 0.309, 0.163, 0.154)
    leg.finish()
    const arm = child(person, 0, shoulder, side * 0.245)
    arm.box(uniform, reach / 2, 0, 0, reach + 0.085, 0.157, 0.151)
    arm.finish()
    const elbow = child(arm, reach)
    elbow.line(uniform, v(0, 0, 0), v(reach, 0, -side * 0.117), 0.136)
    elbow.box(yellow, reach, 0, -side * 0.117, 0.149, 0.147, 0.14)
    elbow.finish()
    return { side, leg, arm, elbow }
  })
  person.finish()
  return (end: T.Vector3, time: number) => {
    const travel = Math.min(time, TRANSFER_END - time, 3)
    const approach = clamp(travel / 1.5, 0, 1)
    const stride = Math.sin(((travel < 1.5 ? 2 : 4) * PI * travel) / 1.5)
    const grip = clamp((travel - 0.9) / 0.6, 0, 1)
    const yaw = PI - 0.93,
      distance = 0.496
    person.position.x = T.MathUtils.lerp(4.99, end.x - distance * Math.cos(yaw), approach)
    person.position.z = T.MathUtils.lerp(2.346, end.z + distance * Math.sin(yaw), approach)
    person.rotation.y = PI - 0.93 * grip
    const rise = end.y - person.position.y - shoulder
    const bend = Math.acos(clamp(Math.hypot(distance, rise) / (2 * reach), 0, 1))
    for (const { side, leg, arm, elbow } of limbs) {
      leg.rotation.z = side * stride * 0.34
      arm.rotation.z = T.MathUtils.lerp(-1.62 - side * stride * 0.24, Math.atan2(rise, distance) - bend, grip)
      elbow.rotation.z = T.MathUtils.lerp(1.04, 2 * bend, grip)
    }
  }
}

// Pump and operator use siding coordinates. Supply the actual longitudinal
// outlet position, including wagon orientation and stopping error.
export function pumpStand(m: Model) {
  m.box(0x8c8882, 5.49, 0.198, 1, 3.15, 0.534, 1.695)
  m.cyl(0x236394, 5.521, 0.934, 1, 0.437, 1.511, 'x', 12)
  for (let j = 0; j < 8; j++) m.cyl(0x315680, 5.27 + 0.126 * j, 0.934, 1, 0.468, 0.048, 'x', 12)
  m.cyl(green, 6.87, 1.017, 1, 0.131, 1.535, 'x')
  m.cyl(steel, 4.384, 1.179, 1, 0.187, 0.914, 'x')
  m.cyl(yellow, 3.918, 1.179, 1, 0.249, 0.095, 'x')
  m.cyl(iron, 4.67, 1.56, 1, 0.055, 0.728)
  m.torus(red, 4.67, 1.936, 1, 0.206, 0.032, 'y')
  m.box(iron, 5.73, 0.84, -1.495, 0.126, 1.838, 0.12)
  m.box(steel, 5.73, 1.437, -1.495, 0.669, 0.848, 0.429)
  m.box(glass, 5.73, 1.574, -1.725, 0.516, 0.232, 0.06)
  for (const dx of [-0.14, 0.14]) m.cyl(dx < 0 ? red : green, 5.73 + dx, 1.292, -1.737, 0.069, 0.104, 'z')
  const meter = child(m, 5.503, 1.573, -1.771)
  meter.box(0x94ea73, 0.23, 0, 0, 0.46, 0.121, 0.032)
  meter.finish()
  // The free nozzle rests against a holder whenever it is disconnected.
  m.box(iron, 3.829, 0.475, 2.186, 0.078, 1.071, 0.086)
  m.box(steel, 3.829, 0.019, 2.186, 0.283, 0.1, 0.242)
  m.cyl(yellow, 3.809, 1.08, 2.186, 0.143, 0.168, 'x')
  const operateHose = hoseOperator(m)
  // Articulated hose. Its free end follows the actual outlet, including
  // the wagon's small longitudinal offset within the stopping window.
  const segments = Array.from({ length: 18 }, (_, i) => {
    const part = new T.Mesh(
      new T.CylinderGeometry(0.084, 0.084, 1, 9),
      new T.MeshLambertMaterial({ color: i % 5 === 0 ? 0xc28c38 : 0x2d3234 }),
    )
    receiveSun(part, 'detail')
    m.add(part)
    return part
  })
  const up = v(0, 1, 0),
    tip = child(m)
  tip.cyl(steel, 0, 0, 0, 0.136, 0.224, 'x')
  tip.name = 'Pump nozzle'
  tip.finish()
  let previous = -1
  let lastOutlet = 0
  return (time: number, hose: number, outlet: number, fill: number) => {
    if (time === previous && (!time || outlet === lastOutlet)) return
    previous = time
    lastOutlet = outlet
    meter.scale.x = Math.max(0.01, fill)
    const start = v(3.889, 1.179, 1)
    const end = v(3.618 - 1.868 * hose, 1.08 + 0.335 * hose, 2.186 + hose * (outlet - 2.186))
    tip.position.copy(end)
    operateHose(end, time)
    const middle = start.clone().lerp(end, 0.5)
    middle.y = -0.42 + 0.623 * hose
    middle.x -= 0.47 * (1 - hose)
    const path = new T.QuadraticBezierCurve3(start, middle, end)
    const points = path.getPoints(segments.length)
    segments.forEach((piece, i) => {
      const a = points[i],
        b = points[i + 1]
      piece.position.lerpVectors(a, b, 0.5)
      piece.scale.y = a.distanceTo(b) + 0.018
      piece.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize())
    })
  }
}
