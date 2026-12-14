import * as T from 'three'
import { PI, black, iron, steel, ivory, red, choose, child, rand, v, shadow, label, board, Model } from './kit'
import { track, Sim, onBranch, onThree, collecting, CROSSING, J3 } from './sim'
import { gauge, turnouts, Turnout, bladeLength, headWidth, frog, blade, alignment, throwDistance } from './points'
const sleepers = [0x705340, 0x82604b, 0x755542, 0x947361, 0x886451]
const stones = [0x837567, 0xa69786, 0x706866, 0x958879, 0x625853, 0xa68a74]
const rail = 0x784632
const roadZ = track(CROSSING).z

type Point = { x: number; z: number }
function railSegment(m: Model, a: Point, b: Point, w = headWidth) {
  const l = Math.hypot(b.x - a.x, b.z - a.z) + 0.003
  const yaw = Math.atan2(b.x - a.x, b.z - a.z)
  const x = (a.x + b.x) / 2,
    z = (a.z + b.z) / 2
  m.box(rail, x, -0.068, z, w * 0.83, 0.09, l, 0, yaw)
  m.box(0x938e87, x, -0.019, z, w, 0.036, l, 0, yaw)
  m.box(0xd0cdd0, x, 0.001, z, w * 0.7, 0.004, l, 0, yaw)
}

