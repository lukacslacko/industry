import { tailboard } from './tailboard'
import { cabSections, type DrivingEnd } from './cab'
import { Group, Scene } from 'three'
import { black, steel, green, red, iron, ivory, glass, child, PI, label, board, v } from './kit'
import { outerX, platformX } from './gauge'
import { passenger, journey, dwell } from './service'
import { clamp, type Sim } from './sim'
import { worker } from './worker'

// A double-ended two-car local. Both services open only the island side.
// Folding treads fill the step clearance once the train has stopped.
export function passengerUnit(scene: Scene, destination = 'GÖMÖRI') {
  const cars: Group[] = []
  const cabs: DrivingEnd[] = []
  const lamps: { end: number; light: Group }[] = []
  const unit = child(scene)
  const doors: { door: Group; side: number; dir: number; z: number }[] = [],
    steps: { tread: Group; side: number }[] = [],
    bogies: Group[] = []
  const blue = 0x145b92,
    ochre = 0xffb628,
    windowBand = 0x16344c
  for (const end of [-1, 1]) {
    const m = child(unit, 0, 0, end * 8.8)
    m.box(iron, 0, 0.91, 0, 2.52, 0.65, 16.95)
    for (const z of [-6, 6]) {
      m.box(black, 0, 0.58, z, 2.21, 0.64, 3.2)
      for (const a of [-1, 1]) {
        const axle = child(m, 0, 0.442, z + a)
        for (const side of [-1, 1]) {
          axle.cyl(steel, side * 0.757, 0, 0, 0.44, 0.15, 'x', 16)
          axle.cyl(iron, side * 1.094, 0, 0, 0.331, 0.16, 'x')
          axle.box(steel, side * 1.181, 0, 0, 0.031, 0.083, 0.329)
        }
        axle.userData.axle = true
        bogies.push(axle.finish('detail'))
      }
    }
    const {
      cabs: [cab],
      band,
    } = cabSections(m, 8.54, [end])
    cabs.push(cab)
    const { shell } = cab
    m.box(blue, 0, 1.33, 0, 2.95, 0.62, 17.12)
    band(ivory, 2.67, 2.96, 2.23, 17.08)
    band(red, 1.76, 2.974, 0.146, 17.13)
    band(windowBand, 2.83, 2.982, 1.09, 17.12)
    m.box(steel, 0, 3.87, 0, 2.88, 0.25, 17.13)
    m.box(iron, 0, 4.09, 0, 2.23, 0.21, 5.46)
    for (let j = -6; j <= 6; j++) m.box(steel, 0, 4.2, j * 0.355, 2.29, 0.052, 0.116)
    m.box(black, 0, 2.36, -end * 8.567, 2.324, 2.72, 0.415)
    shell.box(ochre, 0, 2.36, end * 8.572, 2.914, 2.38, 0.123)
    shell.box(windowBand, 0, 2.902, end * 8.655, 2.808, 1.265, 0.083)
    const coupler = child(m)
    coupler.userData.bufferFace = end * 8.8
    coupler.box(black, 0, 1.01, end * 8.695, 1.011, 0.31, 0.21)
    coupler.finish()
    label(shell, destination, 0, 3.42, end * 8.711, 1.496, 0.256, end > 0 ? 0 : PI, '#142131', '#ffce4f')
    for (const side of [-1, 1]) {
      shell.box(glass, side * 0.668, 2.82, end * 8.71, 1.205, 0.854, 0.04)
      m.cyl(red, side * 1.045, 1.862, end * 8.676, 0.165, 0.099, 'z')
      const head = child(m, side * 1.045, 1.862, end * 8.73)
      head.cyl(ivory, 0, 0, 0, 0.165, 0.027, 'z')
      head.visible = end > 0
      lamps.push({ end, light: head.finish() })
      for (const j of [-7.77, -6.52, -3.22, -1.61, 0, 1.61, 3.22, 6.52, 7.77]) {
        const wall = end * j > 6 ? shell : m
        wall.box(
          j === 1.61 || j === -3.22 ? 0x668395 : glass,
          side * 1.499,
          2.84,
          j,
          0.027,
          0.885,
          Math.abs(j) > 4 ? 1.12 : 1.48,
        )
        wall.box(black, side * 1.517, 3.02, j, 0.015, 0.039, Math.abs(j) > 4 ? 1.12 : 1.48)
      }
      label(m, '2', side * 1.5, 2.034, -3.53, 0.31, 0.334, (side * PI) / 2, '#145b92')
      for (const z of [-4.91, 4.91]) {
        m.box(black, side * 1.511, 2.39, z, 0.055, 2.493, 1.586)
        const tread = child(m, side * 1.489, 1.207, z)
        tread.box(steel, side * 0.727, -0.414, 0, 1.464, 0.096, 1.602, 0, 0, -side * 0.46)
        for (let i = 0; i < 4; i++)
          tread.box(i % 2 ? iron : ochre, side * (0.173 + i * 0.354), -0.16 - i * 0.163, 0, 0.369, 0.061, 1.59)
        steps.push({ tread: tread.finish(), side })
        for (const dir of [-1, 1]) {
          const door = child(m, side * 1.553, 0, z)
          door.box(red, 0, 2.389, 0, 0.068, 2.425, 0.734)
          door.box(glass, side * 0.039, 2.827, 0, 0.02, 0.89, 0.55)
          door.box(ochre, side * 0.065, 1.989, dir * -0.185, 0.036, 0.078, 0.176)
          doors.push({ door: door.finish(), side, dir, z })
        }
      }
    }
    if (end < 0) {
      for (const side of [-1, 1]) {
        const x = side * 0.52
        m.line(red, v(x, 4.23, 1), v(x, 5.081, -0.57), 0.067)
        m.line(red, v(x, 5.081, -0.57), v(x, 5.697, 1.31), 0.055)
      }
      m.box(black, 0, 5.71, 1.31, 2.1, 0.106, 0.221)
    }
    shell.finish()
    cars.push(m.finish())
  }
  unit.finish()
  return { unit, cars, doors, steps, bogies, lamps, cabs }
}
export function passengerService(scene: Scene) {
  const { unit, cars, doors, steps, bogies } = passengerUnit(scene)
  tailboard(cars[0], 8.8, -1)
  return (s: Sim) => {
    const trip = passenger(s)
    unit.visible = !!trip
    if (!trip) return
    unit.position.set(trip.sign > 0 ? outerX : platformX, 0, trip.z)
    unit.rotation.y = trip.sign > 0 ? 0 : PI
    const open = clamp(Math.min(s.serviceTime - journey, journey + dwell - s.serviceTime) * 1.4, 0, 1)
    for (const { door, side, dir, z } of doors) door.position.z = z + dir * (0.385 + (side > 0 ? 0.699 * open : 0))
    for (const { tread, side } of steps) {
      tread.visible = side > 0 && open > 0
      tread.scale.x = open
    }
    for (const b of bogies) b.rotation.x = (trip.sign * trip.z) / 0.442
  }
}

