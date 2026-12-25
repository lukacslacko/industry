import { dieselPaint, type Livery } from './liveries'
import { stepAlong, signs, grabX, grabZ, wagonBrakeZ, dieselBrakeZ } from './steps'
import { dieselAxle, wagonAxle } from './track'
import * as T from 'three'
import {
  Model,
  PI,
  child,
  v,
  iron,
  black,
  steel,
  steelLight,
  yellow,
  ivory,
  red,
  scarlet,
  shadow,
  surface,
  decal,
  label,
  panel,
} from './kit'
import { ENGINE, WAGON, vehiclePose, track, Route, stepZ } from './sim'

const rubber = 0x1e2127,
  frame = 0x373538
const stripes = surface(768, 192, (c) => {
  c.fillStyle = '#bc2417'
  c.fillRect(0, 0, 768, 192)
  c.strokeStyle = '#fff3d7'
  c.lineWidth = 63
  for (let i = -1; i < 5; i++)
    for (const sign of [-1, 1]) {
      c.beginPath()
      c.moveTo(384 + sign * (i * 147 + 10), -10)
      c.lineTo(384 + sign * (i * 147 + 140), 202)
      c.stroke()
    }
})
const lamp = new T.MeshBasicMaterial({ color: 0xfff4c6 })
const glow = surface(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 2, 64, 64, 64)
  g.addColorStop(0, '#fffefa')
  g.addColorStop(0.3, '#ffca6399')
  g.addColorStop(1, '#ff9b2600')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
})
export const windowMat = new T.MeshPhongMaterial({
  color: 0x437da2,
  specular: 0x7492a6,
  shininess: 14,
  transparent: true,
  opacity: 0.116,
  depthWrite: false,
})

// The signed stroke selects the vehicle end. Both buffer faces move
// together, with the opposite end and the bolted sleeves left in place.
export function pressBuffers(body: T.Object3D, stroke: number) {
  for (const part of body.children) {
    const end = part.userData.bufferFace
    if (end) part.position.z = stroke * end > 0 ? -stroke / 2 : 0
  }
}

