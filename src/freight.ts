import { inbound, MILL_TOLERANCE } from './track'
import { loadingMarks } from './loading'
import * as T from 'three'
import { child, Model, v, steel, green, black, glass, ivory, red, yellow, iron, label, PI } from './kit'
import { ELECTRIC, WAGON, MILL, clamp, track, Sim } from './sim'
import { chassis, fitHandbrake, loadingStripe, type Handwheel } from './stock'
import { worker } from './worker'
import { cabSections } from './cab'

// Two driving ends, roof resistors and a diamond pantograph. The contact
// strip rides the same wire height as the section through the station.
export function electricLoco() {
  const m = new Model(),
    links: Model[] = []
  const wheels = chassis(m, ELECTRIC, true, links)
  const blue = 0x175b9c,
    dark = 0x163e6a,
    ochre = 0xffbb20
  const { cabs, band } = cabSections(m, 6.62, [-1, 1])
  band(blue, 2.47, 3.02, 2.32, 13.24)
  band(ivory, 2.19, 3.044, 0.199, 13.25)
  m.box(dark, 0, 1.42, 0, 3.07, 0.26, 13.2)
  m.box(steel, 0, 3.72, 0, 3.08, 0.21, 13.37)
  m.box(iron, 0, 3.883, 0, 2.48, 0.17, 12.54)
  m.box(black, 0, 3.998, 0, 1.85, 0.19, 4.43)
  for (let j = -10; j <= 10; j++) m.box(steel, 0, 4.119, j * 0.208, 1.82, 0.073, 0.065)
  const lamps: T.MeshBasicMaterial[][] = []
  for (const { end: a, shell } of cabs) {
    const z = a * 6.641
    shell.box(ochre, 0, 2.54, z, 2.989, 1.98, 0.087)
    shell.box(dark, 0, 2.969, z + a * 0.058, 2.756, 1.005, 0.092)
    m.box(dark, 0, 3.535, z + a * 0.1, 3.07, 0.094, 0.28)
    label(shell, 'V 43', 0, 2.069, z + a * 0.052, 0.939, 0.354, a > 0 ? 0 : PI, '#173a60')
    const faces = []
    for (const b of [-1, 1]) {
      shell.box(glass, b * 0.671, 2.97, z + a * 0.112, 1.232, 0.809, 0.044)
      shell.line(black, v(b * 0.253, 2.591, z + a * 0.14), v(b * 0.971, 3.095, z + a * 0.14), 0.022)
      const side = b * 1.521
      shell.box(dark, side, 3, a * 5.85, 0.031, 1, 1.22)
      shell.box(glass, b * 1.546, 3, a * 5.85, 0.029, 0.846, 1.075)
      shell.box(dark, side, 2.592, a * 4.592, 0.048, 2.036, 1)
      shell.box(blue, b * 1.555, 2.569, a * 4.592, 0.042, 1.966, 0.872)
      shell.box(glass, b * 1.585, 3, a * 4.592, 0.04, 0.796, 0.66)
      for (const d of [-0.54, 0.54]) {
        const rail = a * 4.592 + d
        m.cyl(steel, b * 1.59, 1.82, rail, 0.024, 1.57)
        for (const y of [1.4, 2.57]) m.cyl(steel, b * 1.55, y, rail, 0.023, 0.11, 'x')
      }
      for (const h of [0.6, 0.905, 1.21]) m.box(steel, 1.41 * b, h, a * 4.592, 0.249, 0.068, 0.82)
    }
    shell.finish()
    for (const d of [-1, 1]) {
      m.box(dark, d * 0.894, 1.58, z + a * 0.074, 0.72, 0.36, 0.15)
      m.box(steel, d * 0.894, 1.58, z + a * 0.152, 0.672, 0.333, 0.032)
    }
    for (const [x, y, diameter] of [
      [-1.04, 1.58, 0.298],
      [1.04, 1.58, 0.298],
      [0, 3.8, 0.38],
      [-0.747, 1.58, 0.219],
      [0.747, 1.58, 0.219],
    ]) {
      const r = diameter / 2
      m.cyl(iron, x, y, z + a * 0.113, r, 0.236, 'z', 20)
      m.cyl(steel, x, y, z + a * 0.236, r * 0.93, 0.039, 'z', 20)
      const light = new T.MeshBasicMaterial()
      const lens = new T.Mesh(new T.CircleGeometry(r * 0.78, 20), light)
      lens.position.set(x, y, z + a * 0.26)
      lens.rotation.y = a > 0 ? 0 : PI
      m.add(lens)
      faces.push(light)
    }
    lamps.push(faces)
    for (let j = -3; j <= 3; j++) {
      m.box(iron, 1.527 * a, 3, j * 1.095, 0.042, 0.946, 0.945)
      for (let i = 0; i < 7; i++) m.box(steel, 1.564 * a, 2.613 + i * 0.123, j * 1.095, 0.051, 0.053, 0.9)
    }
    label(m, 'V 43', a * 1.544, 1.815, 0, 1.17, 0.423, (a * PI) / 2, '#103e71')
    for (const z of [-4.81, -3.11, 3.11, 4.81]) {
      m.cyl(0x8c4128, a * 0.713, 4.122, z, 0.088, 0.341)
      for (let i = 0; i < 4; i++) m.cyl(0x643120, a * 0.713, 4 + i * 0.078, z, 0.139, 0.037)
    }
    m.box(iron, 0, 4.317, a * 3.96, 1.872, 0.094, 2.039)
  }
  for (const a of [-1, 1]) {
    const x = a * 0.558
    for (const b of [-1, 1]) {
      const elbow = v(x, 5.05, 3.96 + b * 1.497)
      m.line(red, v(x, 4.367, 3.96 + b * 0.443), elbow, 0.055)
      m.line(red, elbow, v(x, 5.66, 3.96 + b * 0.132), 0.048)
      m.cyl(red, 0, 5.05, 3.96 + b * 1.497, 0.056, 1.217, 'x')
      m.line(iron, v(x, 4.39, -3.96 + b * 0.309), v(x, 4.48, -3.96 - b * 1.37), 0.053)
    }
    m.line(steel, v(a * 0.96, 5.727, 3.96), v(a * 1.2, 5.54, 3.96), 0.037)
  }
  m.box(iron, 0, 5.717, 3.96, 1.984, 0.1, 0.29)
  m.box(black, 0, 4.529, -3.96, 1.94, 0.089, 0.291)
  return {
    m: m.finish(),
    cabs,
    wheels,
    link: links[0],
    back: m.getObjectByName('Hood coupling')!,
    lights(positive: boolean, front = true, rear = true) {
      lamps.forEach((arr, i) =>
        arr.forEach((mat, j) =>
          mat.color.setHex(
            j < 3
              ? (i === 1) === positive && front
                ? 0xfff5b7
                : 0x626267
              : (i === 1) !== positive && rear
                ? 0xff2112
                : 0x651819,
          ),
        ),
      )
    },
  }
}

