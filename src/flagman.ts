import * as T from 'three'
import { child, black, ivory, yellow, iron, v, PI } from './kit'
import { Sim, indication } from './sim'
import { Crew, riding } from './crew'

// The boxcar's outer running board is on the +X side. The flag extends
// past the wagon and moves in the plane seen from the cab.
export function flagman(scene: T.Scene, wagon: T.Group) {
  const m = child(scene)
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
  coat.cyl(0xe8a664, 0, 0.792, 0, 0.154, 0.273, 'y', 9)
  coat.box(0xda8d59, 0, 0.771, -0.144, 0.061, 0.067, 0.074)
  for (const x of [-0.068, 0.068]) coat.box(black, x, 0.82, -0.136, 0.028, 0.032, 0.023)
  coat.cyl(navy, 0, 0.941, 0, 0.177, 0.154, 'y', 10, 0.78)
  coat.cyl(navy, 0, 0.896, -0.059, 0.197, 0.031)
  const grip = child(coat, -0.245, 0.476, 0)
  grip.line(navy, v(0, 0, 0), v(-0.056, -0.315, -0.076), 0.087)
  grip.line(navy, v(-0.056, -0.315, -0.076), v(-0.018, -0.214, -0.309), 0.074)
  grip.box(yellow, -0.019, -0.209, -0.307, 0.131, 0.142, 0.136)
  grip.finish()
  const arm = child(coat, 0.244, 0.492, 0)
  arm.box(navy, 0.251, 0, 0, 0.538, 0.165, 0.157)
  arm.box(ivory, 0.307, 0, 0, 0.053, 0.173, 0.163)
  arm.box(yellow, 0.541, 0, 0, 0.157, 0.14, 0.138)
  arm.finish()
  const flag = child(arm, 0.544, 0, 0)
  flag.cyl(iron, 0, 0.273, 0, 0.02, 0.865)
  const cloth = new T.Mesh(new T.BoxGeometry(0.627, 0.461, 0.03), new T.MeshBasicMaterial())
  cloth.position.set(0.314, 0.464, 0)
  flag.add(cloth)
  flag.box(ivory, 0.313, 0.655, 0, 0.63, 0.052, 0.042)
  flag.box(ivory, 0.313, 0.27, 0, 0.63, 0.052, 0.042)
  flag.finish()
  coat.finish()
  m.finish()
  return (s: Sim, crew: Crew, external: boolean) => {
    const onStep = riding(s) && !crew.deployed
    m.visible = (onStep || crew.deployed) && (external || !(s.signalling || crew.manual))
    if (!m.visible) return
    flag.visible = onStep
    if (onStep) {
      m.position.set(1.835, 0.573, 5.205).applyQuaternion(wagon.quaternion).add(wagon.position)
      m.rotation.y = wagon.rotation.y
      const aspect = indication(s)
      const wave = Math.sin(s.elapsed * 4.3)
      arm.rotation.set(
        0,
        0,
        aspect === 'stop' ? 1.31 : aspect === 'slow' ? -0.41 + 0.086 * wave : 0.33 + 0.47 * wave,
      )
      flag.rotation.z = -arm.rotation.z + (aspect === 'slow' ? -0.84 : 0)
      cloth.material.color.setHex(aspect === 'stop' ? 0xff2015 : aspect === 'slow' ? 0xffc216 : 0x00cd6c)
    } else {
      m.position.copy(crew.person.pos)
      m.position.y = -0.128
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
