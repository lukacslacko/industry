import type * as T from 'three'
import { stepSide } from './gauge'
import { loadingMarks } from './loading'
import { pumpStand } from './pump'
import { child, v, PI, yellow, ivory, green, steel, iron, black, glass, label, board } from './kit'
import { Sim, track, PUMP, transferState, OIL_LOAD } from './sim'
import { worker } from './worker'
import { shrubs, tree } from './landscape'

// Local x is measured from the oil siding. The pump stands on the open
// side so the hose, the crew and the T21 outlet can be seen together.
export function liquidDepot(scene: T.Scene) {
  const origin = track(PUMP, 'oil')
  const m = child(scene, origin.x, 0, origin.z)
  const teal = 0x167e71
  m.box(0xb6ada0, 8.6, -0.224, 0, 13.6, 0.332, 33)
  m.box(0xd9c8aa, 2.56, -0.216, -5, 1.71, 0.228, 27)
  for (let i = -8; i <= 8; i++) m.box(0x958774, 8.6, -0.057, i * 2, 13.6, 0.01, 0.022)
  for (let i = 0; i < 19; i++) {
    m.box(0x9a9588, 14.88, 0.74, i * 2 - 19, 0.23, 2.09, 1.959)
    m.box(0xaea497, 14.88, 1.723, i * 2 - 19, 0.332, 0.15, 2)
  }
  // A row of enamelled vessels with individual feed pipes and a common header.
  m.cyl(green, 7.62, 1.017, 0, 0.16, 18.6, 'z')
  for (let i = -1; i <= 1; i++) {
    const z = i * 8.83
    m.cyl(0x908476, 11.13, 0.27, z, 3.51, 0.68, 'y', 24)
    m.cyl(0xffefd0, 11.13, 6.11, z, 3.23, 11, 'y', 24)
    m.cyl(teal, 11.13, 8.61, z, 3.254, 1.729, 'y', 24)
    for (const h of [1.38, 3.57, 6.32, 11.54]) m.torus(0xbdb6a4, 11.13, h, z, 3.248, 0.04, 'y')
    m.cyl(steel, 11.13, 12, z, 3.27, 0.84, 'y', 24, 0.191)
    m.cyl(iron, 11.13, 12.51, z, 0.61, 0.184)
    for (const y of [12.13, 12.64]) m.torus(yellow, 11.13, y, z, 3.123, 0.038, 'y')
    for (let j = 0; j < 14; j++)
      m.cyl(yellow, 11.13 + Math.cos((j * PI) / 7) * 3.123, 12.14, z + Math.sin((j * PI) / 7) * 3.123, 0.036, 1.08)
    label(m, 'L 0' + (i + 2), 7.836, 8.617, z, 1.835, 0.934, -PI / 2, '#126256')
    m.cyl(green, 8.075, 1.017, z, 0.128, 0.97, 'x')
    m.cyl(yellow, 7.967, 1.017, z, 0.221, 0.09, 'x')
    for (const d of [-1, 1]) m.cyl(steel, 11.13 + d * 0.353, 6.329, z - 3.424, 0.047, 12.72)
    for (let j = 0; j < 33; j++) m.cyl(steel, 11.13, j * 0.374 + 0.34, z - 3.424, 0.032, 0.71, 'x')
  }
  // Pump canopy and the operator's stand.
  for (const z of [-4.24, 4.24]) {
    m.box(teal, 6.8, 2.777, z, 0.199, 5.74, 0.229)
    m.box(teal, 4.64, 5.48, z, 5.136, 0.227, 0.229)
    m.line(teal, v(6.8, 3.175, z), v(4.72, 5.486, z), 0.16, 0.16)
    for (let j = 0; j < 8; j++) m.box(j % 2 ? black : yellow, 6.8, 0.127 + j * 0.208, z, 0.224, 0.209, 0.247)
    m.box(steel, 4.048, 5.279, z, 1.505, 0.12, 0.32)
    m.box(ivory, 4.048, 5.21, z, 1.475, 0.053, 0.293)
  }
  m.box(0x2f8778, 4.77, 5.74, 0, 5.93, 0.28, 9.8)
  m.box(green, 4.77, 5.508, -4.858, 5.918, 0.963, 0.13)
  label(m, 'L   •   ÉTOLAJ', 4.77, 5.52, -4.958, 5.463, 0.784, PI, '#125549')
  m.box(green, 1.85, 5.47, 0, 0.146, 0.833, 9.873)
  label(m, 'L   •   OLAJ', 1.746, 5.47, 0, 3.589, 0.674, -PI / 2, '#125549')
  const pump = pumpStand(m)
  m.box(iron, -stepSide(0.52), 0.682, 0, 0.099, 1.84, 0.105)
  board(m, 'L', -stepSide(0.52), 1.67, 0, 1.027, 0.511, '#ffbc1c', '#2f2420')
  loadingMarks(m)
  // Low brick annex, poplars and service yard beyond the buffer stop.
  m.box(0xab532f, -8, 3.65, 29, 37, 7.83, 12)
  m.box(0x456575, -8, 7.79, 29, 38, 0.351, 13.54)
  for (let i = -3; i <= 3; i++) {
    m.box(glass, i * 5 - 8, 4.4, 22.93, 4.316, 3.89, 0.172)
    for (let j = -3; j <= 3; j++) m.box(steel, i * 5 - 8 + 0.61 * j, 4.4, 22.817, 0.071, 3.92, 0.089)
    m.box(steel, i * 5 - 8, 4.4, 22.812, 4.423, 0.083, 0.091)
  }
  for (let i = 0; i < 22; i++) {
    const z = -72 + 4.19 * i
    if (i % 2 === 0) tree(m, -9.89, z, 10 + Math.sin(i) * 3, true)
    shrubs(m, -7.84, z, 1.859)
  }
  worker(m, 5.332, -0.053, -2.2).rotation.y = -1.141
  m.finish()
  return (s: Sim) => {
    const { time, hose, tonnes } = transferState(s)
    pump(time, hose, s.car - PUMP + 1, tonnes / OIL_LOAD)
  }
}
