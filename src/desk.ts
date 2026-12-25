import { cabClock } from './clocks'
import * as T from 'three'
import {
  Model,
  PI,
  child,
  black,
  iron,
  steel,
  steelLight,
  ivory,
  yellow,
  red,
  ink,
  surface,
  decal,
  label,
  v,
} from './kit'
import { Sim } from './sim'

export type Lever =
  | 'Power'
  | 'Brake'
  | 'Reverser'
  | 'Radio'
  | 'Horn'
  | 'Order'
  | 'Handbrake'
  | 'Battery'
  | 'Diesel'
const face = 0x246052,
  top = 0x367768

// The single diesel desk faces the vehicle's -Z end. Dual-cab stock
// carries the occupied end separately from the travel direction.
type Reverser = { dir: number; cabEnd?: number }
const forward = (s: Reverser) => s.dir === (s.cabEnd ?? -1)
export const directionLabel = (s: Reverser) => (forward(s) ? '↑ FWD' : '↓ REV')

function dial(m: Model, x: number, y: number, r: number, speed = false, electric = false) {
  const map = surface(384, 384, (c) => {
    c.translate(192, 192)
    c.fillStyle = '#171e23'
    c.beginPath()
    c.arc(0, 0, 192, 0, PI * 2)
    c.fill()
    c.strokeStyle = '#fef9df'
    c.lineWidth = 3
    c.fillStyle = '#fff9ee'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 36px Arial'
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40 - 0.5) * PI * 1.52
      const dx = Math.sin(a),
        dy = -Math.cos(a),
        l = i % 5 ? 164 : 152
      c.beginPath()
      c.moveTo(dx * l, dy * l)
      c.lineTo(dx * 180, dy * 180)
      c.stroke()
      if (i % 10 === 0) c.fillText(String(i / (speed ? (electric ? 0.5 : 2) : 5)), dx * 123, dy * 123)
    }
    c.font = '22px Arial'
    c.fillStyle = '#ffdeb9'
    c.fillText(speed ? 'km/h' : 'bar', 0, 72)
  })
  m.cyl(black, x, y, 0.014, r * 1.144, 0.052, 'z', 32)
  m.torus(steel, x, y, 0.043, r * 1.037, 0.006)
  decal(m, map, x, y, 0.048, 2 * r, 2 * r)
  const needle = child(m, x, y, 0.052)
  needle.box(ivory, 0, 0.338 * r, 0, 0.054 * r, 1.11 * r, 0.003)
  needle.cyl(0x685c50, 0, 0, 0.006, r * 0.127, 0.012, 'z')
  return needle.finish(false)
}

