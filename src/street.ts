import { pane } from './glazing'
import { mainX, platformX, outerX, betweenTracks } from './gauge'
import * as T from 'three'
import { Model, PI, black, iron, steel, red, ivory, yellow, glass, green, child, shadow, rand } from './kit'
import { railRepeater, roadSignal, crossingCabinet } from './crossing'
import { worker } from './worker'
import { crate } from './stock'
import { gateZ, mainHeld, railGreen, roadZ, cabinetZ, cabinetX, Sim, DOCK, track, clamp } from './sim'

export function vehicle(type: number, variant = 0) {
  const bus = type === 0,
    truck = type === 1
  const body = (
    bus
      ? [0x1479b5, 0x327863, 0xbc4a36, 0x2d5a79, 0xc17b2b, 0x668aaa]
      : truck
        ? [0x228477, 0x5b859c, 0x8c4231, 0xc9a45b, 0x516c40, 0x375364]
        : [0xd74b22, 0x3e7083, 0xe3ddc2, 0x7d552a, 0x5b849a, 0x4d755a]
  )[variant]
  const m = new Model()
  const len = [10, 6, 4.2][type],
    d = bus || truck ? 2.34 : 1.73
  m.box(body, 0, bus || truck ? 0.833 : 0.688, 0, len, bus || truck ? 1.08 : 0.805, d)
  if (bus) {
    m.box(ivory, 0, 2.062, 0, len, 1.38, d)
    m.profile(
      ivory,
      [
        [-1.17, 0],
        [-1.137, 0.12],
        [-0.996, 0.203],
        [-0.73, 0.229],
        [0.73, 0.229],
        [0.996, 0.203],
        [1.137, 0.12],
        [1.17, 0],
      ],
      0,
      2.745,
      0,
      len,
      0.022,
      PI / 2,
    )
    for (const x of [-3, 0, 3]) {
      m.box(0xd6c5a5, x, 3, 0, 1.3, 0.14, 1.18)
      m.box(0xfaf0d7, x, 3.075, 0, 1.21, 0.06, 1.09)
    }
    m.box(body, 5.043, 1.42, 0, 0.12, 0.23, 2.34)
    m.box(steel, 5.073, 1.26, 0, 0.074, 0.043, 2.34)
    m.box(iron, 5.04, 2.83, 0, 0.05, 0.224, 1.56)
    m.part(pane, 0x16292e, 5.076, 2.83, 0, 0.04, 0.182, 1.475)
    m.box(0x282e2e, 5.026, 0.936, 0, 0.068, 0.45, 0.897)
    for (let j = 0; j < 5; j++) m.box(0x657077, 5.064, 0.77 + j * 0.08, 0, 0.025, 0.027, 0.877)
    m.box(0xb9c0bd, 5.074, 0.531, 0, 0.077, 0.118, 2.404)
    m.box(iron, 5.075, 2.117, 0, 0.078, 1.245, 2.22, 0, 0, 0.087)
    m.box(ivory, 5.125, 2.117, 0, 0.046, 1.236, 0.052, 0, 0, 0.087)
    for (const a of [-1, 1]) {
      m.part(pane, glass, -5.015, 2.19, 0.522 * a, 0.049, 1.04, 1.01)
      m.part(pane, glass, 5.112, 2.12, 0.549 * a, 0.05, 1.13, 1.025, 0, 0, 0.087)
      m.box(iron, 5.029, 0.883, 0.808 * a, 0.098, 0.24, 0.59)
      m.box(0xf89f24, 5.085, 0.883, 1.006 * a, 0.055, 0.16, 0.119)
      for (const z of [0.63, 0.827]) m.box(ivory, 5.086, 0.883, a * z, 0.054, 0.16, 0.164)
      m.box(0xe9d5a4, 5.026, 2.826, 0.976 * a, 0.051, 0.09, 0.21)
      m.box(iron, 5.19, 1.76, 0.53 * a, 0.035, 0.032, 0.76, 0.27)
      m.box(iron, 5.2, 1.605, 0.55 * a, 0.035, 0.035, 0.55, 0.65)
      m.box(iron, 4.76, 2.54, a * 1.3, 0.06, 0.065, 0.51)
      m.box(iron, 4.76, 2.31, a * 1.49, 0.12, 0.43, 0.22)
      m.box(0xcfd8d6, 4.69, 2.31, a * 1.49, 0.031, 0.37, 0.18)
      m.box(ivory, 0, 1.31, a * 1.176, 9.96, 0.049, 0.015)
      m.box(steel, 0, 2.741, a * 1.182, 9.994, 0.049, 0.057)
      m.box(steel, 0, 0.447, a * 1.172, 9.9, 0.054, 0.023)
      for (const x of [-1.4, 0, 1.4]) {
        m.box(0x204551, x, 0.783, 1.172 * a, 0.026, 0.612, 0.016)
        m.box(steel, x + 0.65, 0.959, 1.177 * a, 0.15, 0.038, 0.023)
      }
      for (let i = 0; i < 6; i++) m.box(iron, -4.47, 0.648 + i * 0.08, 1.181 * a, 0.846, 0.037, 0.034)
    }
    for (let k = 0; k < 8; k++)
      for (const a of [-1, 1]) {
        m.part(pane, glass, k * 1.205 - 4.2, 2.188, a * 1.17, 1.127, 1.09, 0.051)
        m.box(iron, k * 1.205 - 4.2, 2.429, a * 1.2, 1.123, 0.029, 0.024)
      }
    for (const x of [-2.51, 3.686]) {
      m.box(iron, x, 1.673, 1.213, 1.016, 2.369, 0.066)
      for (const a of [-1, 1]) {
        m.part(pane, glass, x + a * 0.249, 1.81, 1.255, 0.388, 1.715, 0.027)
        m.box(steel, x + a * 0.249, 0.728, 1.255, 0.388, 0.18, 0.027)
      }
    }
  } else if (truck) {
    const cover = [0xc9aa79, 0xbca077, 0x777851, 0xa69b80, 0xdec493, 0x747052][variant]
    m.box(cover, -1.039, 2.033, 0, 4, 2.08, 2.413)
    for (const a of [-1, 1]) {
      m.box(cover, -1.039, 3.145, a * 0.949, 4, 0.208, 0.586, a * 0.52)
      m.box(body, -1.039, 1.327, a * 1.215, 4.01, 0.71, 0.095)
      for (let i = 0; i < 5; i++) {
        m.box(0x413b30, -2.91 + i * 0.93, 2.35, a * 1.21, 0.039, 1.39, 0.031)
        m.box(iron, -2.91 + i * 0.93, 1.32, a * 1.274, 0.07, 0.71, 0.041)
      }
    }
    m.box(cover, -1.039, 3.303, 0, 4, 0.131, 1.51)
    m.box(body, -3.08, 1.327, 0, 0.098, 0.71, 2.47)
    for (const a of [-1, 1]) {
      m.box(iron, -3.147, 1.32, 1.07 * a, 0.051, 0.74, 0.092)
      m.box(steel, -3.142, 1.016, 0.756 * a, 0.066, 0.074, 0.29)
      m.box(0x413b30, -3.054, 2.37, 1.05 * a, 0.042, 1.44, 0.049)
      m.box(0x705e43, -3.059, 2.328, 0.504 * a, 0.039, 1.695, 0.051, 0.671 * a)
      m.box(iron, 2.69, 2.13, 1.25 * a, 0.079, 0.066, 0.41)
      m.box(iron, 2.69, 2.015, 1.437 * a, 0.106, 0.39, 0.19)
    }
    for (let i = 0; i < 4; i++) m.box(iron, 2.978, 0.96 + i * 0.117, 0, 0.082, 0.062, 1.26)
    m.box(body, 2.072, 1.571, 0, 1.77, 1.925, 2.314)
    for (const a of [-1, 1]) m.part(pane, glass, 2.017, 1.97, a * 1.156, 1.396, 0.741, 0.037)
  } else {
    // Narrow roof, raked windscreen and boot above the rear axle.
    m.profile(
      body,
      [
        [-1.52, 0],
        [-1.064, 0.513],
        [0.589, 0.513],
        [1.137, 0],
      ],
      0,
      1.08,
      0,
      1.61,
    )
    m.box(body, -0.237, 1.618, 0, 1.71, 0.079, 1.625)
    m.part(pane, glass, 0.87, 1.338, 0, 0.045, 0.69, 1.51, 0, 0, 0.817)
    m.part(pane, glass, -1.296, 1.338, 0, 0.046, 0.615, 1.51, 0, 0, -0.73)
    m.box(iron, 2.095, 0.842, 0, 0.046, 0.29, 1.59)
    for (let i = 0; i < 4; i++) m.box(steel, 2.121, 0.765 + i * 0.054, 0, 0.022, 0.021, 0.87)
    for (const a of [-1, 1]) {
      m.box(steel, 2.113 * a, 0.51, 0, 0.135, 0.13, 1.782)
      m.part(pane, glass, -0.218, 1.329, 0.803 * a, 1.58, 0.439, 0.022)
      m.box(body, -0.195, 1.335, 0.819 * a, 0.077, 0.52, 0.032)
      m.box(steel, -0.187, 1.084, 0.869 * a, 2.607, 0.037, 0.034)
      m.box(steel, 0.726, 1.165, a * 0.91, 0.116, 0.121, 0.215)
      for (const x of [-0.994, -0.096]) m.box(steel, x, 0.951, a * 0.876, 0.17, 0.041, 0.039)
    }
  }
  for (const a of [-1, 1]) {
    if (truck) m.part(pane, glass, len / 2, 1.987, 0.542 * a, 0.071, 0.726, 1.03)
    if (!bus) m.box(ivory, len / 2 + 0.015, 0.883, 0.632 * a, 0.055, 0.157, 0.314)
    m.box(red, -len / 2, 0.841, (bus || truck ? 0.86 : 0.589) * a, 0.056, 0.167, 0.262)
    if (bus || truck) m.box(0xf89f24, -len / 2, 0.841, 1.06 * a, 0.051, 0.162, 0.114)
    for (const k of [-1, 1]) {
      const r = type === 2 ? 0.319 : 0.466,
        x = k * len * 0.318
      m.cyl(black, x, r, a * d * 0.447, r, 0.285, 'z', 16)
      m.cyl(steel, x, r, a * (d * 0.447 + 0.155), r * 0.6, 0.061, 'z', 12)
      m.cyl(iron, x, r, a * (d * 0.447 + 0.191), r * 0.427, 0.022, 'z', 12)
      m.cyl(steel, x, r, a * (d * 0.447 + 0.214), r * 0.28, 0.039, 'z', 12)
    }
  }
  m.box(iron, len / 2, 0.529, 0, 0.162, 0.142, d + 0.032)
  if (bus || truck) m.box(iron, -len / 2, 0.529, 0, 0.162, 0.142, d + 0.032)
  for (const a of [-1, 1]) m.box(0xeae3c9, (len / 2 + 0.048) * a, 0.682, 0, 0.048, 0.13, 0.49)
  shadow(m, 0, 0.009, 0, len * 1.423, d * 1.5)
  return m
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
  const update = gatePost
    ? railRepeater(scene, shaftX, gateZ + 0.71, direction, true)
    : railRepeater(scene, x, roadZ - direction * 5.78, direction)
  return (s: Sim) => update(railGreen(s, main))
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
  for (const side of [-1, 1]) crossingCabinet(scene, cabinetX, cabinetZ(side === 1), 'W', side)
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
    const p = vehicle(i).finish()
    scene.add(p)
    p.position.z = roadZ + (i === 1 ? -2 : 2)
    if (i === 1) p.rotation.y = PI
    return p
  })
  const lights = [-18, mainX].map((centre) =>
    [-1, 1].map((a) => {
      const x = centre < 0 ? centre + a * 4.244 : a > 0 ? platformX + 4.3 : -4.3
      return roadSignal(scene, x, roadZ - a * 4.78, a)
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
    const held = mainHeld(s)
    lights.forEach((pair, k) =>
      pair.forEach((update, i) => update(k ? held : s.heldRoad || (!i && held), s.elapsed)),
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
