import { mainX, outerX } from './gauge'
import * as T from 'three'
import {
  PI,
  black,
  iron,
  steel,
  ivory,
  red,
  yellow,
  choose,
  child,
  rand,
  v,
  shadow,
  label,
  board,
  Model,
} from './kit'
import { betweenTracks, leverOffset, stepSide } from './gauge'
import { heads, placement } from './signals'
import { track, Sim, CROSSING, J3, I1, I2, STORAGE_END, GRAIN_END, PUMP, farToe, junctionMid } from './sim'
import {
  gauge,
  turnouts,
  localPoint,
  grainPoint,
  Turnout,
  bladeLength,
  headWidth,
  crossingDistance,
  crossingPlan,
  frogStart,
  frogEnd,
  frog,
  blade,
  alignment,
  throwDistance,
} from './points'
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
function lineOfWay(
  parent: T.Object3D,
  offset: number,
  start: number,
  end: number,
  fork?: Turnout,
  main = false,
  local?: Turnout | false,
  mirrored = false,
) {
  const branch = fork?.route ?? false
  const junctions: readonly Turnout[] = local ? [local] : mirrored ? [turnouts[1]] : turnouts
  const road = local ? -Infinity : mirrored ? farToe + J3 - roadZ : roadZ
  for (let k = start; k < end; k += 28) {
    const m = child(parent)
    const stop = Math.min(end, k + 28)
    for (let i = 0; i < 40; i++) {
      const s = k + i * 0.7
      if (s >= stop) break
      const p = track(s, branch, offset)
      const paved = Math.abs(p.z - road) < 4.25
      const at = (color: number, x: number, y: number, w: number, h: number, d: number) => {
        const o = track(s, branch, offset + x)
        m.box(color, o.x, y, o.z, w, h, d, 0, p.yaw)
      }
      if (paved) continue
      const t = !branch && !offset ? junctions.find((t) => s >= t.start && s < t.start + 17) : undefined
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
        const t = fork ?? (!offset ? junctions.find((t) => s >= t.start && s < t.start + 17) : undefined)
        if (t && sign === (fork ? -t.side : t.side)) {
          const d = s - t.start
          if (d < bladeLength) continue // Supplied by the moving blade
          const begin = crossingDistance(!!fork, frogStart)
          const end = crossingDistance(!!fork, frogEnd)
          if (d + 0.5 > begin && d < end) {
            if (d < begin) railSegment(m, railPoint(s), railPoint(t.start + begin))
            if (d + 0.5 > end) railSegment(m, railPoint(t.start + end), railPoint(s + 0.5))
            continue
          }
        }
        railSegment(m, railPoint(s), railPoint(Math.min(stop, s + 0.5)))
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
  }
  for (const outline of crossingPlan()) {
    const shape = new T.Shape(outline.map(([x, d]) => new T.Vector2(x * t.side, -d)))
    for (const [height, y, color] of [
      [0.081, -0.11, rail],
      [0.032, -0.029, 0xd0cdd0],
    ]) {
      const solid = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false })
      m.part(solid, color, 0, y, t.start + frog(false), 1, 1, 1, -PI / 2)
    }
  }
}

