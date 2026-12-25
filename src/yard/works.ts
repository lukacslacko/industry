import { child, v, black, iron, steel, ivory, yellow, glass, green, red, PI, type Model } from '../kit'
import { pumpStand } from '../pump'
import { OIL_LOAD, pumpMotion, TRANSFER_END } from '../sim'
import { worker } from '../worker'
import { clamp } from '../track'
import { deliveries, outputOf, serves } from './industries'
import { transferTime, type Shift } from './shift'
import type { Site } from './layout'

const brick = 0xb04b31, blue = 0x205684, pine = 0x39705d, wood = 0xc48148

// Keep the rail face open. Only the transfer gear projects over the siding.
function hall(m: Model, wall: number, roof: number, h: number, z = 0, len = 19.5) {
  m.box(wall, 12, h / 2 - 0.1, z, 7.6, h, len)
  m.box(0x8c8173, 12, 0.48, z, 7.76, 1.16, len + 0.08)
  const count = Math.floor(len / 2)
  for (let i = 0; i < count; i++) {
    const at = z - len / 2 + (i + 0.5) * len / count
    m.box(ivory, 8.19, h - 1.39, at, 0.17, 1.69, 1.58)
    m.box(glass, 8.08, h - 1.39, at, 0.08, 1.47, 1.37)
    m.box(steel, 8.02, h - 1.39, at, 0.06, 1.47, 0.06)
  }
  for (const sign of [-1, 1]) {
    m.box(roof, 12 + sign * 2, h + 0.37, z, 4.12, 0.21, len + 0.38, 0, 0, -sign * 0.19)
    for (let i = -2; i <= 2; i++) {
      m.box(ivory, 12 + i * 1.38, 3.2, z + sign * len / 2, 1.16, 2.56, 0.08)
      m.box(glass, 12 + i * 1.38, 3.2, z + sign * (len / 2 + 0.06), 0.98, 2.37, 0.07)
    }
  }
  m.box(iron, 8.12, 2.08, z, 0.24, 4.34, 4.6)
  for (let i = 0; i < 10; i++) m.box(steel, 7.97, 0.3 + i * 0.4, z, 0.13, 0.36, 4.3)
}

function tank(m: Model, x: number, z: number, r: number, h: number, stripe: number) {
  m.cyl(ivory, x, h / 2 - 0.1, z, r, h + 0.2, 'y', 20)
  for (const y of [0.19, 0.74]) m.cyl(stripe, x, h * y, z, r + 0.03, h * 0.12, 'y', 20)
  m.cyl(steel, x, h + 0.39, z, r + 0.08, 0.8, 'y', 20, 0.18)
  for (const y of [0.6, h / 2, h - 0.24]) m.torus(iron, x, y, z, r + 0.02, 0.049, 'y')
  for (const d of [-0.32, 0.32]) m.cyl(steel, x - r - 0.2, h / 2, z + d, 0.047, h)
  for (let i = 0.32; i < h; i += 0.4) m.box(steel, x - r - 0.2, i, z, 0.07, 0.07, 0.72)
}

function lumber(m: Model, x: number, logs: boolean) {
  for (const d of [-3, 3]) m.box(iron, x, 0.07, d, 3.4, 0.28, 0.28)
  for (let j = 0; j < 5; j++) for (let k = 0; k < (logs ? 6 - j : 6); k++) {
    const xx = x + (k - 2.5) * 0.5 + (logs ? j * 0.25 : 0), h = 0.44 + j * 0.45
    if (logs) {
      m.cyl(0x834326, xx, h, 0, 0.249, 10.1, 'z', 10)
      for (const sign of [-1, 1]) m.cyl(0xe9b576, xx, h, sign * 5.06, 0.19, 0.024, 'z', 10)
    } else m.box((j + k) % 2 ? 0xf1ba71 : wood, xx, h, 0, 0.482, 0.428, 10)
  }
}