export function chassis(m: Model, length: number, engine = false, links?: Model[]) {
  runningSteps(m, length)
  const end = length / 2 - 0.63
  m.box(iron, 0, 1.14, 0, 2.64, 0.34, end * 2)
  m.box(black, 0, 0.86, 0, 1.16, 0.5, end * 1.9)
  const wheels: { axle: Model; offset: number }[] = []
  const centers = engine
    ? length > ENGINE
      ? [-5.18, -2.97, 2.97, 5.18]
      : [-dieselAxle, -2.05, 2.05, dieselAxle]
    : [-wagonAxle, wagonAxle]
  for (const z of centers) {
    const axle = child(m, 0, 0.46, z)
    axle.userData.axle = true
    axle.cyl(iron, 0, 0, 0, 0.098, 2.2, 'x')
    for (const a of [-1, 1]) {
      axle.cyl(steelLight, a * 0.748, 0, 0, 0.46, 0.14, 'x', 32)
      axle.cyl(iron, a * 0.685, 0, 0, 0.489, 0.035, 'x', 32)
      axle.cyl(black, a * 0.825, 0, 0, 0.418, 0.04, 'x', 32)
      axle.cyl(0x484142, a * 0.849, 0, 0, 0.335, 0.05, 'x', 24)
      axle.cyl(steel, a * 0.887, 0, 0, 0.165, 0.14, 'x', 16)
      axle.box(0xb5a172, a * 0.883, 0.278, 0, 0.02, 0.077, 0.038)
      m.box(frame, a * 1.06, 0.665, z, 0.19, 0.37, 1.3)
      m.box(black, a * 1.06, 0.49, z, 0.32, 0.41, 0.43)
      m.box(0x535154, a * 1.23, 0.48, z, 0.048, 0.33, 0.34)
      m.cyl(frame, a * 1.27, 0.48, z, 0.115, 0.06, 'x', 8)
      for (const sign of [-1, 1]) {
        m.box(iron, a * 1.12, 0.55, z + sign * 0.255, 0.1, 0.46, 0.065)
        for (let j = 0; j < 5; j++)
          m.cyl(j % 2 ? iron : 0x5d5550, a * 1.087, 0.788 + j * 0.046, z + sign * 0.41, 0.139, 0.035, 'y', 10)
      }
    }
    wheels.push({ axle: axle.finish('detail'), offset: z })
    shadow(m, 0, -0.082, z, 4.7, 2, 0.7)
  }
  for (const a of [-1, 1]) {
    m.box(frame, a * 1.32, 1.2, 0, 0.12, 0.23, end * 2)
    m.box(engine ? 0x9a281d : iron, 0, 0.91, a * (end - 0.087), 2.8, 0.73, 0.17)
    if (engine) decal(m, stripes, 0, 0.914, a * (end + 0.003), 2.8, 0.715, a > 0 ? 0 : PI, true)
    const plungers = child(m)
    plungers.userData.bufferFace = (a * length) / 2
    for (const side of [-1, 1]) {
      const x = side * 0.88
      m.box(black, x, 1.02, a * (end + 0.05), 0.42, 0.41, 0.11)
      for (const dx of [-0.155, 0.155])
        for (const y of [0.875, 1.165]) m.cyl(steel, x + dx, y, a * (end + 0.119), 0.026, 0.032, 'z', 6)
      m.cyl(iron, x, 1.02, a * (end + 0.205), 0.17, 0.26, 'z', 16)
      plungers.cyl(steel, x, 1.02, a * (end + 0.425), 0.127, 0.24, 'z', 16)
      plungers.cyl(0x35343b, x, 1.02, a * (end + 0.572), 0.286, 0.1, 'z', 24)
      plungers.cyl(0x49474b, x, 1.02, a * (end + 0.619), 0.262, 0.022, 'z', 24)
    }
    plungers.finish('detail')
    m.box(iron, 0, 0.988, a * (end + 0.063), 0.33, 0.38, 0.13)
    m.cyl(steel, 0, 0.99, a * (end + 0.2), 0.097, 0.22, 'z')
    m.torus(black, 0, 0.988, a * (end + 0.317), 0.094, 0.047, 'x')
    const screw = child(m, 0, 0.983, a * (end + 0.317))
    screw.torus(steel, 0, -0.153, 0, 0.074, 0.026)
    screw.cyl(iron, 0, -0.312, 0, 0.048, 0.247)
    for (let j = 0; j < 5; j++) screw.cyl(steel, 0, -0.234 - j * 0.035, 0, 0.049, 0.012)
    screw.torus(0x524942, 0, -0.505, 0, 0.102, 0.037)
    screw.cyl(0xe8ad3a, 0, -0.311, 0.082, 0.019, 0.252, 'z')
    screw.finish('detail')
    if (!engine || a === 1) links?.push(screw)
    else screw.name = 'Hood coupling'
    for (let i = 0; i < 8; i++) {
      const ang = (PI * i) / 8
      m.cyl(
        black,
        0.394 + 0.087 * Math.sin(ang),
        0.937 - i * 0.065,
        a * (end + 0.096 + 0.182 * Math.sin(ang)),
        0.035,
        0.096,
        'y',
      )
    }
    m.box(red, 0.393, 0.918, a * (end + 0.12), 0.22, 0.055, 0.09)
  }
  shadow(m, 0, -0.086, 0, 5.2, length * 1.32)
  return wheels
}

function lampUnit(m: Model, x: number, y: number, z: number, a: number) {
  m.cyl(black, x, y, z, 0.173, 0.18, 'z', 24)
  m.cyl(steel, x, y, z + a * 0.098, 0.146, 0.035, 'z', 24)
  const disc = new T.Mesh(new T.CircleGeometry(0.118, 28), lamp)
  disc.position.set(x, y, z + a * 0.12)
  disc.rotation.y = a > 0 ? 0 : PI
  m.add(disc)
  const flare = decal(m, glow, x, y, z + a * 0.128, 0.64, 0.64, disc.rotation.y)
  flare.material.blending = T.AdditiveBlending
  return flare
}

