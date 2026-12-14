import * as T from 'three'
import { PI, black, iron, steel, ivory, red, choose, child, rand, v, shadow, label } from './kit'
import { track, Sim, onBranch, clamp, CROSSING } from './sim'

const sleepers = [0x705340, 0x82604b, 0x755542, 0x947361, 0x886451]
const stones = [0x837567, 0xa69786, 0x706866, 0x958879, 0x625853, 0xa68a74]
const rail = 0x784632
const roadZ = track(CROSSING).z
export function lineOfWay(
  parent: T.Object3D,
  offset: number,
  start: number,
  end: number,
  branch = false,
  main = false,
) {
  for (let k = start; k < end; k += 28) {
    const m = child(parent)
    const stop = Math.min(end, k + 28)
    for (let s = k; s < stop; s += 0.7) {
      const p = track(s, branch, offset)
      const paved = Math.abs(p.z - roadZ) < 4.25
      const at = (color: number, x: number, y: number, w: number, h: number, d: number) => {
        const o = track(s, branch, offset + x)
        m.box(color, o.x, y, o.z, w, h, d, 0, p.yaw)
      }
      const twin = !branch && offset === 0 && s >= 0 && s < 18
      if (!paved) {
        if (!branch || s > 12) {
          at(0x94806b, 0, -0.287, 3.66, 0.23, 0.821)
          const ext = twin ? -track(s).x : 0
          at(choose(sleepers), -ext / 2, -0.169, 2.63 + ext, 0.153, 0.239)
          for (const sign of [-1, 1]) {
            at(0x978367, sign * 1.88, -0.318, 0.394, 0.131, 0.798)
            if (!main) {
              at(0x4d4138, sign * 0.755, -0.097, 0.286, 0.037, 0.167)
              for (const d of [-0.099, 0.099]) at(0x65574b, sign * 0.755 + d, -0.067, 0.046, 0.045, 0.057)
            }
          }
        }
        for (let j = 0; j < (main ? 4 : 15); j++) {
          const u = (rand() - 0.5) * 4.1,
            a = track(s + (rand() - 0.5) * 0.612, branch, offset + u)
          if (Math.abs(u) < 1.28 && Math.abs(a.z - p.z) < 0.164) continue
          const r = 0.037 + rand() * 0.073
          m.stone(
            choose(stones),
            a.x,
            -0.172 - Math.max(0, Math.abs(u) - 1.512) * 0.208,
            a.z,
            r,
            r * 0.71,
            r * 0.93,
            0,
            rand() * PI,
          )
        }
      }
    }
    for (let s = k; s < stop; s += 0.5) {
      if (branch && s < 2) continue
      for (const sign of [-1, 1]) {
        const a = track(s, branch, offset + sign * 0.752),
          b = track(s + 0.5, branch, offset + sign * 0.752)
        const l = Math.hypot(b.x - a.x, b.z - a.z) + 0.004,
          yaw = Math.atan2(b.x - a.x, b.z - a.z)
        const x = (a.x + b.x) / 2,
          z = (a.z + b.z) / 2
        m.box(rail, x, -0.068, z, 0.066, 0.09, l, 0, yaw)
        m.box(0x938e87, x, -0.019, z, 0.076, 0.036, l, 0, yaw)
        m.box(0xd0cdd0, x, 0.001, z, 0.053, 0.004, l, 0, yaw)
      }
    }
    m.finish(false)
  }
}
function signal(parent: T.Object3D, x: number, z: number, yaw: number, code: string) {
  const m = child(parent, x, 0, z)
  m.rotation.y = yaw
  m.box(0x999591, 0, 0.043, 0, 0.57, 0.479, 0.51)
  m.cyl(iron, 0, 0.451, 0, 0.081, 0.663)
  m.box(black, 0, 0.914, 0, 0.462, 0.787, 0.197)
  for (const y of [0.743, 1.08]) {
    m.cyl(0x3d4343, 0, y, 0.094, 0.147, 0.17, 'z', 16)
    m.box(iron, 0, y + 0.142, 0.169, 0.279, 0.024, 0.301, 0.113)
  }
  label(m, code, 0, 0.426, 0.13, 0.419, 0.162, 0, '#fbebda', '#18242e')
  m.finish()
  const lens = (y: number) => {
    const d = new T.Mesh(new T.CircleGeometry(0.117, 24), new T.MeshBasicMaterial())
    d.position.set(0, y, 0.187)
    m.add(d)
    return d.material.color
  }
  const stop = lens(1.08),
    proceed = lens(0.743)
  return (go: boolean) => {
    stop.setHex(go ? 0x451819 : 0xff2012)
    proceed.setHex(go ? 0xfffce1 : 0x20282c)
  }
}
export function railways(scene: T.Scene) {
  lineOfWay(scene, 0, -115, 191)
  lineOfWay(scene, 5.45, -146, 193, false, true)
  lineOfWay(scene, 10.91, -146, 193, false, true)
  lineOfWay(scene, 0, 0, 122, true)
  const m = child(scene)
  for (const lane of [-18, 0, 5.45, 10.91])
    for (const sign of [-1, 1]) {
      const x = lane + sign * 0.754
      m.box(iron, x, -0.061, roadZ, 0.182, 0.09, 8.6)
      m.box(0xc3c6c0, x, 0.002, roadZ, 0.075, 0.011, 8.6)
      m.box(black, x - sign * 0.082, 0.001, roadZ, 0.064, 0.006, 8.62)
    }
  for (let z = -82; z < 165; z += 26) {
    for (const x of [3.057, 13.624]) {
      const sign = x < 5 ? 1 : -1,
        c = 0x3d674b
      m.box(0x918f81, x, 0.148, z, 0.492, 0.772, 0.558)
      for (const f of [-1, 1]) m.box(c, x + f * 0.136, 4, z, 0.062, 7.5, 0.146)
      for (let j = 1; j < 14; j++) m.box(c, x, 0.29 + j * 0.52, z, 0.039, 0.608, 0.047, 0, 0, j % 2 ? 0.51 : -0.51)
      m.box(c, x + sign * 1.34, 6.59, z, 3.116, 0.08, 0.077)
      m.line(c, v(x, 5.259, z), v(x + sign * 2.445, 6.59, z), 0.046)
      m.cyl(black, x + sign * 2.388, 6.138, z, 0.071, 0.348)
      m.cyl(c, x + sign * 2.388, 6.664, z, 0.041, 1.79)
    }
    for (const x of [5.45, 10.91]) {
      m.box(0x524637, x, 5.78, z + 13, 0.021, 0.019, 26)
      for (let i = 0; i < 4; i++) {
        const height = (t: number) => 6.63 + 0.79 * ((t - 2) / 2) ** 2
        m.line(iron, v(x, height(i), z + i * 6.5), v(x, height(i + 1), z + (i + 1) * 6.5), 0.012)
        m.box(steel, x, 2.89 + height(i) / 2, z + i * 6.5, 0.011, height(i) - 5.78, 0.011)
      }
    }
  }
  m.box(0x51483b, -1.657, 0.024, 2, 0.68, 0.334, 1.7)
  for (const s of [-1, 1]) {
    m.box(black, -18 + s * 0.73, 0.301, 121, 0.151, 1.33, 0.15)
    m.box(iron, -18 + s * 0.73, 0.24, 121.6, 0.151, 1.71, 0.142, 0.812)
    m.cyl(black, -18 + s * 0.73, 0.891, 120.77, 0.24, 0.29, 'z')
  }
  m.box(red, -18, 0.784, 121, 2.622, 0.419, 0.218)
  for (const x of [-18.77, -17.23]) m.box(ivory, x, 0.784, 120.878, 0.548, 0.418, 0.027)
  m.finish()
  const blades = child(scene)
  for (const d of [-1, 1]) {
    blades.box(0x817877, d * 0.709, -0.027, 2, 0.082, 0.06, 4.452, 0, -0.03)
    blades.box(black, 0, -0.075, 1.71 + d * 0.311, 2.79, 0.046, 0.063)
  }
  blades.finish()
  for (const a of [1, -1]) {
    const box = child(scene, -2.66, 0, a === 1 ? -29 : -43)
    box.box(0x8b8073, 0, 0.497, 0, 0.11, 1.573, 0.11)
    label(box, a === 1 ? 'S' : '15', 0, 1.24, 0, 0.625, 0.42, 0, '#fff6e8', '#241912')
    box.finish()
  }
  shadow(scene, -1.6, -0.087, 2, 1.28, 2.16)
  const inbound = signal(scene, -2.36, -3.9, PI, 'J 2')
  const outbound = signal(scene, 2.169, 8.32, 0, 'T 2')
  const stop = signal(scene, -2.42, -54.5, 0, 'S')
  stop(false)
  const indicator = child(scene, -1.679, 0.572, 2.21)
  indicator.cyl(iron, 0, -0.216, 0, 0.037, 0.519)
  indicator.box(black, 0, 0.014, 0, 0.391, 0.388, 0.234)
  indicator.box(ivory, 0, 0.014, -0.124, 0.067, 0.291, 0.012)
  indicator.box(ivory, 0.198, 0.014, 0, 0.012, 0.069, 0.187)
  indicator.finish()
  return (s: Sim) => {
    const turn = s.phase === 'setting' ? clamp(s.timer - 0.5, 0, 1) : Number(onBranch(s))
    blades.position.x = 0.042 - 0.121 * turn
    indicator.rotation.y = (-PI * turn) / 2
    inbound(onBranch(s) && s.s < 0)
    outbound(s.phase === 'draw' && s.s > 6)
  }
}
