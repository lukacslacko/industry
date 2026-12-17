import * as T from 'three'
import { child, Model, v, label, board, steel, steelLight, yellow, iron, ivory, black, glass, PI } from './kit'
import { chassis, fitHandbrake, loadingStripe, type Handwheel } from './stock'
import { Sim, WAGON, grainState, hatchOffset, SILO, track, BAY_LOAD, HATCH_TOLERANCE } from './sim'
import { loadingMarks } from './loading'
import { tree, shrubs } from './landscape'
import { worker } from './worker'

const blue = 0x087ea4,
  enamel = 0x109ac1,
  navy = 0x154767,
  ochre = 0xf29319

export function grainHopper(id = 'H43') {
  const m = new Model(),
    links: Model[] = [],
    handwheels: Handwheel[] = []
  const wheels = chassis(m, WAGON, false, links)
  m.box(blue, 0, 2.86, 0, 2.77, 1.67, 9.83)
  m.box(navy, 0, 2.074, 0, 2.9, 0.14, 9.94)
  m.box(ivory, 0, 3.34, 0, 2.8, 0.21, 9.86)
  m.box(enamel, 0, 3.7, 0, 2.96, 0.14, 10)
  m.box(steelLight, 0, 3.91, 0, 1.6, 0.31, 9.94)
  // Folded sides taper down to independent discharge bins.
  const bin = new T.CylinderGeometry(1, 0.29, 1, 4, 1).rotateY(PI / 4).toNonIndexed()
  bin.computeVertexNormals()
  for (const a of [-1, 1]) {
    m.part(bin, enamel, 0, 1.635, a * 2.46, 1.96, 0.862, 3.44)
    m.box(iron, 0, 1.252, a * 2.46, 0.86, 0.18, 1.57)
    m.box(steelLight, a * 1.096, 3.906, 0, 0.716, 0.11, 9.93, 0, 0, -a * 0.346)
    m.box(steel, a * 1.255, 1.452, 0, 0.102, 0.115, 10.94)
    for (let i = -4; i <= 4; i++) {
      const z = i * 1.211
      m.box(enamel, a * 1.408, 2.877, z, 0.111, 1.587, 0.082)
      if (i % 2 === 0) m.line(navy, v(a * 1.36, 2.03, z), v(a * 1.27, 1.37, z), 0.064)
    }
    for (const dz of [-1, 1]) {
      m.line(navy, v(a * 1.17, 2.26, dz * 4.89), v(a * 1.17, 1.4, dz * 5.46), 0.077)
      m.cyl(yellow, a * 1.29, 1.911, dz * 5.45, 0.034, 1.25)
    }
    m.cyl(yellow, 0, 2.49, a * 5.45, 0.034, 2.58, 'x')
    label(m, id, a * 1.409, 2.724, -1.815, 0.98, 0.46, (a * PI) / 2, '#124360')
    for (let i = 0; i < 3; i++) m.box(ivory, a * 1.399, 2.71 - i * 0.102, -4.225, 0.021, 0.045, 0.712 - i * 0.145)
    fitHandbrake(m, a, handwheels)
    m.cyl(steel, a * 0.345, 2.9, -5.209, 0.033, 3.17)
    m.line(steel, v(a * 0.345, 4.475, -5.209), v(a * 0.345, 4.087, -4.88), 0.034)
  }
  for (let i = 0; i < 10; i++) m.cyl(steel, 0, 1.56 + i * 0.3, -5.209, 0.03, 0.7, 'x')
  const gauges: Model[] = []
  const lids = [0, 1].map((i) => {
    const z = hatchOffset(i)
    loadingStripe(m, z)
    m.box(navy, 0, 4.105, z, 1.48, 0.103, 1.916)
    m.box(black, 0, 4.161, z, 1.25, 0.024, 1.74)
    for (const a of [-1, 1]) m.box(iron, a * 0.708, 4.123, z - Math.sign(z) * 1.01, 0.05, 0.064, 4.032)
    const lid = child(m, 0, 4.24, z)
    lid.box(ochre, 0, 0, 0, 1.535, 0.108, 1.973)
    for (const dz of [-0.826, 0, 0.826]) lid.box(yellow, 0, 0.066, dz, 1.472, 0.057, 0.068)
    // One moving bar spans both faces. The white line below it is on
    // the hatch centreline and can be sighted from ground level.
    const gauge = child(m, 0, 2.252, z)
    gauge.name = 'Hatch ' + (i + 1) + ' fill'
    gauges.push(gauge)
    for (const a of [-1, 1]) {
      m.box(ivory, a * 1.419, 2.843, z, 0.069, 1.351, 0.349)
      m.box(navy, a * 1.464, 2.843, z, 0.032, 1.245, 0.278)
      gauge.box(yellow, a * 1.489, 0.59, 0, 0.025, 1.18, 0.206)
      for (let n = 1; n < 4; n++) m.box(ivory, a * 1.507, 2.252 + 0.295 * n, z, 0.02, 0.026, 0.291)
      m.box(ivory, a * 1.454, 2.047, z, 0.042, 0.18, 0.105)
      label(
        m,
        String(i + 1),
        a * 1.401,
        2.855,
        Math.sign(z) * 3.256,
        0.433,
        0.433,
        (a * PI) / 2,
        '#ffbf25',
        '#14364c',
      )
    }
    gauge.finish()
    gauge.visible = false
    const number = label(lid, String(i + 1), 0, 0.062, Math.sign(z) * 0.427, 0.49, 0.51, 0, '#ffca30', '#1a3644')
    number.rotation.set(-PI / 2, 0, PI / 2, 'XYZ')
    return lid.finish()
  })
  function showFill(index: number, fraction: number) {
    const gauge = gauges[index]
    gauge.visible = fraction > 0
    gauge.scale.y = Math.max(0.001, fraction)
  }
  return { m: m.finish(), wheels, handwheels, link: links[0], lids, showFill }
}