// Equipment shared by the independent points of a works. The chosen berth
// determines what is installed, as well as which loads can be handled here.
export function works(m: Model, site: Site, g: Shift) {
  const bulk = outputOf(site, 'hopper')
  const liquid = serves(site, 'tank')
  const flat = serves(site, 'flat'), box = serves(site, 'box')
  const pump = liquid ? pumpStand(m) : undefined
  const shade = site.kind === 'foundry' || site.kind === 'mine' ? brick :
    site.kind === 'mill' || site.kind === 'food' ? blue : pine
  switch (site.kind) {
    case 'mill':
      hall(m, 0xe6b574, brick, 10.1, 3.52, 12.36)
      for (const x of [9.6, 13.42]) tank(m, x, -6.2, 1.76, 13.3, blue)
      m.box(steel, 11.5, 12.8, -3.2, 0.6, 0.58, 7)
      break
    case 'food':
      hall(m, 0xf5c679, blue, 7.6)
      for (let i = 0; i < 4; i++) m.box(ivory, 12, 8.62, 4 * i - 6, 2.6, 0.85, 1.96)
      if (liquid) tank(m, 6, -6.4, 1.78, 7.3, green)
      break
    case 'logging':
      for (const x of [9.6, 13.6]) lumber(m, x, true)
      for (const z of [-7.3, 7.3]) {
        m.box(wood, 12.41, 1.5, z, 5.9, 3.22, 3.64)
        m.box(green, 12.41, 3.23, z, 6.4, 0.24, 4.1, 0, 0, -0.07)
        m.box(glass, 9.43, 1.98, z, 0.12, 1.36, 2.39)
      }
      break
    case 'sawmill':
    case 'furniture':
      hall(m, site.kind === 'sawmill' ? wood : 0xd7b785, pine, 7.5)
      lumber(m, 6, site.kind === 'sawmill' && site.berth === 'logs')
      for (const z of [-7.7, 7.7]) {
        m.cyl(steel, 6, 4.17, z, 0.59, 3.4, 'y', 14, 2.1)
        m.cyl(steel, 6, 7.38, z, 1.25, 3.03)
        m.cyl(pine, 6, 9.15, z, 1.33, 0.54, 'y', 12, 0.21)
        m.line(steel, v(6, 8.52, z), v(11, 6.73, z), 0.29)
      }
      break
    case 'mine':
      for (const z of [-5.7, 5.7]) {
        for (const x of [8.8, 14.8]) {
          m.box(iron, x, 6.9, z, 0.39, 14, 0.42)
          m.line(steel, v(x, 0, z), v(x, 13, -z), 0.18)
        }
        m.box(brick, 11.8, 12, z, 7.3, 3.9, 4.3)
        m.box(iron, 11.8, 14.08, z, 7.62, 0.28, 4.6)
        for (let i = 0; i < 14; i++)
          m.stone(i % 2 ? 0x6e4535 : 0x503b36, 11.8 + 1.7 * Math.cos(i * 2.4), 0, z + 1.6 * Math.sin(i * 2.4), 2.06, 2.4 + (i % 5) * 0.38, 2.1)
      }
      m.box(steel, 11.8, 13.13, 0, 1.5, 1.54, 7.4)
      break
    case 'foundry':
      hall(m, brick, iron, 8.4)
      for (const z of [1.5, 6.7]) {
        m.cyl(steel, 12, 10.1, z, 2.19, 3.54, 'y', 16, 0.54)
        m.cyl(iron, 12, 15, z, 1, 7.04)
        for (const h of [14.2, 16.7]) m.cyl(red, 12, h, z, 1.02, 1.2)
        m.cyl(steel, 12, 18.58, z, 1.18, 0.21)
      }
      m.box(yellow, 6.96, 4.65, 0, 2.99, 0.2, 10.65)
      break
    case 'chemical':
    case 'port': {
      const port = site.kind === 'port'
      for (const z of [-5, 5]) {
        tank(m, 11.96, z, 3.4, port ? 8.5 : z < 0 ? 13.92 : 10.72, port ? blue : green)
        m.cyl(steel, 8.28, 2.67, z + 1.1, 0.16, 5.63)
        m.cyl(yellow, 9.08, 5.41, z + 1.1, 0.18, 1.8, 'x')
      }
      for (const h of [1.02, 1.72, 2.42]) m.cyl(h === 1.02 ? green : steel, 8.28, h, 1.1, 0.146, 10.42, 'z')
      if (!port) {
        for (const z of [-7, 7]) m.box(steel, 6.7, 6, z, 0.38, 12, 0.36)
        for (const h of [8.8, 10.8]) m.cyl(green, 6.7, h, 0, 0.28, 14.7, 'z')
        for (const z of [-7.19, 7.19]) m.cyl(green, 6.7, 5.47, z, 0.28, 11.12)
      }
      break
    }
  }
  if (liquid) {
    m.cyl(green, 7.96, 1.017, 1, 0.133, 0.88, 'x')
    if (site.kind === 'food') {
      m.cyl(green, 7.9, 1.017, -2.72, 0.13, 7.68, 'z')
      m.cyl(green, 7.3, 1.017, -6.4, 0.13, 1.4, 'x')
    }
  }
  if (box && !liquid) {
    m.box(0x9e927f, 5.58, 0.63, 0, 5.04, 1.48, 10)
    for (const z of [-4, 4]) for (let j = 0; j < 3; j++) {
      m.box(wood, 5.88, 1.51 + j * 0.72, z, 2.11, 0.14, 1.41)
      m.box(ivory, 5.88, 1.86 + j * 0.72, z, 2.04, 0.55, 1.34)
    }
  }
  if (deliveries(site).some(c => c === 'ore' || c === 'grain')) {
    for (const d of [-1, 1]) {
      m.box(iron, d * 1.09, 0.012, 0, 0.49, 0.064, 9)
      for (let j = -19; j <= 19; j++) m.box(steel, d * 1.09, 0.065, j * 0.22, 0.48, 0.048, 0.084)
    }
  }

  // A cantilever keeps the opposite road clear even on 6 m centres.
  if (flat || bulk || box) {
    for (const z of [-5.76, 5.76]) {
      m.box(shade, 3.59, 4.56, z, 0.32, 9.32, 0.42)
      for (let i = 0; i < 4; i++) m.box(i % 2 ? yellow : black, 3.59, 0.46 + i * 0.26, z, 0.34, 0.242, 0.43)
      m.line(shade, v(3.59, 6, z), v(0, 8.95, z), 0.174)
      m.box(shade, 2.9, 9, z, 9.45, 0.54, 0.46)
    }
    for (const x of [-1, 6.1]) m.box(shade, x, 9.23, 0, 0.43, 0.55, 12.03)
  }
  const stream = child(m)
  if (bulk) {
    m.line(steel, v(11.9, 13.34, -4.85), v(0, 9.74, 0), 0.42)
    m.box(shade, 0, 9.47, 0, 2.5, 1.92, 2.5)
    m.cyl(steel, 0, 7.62, 0, 0.48, 1.83, 'y', 12, 2.37)
    m.cyl(iron, 0, 5.94, 0, 0.38, 1.65)
    m.cyl(yellow, 0, 5.09, 0, 0.42, 0.13)
    for (let i = 0; i < 36; i++)
      stream.stone(bulk === 'ore' ? 0x7d4230 : 0xf1eecc, Math.cos(i * 2.4) * 0.14, 4.08 + i * 0.028,
        Math.sin(i * 2.4) * 0.14, 0.097, 0.15, 0.091)
  }
  stream.finish()
  const trolley = child(m), slings = child(trolley)
  if (flat || box) {
    trolley.box(yellow, 0, 9.72, 0, 1.41, 0.66, 1.75)
    trolley.cyl(iron, 0, 9.79, 0, 0.38, 1.93, 'z')
    for (const d of [-1, 1]) slings.cyl(iron, 0, -0.5, d * 0.55, 0.036, 1)
    slings.box(yellow, 0, -1, 0, 1.6, 0.05, 2.07)
  }
  slings.finish()
  trolley.finish()
  worker(m, 3.77, -0.06, 7.72, true).rotation.y = PI
  return () => {
    const a = g.s.service?.site === site.id ? g.s.service : undefined
    const car = a && g.unit(a.car)
    const p = a ? a.time / transferTime : 0
    const pouring = car?.kind === 'hopper' && a?.action === 'load'
    stream.visible = pouring && p >= 0.25 && p <= 0.75
    if (stream.visible) stream.rotation.y = g.s.elapsed * 8
    if (pump) {
      const active = car?.kind === 'tank'
      const { time, hose, tonnes } = pumpMotion(active ? p * TRANSFER_END : 0)
      pump(time, hose, active ? car.x - site.x + (car.reversed ? -1 : 1) : 0, tonnes / OIL_LOAD)
    }
    if (!flat && !box) return
    const active = car?.kind === 'flat' || car?.kind === 'box'
    const { x, lift } = craneMotion(a?.action === 'load' ? 1 - p : p)
    trolley.position.set(active ? x : 5.7, 0, active ? car.x - site.x : 0)
    slings.position.y = 9.52
    slings.scale.y = active ? 5.96 - lift : 1.63
  }
}

export function craneMotion(progress: number) {
  const across = clamp((progress - 0.27) / 0.46, 0, 1)
  return { x: 5.7 * across, lift: 1.95 * clamp(Math.min(progress, 1 - progress) / 0.27, 0, 1) - 0.13 * across }
}