function switchGear(scene: T.Object3D, t: Turnout, far = false) {
  const base = child(scene)
  crossing(base, t)
  // Put both crossover boxes on the outside of the two roads. The
  // second half is a rotated instance, so its outside is on the right.
  const x = far ? -3.16 : t.name === 'J3' ? -3.76 : -stepSide(0.35, 0.65),
    rodZ = t.start + 1.04,
    z = far ? t.start - 4.6 : rodZ
  if (far) {
    // Carry the linkage along the cess to the straight side of the
    // toe. The wagon end swings out over the original mounting site.
    base.box(iron, x, -0.08, (rodZ + z) / 2, 0.076, 0.064, rodZ - z)
    base.box(steel, x, 0.005, z, 0.304, 0.267, 1.83)
  }
  base.box(0x51483b, x, 0.024, z, 0.482, 0.334, 1.58)
  base.box(iron, x, 0.197, z, 0.492, 0.042, 1.61)
  for (const a of [-1, 1]) {
    base.box(steel, x + 0.198 * a, 0.225, z, 0.033, 0.021, 1.56)
    base.box(iron, (x + 1.45) / 2, -0.122, t.start + 0.94 + a * 0.49, 1.45 - x, 0.09, 0.212)
  }
  base.finish()
  shadow(scene, x, -0.087, z, 1.28, 2.16)
  const rods = child(scene, 0, 0, rodZ)
  for (const d of [-0.47, 0.37]) {
    rods.box(black, (x + 0.75) / 2, -0.07, d, 0.75 - x, 0.044, 0.075)
    for (const sign of [-1, 1]) rods.cyl(0xac8f6c, sign * 0.54, -0.046, d, 0.054, 0.028)
  }
  rods.finish()
  const indicator = child(scene, x, 0.572, z)
  indicator.cyl(iron, 0, -0.216, 0, 0.037, 0.519)
  // All four faces must agree. The operator at I1 sees the side while
  // the driver sees an end, so rotate the bars in their own planes.
  indicator.box(black, 0, 0.014, 0, 0.391, 0.388, 0.391)
  const endBars = child(indicator, 0, 0.014),
    sideBars = child(indicator, 0, 0.014)
  for (const a of [-1, 1]) {
    endBars.box(ivory, 0, 0, a * 0.202, 0.067, 0.291, 0.012)
    sideBars.box(ivory, a * 0.202, 0, 0, 0.012, 0.291, 0.067)
  }
  endBars.finish()
  sideBars.finish()
  indicator.finish()
  const stand = t.name === 'I1' || t.name === 'I2' ? child(scene, leverOffset, 0.45, 1.05) : null
  if (stand) {
    const mount = child(scene, leverOffset, 0, 1.05)
    mount.box(iron, 0, 0.118, 0, 1.04, 0.57, 0.5)
    mount.cyl(black, 0, 0.45, 0, 0.172, 0.37, 'z')
    for (const y of [0.06, 0.25]) mount.box(yellow, 0, y, 0, 1.052, 0.074, 0.527)
    mount.box(iron, 0.52, 0.55, 1.48, 0.071, 1.49, 0.071)
    board(mount, t.name, 0.52, 1.384, 1.48, 0.657, 0.423)
    mount.box(black, -leverOffset / 2, -0.068, 0, leverOffset, 0.05, 0.094)
    mount.finish()
    stand.cyl(yellow, 0, 0.507, 0, 0.042, 1.081)
    stand.cyl(black, 0, 1.06, 0, 0.059, 0.293)
    stand.cyl(red, 0, 0.311, 0, 0.162, 0.16, 'z')
    stand.name = t.name + ' lever'
    stand.finish()
  }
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
    if (stand) stand.rotation.z = t.side * (progress - 0.5) * 1.74
    endBars.rotation.z = sideBars.rotation.x = (t.side * PI * progress) / 2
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
  m.box(0x999591, 0, 0.043, 0, 0.486, 0.479, 0.51)
  m.cyl(iron, 0, 0.451, 0, 0.081, 0.663)
  m.box(black, 0, 0.914, 0, 0.462, 0.787, 0.197)
  for (const y of [0.743, 1.08]) {
    m.cyl(0x3d4343, 0, y, 0.094, 0.147, 0.17, 'z', 16)
    m.box(iron, 0, y + 0.142, 0.169, 0.279, 0.024, 0.301, 0.113)
  }
  if (code === 'T2' || code === 'T3') {
    // At parallel tracks the arrow points across to the governed rail.
    m.box(iron, 0, 1.385, 0, 0.067, 0.225, 0.064)
    m.box(black, 0, 1.59, 0, 0.483, 0.348, 0.086)
    m.box(ivory, 0.022, 1.59, 0.05, 0.369, 0.054, 0.019)
    for (const a of [-1, 1]) m.box(ivory, -0.13, 1.59 + a * 0.057, 0.052, 0.185, 0.052, 0.022, 0, 0, a * 0.72)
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
  lineOfWay(scene, outerX, -146, 261, undefined, true)
  lineOfWay(scene, 0, 0, I1, turnouts[0])
  // An S crossover consists of the same half turnout twice. The
  // rotated half also owns the straight wire road, including its frog.
  lineOfWay(scene, 0, J3, junctionMid, turnouts[1])
  const far = new T.Group()
  far.position.set(mainX, 0, farToe + J3)
  far.rotation.y = PI
  scene.add(far)
  lineOfWay(far, 0, J3, junctionMid, turnouts[1], false, false, true)
  lineOfWay(far, 0, -272, 218, undefined, false, false, true)
  const points = turnouts.map((t) => switchGear(scene, t))
  points.push(switchGear(far, turnouts[1], true))
  const origin = track(I1)
  const industry = new T.Group()
  industry.position.set(origin.x, 0, origin.z)
  scene.add(industry)
  lineOfWay(industry, 0, 0, I2 - I1, undefined, false, localPoint)
  lineOfWay(industry, 0, 0, PUMP - I1 + 16, localPoint, false, localPoint)
  points.push(switchGear(industry, localPoint))
  const second = track(I2)
  const storage = new T.Group()
  storage.position.set(second.x, 0, second.z)
  scene.add(storage)
  lineOfWay(storage, 0, 0, STORAGE_END + 1 - I2, undefined, false, grainPoint)
  lineOfWay(storage, 0, 0, GRAIN_END + 1 - I2, grainPoint, false, grainPoint)
  points.push(switchGear(storage, grainPoint))
  const m = child(scene)
  for (const lane of [-18, 0, mainX, outerX])
    for (const sign of [-1, 1]) {
      const x = lane + sign * 0.754
      m.box(iron, x, -0.061, roadZ, 0.182, 0.09, 8.6)
      m.box(0xc3c6c0, x, 0.002, roadZ, 0.075, 0.011, 8.6)
      m.box(black, x - sign * 0.082, 0.001, roadZ, 0.064, 0.006, 8.62)
    }
  for (let z = -212; z < 254; z += 26) {
    for (const x of [betweenTracks, outerX + betweenTracks]) {
      if (x < 5 && ((z > -28 && z < 23) || (z < -67 && z > -100))) continue
      const sign = x < 5 ? 1 : -1,
        c = 0x3d674b
      m.box(0x918f81, x, 0.148, z, 0.492, 0.772, 0.558)
      for (const f of [-1, 1]) m.box(c, x + f * 0.136, 4, z, 0.062, 7.5, 0.146)
      for (let j = 1; j < 14; j++) m.box(c, x, 0.29 + j * 0.52, z, 0.039, 0.608, 0.047, 0, 0, j % 2 ? 0.51 : -0.51)
      m.box(c, x + sign * 1.34, 6.59, z, 3.116, 0.08, 0.077)
      m.line(c, v(x, 5.927, z), v(x + (x < 5 ? mainX - x : outerX - x), 6.59, z), 0.046)
      m.cyl(black, x < 5 ? mainX : outerX, 6.138, z, 0.071, 0.348)
      m.cyl(c, x < 5 ? mainX : outerX, 6.664, z, 0.041, 1.79)
    }
    for (const x of [mainX, outerX]) {
      m.box(0x524637, x, 5.78, z + 13, 0.021, 0.019, 26)
      for (let i = 0; i < 4; i++) {
        const height = (t: number) => 6.63 + 0.79 * ((t - 2) / 2) ** 2
        m.line(iron, v(x, height(i), z + i * 6.5), v(x, height(i + 1), z + (i + 1) * 6.5), 0.012)
        m.box(steel, x, 2.89 + height(i) / 2, z + i * 6.5, 0.011, height(i) - 5.78, 0.011)
      }
    }
  }
  for (const end of [track(190, false), track(STORAGE_END), track(PUMP + 15, 'oil'), track(GRAIN_END, 'grain')]) {
    const { x, z } = end
    for (const sign of [-1, 1]) {
      m.box(black, x + sign * 0.73, 0.301, z, 0.151, 1.33, 0.15)
      m.box(iron, x + sign * 0.73, 0.24, z + 0.6, 0.151, 1.71, 0.142, 0.812)
      m.cyl(black, x + sign * 0.73, 0.891, z - 0.23, 0.24, 0.29, 'z')
      m.box(ivory, x + sign * 0.77, 0.784, z - 0.122, 0.548, 0.418, 0.027)
    }
    m.box(red, x, 0.784, z, 2.622, 0.419, 0.218)
  }
  m.finish()

  const box = child(scene, -stepSide(0.36), 0, -43)
  box.box(0x8b8073, 0, 0.497, 0, 0.11, 1.573, 0.11)
  board(box, '15', 0, 1.24, 0, 0.67, 0.44)
  box.finish()
  const signals = heads.map((head) => {
    const p = placement(head)
    const set = signal(scene, p.x, p.z, p.yaw, head.code)
    return (s: Sim) => set(head.clear(s))
  })
  return (s: Sim) => {
    points.forEach((update) => update(s))
    signals.forEach((update) => update(s))
  }
}
