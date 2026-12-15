import * as T from 'three'
import { child, black, ivory, yellow, iron, v, PI } from './kit'
import { Sim, indication } from './sim'
import { worker } from './worker'
import { Player } from './player'
import { Crew, riding, flagPose } from './crew'

import { grabX, grabZ, stepX, stepY } from './steps'

// Solve two rigid sleeves from the shoulder to the glove. The pole
// specifies which side to bend toward, away from the jacket.
const up = v(0, 1, 0)
const reach = 0.34
function sleeve(parent: T.Group, name: string) {
  const upper = child(parent),
    lower = child(parent),
    hand = child(parent)
  upper.name = name + ' shoulder'
  lower.name = name + ' elbow'
  hand.name = name + ' glove'
  upper.box(0x243954, 0, reach / 2, 0, 0.165, reach + 0.057, 0.162)
  upper.box(ivory, 0, 0.215, 0, 0.171, 0.054, 0.168)
  lower.box(0x243954, 0, reach / 2, 0, 0.149, reach + 0.064, 0.153)
  hand.box(yellow, 0, 0, 0, 0.154, 0.145, 0.148)
  upper.finish()
  lower.finish()
  hand.finish()
  const axis = v(0, 0, 0)
  return (shoulder: T.Vector3, wrist: T.Vector3, pole: T.Vector3) => {
    axis.subVectors(wrist, shoulder)
    const d = Math.min(axis.length(), 2 * reach)
    axis.normalize()
    hand.position.copy(shoulder).addScaledVector(axis, d)
    pole.addScaledVector(axis, -axis.dot(pole)).normalize()
    lower.position
      .copy(shoulder)
      .addScaledVector(axis, d / 2)
      .addScaledVector(pole, Math.sqrt(Math.max(0, reach * reach - (d * d) / 4)))
    upper.position.copy(shoulder)
    upper.quaternion.setFromUnitVectors(up, axis.subVectors(lower.position, shoulder).normalize())
    lower.quaternion.setFromUnitVectors(up, axis.subVectors(hand.position, lower.position).normalize())
    return hand.position
  }
}

