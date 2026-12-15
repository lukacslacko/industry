import * as T from 'three'
import { child, black, ivory, yellow, iron, v, PI } from './kit'
import { Sim, indication } from './sim'
import { worker } from './worker'
import { Player } from './player'
import { Crew, riding, flagPose } from './crew'

// The last wagon’s outer running board is on the +X side. The flag extends
// past the wagon and moves in the plane seen from the cab.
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
  const grip = child(coat, -0.245, 0.476, 0)
  grip.line(navy, v(0, 0, 0), v(-0.056, -0.315, -0.076), 0.087)
  grip.line(navy, v(-0.056, -0.315, -0.076), v(-0.018, -0.214, -0.309), 0.074)
  grip.box(yellow, -0.019, -0.209, -0.307, 0.131, 0.142, 0.136)
  grip.finish()
  const arm = child(coat, 0.244, 0.492, 0)
  // Two equal segments let the wrist travel in a circle without stretching the sleeve.
  const reach = 0.32
  arm.box(navy, 0.16, 0, 0, 0.366, 0.165, 0.157)
  arm.box(ivory, 0.203, 0, 0, 0.053, 0.173, 0.163)
  arm.finish()
  const forearm = child(arm, reach, 0, 0)
  forearm.box(navy, 0.149, 0, 0, 0.376, 0.149, 0.152)
  forearm.box(yellow, reach, 0, 0, 0.157, 0.14, 0.138)
  forearm.finish()
  const flag = child(forearm, reach, 0, 0)
  flag.cyl(iron, 0, 0.273, 0, 0.02, 0.865)
  const cloth = new T.Mesh(new T.BoxGeometry(0.475, 0.461, 0.03), new T.MeshBasicMaterial({ color: 0xffcd19 }))
  cloth.position.set(0.238, 0.464, 0)
  flag.add(cloth)
  for (const y of [0.66, 0.268]) flag.box(0x202532, 0.238, y, 0, 0.478, 0.038, 0.041)
  flag.finish()
  flag.scale.setScalar(0.87)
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
        const side = s.signalling || crew.manual ? 1 : Math.sign(p.headX)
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
    // The jacket is symmetrical. Pivot the boots and head while keeping
    // the inboard hand on the grab iron and the flag clear of the wagon.
    head.rotation.y = onStep ? crew.facing : 0
    head.rotation.x = onStep && riding(s) ? -0.24 : crew.working ? -0.42 : 0
    for (const leg of legs) leg.rotation.y = onStep ? crew.facing : 0
    if (onStep || flag.visible) {
      if (onStep) m.position.set(1.835, 0.573, 5.205).applyQuaternion(wagon.quaternion).add(wagon.position)
      else m.position.copy(crew.person.pos).setY(-0.128)
      m.rotation.y = onStep ? wagon.rotation.y : crew.person.wagon.rotation.y
      const { x, y, tilt } = flag.visible ? flagPose(indication(s), s.elapsed) : { x: 0.13, y: -0.581, tilt: 0 }
      const bend = Math.acos(Math.hypot(x, y) / (2 * reach))
      // Angle the sweep along the wagon. The whole flag stays within
      // the riding-side gauge, including the tip of the low sweep.
      arm.rotation.set(0, flag.visible ? -0.935 : 0, Math.atan2(y, x) - bend, 'YXZ')
      forearm.rotation.z = 2 * bend
      flag.rotation.z = tilt - arm.rotation.z - forearm.rotation.z
    } else {
      forearm.rotation.z = 0
      m.position.copy(crew.person.pos)
      if (crew.climb > 0) {
        const foot = new T.Vector3(1.835, 0, 5.205).applyQuaternion(wagon.quaternion).add(wagon.position)
        m.position.lerp(foot, crew.climb)
      }
      m.position.y = -0.128 + crew.climb * 0.701
      m.rotation.y = crew.person.yaw
      arm.rotation.set(
        0,
        crew.working ? 1.29 : 0.15,
        crew.working ? -0.44 + 0.17 * Math.sin(crew.working * 11) : -PI * 0.475,
      )
    }
    coat.rotation.x = crew.working ? -0.41 : 0
    legs.forEach((leg, i) => (leg.rotation.x = crew.walking ? Math.sin(s.elapsed * 9 + i * PI) * 0.49 : 0))
  }
}
