import { mainX, platformX, outerX, betweenTracks } from './gauge'
import * as T from 'three'
import { Model, PI, black, iron, steel, red, ivory, yellow, glass, green, label, child, shadow, rand } from './kit'
import { worker } from './worker'
import { crate } from './stock'
import { gateZ, mainHeld, railGreen, roadZ, cabinetZ, cabinetX, Sim, DOCK, track, clamp } from './sim'

export function vehicle(type: number) {
  const bus = type === 0,
    truck = type === 1
  const body = bus ? 0x1479b5 : truck ? 0x228477 : 0xd74b22
  const m = new Model()
  const len = [10, 6, 4.2][type],
    d = bus || truck ? 2.34 : 1.73
  m.box(body, 0, 0.833, 0, len, 1.08, d)
  if (bus) {
    m.box(ivory, 0, 2.168, 0, len, 1.59, d)
    m.box(0xd6b780, -0.67, 3, 0, 3, 0.21, 1.82)
    for (let k = 0; k < 8; k++)
      for (const a of [-1, 1]) {
        m.box(glass, k * 1.205 - 4.2, 2.188, a * 1.17, 1.127, 1.09, 0.051)
        m.box(iron, k * 1.205 - 4.2, 2.429, a * 1.2, 1.123, 0.029, 0.024)
      }
    for (const x of [-2.51, 3.686]) m.box(iron, x, 1.673, 1.213, 1.016, 2.369, 0.066)
  } else if (truck) {
    m.box(0xe38f35, -1.039, 2.033, 0, 4, 2.367, 2.413)
    m.box(body, 2.072, 1.571, 0, 1.77, 1.925, 2.314)
    for (const a of [-1, 1]) m.box(glass, 2.017, 1.97, a * 1.156, 1.396, 0.741, 0.037)
  } else {
    m.box(glass, -0.156, 1.51, 0, 2.42, 0.533, 1.587)
    m.box(body, -0.147, 1.828, 0, 2.372, 0.131, 1.663)
  }
  for (const a of [-1, 1]) {
    if (bus || truck) m.box(glass, len / 2, bus ? 2.122 : 1.987, 0.542 * a, 0.071, bus ? 1.192 : 0.726, 1.03)
    m.box(ivory, len / 2, 0.883, 0.632 * a, 0.055, 0.157, 0.314)
    m.box(red, -len / 2, 0.929, 0.589 * a, 0.045, 0.167, 0.262)
    for (const k of [-1, 1]) {
      const r = type === 2 ? 0.319 : 0.466,
        x = k * len * 0.318
      m.cyl(black, x, r, a * d * 0.447, r, 0.285, 'z', 16)
      m.cyl(steel, x, r, a * (d * 0.447 + 0.155), r * 0.6, 0.061, 'z', 12)
    }
  }
  m.box(iron, len / 2, 0.529, 0, 0.162, 0.142, d + 0.032)
  shadow(m, 0, 0.009, 0, len * 1.423, d * 1.5)
  return m.finish()
}
function forklift(scene: T.Scene) {
  const m = child(scene)
  m.box(yellow, 0, 0.5, 0, 1.963, 0.712, 1.03)
  m.box(0xefac11, -0.731, 0.935, 0, 0.622, 0.353, 1.033)
  for (const a of [-1, 1]) {
    for (const s of [-1, 1]) {
      m.cyl(black, a * 0.663, 0.297, s * 0.469, 0.293, 0.18, 'z', 16)
      m.cyl(iron, a * 0.663, 0.297, s * 0.571, 0.162, 0.073, 'z')
      m.box(iron, a * 0.639, 1.458, s * 0.436, 0.062, 1.479, 0.063)
    }
    m.box(iron, 1.021, 1.023, a * 0.359, 0.134, 2.046, 0.104)
    m.box(black, 1.572, 0.175, a * 0.285, 1.138, 0.058, 0.141)
  }
  m.box(iron, 0, 2.165, 0, 1.553, 0.09, 1.112)
  m.box(0x302f35, -0.396, 1.129, 0, 0.124, 0.652, 0.672)
  m.box(black, 0.433, 1.024, 0, 0.351, 0.25, 0.809)
  m.cyl(steel, 0.308, 1.256, 0, 0.037, 0.346)
  m.torus(black, 0.308, 1.431, 0, 0.174, 0.027, 'y')
  for (const a of [-1, 1]) {
    m.box(0xffefe2, 0.786, 2.066, a * 0.411, 0.09, 0.163, 0.18)
    m.box(0xcc3721, -0.968, 0.862, a * 0.353, 0.033, 0.091, 0.15)
    m.box(0xfcbc12, -0.248, 0.481, a * 0.529, 0.814, 0.425, 0.034)
    m.cyl(steel, 0.664, 0.294, a * 0.607, 0.126, 0.08, 'z')
    for (let i = 0; i < 5; i++) m.box(0x4b3924, -0.765, 0.812 + 0.059 * i, a * 0.517, 0.186, 0.022, 0.014)
  }
  shadow(m, 0, -0.019, 0, 3.27, 1.893, 0.89)
  const driver = worker(m, -0.111, 0.592, 0)
  driver.scale.set(0.845, 0.84, 0.845)
  const load = child(scene)
  crate(load, 0, 0, 0)
  load.finish()
  m.finish()
  return { m, load }
}
const shaftX = -18 + 3.347
// Rail-facing crossing repeaters are taller than the white shunting heads.
// Top and bottom positions, the white rim and X identify them at a distance.
function crossingHead(scene: T.Scene, lane: number, direction: number) {
  const main = lane !== -18
  // A low head behind the closed gate would be invisible from the works.
  // Mount this one on the inside of the gatepost above its handwheel.
  const gatePost = !main && direction < 0
  const x = lane - direction * (main ? betweenTracks : 3.39)
  const m = gatePost ? child(scene, shaftX, 0.54, gateZ + 0.71) : child(scene, x, 0, roadZ - direction * 5.78)
  m.rotation.y = direction > 0 ? PI : 0
  if (gatePost) {
    m.box(iron, 0, 2.08, -0.14, 0.1, 1.28, 0.17)
    m.box(iron, 0, 2.36, -0.4, 0.14, 0.124, 0.64)
  } else {
    m.box(0x968d80, 0, 0.029, 0, 0.44, 0.54, 0.4)
    m.cyl(iron, 0, 1.27, 0, 0.068, 2.48)
  }
  m.box(ivory, 0, 2.58, 0, 0.556, 1.095, 0.175)
  m.box(black, 0, 2.58, 0.082, 0.538, 1.038, 0.112)
  m.box(iron, 0, 2.58, -0.131, 0.534, 1.027, 0.113)
  m.box(black, 0, 1.662, 0, 0.452, 0.52, 0.16)
  for (const sign of [-1, 1]) m.box(ivory, 0, 1.662, 0.09, 0.062, 0.49, 0.024, 0, 0, sign * 0.63)
  const lenses = [2.81, 2.35].map((y) => {
    m.cyl(0x414750, 0, y, 0.139, 0.212, 0.142, 'z', 16)
    m.box(black, 0, y + 0.21, 0.259, 0.434, 0.036, 0.302, 0.083)
    const lens = new T.Mesh(new T.CircleGeometry(0.17, 20), new T.MeshBasicMaterial())
    lens.position.set(0, y, 0.215)
    m.add(lens)
    return lens.material.color
  })
  m.finish()
  return (s: Sim) => {
    const clear = railGreen(s, main)
    lenses[0].setHex(clear ? 0x491b16 : 0xff2316)
    lenses[1].setHex(clear ? 0x11ff75 : 0x102f23)
  }
}