export function grainElevator(scene: T.Scene, hopper: ReturnType<typeof grainHopper>) {
  const origin = track(SILO, 'grain')
  const m = child(scene, origin.x, 0, origin.z)
  loadingMarks(m, HATCH_TOLERANCE)
  m.box(0xb8ae97, -8.3, -0.248, 0, 13.09, 0.379, 32)
  for (let i = -1; i <= 1; i++) {
    const z = i * 8.14,
      x = -10.32
    m.cyl(0x958878, x, 0.464, z, 3.92, 1.044, 'y', 24)
    m.cyl(0xeddab7, x, 8.73, z, 3.67, 15.56, 'y', 24)
    m.cyl(ochre, x, 12.79, z, 3.706, 2.22, 'y', 24)
    m.cyl(navy, x, 16.52, z, 3.79, 0.287, 'y', 24)
    m.cyl(steelLight, x, 17.44, z, 3.79, 1.61, 'y', 24, 0.14)
    m.cyl(iron, x, 18.431, z, 0.508, 0.413)
    for (const h of [1.43, 5.36, 9.29, 15.74]) m.torus(steel, x, h, z, 3.677, 0.048, 'y')
    label(m, 'M 0' + (i + 2), x + 3.75, 12.8, z, 2.6, 1.16, PI / 2, '#f29319', '#173e5b')
    for (const side of [-1, 1]) {
      const zz = z + side * 0.365
      m.cyl(steel, x + 3.917, 8.829, zz, 0.038, 16.75)
      m.line(steel, v(x + 3.917, 17.19, zz), v(x, 18.64, zz), 0.039)
    }
    for (let j = 0; j < 43; j++) m.cyl(steel, x + 3.917, j * 0.382 + 0.79, z, 0.024, 0.81, 'z')
  }
  // Conveyors to the heads of the silos and a gravity feed to the one
  // fixed loading position. The outside of the step side stays clear.
  m.box(navy, -10.32, 18.929, 0, 1.851, 0.51, 19.1)
  m.box(steel, -10.32, 19.38, 0, 0.81, 0.46, 19.02)
  for (const a of [-1, 1]) {
    for (const h of [19.68, 20.12]) m.box(yellow, -10.32 + a * 0.87, h, 0, 0.061, 0.059, 19.13)
    for (let j = -6; j <= 6; j++) m.box(yellow, -10.32 + a * 0.87, 19.637, j * 1.55, 0.058, 1.064, 0.058)
  }
  m.box(0xe0b672, -4.818, 9.706, 9.24, 2.904, 19.602, 4.2)
  m.box(ochre, -4.818, 19.91, 9.24, 4.266, 3.624, 5.017)
  m.box(navy, -4.818, 21.83, 9.24, 4.691, 0.28, 5.342)
  m.box(glass, -2.655, 20.374, 9.24, 0.098, 1.484, 4.472)
  m.box(navy, -8, 19.064, 9.24, 4.71, 0.796, 1.409)
  for (let j = 0; j < 6; j++) m.box(glass, -3.338, 2.01 + j * 2.736, 9.24, 0.092, 1.201, 1.816)
  for (const z of [-2.318, 2.318]) {
    for (const x of [-5.67, -3.34]) {
      m.box(steel, x, 0.206, z, 0.728, 0.58, 0.792)
      m.box(navy, x, 5.34, z, 0.263, 9.846, 0.288)
    }
    m.box(navy, -2.382, 7.61, z, 7.69, 0.38, 0.28)
    m.line(navy, v(-3.34, 5.15, z), v(-0.49, 7.61, z), 0.132)
    m.line(navy, v(-5.67, 6.01, z), v(-3.34, 3.79, z), 0.113)
    m.line(navy, v(-5.67, 3.79, z), v(-3.34, 6.01, z), 0.113)
    m.box(ochre, -2.34, 9.97, z, 7.824, 0.327, 0.216)
    for (let i = -4; i <= 1; i++) m.line(ivory, v(i - 1, 7.79, z), v(i, 9.929, z), 0.067)
  }
  m.box(navy, -2.358, 10.23, 0, 8.054, 0.247, 5.21)
  m.box(navy, 1.303, 8.834, 0, 0.211, 2.285, 4.985)
  label(m, 'M · MAGTÁR', 1.427, 8.867, 0, 4.747, 1.66, PI / 2, '#164667')
  m.line(steel, v(-4.77, 15.53, 7.64), v(-0.015, 10.24, 0), 0.311)
  m.box(ochre, 0, 8.629, 0, 2.062, 2.86, 2.066)
  m.cyl(ochre, 0, 6.674, 0, 0.512, 1.124, 'y', 12, 1.994)
  m.cyl(steel, 0, 5.964, 0, 0.48, 0.843)
  const chute = child(m, 0, 0, 0)
  chute.cyl(iron, 0, 5.526, 0, 0.383, 1.115)
  for (let i = 0; i < 5; i++) chute.cyl(steel, 0, 5.029 + i * 0.142, 0, 0.414, 0.048)
  chute.cyl(yellow, 0, 5.004, 0, 0.462, 0.129)
  chute.finish()
  const wheat = child(m)
  wheat.cyl(0xf3b23b, 0, 4.42, 0, 0.185, 0.517, 'y', 9, 1.22)
  for (let i = 0; i < 11; i++)
    wheat.stone(
      0xffde82,
      0.239 * Math.cos(i * 2.2),
      4.234 + 0.034 * i,
      0.239 * Math.sin(i * 2.2),
      0.053,
      0.061,
      0.054,
    )
  wheat.finish()
  m.box(ochre, -4.99, 1.452, -5.584, 3.285, 3.046, 4.746)
  m.box(glass, -3.32, 1.87, -5.584, 0.125, 1.352, 4.37)
  for (let j = -2; j <= 2; j++) m.box(ivory, -3.23, 1.872, -5.584 + j * 0.898, 0.086, 1.428, 0.059)
  m.box(navy, -4.957, 3.042, -5.584, 3.817, 0.235, 5.214)
  m.box(navy, -3.182, 0.532, -1.132, 0.424, 1.179, 0.71)
  m.box(steel, -3.182, 1.171, -1.132, 0.53, 0.149, 0.847)
  worker(m, -3.872, -0.047, -1.18, true).rotation.y = PI / 2
  m.box(iron, -3.46, 1.344, -10.3, 0.107, 3.104, 0.11)
  board(m, 'M', -3.46, 2.698, -10.3, 0.91, 0.91)
  // A service lane, a fenced boundary and the siding's buffer stop.
  m.box(0xa8a295, -9, -0.237, 17.997, 29, 0.205, 5.16)
  for (let i = 0; i < 15; i++) {
    const x = -22 + i * 1.94
    m.box(0x908b79, x, 0.58, 20.8, 1.886, 1.66, 0.112)
    m.box(0xb6b4a4, x - 0.97, 0.685, 20.8, 0.132, 1.907, 0.165)
    if (i % 2 === 1) tree(m, x, 23.2, 9.1 + (i % 5) * 1.33, true)
    shrubs(m, x, 19.877, 0.8 + (i % 4) * 0.18)
  }
  for (let i = 0; i < 12; i++) {
    const z = -46 + 2.35 * i
    shrubs(m, i < 5 ? 2.91 : 4.64, z, 0.91 + 0.265 * (i % 3))
    if (i < 6 && i % 2 === 1) tree(m, 2.92, z, 10.3 + i * 0.72, true)
  }
  for (let i = 0; i < 7; i++) shrubs(m, -7.3, -19.4 - i * 1.65, 1.12)
  for (const z of [-14, 14]) {
    m.cyl(iron, -5.14, 3.862, z, 0.092, 8.16)
    m.line(iron, v(-5.14, 7.826, z), v(-3.06, 8.409, z), 0.064)
    m.box(steel, -2.858, 8.402, z, 1.27, 0.176, 0.508)
    m.box(ivory, -2.854, 8.306, z, 1.085, 0.066, 0.429)
  }
  m.finish()
  return (s: Sim) => {
    const fill = grainState(s)
    chute.position.y = -fill.spout * 0.34
    wheat.visible = fill.flow
    wheat.rotation.y = s.timer * 9
    hopper.lids.forEach((lid, i) => {
      hopper.showFill(i, T.MathUtils.clamp(fill.tonnes / BAY_LOAD - i, 0, 1))
      const z = hatchOffset(i)
      lid.position.z = z - (i === s.bays ? Math.sign(z) * 2.011 * fill.lid : 0)
    })
  }
}