export function engine(id = 'D  07', livery: Livery = 'red') {
  const base = new T.Color(dieselPaint[livery])
  const shade = (original: number, light: number) => livery === 'red' ? original : base.clone().multiplyScalar(light).getHex()
  const body = shade(red, 1), trim = shade(scarlet, 1.18)
  const links: Model[] = []
  const handwheels: Handwheel[] = []
  const m = new Model(),
    wheels = chassis(m, ENGINE, true, links)
  m.box(0x49474a, 0, 1.38, 0, 2.94, 0.17, 10.36)
  m.box(steel, 0, 1.48, 0, 2.92, 0.042, 10.32)
  for (const a of [-1, 1]) {
    fitHandbrake(m, a, handwheels, dieselBrakeZ)
    m.box(frame, a * 1.13, 0.65, 0, 0.5, 0.76, 2.17)
    m.box(0x555154, a * 1.385, 0.65, 0, 0.035, 0.616, 1.98)
    for (const z of [-0.84, 0.84]) m.box(iron, a * 1.404, 0.65, z, 0.035, 0.725, 0.063)
    for (const z of [-2.92, 2.92]) m.box(iron, a * 1.08, 0.69, z, 0.21, 0.244, 2.48)
  }

  // Keep both walkways visible past the narrow, low radiator housing.
  const hood = child(m, 0, 1.5 * (1 - 0.59), 0)
  hood.scale.set(0.63, 0.59, 1)
  // Long hood with chamfered top, split access panels and louvers.
  hood.profile(
    body,
    [
      [-0.964, 0],
      [0.964, 0],
      [0.964, 1.42],
      [0.767, 1.574],
      [-0.767, 1.574],
      [-0.964, 1.42],
    ],
    0,
    1.51,
    -1.617,
    5.84,
    0.018,
  )
  hood.box(shade(0xb2261a, 0.71), 0, 2.23, -4.575, 1.54, 1.106, 0.037)
  hood.box(shade(0x421b19, 0.095), 0, 2.24, -4.6, 1.43, 1.014, 0.035)
  for (let i = 0; i < 12; i++) hood.box(shade(0xa82419, 0.56), 0, 1.76 + 0.085 * i, -4.632, 1.48, 0.034, 0.087, -0.12)
  hood.box(body, 0, 2.236, -4.668, 0.06, 1.06, 0.052)
  const flares = [lampUnit(m, 0, 2.41, -4.625, -1)]
  m.box(shade(0xbf231d, 0.75), 0, 1.764, 4.51, 1.36, 0.55, 1.01)
  for (const a of [-1, 1]) {
    for (const s of [-1, 1]) flares.push(lampUnit(m, s * 0.568, 1.67, a * 5.037, a))
    for (let j = 0; j < 6; j++) {
      const z = -3.996 + j * 0.954
      hood.box(shade(0x872119, 0.36), a * 0.984, 2.22, z, 0.03, 1.3, 0.927)
      hood.box(j % 2 ? trim : shade(0xd62c1d, 0.95), a * 1.002, 2.22, z, 0.03, 1.279, 0.902)
      for (const h of [1.8, 2.58]) hood.box(shade(0x6c211b, 0.25), a * 1.03, h, z - 0.423, 0.041, 0.128, 0.034)
      for (let k = 0; k < 9; k++) {
        const h = 1.86 + k * 0.098
        if (h > 2.18 && h < 2.53) continue
        hood.box(shade(0x711c16, 0.27), a * 1.021, h, z, 0.016, 0.054, 0.625)
        hood.box(shade(0xeb4227, 1.28), a * 1.044, h + 0.025, z, 0.059, 0.034, 0.67, 0, 0, a * 0.26)
      }
      hood.box(shade(0x6f211c, 0.25), a * 1.039, 2.1, z + 0.377, 0.036, 0.194, 0.026)
      hood.box(shade(0xa02119, 0.51), 0, 3.105, z, 1.435, 0.016, 0.025)
    }
    hood.box(ivory, a * 1.022, 2.367, -1.6, 0.023, 0.207, 5.796)
    m.box(ivory, a * 0.685, 1.866, 4.527, 0.04, 0.123, 0.96)
    for (const z of [-4.37, -3.41, -2.45, -1.49, -0.53, 0.43]) {
      hood.cyl(shade(0x6b211a, 0.24), a * 1.026, 2.7, z, 0.025, 0.042, 'x', 6)
      hood.cyl(shade(0x6b211a, 0.24), a * 1.026, 1.7, z, 0.025, 0.042, 'x', 6)
      hood.box(shade(0xf24426, 1.35), a * 0.736, 3.098, z + 0.21, 0.019, 0.013, 0.91)
    }
    for (const z of [-3.84, -1.17, 0.525]) hood.torus(iron, a * 0.535, 3.114, z, 0.068, 0.019, 'x')
    // Walkway and slim vertical ladder with recessed treads.
    for (const z of [-5.04, -3.55, -1.79, 0.015, 1.21, 4.971]) m.cyl(yellow, a * 1.411, 1.972, z, 0.027, 1.051)
    m.line(yellow, v(a * 1.411, 2.49, -5.04), v(a * 1.411, 2.49, 1.21), 0.03)
    m.line(yellow, v(a * 1.411, 2.49, 4.03), v(a * 1.411, 2.49, 4.974), 0.03)
    for (const z of [stepZ - 0.298, stepZ + 0.298]) {
      m.box(iron, a * 1.45, 0.902, z, 0.087, 1.21, 0.051)
      m.cyl(yellow, a * 1.532, 2.33, z, 0.023, 1.81)
      for (const h of [1.48, 3.222]) m.cyl(yellow, a * 1.471, h, z, 0.026, 0.165, 'x')
    }
    for (const h of [0.35, 0.712, 1.073, 1.439]) {
      m.box(iron, a * 1.423, h, stepZ, 0.142, 0.067, 0.566)
      m.box(yellow, a * 1.498, h + 0.008, stepZ, 0.015, 0.046, 0.566)
    }
  }
  hood.finish()
  // Stack against the cab, clear of the driver's forward view.
  m.cyl(shade(0xba211b, 0.68), -0.385, 3.052, 0.892, 0.109, 1.29)
  m.cyl(shade(0x76271d, 0.32), -0.385, 3.65, 0.892, 0.13, 0.059)
  m.cyl(iron, -0.385, 3.82, 0.892, 0.106, 0.264)
  m.cyl(black, -0.385, 3.96, 0.892, 0.163, 0.048)

  const doors: Model[] = [],
    panes: T.Mesh[] = []
  // Cab shell. Real openings give the driver an unobstructed side and rear view.
  m.box(0x47413b, 0, 1.542, 2.685, 2.886, 0.1, 2.81)
  for (const a of [-1, 1]) {
    const z = 2.685 + a * 1.352
    m.box(body, 0, 2.06, z, 2.895, 1.084, 0.113)
    m.box(shade(0x85251b, 0.38), 0, 2.593, z, 2.87, 0.071, 0.141)
    m.box(body, 0, 3.923, z, 2.886, 0.216, 0.136)
    for (const x of a === 1 ? [-1.373, 0, 1.373] : [-1.373, 1.373]) m.box(body, x, 3.18, z, 0.134, 1.32, 0.121)
    if (a === -1) {
      for (const h of [2.645, 3.785]) m.box(rubber, 0, h, z, 2.61, 0.056, 0.146)
      for (const x of [-1.284, 1.284]) {
        m.box(rubber, x, 3.214, z, 0.052, 1.16, 0.149)
        for (const k of [-1, 1])
          m.box(rubber, x * 0.977, 3.214 + k * 0.538, z, 0.06, 0.148, 0.148, 0, 0, -Math.sign(x) * k * 0.78)
      }
      panel(m, windowMat, 0, 3.214, z, 2.54, 1.11, 0.007)
      m.line(black, v(0.938, 3.795, z - 0.092), v(1.194, 3.106, z - 0.092), 0.015)
      m.line(black, v(1.075, 3.459, z - 0.104), v(1.222, 2.86, z - 0.104), 0.018)
    } else
      for (const x of [-0.68, 0.68]) {
        for (const h of [2.645, 3.785]) m.box(rubber, x, h, z, 1.22, 0.045, 0.13)
        for (const d of [-0.601, 0.601]) m.box(rubber, x + d, 3.215, z, 0.039, 1.16, 0.131)
        panel(m, windowMat, x, 3.214, z, 1.195, 1.134, 0.007)
        m.line(black, v(x + 0.225, 3.796, z + a * 0.082), v(x + 0.481, 3.131, z + a * 0.082), 0.013)
        m.line(black, v(x + 0.437, 3.483, z + a * 0.089), v(x + 0.514, 2.855, z + a * 0.089), 0.016)
      }
    m.box(body, a * 1.399, 2.055, 2.114, 0.105, 1.09, 1.477)
    const door = child(m)
    door.box(body, a * 1.399, 2.055, 3.387, 0.105, 1.09, 1.1)
    m.box(body, a * 1.399, 3.91, 2.69, 0.116, 0.23, 2.68)
    for (const p of [1.42, 2.82, 3.93]) m.box(body, a * 1.398, 3.195, p, 0.114, 1.288, 0.095)
    for (const zc of [2.12, 3.377]) {
      const d = zc < 3 ? 1.259 : 1.013
      const frame = zc < 3 ? m : door
      for (const h of [2.62, 3.785]) frame.box(rubber, a * 1.396, h, zc, 0.122, 0.048, d)
      const glass = panel(frame, windowMat, a * 1.395, 3.201, zc, 0.007, 1.16, d)
      if (zc > 3) panes.push(glass)
    }
    door.box(shade(0x9a2019, 0.46), a * 1.461, 2.064, 3.35, 0.028, 1.051, 0.94)
    door.box(trim, a * 1.484, 2.065, 3.35, 0.025, 1.014, 0.893)
    door.box(iron, a * 1.509, 2.423, 3.702, 0.062, 0.047, 0.203)
    doors.push(door.finish())
    label(m, id, a * 1.458, 2.245, 2.112, 0.696, 0.214, (a * PI) / 2, '#351e18')
  }
  m.profile(
    ivory,
    [
      [-1.545, 0],
      [1.545, 0],
      [1.37, 0.175],
      [-1.37, 0.175],
    ],
    0,
    4.01,
    2.685,
    3.022,
    0.025,
  )
  m.box(0x4f4f46, 0, 3.962, 2.68, 2.711, 0.079, 2.59)
  for (const x of [-0.728, 0.728]) {
    m.box(0x212c32, x, 2.024, 3.01, 0.595, 0.18, 0.578)
    m.cyl(iron, x, 1.843, 3.01, 0.081, 0.49)
    m.box(0x1f2e37, x, 2.401, 3.249, 0.557, 0.786, 0.137)
  }
  const hose = child(m, 0.398, 0.499, ENGINE / 2)
  for (let i = 0; i < 12; i++) {
    const f = (i: number) => v(0, 0.14 * (i / 6 - 1) ** 2 - 0.108, (i - 6) * 0.091)
    hose.line(black, f(i), f(i + 1), 0.036)
  }
  hose.cyl(0xe5a334, 0, -0.108, 0, 0.055, 0.12, 'z')
  hose.finish()
  return {
    m: m.finish(),
    handwheels,
    wheels,
    link: links[0],
    hose,
    doors,
    panes,
    lights: (on: boolean) => {
      lamp.color.setHex(on ? 0xfff4c6 : 0x525459)
      flares.forEach((flare) => (flare.visible = on))
    },
  }
}

