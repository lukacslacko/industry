import { Model, child, ivory, yellow, black, iron } from './kit'

export function workerBody(m: Model, x: number, y: number, z: number, vest = false, cap = yellow) {
  const p = child(m, x, y, z)
  const navy = 0x233d64,
    coat = vest ? 0xff7216 : navy
  if (vest) for (const a of [-1, 1]) p.box(ivory, 0.145, 1.188, a * 0.136, 0.024, 0.469, 0.048)
  p.box(coat, 0, 1.097, 0, 0.295, 0.668, 0.421)
  p.box(vest ? ivory : iron, 0, 0.943, 0, 0.307, 0.068, 0.438)
  p.cyl(0xc98951, 0, 1.563, 0, 0.147, 0.279, 'y', 8)
  p.box(0xdea16e, 0.13, 1.543, 0, 0.086, 0.062, 0.054)
  p.cyl(vest ? navy : cap, 0, 1.739, 0, 0.178, 0.166, 'y', 10, 0.746)
  p.cyl(vest ? navy : cap, 0.027, 1.685, 0, 0.208, 0.039)
  return p
}
export function worker(m: Model, x: number, y: number, z: number, vest = false, cap = yellow) {
  const p = workerBody(m, x, y, z, vest, cap)
  const navy = 0x233d64
  for (const a of [-1, 1]) {
    p.box(black, 0.046, 0.083, a * 0.128, 0.309, 0.169, 0.151)
    p.box(navy, 0, 0.474, a * 0.122, 0.212, 0.693, 0.182, 0, 0, a * 0.068)
    p.box(ivory, 0, 0.296, a * 0.121, 0.221, 0.047, 0.191)
    p.box(navy, -0.024, 1.131, a * 0.258, 0.159, 0.431, 0.145, 0, 0, -0.128)
    p.box(navy, 0.09, 0.864, a * 0.257, 0.35, 0.15, 0.14, 0, 0, -0.4)
    p.box(yellow, 0.263, 0.82, a * 0.253, 0.138, 0.143, 0.128)
  }
  return p.finish()
}