// Long timbers under the turnout support both routes. The diverging
// route only receives its own sleepers once the tracks separate.
function lineOfWay(parent: T.Object3D, offset: number, start: number, end: number, fork?: Turnout, main = false) {
  const branch = fork?.route ?? false
  for (let k = start; k < end; k += 28) {
    const m = child(parent)
    const stop = Math.min(end, k + 28)
    for (let i = 0; i < 40; i++) {
      const s = k + i * 0.7
      if (s >= stop) break
      const p = track(s, branch, offset)
      const paved = Math.abs(p.z - roadZ) < 4.25
      const at = (color: number, x: number, y: number, w: number, h: number, d: number) => {
        const o = track(s, branch, offset + x)
        m.box(color, o.x, y, o.z, w, h, d, 0, p.yaw)
      }
      if (paved) continue
      const t = !branch && !offset ? turnouts.find((t) => s >= t.start && s < t.start + 17) : undefined
      const ext = t ? track(s, t.route).x : 0
      if (!fork || p.z > fork.start + 16.95) {
        at(0x94806b, ext / 2, -0.287, 3.66 + Math.abs(ext), 0.23, 0.821)
        at(choose(sleepers), ext / 2, -0.169, 2.63 + Math.abs(ext), 0.153, 0.239)
        for (const sign of [-1, 1]) {
          at(0x978367, sign * 1.88 + (sign * ext > 0 ? ext : 0), -0.318, 0.394, 0.131, 0.798)
          if (!main) {
            const slide = t && s - t.start < bladeLength
            const x = sign * gauge
            at(
              slide ? 0x414647 : 0x4d4138,
              x + ext / 2,
              -0.097,
              (slide ? 0.77 : 0.286) + Math.abs(ext),
              0.037,
              0.167,
            )
            for (const d of [-1, 1]) {
              if (slide && d !== sign) continue
              at(0x65574b, x + d * 0.099 + (d * ext > 0 ? ext : 0), -0.067, 0.046, 0.045, 0.057)
            }
          }
        }
      }
      if (fork && s - fork.start < 7) continue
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
    for (const sign of [-1, 1]) {
      const railPoint = (s: number) => track(s, branch, offset + sign * gauge)
      for (let s = k; s < stop; s += 0.5) {
        const t = fork ?? (!offset ? turnouts.find((t) => s >= t.start && s < t.start + 17) : undefined)
        if (t && sign === (fork ? -t.side : t.side)) {
          const d = s - t.start
          if (d < bladeLength) continue // Supplied by the moving blade
          const cross = frog(!!fork)
          if (d + 0.5 > cross - 0.31 && d < cross + 0.51) {
            if (d < cross - 0.31) railSegment(m, railPoint(s), railPoint(t.start + cross - 0.31))
            if (d + 0.5 > cross + 0.51) railSegment(m, railPoint(t.start + cross + 0.51), railPoint(s + 0.5))
            continue
          }
        }
        railSegment(m, railPoint(s), railPoint(s + 0.5))
      }
    }
    m.finish(false)
  }
}
function crossing(m: Model, t: Turnout) {
  for (const curved of [false, true]) {
    const start = t.start + frog(curved)
    const side = curved ? -t.side : t.side
    const point = (d: number, x: number) => track(start + d, curved && t.route, side * x)
    // Check rail opposite the nose, with flared ends.
    for (let j = -5; j < 5; j++) {
      const guard = (i: number) => point(i * 0.4, -gauge + 0.131 + (Math.abs(i) === 5 ? 0.106 : 0))
      railSegment(m, guard(j), guard(j + 1), 0.064)
    }
    // Wing rail and tapered crossing nose, leaving a flange channel.
    railSegment(m, point(-0.31, gauge), point(0.21, gauge - 0.126))
    railSegment(m, point(0.21, gauge - 0.126), point(0.77, gauge - 0.144))
    railSegment(m, point(0.77, gauge - 0.144), point(1.08, gauge - 0.218))
    railSegment(m, point(0.075, gauge), point(0.235, gauge), 0.027)
    railSegment(m, point(0.235, gauge), point(0.51, gauge), 0.058)
  }
}

function switchGear(scene: T.Scene, t: Turnout) {
  const base = child(scene)
  crossing(base, t)
  const x = t.side * 1.79,
    z = t.start + 1.04
  base.box(0x51483b, x, 0.024, z, 0.68, 0.334, 1.58)
  base.box(iron, x, 0.197, z, 0.7, 0.042, 1.61)
  for (const a of [-1, 1]) {
    base.box(steel, x + 0.198 * a, 0.225, z, 0.033, 0.021, 1.56)
    base.box(iron, 0, -0.122, t.start + 0.94 + a * 0.49, 3.73, 0.09, 0.212)
  }
  base.finish()
  shadow(scene, x, -0.087, z, 1.28, 2.16)
  const rods = child(scene, 0, 0, z)
  for (const d of [-0.47, 0.37]) {
    rods.box(black, t.side * 0.55, -0.07, d, 2.36, 0.044, 0.075)
    for (const sign of [-1, 1]) rods.cyl(0xac8f6c, sign * 0.54, -0.046, d, 0.054, 0.028)
  }
  rods.finish()
  const indicator = child(scene, x, 0.572, z)
  indicator.cyl(iron, 0, -0.216, 0, 0.037, 0.519)
  indicator.box(black, 0, 0.014, 0, 0.391, 0.388, 0.234)
  for (const a of [-1, 1]) {
    indicator.box(ivory, 0, 0.014, a * 0.124, 0.067, 0.291, 0.012)
    indicator.box(ivory, a * 0.198, 0.014, 0, 0.012, 0.069, 0.187)
  }
  indicator.finish()
  // Tapered steel blades. Only rebuild the instance transforms when the
  // throw changes. Both heel positions stay fixed throughout the throw.
  const n = 32
  const steelwork = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), n * 4)
  steelwork.receiveShadow = true
  scene.add(steelwork)
  const transform = new T.Object3D()
  let previous = -1
  return (s: Sim) => {
    const progress = alignment(s, t)
    if (progress === previous) return
    previous = progress
    indicator.rotation.y = (t.side * PI * progress) / 2
    rods.position.x = t.side * throwDistance * (0.5 - progress)
    let index = 0
    for (const curved of [false, true]) {
      let a = blade(t, curved, 0, progress)
      for (let i = 1; i <= n; i++) {
        const b = blade(t, curved, (i * bladeLength) / n, progress)
        const length = Math.hypot(b.x - a.x, b.z - a.z)
        transform.rotation.y = Math.atan2(b.x - a.x, b.z - a.z)
        for (const top of [false, true]) {
          transform.position.set((a.x + b.x) / 2, top ? -0.011 : -0.063, (a.z + b.z) / 2)
          transform.scale.set((a.width + b.width) * (top ? 0.5 : 0.425), top ? 0.03 : 0.082, length + 0.004)
          transform.updateMatrix()
          steelwork.setMatrixAt(index, transform.matrix)
          steelwork.setColorAt(index++, new T.Color(top ? 0xe5e6df : 0x614239))
        }
        a = b
      }
    }
    steelwork.instanceMatrix.needsUpdate = true
    steelwork.computeBoundingSphere()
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
  lineOfWay(scene, 10.91, -146, 193, undefined, true)
  lineOfWay(scene, 0, 0, 122, turnouts[0])
  lineOfWay(scene, 0, J3, 193, turnouts[1])
  const points = turnouts.map((t) => switchGear(scene, t))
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
      if (x < 5 && z < 20) continue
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
      if (x < 6 && z < 20) continue
      m.box(0x524637, x, 5.78, z + 13, 0.021, 0.019, 26)
      for (let i = 0; i < 4; i++) {
        const height = (t: number) => 6.63 + 0.79 * ((t - 2) / 2) ** 2
        m.line(iron, v(x, height(i), z + i * 6.5), v(x, height(i + 1), z + (i + 1) * 6.5), 0.012)
        m.box(steel, x, 2.89 + height(i) / 2, z + i * 6.5, 0.011, height(i) - 5.78, 0.011)
      }
    }
  }
  for (const s of [-1, 1]) {
    m.box(black, -18 + s * 0.73, 0.301, 121, 0.151, 1.33, 0.15)
    m.box(iron, -18 + s * 0.73, 0.24, 121.6, 0.151, 1.71, 0.142, 0.812)
    m.cyl(black, -18 + s * 0.73, 0.891, 120.77, 0.24, 0.29, 'z')
  }
  m.box(red, -18, 0.784, 121, 2.622, 0.419, 0.218)
  for (const x of [-18.77, -17.23]) m.box(ivory, x, 0.784, 120.878, 0.548, 0.418, 0.027)
  m.finish()

  for (const [z, text] of [
    [-29, 'S'],
    [-43, '15'],
    [-52, 'S3'],
  ] as const) {
    const box = child(scene, -2.66, 0, z)
    box.box(0x8b8073, 0, 0.497, 0, 0.11, 1.573, 0.11)
    board(box, text, 0, 1.24, 0, 0.67, 0.44)
    box.finish()
  }
  const inbound = signal(scene, -2.36, -3.9, PI, 'J 2')
  const outbound = signal(scene, 2.169, 8.32, 0, 'T 2')
  const three = signal(scene, 2.39, J3 - 4, PI, 'J 3')
  const works = track(26, true, -2.38)
  const returnSignal = signal(scene, works.x, works.z, works.yaw, 'W')
  const exit = signal(scene, 7.78, 16.2, 0, 'T 3')
  const stop = signal(scene, -2.42, -67, 0, 'S')
  stop(false)
  return (s: Sim) => {
    points.forEach((update) => update(s))
    inbound(onBranch(s) && !collecting(s) && s.s < 0)
    outbound(!collecting(s) && s.phase === 'draw' && s.s > 6)
    three(s.phase === 'assemble' && s.s < J3)
    returnSignal(collecting(s) && s.phase === 'draw' && s.s > 20)
    exit(onThree(s) && s.phase === 'withdraw' && s.s > 10)
  }
}