const boxPaint = 0x99462a,
  rust = 0x692f20
function slider(m: Model, a: number) {
  const d = child(m, a * 1.52, 2.54)
  d.box(rust, 0, 0, 0, 0.076, 2.482, 3.167)
  for (let j = 0; j < 16; j++)
    d.box(j % 2 ? 0xb85431 : boxPaint, a * 0.052, 0, -1.42 + j * 0.189, 0.057, 2.355, 0.181)
  for (const y of [-1.157, 1.157]) d.box(0x713421, a * 0.095, y, 0, 0.079, 0.122, 3.19)
  for (const z of [-1.52, 1.52]) d.box(0x743522, a * 0.096, 0, z, 0.077, 2.34, 0.125)
  for (const dir of [-1, 1]) d.box(0x814028, a * 0.111, 0, 0, 0.073, 0.114, 3.62, dir * 0.665)
  d.box(iron, a * 0.178, -0.481, 1.401, 0.056, 0.36, 0.045)
  return d.finish()
}
export function crate(m: Model, x: number, y: number, z: number) {
  m.box(0xba7543, x, y + 0.46, z, 1.044, 0.79, 0.944)
  for (const a of [-1, 1]) {
    for (const t of [-0.38, 0.38]) {
      m.box(0xebb273, x + a * 0.528, y + 0.46, z + t, 0.047, 0.79, 0.092)
      m.box(0xe5a963, x + t, y + 0.46, z + a * 0.476, 0.104, 0.79, 0.053)
    }
    for (const h of [0.194, 0.727]) {
      m.box(0xe9b17c, x + a * 0.552, y + h, z, 0.056, 0.098, 1)
      m.box(0xffcd89, x, y + h, z + a * 0.51, 1.1, 0.098, 0.054)
    }
  }
  for (const side of [-1, 0, 1]) m.box(0x91512d, x + side * 0.429, y + 0.048, z, 0.112, 0.096, 1)
}
export type Handwheel = (applied: boolean, dt?: number) => void
const handbrakeStripes = surface(480, 160, (c) => {
  c.fillStyle = '#d82216'
  c.fillRect(0, 0, 480, 160)
  c.strokeStyle = '#fffaf0'
  c.lineWidth = 56
  for (let x = -120; x < 480; x += 144) {
    c.beginPath()
    c.moveTo(x, 180)
    c.lineTo(x + 150, -20)
    c.stroke()
  }
})

