import { craneMotion } from './works'
import { outputOf } from './industries'
import { child, v, black, iron, steel, ivory, yellow, glass, type Model } from '../kit'
import type { Site, Unit } from './layout'
import { transferTime, type Shift } from './shift'
import { clamp } from '../track'

const timber = 0xe6a051,
  blue = 0x1a5873
function reel(m: Model, x: number, y: number, z: number) {
  // The axis is transverse to the track. Drums sit in timber cradles.
  m.cyl(0x232934, x, y, z, 0.82, 1.94, 'x', 24)
  for (let i = -8; i <= 8; i++) m.cyl(i % 2 ? 0x383139 : 0x9b4726, x + i * 0.107, y, z, 0.844, 0.067, 'x', 24)
  for (const a of [-1, 1]) {
    m.cyl(timber, x + a * 0.99, y, z, 1.045, 0.14, 'x', 24)
    m.cyl(0x9b5327, x + a * 1.065, y, z, 0.42, 0.06, 'x', 20)
    m.cyl(iron, x + a * 1.11, y, z, 0.22, 0.07, 'x', 16)
    m.cyl(black, x + a * 1.15, y, z, 0.117, 0.027, 'x', 12)
    for (let i = 0; i < 8; i++)
      m.cyl(
        iron,
        x + a * 1.067,
        y + 0.75 * Math.sin((i * Math.PI) / 4),
        z + 0.75 * Math.cos((i * Math.PI) / 4),
        0.049,
        0.028,
        'x',
        6,
      )
    m.box(0xb4703c, x, y - 0.95, z + a * 0.69, 2.29, 0.21, 0.23, a * 0.38)
  }
}
function sheets(m: Model, x: number, y: number, z: number) {
  for (const d of [-3.6, 0, 3.6]) m.box(timber, x, y + 0.095, z + d, 2.28, 0.19, 0.24)
  for (let i = 0; i < 16; i++) m.box(i % 2 ? 0xb7c2ce : 0x667380, x, y + 0.234 + i * 0.082, z, 2.21, 0.078, 9.6)
  for (const d of [-3.85, -1.34, 1.34, 3.85]) m.box(0xb65422, x, y + 0.85, z + d, 2.244, 1.34, 0.088)
}
export function flatCargo(flat: { m: Model; logs: Model; boards: Model }, g: Shift, u: Unit) {
  const parent = flat.m
  const plates = child(parent),
    drums = child(parent)
  sheets(plates, 0, 1.405, 0)
  for (const z of [-3.52, -1.17, 1.17, 3.52]) reel(drums, 0, 2.46, z)
  drums.finish()
  plates.finish()
  return () => {
    const a = g.s.service
    const site = a?.car === u.id ? g.map.sites.find(s => s.id === a.site) : undefined
    const loading = !!site && a?.action === 'load'
    const cargo = loading ? outputOf(site) : u.loaded ?
      u.cargo ?? (g.s.history.some(h => h.car === u.id && h.action === 'load') ? 'boards' : 'logs') : undefined
    plates.visible = cargo === 'iron'
    drums.visible = cargo === 'cable'
    flat.logs.visible = cargo === 'logs'
    flat.boards.visible = cargo === 'boards'
    const move = site && a && site.kind !== 'timber'
    const { x, lift } = move ? craneMotion(loading ? 1 - a.time / transferTime : a.time / transferTime) : { x: 0, lift: 0 }
    const offset = site ? (u.reversed ? 1 : -1) * site.side * x : 0
    plates.position.set(offset, lift, 0)
    drums.position.set(offset, lift, 0)
    flat.logs.position.set(offset, 1.414 + lift, 0)
    flat.boards.position.copy(flat.logs.position)
  }
}

export function cableWorks(m: Model, s: Site, g: Shift) {
  m.box(0xae5435, 12, 3.59, 0, 7.36, 7.54, 19.5)
  m.box(blue, 12, 7.48, 0, 7.94, 0.26, 19.98)
  m.box(0x40525e, 8.22, 2.44, 0, 0.24, 5.25, 10.66)
  for (let i = -6; i <= 6; i++) {
    m.box(ivory, 8.23, 6.11, i * 1.44, 0.2, 1.34, 1.27)
    m.box(glass, 8.1, 6.11, i * 1.44, 0.09, 1.17, 1.1)
  }
  for (const d of [-1, 1]) {
    m.box(blue, 7.82, 3.04, d * 5.72, 0.23, 6.5, 0.23)
    m.box(blue, 5.84, 5.61, d * 5.72, 4.14, 0.29, 0.26)
    m.line(blue, v(7.81, 3.43, d * 5.72), v(5.18, 5.61, d * 5.72), 0.16)
    for (let i = 0; i < 2; i++) m.box(yellow, 7.81, 1.3 + i * 0.62, d * 5.72, 0.25, 0.27, 0.25)
  }
  m.box(blue, 6.18, 5.87, 0, 4.77, 0.27, 12.1)
  m.box(0x938676, 5.94, 0.55, 0, 4, 1.41, 10.6)
  for (const z of [-8.39, -5.37]) {
    m.cyl(ivory, 13.43, 7.16, z, 1.38, 14.7, 'y', 18)
    m.cyl(blue, 13.43, 12.06, z, 1.403, 1.62, 'y', 18)
    m.cyl(steel, 13.43, 14.84, z, 1.45, 0.75, 'y', 18, 0.21)
    m.cyl(steel, 11.87, 9.77, z, 0.105, 9.1)
    m.box(steel, 12.64, 14.31, z, 1.76, 0.18, 0.18)
  }
  m.box(0xada99c, 5.83, 0.24, 7.66, 4.5, 0.86, 3.48)
  reel(m, 5.38, 1.73, 7.62)
  const lift = child(m)
  for (const z of [-3.23, 1.6]) {
    m.box(blue, 7.88, 2.14, z, 0.31, 4.52, 0.47)
    lift.box(yellow, -0.5, 0, z, 1, 0.102, 0.23)
  }
  lift.finish()
  const shipment = child(m)
  sheets(shipment, 5.7, 1.275, 0)
  shipment.finish()
  const stock = child(m)
  for (const z of [-3.52, -1.17, 1.17, 3.52]) reel(stock, 5.7, 2.33, z)
  stock.finish()
  return () => {
    const bin = g.inputs(s.id)
    const a = g.s.service
    const active = a?.site === s.id
    lift.visible = !!active && g.unit(a.car).kind === 'flat'
    if (active && lift.visible) {
      const p = a.action === 'load' ? 1 - a.time / transferTime : a.time / transferTime
      lift.position.x = 7.88
      lift.scale.x = 8.99 - 5.7 * clamp((p - 0.27) / 0.46, 0, 1)
      lift.position.y =
        1.36 + 1.95 * clamp(Math.min(p, 1 - p) / 0.27, 0, 1) - 0.13 * clamp((p - 0.27) / 0.46, 0, 1)
      lift.position.z = g.unit(a.car).x - s.x
    }
    stock.visible = (!s.berth || s.berth === 'cable') && !!(bin.iron && bin.plastic && !active)
    shipment.visible = (!s.berth || s.berth === 'iron') && !!(bin.iron && !bin.plastic && !active)
  }
}