export function desk(engine: Model, electric = false) {
  const keys = new Map<T.Object3D, Lever>()
  function hit(m: Model, name: Lever, x: number, y: number, z: number, w: number, h: number, d: number) {
    const q = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false }))
    q.position.set(x, y, z)
    m.add(q)
    keys.set(q, name)
  }
  // Mechanical parking wheel to the left of the air-brake stand.
  engine.box(iron, -0.731, 2.511, 1.639, 0.104, 0.625, 0.108)
  engine.cyl(iron, -0.731, 2.673, 1.765, 0.047, 0.352, 'z')
  const wheel = child(engine, -0.731, 2.673, 1.949)
  wheel.torus(0xf6ae1e, 0, 0, 0, 0.233, 0.024)
  for (let i = 0; i < 3; i++) wheel.box(0xec961a, 0, 0, 0, 0.02, 0.46, 0.019, 0, 0, (i * PI) / 3)
  wheel.cyl(steelLight, 0, 0, 0, 0.049, 0.058, 'z')
  wheel.cyl(black, 0, 0.203, 0.051, 0.021, 0.14, 'z')
  wheel.finish()
  hit(engine, 'Handbrake', -0.731, 2.673, 1.968, 0.492, 0.49, 0.124)
  const m = child(engine, 0.603, 2.554, 1.958)
  const bounce = new T.PointLight(0xffedce, 1.43, 2.22, 1.65)
  bounce.position.set(0.61, 3.633, 2.692)
  engine.add(bounce)
  m.box(face, -0.15, -0.413, -0.185, 1.793, 0.811, 0.711)
  m.box(top, -0.15, -0.013, -0.142, 1.816, 0.062, 0.81)
  m.box(0x153833, -0.15, -0.09, 0.254, 1.804, 0.042, 0.04)
  const gauges = child(m, 0, 0.206, -0.287)
  gauges.rotation.x = -0.36
  gauges.box(face, -0.15, 0, -0.04, 1.81, 0.412, 0.09)
  gauges.box(0x143933, -0.15, 0.204, -0.02, 1.818, 0.021, 0.123)
  for (let i = -5; i <= 3; i++)
    for (const h of [-0.172, 0.175]) gauges.cyl(0xba9457, i * 0.19, h, 0.017, 0.009, 0.016, 'z', 6)
  for (const [x, y, h] of [
    [-0.071, 0.005, 0.384],
    [0.231, 0.047, 0.215],
    [0.457, 0.047, 0.215],
  ]) {
    gauges.box(0x193b38, x, y, 0.014, h, h, 0.023)
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        gauges.cyl(0xe3ad63, x + i * (h / 2 - 0.016), y + j * (h / 2 - 0.016), 0.032, 0.011, 0.015, 'z', 6)
  }
  const clock = cabClock(gauges)
  const speed = dial(gauges, -0.071, 0.005, 0.154, true, electric)
  const air = dial(gauges, 0.231, 0.047, 0.092)
  const cylinder = dial(gauges, 0.457, 0.047, 0.092)
  for (const [i, c] of [ivory, red, yellow].entries()) {
    const x = -0.584 + i * 0.105
    gauges.cyl(black, x, -0.071, 0.02, 0.043, 0.03, 'z')
    gauges.cyl(c, x, -0.071, 0.046, 0.036, 0.042, 'z')
    gauges.cyl(iron, x, 0.049, 0.016, 0.031, 0.022, 'z')
    gauges.line(steelLight, v(x, 0.046, 0.02), v(x, 0.105, 0.08), 0.013)
    gauges.stone(0xe9b158, x, 0.106, 0.082, 0.022, 0.022, 0.022)
  }
  hit(gauges, 'Battery', -0.584, -0.071, 0.067, 0.096, 0.105, 0.079)
  hit(gauges, 'Diesel', -0.479, -0.071, 0.067, 0.096, 0.105, 0.079)
  const status = [-0.584, -0.479].map((x) => {
    const lamp = new T.Mesh(new T.CircleGeometry(0.027, 16), new T.MeshBasicMaterial())
    lamp.position.set(x, -0.071, 0.069)
    gauges.add(lamp)
    return lamp.material.color
  })
  hit(gauges, 'Horn', -0.375, -0.07, 0.064, 0.109, 0.12, 0.08)
  // Receiver and coiled lead.
  gauges.box(black, -0.817, 0.026, 0.042, 0.116, 0.294, 0.083)
  for (const y of [-0.085, 0.125]) gauges.box(iron, -0.817, y, 0.091, 0.143, 0.097, 0.07)
  for (let j = 0; j < 5; j++) gauges.box(black, -0.817, 0.094 + j * 0.014, 0.128, 0.113, 0.008, 0.009)
  for (let j = 0; j < 20; j++)
    m.torus(black, -0.83 + 0.041 * Math.sin(j * 0.22), 0.045, -0.118 + j * 0.014, 0.021, 0.006)
  hit(gauges, 'Radio', -0.817, 0.013, 0.106, 0.15, 0.315, 0.124)
  // A separate parking telltale remains readable with the battery isolated.
  const park = child(gauges, -0.51, 0.293, -0.004)
  park.box(iron, 0, -0.078, -0.027, 0.179, 0.048, 0.105)
  for (const a of [-1, 1]) park.cyl(steel, a * 0.067, -0.051, -0.026, 0.009, 0.012, 'y', 6)
  park.box(black, 0, 0, 0, 0.152, 0.172, 0.037)
  park.cyl(iron, 0, 0, 0.021, 0.073, 0.023, 'z', 20)
  const lens = new T.Mesh(new T.CircleGeometry(0.064, 24), new T.MeshBasicMaterial())
  lens.position.z = 0.035
  park.add(lens)
  const glyph = label(park, 'P', 0, 0, 0.038, 0.087, 0.09, 0, '#e82416', '#fff6da')
  park.finish(false)
  gauges.finish(false)

  m.box(iron, 0.369, 0.035, 0.046, 0.234, 0.06, 0.331)
  for (let i = 0; i < 6; i++) m.box(ivory, 0.28, 0.071, 0.161 - i * 0.045, 0.045, 0.004, 0.007)
  const power = child(m, 0.392, 0.069, 0.047)
  power.box(black, 0, 0.06, 0, 0.075, 0.132, 0.077)
  power.box(0x26242a, 0.019, 0.138, 0, 0.223, 0.066, 0.073)
  power.box(0x534d48, 0.019, 0.17, 0, 0.195, 0.007, 0.056)
  power.finish(false)
  hit(m, 'Power', 0.397, 0.132, 0.036, 0.302, 0.248, 0.354)
  m.cyl(0x942016, -0.395, 0.034, 0.078, 0.11, 0.047)
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      m.cyl(steel, -0.395 + a * 0.061, 0.06, 0.078 + b * 0.061, 0.012, 0.018, 'y', 6)
      m.cyl(steel, 0.369 + a * 0.101, 0.071, 0.046 + b * 0.143, 0.013, 0.018, 'y', 6)
    }
  const brake = child(m, -0.395, 0.064, 0.078)
  brake.cyl(red, 0, 0.066, 0, 0.053, 0.117)
  brake.box(red, -0.082, 0.127, 0, 0.219, 0.047, 0.079)
  brake.box(0xff5330, -0.189, 0.123, 0, 0.055, 0.067, 0.08)
  brake.cyl(iron, 0, 0.16, 0, 0.023, 0.019)
  brake.finish(false)
  hit(m, 'Brake', -0.455, 0.11, 0.082, 0.382, 0.212, 0.351)
  m.box(steel, -0.032, 0.038, 0.072, 0.19, 0.032, 0.302)
  m.box(black, -0.004, 0.055, 0.072, 0.041, 0.008, 0.24)
  const marks = ['F', 'R'].map((letter, i) => {
    const tag = (bg: string, fg: string) => {
      const mark = label(m, letter, -0.085, 0.055, i ? 0.168 : -0.024, 0.065, 0.074, 0, bg, fg)
      mark.rotation.x = -PI / 2
      return mark
    }
    return { selected: tag('#ffcb42', '#13262d'), idle: tag('#13262d', '#fff4dd') }
  })
  const direction = child(m, -0.004, 0.056, 0.072)
  direction.name = 'Reverser handle'
  direction.cyl(steelLight, 0, 0.065, 0, 0.014, 0.13)
  direction.stone(steelLight, 0, 0.14, 0, 0.038, 0.038, 0.038, 1)
  direction.finish(false)
  hit(m, 'Reverser', -0.027, 0.112, 0.072, 0.23, 0.18, 0.313)
  m.box(0x8b5426, 0.635, 0.036, 0.003, 0.191, 0.017, 0.296)
  m.box(ivory, 0.636, 0.048, 0.003, 0.185, 0.005, 0.278)
  const diagram = surface(256, 256, (c) => {
    c.strokeStyle = '#493a32'
    c.lineWidth = 4
    c.strokeRect(22, 27, 212, 74)
    c.strokeRect(99, 33, 58, 68)
    c.beginPath()
    c.moveTo(100, 34)
    c.lineTo(156, 98)
    c.moveTo(156, 34)
    c.lineTo(100, 98)
    c.stroke()
    c.beginPath()
    c.roundRect(23, 157, 210, 56, 25)
    c.stroke()
    for (const y of [116, 227])
      for (const x of [47, 70, 186, 209]) {
        c.beginPath()
        c.arc(x, y, 11, 0, PI * 2)
        c.stroke()
      }
  })
  const print = decal(m, diagram, 0.636, 0.053, 0.032, 0.153, 0.174, 0, true)
  print.rotation.x = -PI / 2
  m.box(0xb2843f, 0.636, 0.067, -0.132, 0.093, 0.014, 0.028)
  const sheets = Object.entries({
    delivery: '07   B17',
    collection: '08   B17',
    shed: '09   B17',
    oil: '10   T21',
    inbound: '11   B17 + G32',
    outbound: '12   B17 + G32',
    grain: '13   H43',
    roundtrip: '14   B17 + G32',
  }).map(([job, code]) => {
    const sheet = label(m, code, 0.636, 0.053, -0.095, 0.151, 0.042, 0, '', '#162e32')
    sheet.rotation.x = -PI / 2
    return { job, sheet }
  })
  hit(m, 'Order', 0.635, 0.055, 0.003, 0.188, 0.042, 0.296)
  label(m, electric ? 'V 43' : 'D 07', -0.152, -0.117, 0.279, 0.112, 0.037, 0, '#253834', '#f1e6cd')
  m.box(ink, 0, -0.425, 0.204, 0.217, 0.391, 0.093)
  m.finish(false)
  const targets = Array.from(keys.keys())
  return {
    targets,
    keys,
    update(
      s: Pick<
        Sim,
        'parked' | 'battery' | 'starter' | 'running' | 'power' | 'brake' | 'dir' | 'v' | 'air' | 'pressure'
      > & { job?: string; cabEnd?: number },
    ) {
      clock()
      wheel.rotation.z += Math.max(-0.45, Math.min(0.45, (s.parked ? 7.8 : 0) - wheel.rotation.z))
      lens.material.color.setHex(s.parked ? 0xe82416 : 0x421913)
      glyph.visible = s.parked
      status[0].setHex(s.battery ? 0xfff5ae : 0x70634f)
      status[1].setHex(s.starter ? 0xffaa14 : s.running ? 0x45ea87 : 0x7a2c21)
      for (const { job, sheet } of sheets) sheet.visible = job === s.job
      bounce.intensity = s.battery ? 1.43 : 0
      power.rotation.x = 0.81 - s.power * 0.28
      brake.rotation.y = (s.brake - 0.6) * 1.42
      const ahead = forward(s)
      direction.rotation.x = ahead ? -0.754 : 0.754
      for (const [i, mark] of marks.entries()) {
        mark.selected.visible = ahead === (i === 0)
        mark.idle.visible = !mark.selected.visible
      }
      speed.rotation.z = (0.5 - Math.abs(s.v) * (electric ? 0.045 : 0.18)) * 1.52 * PI
      air.rotation.z = (0.5 - Math.max(0, 5 * s.air - 1.5 * s.pressure) / 8) * 1.52 * PI
      cylinder.rotation.z = (0.5 - 0.48 * s.pressure) * 1.52 * PI
    },
  }
}
