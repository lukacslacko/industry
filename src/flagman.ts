import * as T from 'three'
import { child, black, ivory, yellow, iron, v, PI } from './kit'
import { Sim } from './sim'
import { worker } from './worker'
import { Player } from './player'
import { Crew, riding } from './crew'
import { flagMotion } from './flags'

import { grabX, grabZ, stepX, stepY } from './steps'
import { groundGesture, windowX, windowZ } from './sight'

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

export function signaller(scene: T.Scene, vest = true) {
  const m = child(scene)
  // Only a placed crew member should appear in the world.
  m.visible = false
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
  coat.box(vest ? 0xff6811 : navy, 0, 0.309, 0, 0.455, 0.553, 0.326)
  coat.box(ivory, 0, 0.181, 0, 0.461, 0.061, 0.337)
  if (vest) for (const x of [-0.139, 0.139]) coat.box(ivory, x, 0.389, 0, 0.048, 0.407, 0.337)
  coat.cyl(0xcb8542, 0, 0.645, 0, 0.085, 0.186)
  const head = child(coat, 0, 0.67, 0)
  head.cyl(0xe8a664, 0, 0.122, 0, 0.154, 0.273, 'y', 9)
  head.box(0xda8d59, 0, 0.101, -0.144, 0.061, 0.067, 0.074)
  for (const x of [-0.068, 0.068]) head.box(black, x, 0.15, -0.136, 0.028, 0.032, 0.023)
  head.cyl(vest ? navy : yellow, 0, 0.271, 0, 0.177, 0.154, 'y', 10, 0.78)
  head.cyl(vest ? navy : yellow, 0, 0.226, -0.059, 0.197, 0.031)
  head.name = 'Flagman head'
  head.rotation.order = 'YXZ'
  head.finish()
  const grip = sleeve(m, 'Grip'),
    signal = sleeve(m, 'Flag')
  const flag = child(m)
  flag.cyl(iron, 0, 0.273, 0, 0.02, 0.865)
  const cloth = new T.Mesh(new T.BoxGeometry(0.475, 0.461, 0.03), new T.MeshBasicMaterial({ color: 0xffcd19 }))
  cloth.castShadow = true
  cloth.position.set(0.238, 0.464, 0)
  flag.add(cloth)
  for (const y of [0.66, 0.268]) flag.box(0x202532, 0.238, y, 0, 0.478, 0.038, 0.041)
  flag.finish()
  flag.scale.setScalar(0.78)
  coat.rotation.order = 'YXZ'
  coat.finish()
  m.finish()
  const motion = flagMotion()
  let groundHand: number | undefined, previous = -1
  return (poseState: {
    pos: T.Vector3
    visible: boolean
    sign?: import('./sim').Flag
    elapsed: number
    side: number
    end: number
    climb: number
    yaw: number
    facing: number
    walking?: boolean
    working?: number
    watch?: boolean
  }) => {
    const { pos, visible, sign, elapsed, climb, yaw, facing: look, walking, working, watch } = poseState
    const pose = motion(sign, elapsed)
    // Keep hold of the flag as the cab passes. Mirroring the whole figure
    // here would jump the flag from one hand to the other in one frame.
    if (climb || !sign || elapsed < previous) groundHand = undefined
    if (!climb && sign) groundHand ??= poseState.side
    previous = elapsed
    const side = groundHand ?? poseState.side
    const end = climb ? poseState.end : 1
    m.visible = visible
    if (!visible) return
    flag.visible = !!sign
    coat.position.x = climb * 0.08
    const stride = walking ? Math.sin(elapsed * 9) : 0
    m.position.copy(pos).setY(-0.128 + (stepY + 0.128) * climb)
    const shoulder = (x: number) => v(x, 0.49, 0).applyQuaternion(coat.quaternion).add(coat.position)
    head.rotation.x = watch ? -0.2 : working ? -0.42 : 0
    if (climb || flag.visible) {
      // +X is the clear side. Turn the whole stance toward the work.
      // At the midpoint the hands exchange roles at the crossbar.
      const turn = climb ? -Math.cos(look) * end : -end
      const facing = turn < 0 ? -1 : 1
      const amount = T.MathUtils.smoothstep(Math.abs(turn), 0, 0.98)
      const twist = facing * amount
      m.scale.set(side, 1, end)
      m.rotation.y = yaw
      coat.rotation.set(0, PI / 2 + 1.42 * twist, 0)
      head.rotation.y = 0.155 * twist
      legs.forEach((leg, i) => {
        leg.position.set((i ? 1 : -1) * 0.079 * twist, 0.819, (i ? -1 : 1) * (0.112 - amount * 0.039))
        const swing = climb ? (i ? -0.45 * Math.sin(climb * PI) : 0) : (i ? -1 : 1) * stride * 0.42
        leg.rotation.set(swing, PI / 2 + 1.19 * twist, 0, 'YXZ')
      })
      // Work in the turning torso's lateral and forward directions.
      // Both gloves meet in front of the jacket at the middle of the turn.
      const angle = 1.42 * amount
      const out = v(Math.sin(angle), 0, facing * Math.cos(angle))
      const front = v(-Math.cos(angle), 0, facing * Math.sin(angle))
      const hold = climb
        ? v(grabX - stepX - (1 - climb) * 0.52, 1.14 + (1 - climb) * 0.41, grabZ * twist)
        : v(-0.3, 0.693, 0.09 * facing)
      const inside = shoulder(facing * 0.246)
      const bend = (side: number) => v(-0.36, -1, side * facing * 0.8)
      grip(inside, hold, bend(-1))
      const outside = shoulder(-facing * 0.246)
      // Solve the gesture in front of the free shoulder. A positive
      // forward reach keeps the elbow plane stable over a whole circle.
      const free = T.MathUtils.smoothstep(amount, 0, 0.87)
      const forward = pose.forward
      const height = pose.y
      const wrist = v(0, 1.316 + height, 0)
        .addScaledVector(out, 0.319 + pose.x * 0.49)
        .addScaledVector(front, forward)
      const pole = out.clone().multiplyScalar(0.19).addScaledVector(up, -forward).addScaledVector(front, height)
      if (free < 1) {
        wrist.lerp(v(0, hold.y, 0).addScaledVector(front, stepX - grabX + (1 - climb) * 0.52), 1 - free)
        pole.lerp(bend(1), 1 - free)
      }
      flag.position.copy(signal(outside, wrist, pole))
      flag.scale.x = 0.78 * (0.06 + 0.94 * free)
      flag.rotation.set(0, -0.54 * twist, pose.tilt * amount, 'YXZ')
    } else {
      m.scale.set(1, 1, 1)
      m.rotation.y = yaw
      head.rotation.y = 0
      coat.rotation.set(working ? -0.41 : 0, 0, 0)
      legs.forEach((leg, i) => {
        leg.position.set(i ? 0.102 : -0.102, 0.819, 0)
        leg.rotation.set((i ? -1 : 1) * stride * 0.49, 0, 0)
      })
      const reachDown = working ? 0.57 + Math.sin(working * 11) * 0.043 : 0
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

export function flagman(scene: T.Scene) {
  const body = signaller(scene)
  const driver = child(scene)
  const figure = worker(driver, 0, -0.84, 0, false)
  return (s: Sim, crew: Crew, external: boolean, p?: Player) => {
    const wagon = crew.person.stepCar,
      fromWorker = s.signalling || crew.manual
    driver.visible = !!p && (external || fromWorker)
    if (p && driver.visible) {
      if (p.seated) {
        // Pivot at the hips. The engineer looks down the same side as
        // the leading step, so the boxcar doesn't hide the cab occupant.
        const lean = fromWorker ? 1 : T.MathUtils.smoothstep(Math.abs(p.headX), 1.12, 2)
        const side = fromWorker ? crew.window : Math.sign(p.headX)
        driver.position
          .set(
            side * (0.664 + (windowX - 0.56 - 0.664) * lean),
            2.481 + 0.136 * lean,
            windowZ - 0.115 * (1 - lean),
          )
          .applyQuaternion(p.engine.quaternion)
          .add(p.engine.position)
        driver.rotation.set(0, p.engine.rotation.y, -side * 0.884 * lean, 'YXZ')
        figure.rotation.y = (fromWorker ? crew.person.pos.z > driver.position.z : s.dir > 0) ? -PI / 2 : PI / 2
      } else {
        driver.position.copy(p.pos)
        driver.position.y = 0.712
        driver.rotation.set(0, p.yaw, 0)
        figure.rotation.y = PI / 2
      }
    }
    const onStep = !crew.deployed,
      f = crew.person,
      climb = onStep ? 1 : crew.climb
    const side = climb
      ? f.corner.side
      : Math.sign(f.pos.clone().sub(f.wagon.position).applyAxisAngle(up, -f.wagon.rotation.y).x) || f.corner.side
    const sign = crew.showingFlag(s) ? crew.aspect(s) : undefined
    const ground =
      sign && !climb
        ? groundGesture(f.pos, f.engine.position, crew.manual ? crew.window : side, f.engine.rotation.y)
        : undefined
    body({
      pos: onStep ? f.stepPoint() : f.pos,
      visible: external || !fromWorker,
      sign,
      elapsed: s.elapsed,
      side: ground?.side ?? side,
      end: f.corner.end,
      climb,
      yaw: ground?.yaw ?? (climb ? wagon.rotation.y : sign ? f.wagon.rotation.y : f.yaw),
      facing: crew.facing,
      walking: crew.walking,
      working: crew.working,
      watch: onStep && riding(s),
    })
  }
}