export function street(scene: T.Scene) {
  const repeaters = [-18, 0, mainX, outerX, platformX].flatMap((lane) =>
    [-1, 1].map((dir) => crossingHead(scene, lane, dir)),
  )
  const m = child(scene)
  m.box(0x565558, 0, -0.152, roadZ, 232, 0.275, 8.416)
  for (let i = -25; i <= 25; i++) {
    const x = i * 4.14
    if (x < -20 || (x > -15 && x < -2) || x > platformX + 2) m.box(ivory, x, -0.009, roadZ, 2, 0.009, 0.1)
  }
  for (const a of [-1, 1]) {
    for (const x of [-62, 65]) {
      m.box(0xb6ab91, x, -0.118, roadZ + a * 4.96, 77, 0.39, 1.45)
      m.box(ivory, x, -0.011, roadZ + a * 3.93, 77, 0.018, 0.11)
    }
    for (const centre of [-18, mainX]) {
      const x = centre < 0 ? centre + a * 4.244 : a > 0 ? platformX + 4.3 : -4.3,
        z = roadZ - a * 4.78
      m.cyl(iron, x, 1.646, z, 0.047, 3.39)
      for (const sign of [-1, 1]) {
        m.box(red, x, 2.68, z, 0.086, 1.845, 0.247, sign * 0.59)
        m.box(ivory, x, 2.68, z, 0.094, 1.721, 0.158, sign * 0.59)
      }
      m.box(iron, x, 1.537, z, 0.296, 0.506, 0.667)
    }
    m.box(steel, -18 + 3.347 * a, 1.44, gateZ, 0.31, 3.46, 0.312)
    for (let i = 0; i < 6; i++)
      m.box(i % 2 ? yellow : black, -18 + 3.347 * a, 0.071 + i * 0.244, gateZ, 0.334, 0.236, 0.345)
  }
  // The two drives engage the same ground rack, clear of the moving leaves.
  for (const dir of [-1, 1]) {
    m.box(iron, shaftX, 0.594, gateZ + dir * 0.503, 0.118, 1.45, 0.09)
    m.cyl(iron, shaftX, 1.31, gateZ + dir * 0.514, 0.067, 0.125, 'z')
  }
  const cranks = [-1, 1].map((dir) => {
    const wheel = child(scene, shaftX, 1.31, gateZ + dir * 0.54)
    wheel.torus(yellow, 0, 0, 0, 0.304, 0.036)
    for (const r of [0, PI / 3, (2 * PI) / 3]) wheel.box(yellow, 0, 0, 0, 0.56, 0.036, 0.035, 0, 0, r)
    wheel.cyl(iron, 0, 0, 0, 0.092, 0.17, 'z')
    wheel.cyl(black, 0, 0.272, dir * 0.107, 0.039, 0.224, 'z')
    return wheel.finish()
  })
  const gates = [-1, 1].map((a) => {
    const g = child(scene)
    g.box(green, 0, 1.501, 0, 3.25, 3.127, 0.118)
    for (let i = 0; i < 5; i++) g.box(0x329689, (i - 2) * 0.61, 1.488, 0, 0.057, 3.136, 0.177)
    g.box(0x135547, 0, 1.499, -0.097, 4.275, 0.109, 0.098, 0, 0, -a * 0.746)
    return g.finish()
  })
  for (const side of [-1, 1]) {
    const cabinet = child(scene, cabinetX, 0, cabinetZ(side === 1))
    if (side === 1) cabinet.rotation.y = PI
    cabinet.box(0x738782, 0, 0.626, 0, 0.77, 1.873, 0.43)
    cabinet.box(0x283a3a, 0, 1.239, -0.231, 0.535, 0.402, 0.044)
    cabinet.cyl(red, -0.138, 1.238, -0.289, 0.075, 0.092, 'z')
    cabinet.cyl(0x3cb366, 0.15, 1.238, -0.289, 0.075, 0.092, 'z')
    label(cabinet, 'W', 0, 0.773, -0.233, 0.487, 0.338, PI)
    cabinet.finish()
  }
  worker(m, -14.582, -0.196, roadZ - 8.354, true).rotation.y = 2.421
  worker(m, -21.452, 1.383, track(DOCK).z + 3.289, true).rotation.y = 1.951
  worker(m, 17.76, 0.362, 14.82, true).rotation.y = PI
  for (let j = 0; j < 3; j++) {
    const x = -26.3 - j * 0.89,
      z = roadZ + 5.51 + rand() * 0.31
    const p = worker(m, x, 0.084, z, j % 2 === 1)
    p.rotation.y = 1.35 + rand() * 0.33
  }
  m.box(0x20599c, -27.4, 2.61, roadZ + 5.836, 5.161, 0.164, 1.903)
  for (const x of [-29.6, -25.2]) m.box(iron, x, 1.298, roadZ + 6.577, 0.093, 2.465, 0.107)
  m.finish()
  const cars = [0, 1, 2].map((i) => {
    const p = vehicle(i)
    scene.add(p)
    p.position.z = roadZ + (i === 1 ? -2 : 2)
    if (i === 1) p.rotation.y = PI
    return p
  })
  const lights = [-18, mainX].map((centre) =>
    [-1, 1].map((a) => {
      const mat = new T.MeshBasicMaterial({ color: 0xaa1811 })
      for (const dir of [-1, 1]) {
        const p = new T.Mesh(new T.SphereGeometry(0.113, 8, 6), mat)
        p.position.set(
          (centre < 0 ? centre + a * 4.244 : a > 0 ? platformX + 4.3 : -4.3) + a * 0.16,
          1.555,
          roadZ - a * 4.78 + dir * 0.166,
        )
        scene.add(p)
      }
      return mat
    }),
  )
  const fork = forklift(scene)
  return (s: Sim) => {
    for (const update of repeaters) update(s)
    for (const wheel of cranks) wheel.rotation.z = s.worksGate * PI * 4
    gates.forEach((g, i) => g.position.set(-18 + (i ? 1 : -1) * (1.644 + s.worksGate * 3.35), 0, gateZ - 0.28))
    cars.forEach((c, i) => {
      c.position.x = s.traffic[i]
    })
    lights.forEach((pair, k) =>
      pair.forEach((l, i) =>
        l.color.setHex(
          (k ? mainHeld(s) : s.heldRoad || (!i && mainHeld(s))) && Math.floor(s.elapsed * 2.5) % 2 === i
            ? 0xff2013
            : 0x431b1b,
        ),
      ),
    )
    const loading = s.phase === 'processing' && s.timer > 15
    const time =
      s.phase === 'processing'
        ? loading
          ? 6.2 - clamp((s.timer - 16) / 2, 0, 6.2)
          : clamp((s.timer - 2) / 2, 0, 6.2)
        : s.phase === 'done' && (s.job === 'delivery' || s.job === 'inbound')
          ? s.timer
          : 0
    const f = clamp(time / 3, 0, 1),
      back = clamp((time - 3.2) / 3, 0, 1)
    const bay = s.door ? track(s.car).z : track(DOCK).z
    const x = -23.513 + 4.226 * (f - back)
    fork.m.position.set(x, 1.402, bay)
    fork.load.visible = s.door > 0
    fork.load.position.set(-17.597 - 4.226 * back, 1.394 + 0.22 * clamp((time - 2.92) / 0.28, 0, 1), bay)
  }
}
