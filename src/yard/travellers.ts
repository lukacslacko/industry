import { Model, PI, black, iron, ivory, v } from '../kit'

// Platform scenery is separate from the train crew and their equipment.
function traveller(
  platform: Model,
  x: number,
  y: number,
  z: number,
  turn: number,
  coat: number,
  trousers: number,
  skin: number,
  hair: number,
  seated: boolean,
  bag: boolean,
) {
  const m = new Model()
  m.position.set(x, y, z)
  m.rotation.y = PI + turn
  const waist = seated ? 0.59 : 0.94
  const head = waist + 0.63
  const knee = seated ? 0.402 : 0.02
  m.box(coat, 0, waist + 0.17, 0, 0.286, 0.55, 0.398)
  m.box(coat, 0, waist - 0.09, 0, 0.314, 0.17, 0.418)
  m.box(ivory, 0.148, waist + 0.38, 0, 0.024, 0.113, 0.151)
  m.cyl(skin, 0, waist + 0.47, 0, 0.078, 0.148, 'y', 8)
  m.cyl(skin, 0.015, head, 0, 0.131, 0.268, 'y', 9, 1.1)
  m.box(skin, 0.148, head, 0, 0.063, 0.074, 0.054)
  m.stone(hair, -0.02, head + 0.105, 0, 0.165, 0.116, 0.169)
  m.box(hair, -0.109, head + 0.018, 0, 0.116, 0.201, 0.24)
  for (const a of [-1, 1]) {
    const side = 0.111 * a
    const foot = knee + 0.06 * a
    const joint = v(knee, seated ? 0.48 : 0.49, side)
    m.line(trousers, v(0, waist - 0.025, side), joint, 0.188, 0.176)
    m.line(trousers, joint, v(foot, 0.1, side), 0.15, 0.15)
    m.box(black, foot + 0.05, 0.07, side, 0.278, 0.14, 0.149)
    const elbow = v(seated ? 0.058 : -0.022, waist + 0.105, a * 0.253)
    const wrist = v(seated ? 0.324 : 0.063, seated ? 0.62 : waist - 0.162, a * (seated ? 0.156 : 0.277))
    m.line(coat, v(0, waist + 0.396, a * 0.236), elbow, 0.14, 0.13)
    m.line(coat, elbow, wrist, 0.118, 0.132)
    m.stone(skin, wrist.x + 0.036, wrist.y - 0.047, wrist.z, 0.061, 0.097, 0.069)
  }
  if (bag) {
    const bx = seated ? 0.31 : 0.08,
      bz = seated ? 0.56 : 0.32
    m.box(0x834023, bx, 0.265, bz, 0.62, 0.5, 0.223)
    for (const a of [-1, 1]) {
      m.box(iron, bx + a * 0.193, 0.265, bz, 0.034, 0.515, 0.23)
      m.box(iron, bx + a * 0.087, 0.572, bz, 0.033, 0.171, 0.045)
    }
    m.box(black, bx, 0.657, bz, 0.19, 0.041, 0.046)
  }
  platform.absorb(m)
}

export function waitingPassengers(m: Model, floor: number) {
  traveller(m, 4.38, floor, -8, 0.24, 0x7d3340, 0x31445b, 0xe7a776, 0x4c3127, false, true)
  traveller(m, 5.075, floor, -4.43, 0, 0x356779, 0x493932, 0xae6747, 0x392925, true, true)
  traveller(m, 4.22, floor, 9.54, -0.51, 0xe1b473, 0x37534d, 0xe9a877, 0x877970, false, false)
  traveller(m, 5.075, floor, 6.77, -0.09, 0x617b48, 0x2d3d53, 0xc98d68, 0x422c20, true, false)
}
