import { plainSide } from './gauge'
import * as T from 'three'
import { child, v, PI, Model, yellow, ivory, green, steel, iron, black, red, glass, label, board } from './kit'
import { Sim, track, PUMP, transferState, clamp, OIL_LOAD, TRANSFER_END } from './sim'
import { worker, workerBody } from './worker'
import { shrubs, tree } from './landscape'

// The operator approaches the parked hose, carries the nozzle to T21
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

// Local x is measured from the oil siding. The pump stands on the open
// side so the hose, the crew and the T21 outlet can be seen together.
export function liquidDepot(scene: T.Scene) {
  const origin = track(PUMP, 'oil')
  const m = child(scene, origin.x, 0, origin.z)
  const teal = 0x167e71
  m.box(0xb6ada0, 11, -0.224, 0, 18.4, 0.332, 33)
  m.box(0xd9c8aa, 2.56, -0.216, -5, 1.71, 0.228, 27)
  for (let i = -8; i <= 8; i++) m.box(0x958774, 11, -0.057, i * 2, 18.4, 0.01, 0.022)
  for (let i = 0; i < 19; i++) {
    m.box(0x9a9588, 20, 0.74, i * 2 - 19, 0.23, 2.09, 1.959)
    m.box(0xaea497, 20, 1.723, i * 2 - 19, 0.332, 0.15, 2)
    if (i % 4 === 0) tree(m, 22.6, i * 2 - 20, 11 + (i % 5), true)
  }
  // A row of enamelled vessels with individual feed pipes and a common header.
  m.cyl(green, 7.62, 1.017, 0, 0.16, 18.6, 'z')
  for (let i = -1; i <= 1; i++) {
    const z = i * 8.83
    m.cyl(0x908476, 12, 0.27, z, 3.51, 0.68, 'y', 24)
    m.cyl(0xffefd0, 12, 6.11, z, 3.23, 11, 'y', 24)
    m.cyl(teal, 12, 8.61, z, 3.254, 1.729, 'y', 24)
    for (const h of [1.38, 3.57, 6.32, 11.54]) m.torus(0xbdb6a4, 12, h, z, 3.248, 0.04, 'y')
    m.cyl(steel, 12, 12, z, 3.27, 0.84, 'y', 24, 0.191)
    m.cyl(iron, 12, 12.51, z, 0.61, 0.184)
    for (const y of [12.13, 12.64]) m.torus(yellow, 12, y, z, 3.123, 0.038, 'y')
    for (let j = 0; j < 14; j++)
      m.cyl(yellow, 12 + Math.cos((j * PI) / 7) * 3.123, 12.14, z + Math.sin((j * PI) / 7) * 3.123, 0.036, 1.08)
    label(m, 'L 0' + (i + 2), 8.706, 8.617, z, 1.835, 0.934, -PI / 2, '#126256')
    m.cyl(green, 8.51, 1.017, z, 0.128, 1.84, 'x')
    m.cyl(yellow, 8.14, 1.017, z, 0.221, 0.09, 'x')
    for (const d of [-1, 1]) m.cyl(steel, 12 + d * 0.353, 6.329, z - 3.424, 0.047, 12.72)
    for (let j = 0; j < 33; j++) m.cyl(steel, 12, j * 0.374 + 0.34, z - 3.424, 0.032, 0.71, 'x')
  }
  // Pump canopy and the operator's stand.
  for (const z of [-4.24, 4.24]) {
    m.box(teal, 6.8, 2.777, z, 0.199, 5.74, 0.229)
    m.box(teal, 4.64, 5.48, z, 5.136, 0.227, 0.229)
    m.line(teal, v(6.8, 3.175, z), v(4.72, 5.486, z), 0.16, 0.16)
    for (let j = 0; j < 8; j++) m.box(j % 2 ? black : yellow, 6.8, 0.127 + j * 0.208, z, 0.224, 0.209, 0.247)
    m.box(steel, 4.048, 5.279, z, 1.505, 0.12, 0.32)
    m.box(ivory, 4.048, 5.21, z, 1.475, 0.053, 0.293)
  }
  m.box(0x2f8778, 4.77, 5.74, 0, 5.93, 0.28, 9.8)
  m.box(green, 4.77, 5.508, -4.858, 5.918, 0.963, 0.13)
  label(m, 'L   •   ÉTOLAJ', 4.77, 5.52, -4.958, 5.463, 0.784, PI, '#125549')
  m.box(green, 1.85, 5.47, 0, 0.146, 0.833, 9.873)
  label(m, 'L   •   OLAJ', 1.746, 5.47, 0, 3.589, 0.674, -PI / 2, '#125549')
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
  m.box(iron, -plainSide(0.52), 0.682, 0, 0.099, 1.84, 0.105)
  board(m, 'L', -plainSide(0.52), 1.67, 0, 1.027, 0.511, '#ffbc1c', '#2f2420')
  for (const dz of [-1.2, 1.2]) m.box(yellow, 2.567, -0.09, dz, 1.611, 0.036, 0.144)
  // Low brick annex, poplars and service yard beyond the buffer stop.
  m.box(0xab532f, 0, 3.65, 29, 37, 7.83, 12)
  m.box(0x456575, 0, 7.79, 29, 38, 0.351, 13.54)
  for (let i = -3; i <= 3; i++) {
    m.box(glass, i * 5, 4.4, 22.93, 4.316, 3.89, 0.172)
    for (let j = -3; j <= 3; j++) m.box(steel, i * 5 + 0.61 * j, 4.4, 22.817, 0.071, 3.92, 0.089)
    m.box(steel, i * 5, 4.4, 22.812, 4.423, 0.083, 0.091)
  }
  for (let i = 0; i < 22; i++) {
    const z = -72 + 4.19 * i
    if (i % 2 === 0) tree(m, -9.89, z, 10 + Math.sin(i) * 3, true)
    shrubs(m, -7.84, z, 1.859)
    if (z < -19 && i % 2 === 1) tree(m, 27, z, 10.793, true)
  }
  // The free nozzle rests against a holder whenever it is disconnected.
  m.box(iron, 3.829, 0.475, 2.186, 0.078, 1.071, 0.086)
  m.box(steel, 3.829, 0.019, 2.186, 0.283, 0.1, 0.242)
  m.cyl(yellow, 3.809, 1.08, 2.186, 0.143, 0.168, 'x')
  const operateHose = hoseOperator(m)
  worker(m, 5.332, -0.053, -2.2).rotation.y = -1.141
  m.finish()

  // Articulated hose. Its free end follows the actual outlet, including
  // the wagon's small longitudinal offset within the stopping window.
  const segments = Array.from({ length: 18 }, (_, i) => {
    const part = new T.Mesh(
      new T.CylinderGeometry(0.084, 0.084, 1, 9),
      new T.MeshLambertMaterial({ color: i % 5 === 0 ? 0xc28c38 : 0x2d3234 }),
    )
    m.add(part)
    return part
  })
  const up = v(0, 1, 0),
    tip = child(m)
  tip.cyl(steel, 0, 0, 0, 0.136, 0.224, 'x')
  tip.finish()
  let previous = -1,
    lastSpot = 0
  return (s: Sim) => {
    const { time, hose, tonnes } = transferState(s)
    if (time === previous && (!time || s.car === lastSpot)) return
    previous = time
    lastSpot = s.car
    meter.scale.x = Math.max(0.01, tonnes / OIL_LOAD)
    const offset = time > 0 ? s.car - PUMP : 0
    const start = v(3.889, 1.179, 1)
    const end = v(3.618 - 1.868 * hose, 1.08 + 0.335 * hose, 2.186 + hose * (offset - 1.186))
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
