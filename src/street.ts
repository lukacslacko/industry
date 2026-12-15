import * as T from 'three'
import { Model, PI, black, iron, steel, red, ivory, yellow, glass, green, label, child, shadow, rand } from './kit'
import { crate } from './stock'
import { collecting, mainHeld, roadZ, cabinetZ, Sim, DOCK, track, clamp } from './sim'

function vehicle(type: number) {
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
export function workerBody(m: Model, x: number, y: number, z: number, vest = false) {
  const p = child(m, x, y, z)
  const navy = 0x233d64,
    coat = vest ? 0xff7216 : navy
  if (vest) for (const a of [-1, 1]) p.box(ivory, 0.145, 1.188, a * 0.136, 0.024, 0.469, 0.048)
  p.box(coat, 0, 1.097, 0, 0.295, 0.668, 0.421)
  p.box(vest ? ivory : iron, 0, 0.943, 0, 0.307, 0.068, 0.438)
  p.cyl(0xc98951, 0, 1.563, 0, 0.147, 0.279, 'y', 8)
  p.box(0xdea16e, 0.13, 1.543, 0, 0.086, 0.062, 0.054)
  p.cyl(vest ? navy : yellow, 0, 1.739, 0, 0.178, 0.166, 'y', 10, 0.746)
  p.cyl(vest ? navy : yellow, 0.027, 1.685, 0, 0.208, 0.039)
  return p
}
export function worker(m: Model, x: number, y: number, z: number, vest = false) {
  const p = workerBody(m, x, y, z, vest)
  const navy = 0x233d64
  for (const a of [-1, 1]) {
    p.box(black, 0.046, 0.083, a * 0.128, 0.309, 0.169, 0.151)
    p.box(navy, 0, 0.474, a * 0.122, 0.212, 0.693, 0.182, 0, 0, a * 0.068)
    p.box(ivory, 0, 0.296, a * 0.121, 0.221, 0.047, 0.191)
    p.box(navy, -0.024, 1.131, a * 0.258, 0.159, 0.431, 0.145, 0, 0, -0.128)
    p.box(navy, 0.09, 0.864, a * 0.257, 0.35, 0.15, 0.14, 0, 0, -0.4)
    p.box(yellow, 0.263, 0.82, a * 0.253, 0.138, 0.143, 0.128)
  }
  return p.finish()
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
export function street(scene: T.Scene) {
  const m = child(scene)
  m.box(0x565558, 0, -0.152, roadZ, 232, 0.275, 8.416)
  for (let i = -25; i <= 25; i++) {
    const x = i * 4.14
    if (x < -20 || (x > -15 && x < -2) || x > 13) m.box(ivory, x, -0.009, roadZ, 2, 0.009, 0.1)
  }
  for (const a of [-1, 1]) {
    for (const x of [-62, 60]) {
      m.box(0xb6ab91, x, -0.118, roadZ + a * 4.96, 77, 0.39, 1.45)
      m.box(ivory, x, -0.011, roadZ + a * 3.93, 77, 0.018, 0.11)
    }
    for (const centre of [-18, 5.45]) {
      const x = centre + a * (centre < 0 ? 4.244 : 2.72),
        z = roadZ - a * 4.78
      m.cyl(iron, x, 1.646, z, 0.047, 3.39)
      for (const sign of [-1, 1]) {
        m.box(red, x, 2.68, z, 0.086, 1.845, 0.247, sign * 0.59)
        m.box(ivory, x, 2.68, z, 0.094, 1.721, 0.158, sign * 0.59)
      }
      m.box(iron, x, 1.537, z, 0.296, 0.506, 0.667)
    }
    m.box(steel, -18 + 3.347 * a, 1.44, roadZ + 11, 0.31, 3.46, 0.312)
    for (let i = 0; i < 6; i++)
      m.box(i % 2 ? yellow : black, -18 + 3.347 * a, 0.071 + i * 0.244, roadZ + 11, 0.334, 0.236, 0.345)
  }
  const gates = [-1, 1].map((a) => {
    const g = child(scene)
    g.box(green, 0, 1.501, 0, 3.25, 3.127, 0.118)
    for (let i = 0; i < 5; i++) g.box(0x329689, (i - 2) * 0.61, 1.488, 0, 0.057, 3.136, 0.177)
    g.box(0x135547, 0, 1.499, -0.097, 4.275, 0.109, 0.098, 0, 0, -a * 0.746)
    return g.finish()
  })
  for (const side of [-1, 1]) {
    const cabinet = child(scene, -15.123, 0, cabinetZ(side === 1))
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
  worker(m, 15.84, 0.362, 14.82, true).rotation.y = PI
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
  const lights = [-18, 5.45].map((centre) =>
    [-1, 1].map((a) => {
      const mat = new T.MeshBasicMaterial({ color: 0xaa1811 })
      for (const dir of [-1, 1]) {
        const p = new T.Mesh(new T.SphereGeometry(0.113, 8, 6), mat)
        p.position.set(centre + a * (centre < 0 ? 4.244 : 2.72), 1.555, roadZ - a * 4.78 + dir * 0.166)
        scene.add(p)
      }
      return mat
    }),
  )
  const fork = forklift(scene)
  return (s: Sim) => {
    const open =
      s.job === 'shed'
        ? 0
        : collecting(s)
          ? s.phase === 'draw' && !s.heldRoad
            ? 1 - clamp(s.timer / 2.25, 0, 1)
            : Number(
                !['setting', 'assemble', 'stow', 'dispatch', 'departure', 'withdraw', 'done'].includes(s.phase),
              )
          : s.phase === 'protect'
            ? clamp(s.timer / 2.25, 0, 1)
            : Number(['spot', 'mill', 'line', 'throw', 'pump', 'transfer', 'withdraw', 'done'].includes(s.phase))
    gates.forEach((g, i) => g.position.set(-18 + (i ? 1 : -1) * (1.644 + open * 3.35), 0, roadZ + 11))
    cars.forEach((c, i) => {
      c.position.x = s.traffic[i]
    })
    lights.forEach((pair, k) =>
      pair.forEach((l, i) =>
        l.color.setHex(
          (k ? mainHeld(s) : s.heldRoad) && Math.floor(s.elapsed * 2.5) % 2 === i ? 0xff2013 : 0x431b1b,
        ),
      ),
    )
    const time = s.phase === 'done' && (s.job === 'delivery' || s.job === 'inbound') ? s.timer : 0
    const f = clamp(time / 3, 0, 1),
      back = clamp((time - 3.2) / 3, 0, 1)
    const bay = s.door ? track(s.car).z : track(DOCK).z
    const x = -23.513 + 4.226 * (f - back)
    fork.m.position.set(x, 1.402, bay)
    fork.load.visible = s.door > 0
    fork.load.position.set(-17.597 - 4.226 * back, 1.394 + 0.22 * clamp((time - 2.92) / 0.28, 0, 1), bay)
  }
}