// The striped slide travels inside the housing. The lower cover hides
// it on release, leaving the black back of the sight window exposed.
function brakeWindow(m: Model, side: number, at: number) {
  const housing = 0x505962
  m.box(iron, side * 1.41, 1.04, at, 0.222, 0.36, 0.55)
  m.box(0x080a0d, side * 1.523, 1.107, at, 0.008, 0.16, 0.462)
  m.box(housing, side * 1.554, 0.95, at, 0.028, 0.182, 0.55)
  m.box(housing, side * 1.554, 1.1965, at, 0.028, 0.047, 0.55)
  m.box(iron, side * 1.53, 0.868, at, 0.038, 0.017, 0.55)
  for (const end of signs) {
    m.box(iron, side * 1.53, 1.04, at + end * 0.258, 0.038, 0.36, 0.034)
    m.box(housing, side * 1.554, 1.107, at + end * 0.241, 0.028, 0.132, 0.068)
    for (const y of [0.892, 1.19]) m.cyl(steelLight, side * 1.573, y, at + end * 0.24, 0.014, 0.014, 'x', 6)
  }
  m.box(steel, side * 1.569, 1.033, at, 0.014, 0.016, 0.434)
  m.box(black, side * 1.569, 1.182, at, 0.017, 0.018, 0.434)
  const slide = decal(m, handbrakeStripes, side * 1.535, 1.107, at, 0.454, 0.15, (side * PI) / 2, true)
  slide.name = 'Handbrake slide'
  slide.material.transparent = false
  slide.material.depthWrite = true
  slide.material.polygonOffset = false
  return slide
}

