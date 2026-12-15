import * as T from 'three'
import { child, iron, ivory, black, label, yellow, green, steel, board, v } from './kit'
import { SHED, Sim, STAGE, LINK, servicing } from './sim'

// Single-road brick shed at the blind end of the reversing neck.
export function shed(scene: T.Scene) {
  const m = child(scene, 0, 0, SHED)
  const brick = 0xa44529,
    lintel = 0xe3b786,
    slate = 0x364a58
  m.box(0x9e927e, 0, -0.317, -0.15, 11.9, 0.352, 26.6)
  for (const side of [-1, 1]) {
    m.box(0xbfb6a2, side * 2.958, -0.12, 0, 3.58, 0.164, 20.6)
    m.box(yellow, side * 1.99, -0.031, 0, 0.061, 0.008, 20.6)
    m.box(0x743721, side * 4.79, 2.83, 0, 0.338, 5.99, 20.7)
    m.box(brick, side * 3.718, 2.801, 10.25, 2.63, 5.89, 0.31)
    m.box(lintel, side * 2.434, 2.592, 10.422, 0.19, 5.415, 0.167)
    for (let i = 0; i < 6; i++) {
      const z = i * 4 - 10
      m.box(lintel, side * 4.49, 2.895, z, 0.331, 5.97, 0.39)
      m.box(0x69574d, side * 4.462, 0.418, z, 0.44, 1.005, 0.5)
      if (i === 5) continue
      m.box(0x163542, side * 4.556, 3.283, z + 2, 0.168, 2.838, 2.97)
      for (let k = -1; k <= 1; k++)
        for (let j = -1; j <= 1; j++) {
          m.box(0x93bcc8, side * 4.452, 3.283 + 0.92 * j, z + 2 + 0.944 * k, 0.06, 0.858, 0.879)
        }
      m.box(lintel, side * 4.42, 1.833, z + 2, 0.299, 0.119, 3.19)
      m.box(steel, side * 2.284, 5.54, z + 2, 0.36, 0.185, 2.4)
      m.box(0xfff4d1, side * 2.284, 5.419, z + 2, 0.273, 0.074, 2.28)
    }
    for (let i = 0; i < 5; i++)
      m.box(i % 2 ? black : yellow, side * 2.418, 0.16 + i * 0.278, 10.526, 0.217, 0.275, 0.123)
    m.box(slate, side * 2.69, 6.531, 0, 5.69, 0.22, 21.9, 0, 0, -side * 0.288)
    m.box(steel, side * 2.69, 6.534, 10.976, 5.69, 0.295, 0.086, 0, 0, -side * 0.288)
    for (const z of [-10, -6, -2, 2, 6, 10]) {
      if (side === 1) m.box(iron, 0, 5.843, z, 9.55, 0.19, 0.173)
      m.line(iron, v(side * 4.51, 5.841, z), v(0, 7.18, z), 0.138, 0.119)
      m.line(iron, v(side * 2.17, 5.83, z), v(0, 7.06, z), 0.092, 0.086)
    }
  }
  for (const sign of [-1, 1]) {
    m.profile(
      brick,
      [
        [-4.98, 0],
        [4.98, 0],
        [4.98, 0.52],
        [0, 2.04],
        [-4.98, 0.52],
      ],
      0,
      5.151,
      sign * 10.24,
      0.333,
    )
    m.box(0x192f39, 0, 5.196, 10.478 * sign, 5, 0.18, 0.216)
  }
  m.box(brick, 0, 2.81, -10.25, 9.68, 5.825, 0.324)
  label(m, 'FŰTŐHÁZ', 0, 6.033, 10.459, 3.416, 0.734, 0, '#154879')
  label(m, 'D 07', 0, 3.55, -10.004, 1.541, 0.711)
  m.box(0xae301d, 0, 1.013, -9.377, 2.76, 0.323, 0.269)
  for (const a of [-1, 1]) {
    m.box(iron, a * 0.752, 0.477, -9.62, 0.149, 1.089, 0.451)
    m.box(ivory, a * 0.842, 1.013, -9.228, 0.57, 0.321, 0.035)
    for (const z of [-6.8, -4.1, 3.2]) {
      if (a === 1) m.box(green, 3.955, 0.634, z, 0.707, 1.302, 1.874)
      if (a === 1) m.box(0xac7847, 3.925, 1.32, z, 0.861, 0.105, 1.974)
      for (let i = 0; i < 4; i++) m.box(steel, 3.581, 0.312 + i * 0.232, z + a * 0.431, 0.092, 0.045, 0.214)
    }
  }
  const lamps = new T.PointLight(0xffe4ae, 32, 13)
  lamps.position.set(-1, 5.11, 2)
  m.add(lamps)
  m.finish()
  const doors = [-1, 1].map((side) => {
    const leaf = child(m, 0, 0, 10.725)
    leaf.box(green, 0, 2.59, 0, 2.38, 5.23, 0.158)
    for (let i = 0; i < 9; i++) leaf.box(0x245447, 0, 0.34 + 0.554 * i, 0, 2.38, 0.036, 0.194)
    for (const h of [0.148, 2.6, 5.067]) leaf.box(iron, 0, h, 0, 2.385, 0.084, 0.221)
    leaf.box(black, -side * 0.964, 1.427, 0, 0.106, 0.452, 0.263)
    for (const a of [-1, 1]) leaf.box(0x8dbfca, a * 0.496, 3.682, 0, 0.93, 0.954, 0.214)
    return leaf.finish()
  })
  const marks: T.Group[] = []
  for (const [z, text] of [
    [SHED, 'D 07'],
    [STAGE + LINK, 'B17'],
  ] as const) {
    const post = child(scene, -2.149, 0, z)
    post.box(steel, 0, 0.53, 0, 0.088, 1.393, 0.093)
    board(post, text, 0, 1.29, 0, 0.831, 0.394, '#ffbc1c', '#2f2420')
    marks.push(post.finish())
  }
  return (s: Sim) => {
    marks[1].visible = servicing(s)
    const open = servicing(s)
      ? s.phase === 'cold'
        ? s.running
          ? s.air
          : 0
        : s.phase === 'done'
          ? Math.max(0, 1 - s.timer / 2.5)
          : 1
      : 0
    doors.forEach((leaf, i) => (leaf.position.x = (i ? 1 : -1) * (1.192 + open * 2.407)))
  }
}