function timber(m: Model, x: number, y: number, z: number, logs: boolean) {
  const pile = child(m, x, y, z)
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 5; k++) {
      const dx = (j - 2) * 0.405,
        h = 0.196 + k * 0.378
      if (logs) {
        const length = 8.6 + ((j * 3 + k * 2) % 5) * 0.145
        pile.cyl([0x914826, 0xac592a, 0x814024][(j + k) % 3], dx, h, 0, 0.202, length, 'z', 10)
        for (const a of [-1, 1]) {
          pile.cyl(0xe8b779, dx, h, (a * length) / 2, 0.172, 0.011, 'z', 10)
          pile.cyl(0xc98953, dx, h, a * (length / 2 + 0.009), 0.088, 0.011, 'z', 10)
        }
      } else {
        pile.box((j + k) % 2 ? 0xd99547 : 0xf5bb73, dx, h, 0, 0.393, 0.361, 8.8)
      }
    }
  for (const dz of [-3.24, 3.24]) {
    pile.box(iron, 0, 0.963, dz, 2.071, 1.971, 0.092)
    pile.box(steel, 0, 1.965, dz, 0.481, 0.06, 0.174)
  }
  return pile.finish()
}

export function timberWagon(id = 'G32') {
  const m = new Model(),
    links: Model[] = [],
    handwheels: Handwheel[] = []
  const wheels = chassis(m, WAGON, false, links)
  loadingStripe(m)
  m.box(0x98562a, 0, 1.338, 0, 2.744, 0.114, 11.22)
  for (const a of [-1, 1]) {
    m.box(green, 0, 2.139, a * 5.521, 2.756, 1.621, 0.171)
    for (let j = -2; j <= 2; j++) m.box(iron, j * 0.574, 2.144, a * 5.622, 0.106, 1.62, 0.082)
    m.box(green, a * 1.378, 1.339, 0, 0.09, 0.328, 11.21)
    for (const z of [-4.15, -2.13, 0, 2.13, 4.15]) {
      m.box(green, a * 1.303, 2.041, z, 0.137, 2.313, 0.159)
      m.box(yellow, a * 1.303, 3.185, z, 0.143, 0.11, 0.165)
    }
    label(m, id, a * 1.456, 1.29, 3.052, 1.272, 0.412, (a * PI) / 2, '#123e35')
    fitHandbrake(m, a, handwheels)
  }
  return {
    m: m.finish(),
    wheels,
    link: links[0],
    back: links[1],
    handwheels,
    logs: timber(m, 0, 1.414, 0, true),
    boards: timber(m, 0, 1.414, 0, false),
  }
}