export function flagman(scene: T.Scene) {
  const m = child(scene)
  const driver = child(scene)
  const figure = worker(driver, 0, -0.84, 0, false)
  const navy = 0x243954
  const legs = [-1, 1].map((a) => {
    const leg = child(m, a * 0.102, 0.819, 0)
    leg.box(navy, 0, -0.34, 0, 0.176, 0.731, 0.227)
    leg.box(ivory, 0, -0.511, 0, 0.18, 0.049, 0.23)
    leg.box(black, 0, -0.735, -0.041, 0.173, 0.16, 0.318)
    return leg.finish()
  })
  const coat = child(m, 0, 0.826, 0)
  coat.box(navy, 0, 0.112, 0, 0.427, 0.364, 0.298)
  coat.box(0xff6811, 0, 0.309, 0, 0.455, 0.553, 0.326)
  coat.box(ivory, 0, 0.181, 0, 0.461, 0.061, 0.337)
  for (const x of [-0.139, 0.139]) coat.box(ivory, x, 0.389, 0, 0.048, 0.407, 0.337)
  coat.cyl(0xcb8542, 0, 0.645, 0, 0.085, 0.186)
  const head = child(coat, 0, 0.67, 0)
  head.cyl(0xe8a664, 0, 0.122, 0, 0.154, 0.273, 'y', 9)
  head.box(0xda8d59, 0, 0.101, -0.144, 0.061, 0.067, 0.074)
  for (const x of [-0.068, 0.068]) head.box(black, x, 0.15, -0.136, 0.028, 0.032, 0.023)
  head.cyl(navy, 0, 0.271, 0, 0.177, 0.154, 'y', 10, 0.78)
  head.cyl(navy, 0, 0.226, -0.059, 0.197, 0.031)
  head.name = 'Flagman head'
  head.rotation.order = 'YXZ'
  head.finish()
  const grip = sleeve(m, 'Grip'),
    signal = sleeve(m, 'Flag')
  const flag = child(m)
  flag.cyl(iron, 0, 0.273, 0, 0.02, 0.865)
  const cloth = new T.Mesh(new T.BoxGeometry(0.475, 0.461, 0.03), new T.MeshBasicMaterial({ color: 0xffcd19 }))
  cloth.position.set(0.238, 0.464, 0)
  flag.add(cloth)
  for (const y of [0.66, 0.268]) flag.box(0x202532, 0.238, y, 0, 0.478, 0.038, 0.041)
  flag.finish()
  flag.scale.setScalar(0.78)
  coat.rotation.order = 'YXZ'
  coat.finish()
  m.finish()
  return (s: Sim, crew: Crew, external: boolean, p?: Player) => {
    const wagon = crew.person.stepCar,
      fromWorker = s.signalling || crew.manual
    driver.visible = !!p && (external || fromWorker)
    if (p && driver.visible) {
      if (p.seated) {
        // Pivot at the hips. The engineer looks down the same side as
        // the leading step, so the boxcar doesn't hide the cab occupant.
        const lean =
          s.signalling || (crew.manual && riding(s)) ? 1 : T.MathUtils.smoothstep(Math.abs(p.headX), 1.12, 2)
        const side = fromWorker ? crew.person.corner.side : Math.sign(p.headX)
        driver.position
          .set(side * (0.664 + 0.44 * lean), 2.481 + 0.136 * lean, 3.255 + 0.115 * lean)
          .applyQuaternion(p.engine.quaternion)
          .add(p.engine.position)
        driver.rotation.set(0, p.engine.rotation.y, -side * 0.884 * lean, 'YXZ')
        figure.rotation.y = s.dir > 0 || s.signalling ? -PI / 2 : PI / 2
      } else {
        driver.position.copy(p.pos)
        driver.position.y = 0.712
        driver.rotation.set(0, p.yaw, 0)
        figure.rotation.y = PI / 2
      }
    }
    const onStep = !crew.deployed
    m.visible = external || !fromWorker
    if (!m.visible) return
    flag.visible = crew.showingFlag(s)
    const f = crew.person
    const { side, end } = f.corner
    const climb = onStep ? 1 : crew.climb
    const stride = crew.walking ? Math.sin(s.elapsed * 9) : 0
    m.position.copy(onStep ? f.stepPoint() : f.pos).setY(-0.128 + (stepY + 0.128) * climb)
    const shoulder = (x: number) => v(x, 0.49, 0).applyQuaternion(coat.quaternion).add(coat.position)
    head.rotation.x = onStep && riding(s) ? -0.2 : crew.working ? -0.42 : 0
    if (climb || flag.visible) {
      // In the step frame, +X is outboard and +Z is toward the nearest
      // buffer. The boots stay planted. The hips and neck share the turn.
      m.scale.set(side, 1, end)
      m.rotation.y = climb ? wagon.rotation.y : f.wagon.rotation.y
      const turn = -Math.cos(crew.facing) * end
      const twist = 0.51 * turn
      coat.rotation.set(0, PI / 2 + twist, 0)
      head.rotation.y = 0.94 * turn
      legs.forEach((leg, i) => {
        leg.position.set(0, 0.819, i ? 0.111 : -0.111)
        leg.rotation.set(climb < 1 && i === 1 ? -0.45 * Math.sin(climb * PI) : 0, PI / 2 + twist * 0.47, 0, 'YXZ')
      })
      const hold = climb
        ? v(grabX - stepX - (1 - climb) * 0.42, 1.14 + (1 - climb) * 0.41, -grabZ)
        : v(-0.1, 0.67, -0.28)
      grip(shoulder(0.246), hold, v(0.34, -1, -0.88))
      const pose = flag.visible ? flagPose(indication(s), s.elapsed) : { x: 0.12, y: -0.624, tilt: 0 }
      const wrist = v(0.69 * pose.x, 1.316 + pose.y, 0.28 + 0.49 * pose.x)
      flag.position.copy(signal(shoulder(-0.246), wrist, v(0.82, -0.44, 1)))
      flag.rotation.set(0, -0.54, pose.tilt * 0.6, 'YXZ')
    } else {
      m.scale.set(1, 1, 1)
      m.rotation.y = f.yaw
      head.rotation.y = 0
      coat.rotation.set(crew.working ? -0.41 : 0, 0, 0)
      legs.forEach((leg, i) => {
        leg.position.set(i ? 0.102 : -0.102, 0.819, 0)
        leg.rotation.set((i ? -1 : 1) * stride * 0.49, 0, 0)
      })
      const reachDown = crew.working ? 0.57 + Math.sin(crew.working * 11) * 0.043 : 0
      for (const sign of [-1, 1]) {
        const joint = shoulder(sign * 0.248)
        const wrist = v(
          sign * 0.306,
          0.692 + 0.05 * stride ** 2 + reachDown * 0.53,
          -0.06 - sign * stride * 0.235 - reachDown,
        )
        ;(sign > 0 ? grip : signal)(joint, wrist, v(sign * 0.43, -0.5, 1))
      }
    }
  }
}