export function fitHandbrake(m: Model, a: number, handwheels: Handwheel[], z = wagonBrakeZ) {
  const handwheel = child(m, a * 1.55, 1.043, z)
  handwheel.name = 'Handbrake wheel'
  handwheel.torus(yellow, 0, 0, 0, 0.225, 0.025, 'x')
  for (let i = 0; i < 3; i++) handwheel.box(yellow, 0, 0, 0, 0.035, 0.45, 0.021, (i * PI) / 3)
  handwheel.cyl(steel, 0, 0, 0, 0.04, 0.064, 'x')
  handwheel.cyl(black, a * 0.044, 0.192, 0, 0.022, 0.098, 'x')
  m.cyl(iron, a * 1.433, 1.043, z, 0.061, 0.202, 'x')
  handwheel.finish('detail')
  const slide = brakeWindow(m, a, z - Math.sign(z) * 0.625)
  const appliedY = slide.position.y,
    travel = 7.78
  const set: Handwheel = (applied, dt = 1) => {
    const delta = (applied ? 0 : travel) - handwheel.rotation.x
    handwheel.rotation.x += T.MathUtils.clamp(delta, -14 * dt, 14 * dt)
    slide.position.y = appliedY - (0.156 * handwheel.rotation.x) / travel
  }
  set(true)
  handwheels.push(set)
}
function runningSteps(m: Model, length: number) {
  for (const side of signs)
    for (const end of signs) {
      const z = stepAlong(length) * end
      m.box(iron, side * 1.68, 0.51, z, 0.554, 0.089, 0.687)
      m.box(yellow, side * 1.959, 0.51, z, 0.029, 0.081, 0.685)
      for (const dz of signs) {
        const foot = z + dz * 0.275
        m.line(iron, v(side * 1.33, 1.144, foot), v(side * 1.79, 0.502, foot), 0.047)
      }
      for (let i = 0; i < 8; i++) m.box(steel, side * 1.716, 0.565, z - 0.259 + i * 0.073, 0.421, 0.016, 0.024)
      // The low crossbar gives the rider a continuous grip through a turn.
      for (const dz of signs) {
        const rail = z + dz * grabZ
        m.box(iron, side * 1.434, 1.932, rail, 0.09, 1.355, 0.096)
        m.cyl(yellow, side * grabX, 1.949, rail, 0.029, 1.278)
        for (const y of [1.33, 2.561]) m.cyl(yellow, side * 1.543, y, rail, 0.028, 0.17, 'x')
      }
      m.cyl(yellow, side * grabX, 1.713, z, 0.029, 2 * grabZ, 'z')
    }
}
// Match the white stripe at each loading point. The hopper carries two,
// one under each gauge, instead of a single centre stripe.
export function loadingStripe(m: Model, z = 0) {
  for (const a of signs) m.box(ivory, a * 1.39, 1.195, z, 0.035, 0.221, 0.105)
}
export function boxcar(id = 'B17') {
  const links: Model[] = [],
    handwheels: Handwheel[] = []
  const m = new Model(),
    wheels = chassis(m, WAGON, false, links)
  loadingStripe(m)
  m.box(0x865238, 0, 1.334, 0, 2.933, 0.109, 11.17)
  const door = slider(m, -1)
  const otherDoor = slider(m, 1)
  const crates = child(m)
  for (const a of [-1, 1]) {
    m.box(boxPaint, 0, 2.543, a * 5.543, 2.876, 2.438, 0.102)
    m.box(rust, 0, 3.83, a * 5.55, 2.42, 0.222, 0.11)
    for (const x of [-1.338, -0.53, 0.53, 1.338]) m.box(rust, x, 2.565, a * 5.598, 0.118, 2.4, 0.1)
    for (const k of [-1, 1]) {
      for (let j = 0; j < 13; j++)
        m.box(j % 2 ? boxPaint : 0x9e4a2b, a * 1.412, 1.458 + j * 0.184, k * 3.516, 0.109, 0.18, 4.07)
      for (let j = 0; j < 5; j++) m.box(rust, a * 1.478, 2.536, k * (1.506 + j * 1.013), 0.081, 2.467, 0.092)
    }
    for (const h of [1.36, 3.766]) m.box(0x673223, a * 1.495, h, 0, 0.122, 0.114, 11.186)
    label(m, id, a * 1.563, 2.965, 4.541, 1.269, 0.514, (a * PI) / 2, '#673125')
    label(m, '21 55   150  0417-8', a * 1.559, 1.74, 4.541, 1.69, 0.193, (a * PI) / 2, '#673125')
    fitHandbrake(m, a, handwheels)
    for (const j of [-1, 1])
      for (let k = 0; k < 2; k++)
        if (a < 0 || j < 0 || k > 0) crate(crates, a * 0.649, 1.394, j * (2.281 + k * 1.234))
  }
  const arch = [
    [-1.54, 0],
    [-1.48, 0.126],
    [-1.152, 0.294],
    [-0.63, 0.41],
    [0.63, 0.41],
    [1.152, 0.294],
    [1.48, 0.126],
    [1.54, 0],
  ]
  m.profile(0x999ea4, arch, 0, 3.783, 0, 11.357)
  for (let i = -5; i <= 5; i++) m.profile(0x727982, arch, 0, 3.801, i * 1.125, 0.045)
  return {
    m: m.finish(),
    wheels,
    door,
    otherDoor,
    crates: crates.finish(),
    handwheels,
    link: links[0],
    tail: links[1],
  }
}
export function tanker(id = 'T21') {
  const m = new Model()
  const links: Model[] = []
  const wheels = chassis(m, WAGON, false, links),
    handwheels: Handwheel[] = []
  loadingStripe(m)
  m.cyl(0xffdea6, 0, 2.635, 0, 1.316, 8.562, 'z', 16)
  for (const a of [-1, 1]) {
    m.part(new T.CylinderGeometry(0.897, 1.316, 0.56, 16), 0xf4cc8e, 0, 2.635, a * 4.559, 1, 1, 1, (a * PI) / 2)
    m.cyl(0xffdea6, 0, 2.635, a * 4.64, 0.898, 0.656, 'z', 16)
    m.torus(0xe8c08a, 0, 2.635, a * 3.39, 1.305, 0.037)
    m.box(iron, a * 1.106, 1.528, 0, 0.114, 0.421, 7.222)
    for (const z of [-0.332, 0.332]) {
      m.cyl(steel, a * 1.435, 2.557, z, 0.027, 3.2)
      m.line(steel, v(a * 1.435, 4.15, z), v(a * 0.66, 4.56, z), 0.03)
    }
    for (let j = 0; j < 11; j++) m.box(steel, a * 1.45, 1.213 + j * 0.282, 0, 0.054, 0.043, 0.701)
    for (const z of [-1, 1]) {
      m.cyl(steel, a * 0.659, 4.295, z, 0.035, 0.831)
      m.box(steel, 0, 4.697, z, 1.344, 0.057, 0.056)
    }
    m.box(steel, a * 0.658, 4.7, 0, 0.052, 0.041, 2)
    fitHandbrake(m, a, handwheels)
    // Side outlet just clear of the central ladder.
    m.cyl(steel, a * 1.34, 1.415, 1, 0.105, 0.562, 'x')
    m.cyl(iron, a * 1.615, 1.415, 1, 0.158, 0.091, 'x')
    m.cyl(yellow, a * 1.667, 1.415, 1, 0.108, 0.038, 'x')
    label(m, id, a * 1.325, 2.63, 1.882, 0.87, 0.373, (a * PI) / 2, '#4a4841')
  }
  m.box(iron, 0, 3.973, 0, 1.389, 0.091, 2.049)
  m.cyl(0xa88e6c, 0, 4.088, 0, 0.392, 0.177)
  return { m: m.finish(), link: links[0], wheels, handwheels }
}
export function place(m: T.Object3D, s: number, branch: Route, base: number) {
  const pose = vehiclePose(s, branch, base)
  m.position.set(pose.x, 0, pose.z)
  m.rotation.y = pose.yaw
}

// Resolve each axle at its own chainage. The long body takes the chord,
// but rolling the axles on that same chord would cut across the flangeways.
export function roll(stock: Pick<ReturnType<typeof engine>, 'm' | 'wheels'>, s: number, branch: Route) {
  const yaw = stock.m.rotation.y
  for (const { axle, offset } of stock.wheels) {
    const p = track(s + offset, branch),
      dx = p.x - stock.m.position.x,
      dz = p.z - stock.m.position.z
    axle.position.set(dx * Math.cos(yaw) - dz * Math.sin(yaw), 0.46, dz * Math.cos(yaw) + dx * Math.sin(yaw))
    axle.rotation.set(s / 0.46, p.yaw - yaw, 0, 'YXZ')
  }
}