// The travelling bridge follows the wagon within its spotting window.
// The same bundle is lifted off G32, crossed over and set down on sleepers.
export function timberYard(scene: T.Scene, wagon: ReturnType<typeof timberWagon>) {
  const o = track(MILL),
    m = child(scene, o.x, 0, o.z)
  // The adjacent oil curve sweeps the left side of the timber spot.
  loadingMarks(m, MILL_TOLERANCE, -1)
  const orange = 0xef7516,
    teal = 0x12736d
  m.box(0xb9a585, 4, -0.233, 0, 4.53, 0.248, 34)
  for (const z of [-9, 9]) {
    // The near portal spans both the oil curve and the timber road.
    if (z < 0) m.box(teal, -4.84, 6.62, z, 4.305, 0.374, 0.488)
    for (const x of [z < 0 ? -6.75 : -3.32, 6.51]) {
      m.box(0x9d9889, x, 0.189, z, 0.79, 0.712, 0.849)
      m.box(teal, x, 3.447, z, 0.403, 5.815, 0.458)
      for (const d of [-1, 1]) m.line(teal, v(x, 5.103, z), v(x, 6.44, z + d * 1.74), 0.114)
    }
    m.box(teal, 1.56, 6.62, z, 10.42, 0.374, 0.488)
    for (let i = 0; i < 4; i++) m.box(i % 2 ? black : yellow, 6.51, 0.66 + i * 0.241, z, 0.431, 0.241, 0.502)
    label(m, 'F   •   FATELEP', 1.86, 6.585, z + Math.sign(z) * 0.26, 4.86, 0.764, z < 0 ? PI : 0, '#13554c')
  }
  for (const x of [-3.32, 6.51]) {
    m.box(teal, x, 6.407, 0, 0.509, 0.359, 22.72)
    m.box(steel, x, 6.636, 0, 0.177, 0.101, 22.65)
  }
  for (const z of [-3.24, 3.24]) m.box(iron, 4.31, 0.04, z, 2.41, 0.308, 0.357)
  for (const dz of [-11.88, 10.21]) timber(m, 4.402, -0.069, dz, false)
  worker(m, 5.94, -0.09, 6.23, true).rotation.y = PI
  const bridge = child(m)
  for (const z of [-0.624, 0.624]) bridge.box(orange, 1.58, 7.084, z, 10.45, 0.71, 0.339)
  for (const x of [-3.32, 6.51]) {
    bridge.box(iron, x, 6.88, 0, 0.54, 0.36, 2.33)
    for (const z of [-0.87, 0.87]) bridge.cyl(steel, x, 6.865, z, 0.183, 0.694, 'x')
  }
  bridge.box(orange, 5.98, 5.915, 0, 1.31, 1.96, 1.621)
  bridge.box(glass, 5.95, 6.021, 0, 1.383, 1.26, 1.682)
  for (const z of [-0.84, 0.84]) bridge.box(orange, 5.329, 6.041, z, 0.082, 1.28, 0.079)
  const trolley = child(bridge)
  trolley.box(iron, 0, 7.554, 0, 1.731, 0.282, 1.958)
  trolley.cyl(orange, 0, 7.967, 0, 0.431, 1.572, 'z')
  const cable = child(trolley, 0, 7.43)
  for (const x of [-0.508, 0.508]) cable.cyl(black, x, -0.5, 0, 0.029, 1)
  const grab = child(trolley)
  grab.box(orange, 0, 0, 0, 1.57, 0.21, 6.826)
  for (const z of [-3.24, 3.24])
    for (let j = 0; j < 7; j++) grab.box(j % 2 ? yellow : black, (j - 3) * 0.184, -0.17, z, 0.184, 0.192, 0.216)
  for (const item of [cable, grab, trolley, bridge, m]) item.finish()
  return (s: Sim) => {
    const processing = s.phase === 'processing'
    const receiving = inbound(s)
    const t = processing ? Math.max(0, 15 - s.timer * 0.6) : receiving ? s.millTime : 0
    const slide = (start: number, duration: number) => {
      const u = clamp((t - start) / duration, 0, 1)
      return u * u * (3 - 2 * u)
    }
    const z = (s.tail - MILL) * slide(0, 1.8) * (1 - slide(6, 3.6))
    bridge.position.z = z
    const lift = slide(3.4, 2.5),
      across = slide(6, 3.6),
      lower = slide(9.7, 3.3)
    const h = 1.414 + 2.15 * lift - 3.32 * lower
    grab.position.y = h + 2.26 + 2.08 * (1 - slide(1.8, 1.6) + slide(13, 2))
    cable.scale.y = 7.43 - grab.position.y
    trolley.position.x = 4.31 * across
    wagon.logs.visible = receiving && !processing
    wagon.boards.visible = !wagon.logs.visible
    const load = wagon.logs.visible ? wagon.logs : wagon.boards
    load.position.set(trolley.position.x, h, t > 0 ? z + MILL - s.tail : 0)
  }
}