export function island(scene: Scene) {
  const m = child(scene, (outerX + platformX) / 2, 0, 19)
  m.box(0xaa9e8c, 0, 0.006, 0, 4.59, 0.69, 71)
  m.box(0xdacbb6, 0, 0.372, 0, 4.67, 0.11, 71)
  for (const side of [-1, 1]) {
    m.box(0xffc856, side * 1.949, 0.438, 0, 0.115, 0.018, 70.88)
    for (let j = -34; j <= 34; j += 2) m.box(ivory, side * 2.332, 0.263, j, 0.042, 0.279, 1.86)
    m.box(0x336b70, side * 0.92, 4.426, 0, 2.018, 0.128, 30, 0, 0, side * 0.157)
    m.box(0x174358, side * 1.91, 4.502, 0, 0.075, 0.285, 30.12)
    for (const z of [-12, 0, 12]) {
      m.line(green, v(0, 3.079, z), v(side * 1.833, 4.371, z), 0.104)
      m.box(0xffffed, side * 1.17, 4.237, z + 2, 0.15, 0.067, 2.574)
    }
    for (const z of [-27, 27]) {
      m.box(iron, side * 0.88, 3.045, z, 1.841, 0.101, 0.094)
      board(m, side > 0 ? '1' : '2', side * 1.19, 2.555, z, 0.687, 0.699, '#134677', '#fff7d4')
    }
    label(m, 'GÖMÖRI', side * 0.078, 2.34, 0, 4.36, 0.752, (side * PI) / 2, '#154879')
  }
  for (const z of [-27, -12, 0, 12, 27]) {
    m.box(green, 0, 2.328, z, 0.124, 3.881, 0.174)
    m.box(black, 0, 0.64, z, 0.292, 0.429, 0.331)
    if (Math.abs(z) > 20) m.box(ivory, 0, 4.184, z, 0.359, 0.234, 1.216)
  }
  for (const z of [-8, 8]) {
    m.box(0xc2682d, 0, 0.949, z, 0.94, 0.112, 3.461)
    m.box(0xbb5624, 0, 1.15, z, 0.105, 0.631, 3.461)
    for (const a of [-1, 1]) m.box(iron, 0, 0.637, z + a * 1.263, 0.67, 0.48, 0.077)
  }
  for (const [x, z] of [
    [-1, 6],
    [1.06, 11],
    [-0.88, -14],
    [0.55, -20],
    [0.98, -12.6],
  ])
    worker(m, x, 0.425, z).rotation.y = x < 0 ? PI : 0
  m.finish()
}
