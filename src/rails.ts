import { ballast } from './ballast'
import { receiveSun } from './shadows'
import { clearanceMark, longLink, shortLink, throats, radius } from './track'
import { passengerStop, serviceWait } from './service'
import {
  markedSleepers,
  paintCentre,
  paintWidth,
  platformMarks,
  sightHeight,
  sleeperDepth,
  sleeperPitch,
  stopOffset,
  stopYellow,
  type StopMark,
} from './platformMarks'
import { mainX, outerX, platformX, leverAlong, leverOffset, stepSide } from './gauge'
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
import { heads, placement } from './signals'
import { track, Sim, CROSSING, J3, I1, I2, STORAGE_END, GRAIN_END, PUMP, farToe } from './sim'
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
  guardLength,
  blade,
  alignment,
  throwDistance,
  tangentCrossing,
} from './points'
const sleepers = [0x705340, 0x82604b, 0x755542, 0x947361, 0x886451]
const stones = [0x837567, 0xa69786, 0x706866, 0x958879, 0x625853, 0xa68a74]
const rail = 0x784632
const roadZ = track(CROSSING).z

type Point = { x: number; z: number }
export function railSegment(m: Model, a: Point, b: Point, w = headWidth) {
  const l = Math.hypot(b.x - a.x, b.z - a.z) + 0.003
  const yaw = Math.atan2(b.x - a.x, b.z - a.z)
  const x = (a.x + b.x) / 2,
    z = (a.z + b.z) / 2
  m.box(rail, x, -0.068, z, w * 0.83, 0.09, l, 0, yaw)
  m.box(0x938e87, x, -0.019, z, w, 0.036, l, 0, yaw)
  m.box(0xd0cdd0, x, 0.001, z, w * 0.7, 0.004, l, 0, yaw)
}

type Profile = ReturnType<typeof tangentCrossing>
type WayOptions = {
  sample?: (s: number, offset: number) => { x: number; z: number; yaw: number }
  profile?: Profile
  seats?: ReturnType<typeof markedSleepers>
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
  plain = false,
  { sample, profile, seats }: WayOptions = {},
) {
  const branch = fork?.route ?? false
  const atRail = sample ?? ((s: number, side: number) => track(s, branch, side))
  const junctions: readonly Turnout[] = plain ? [] : local ? [local] : turnouts
  const road = local ? -Infinity : roadZ
  if (end > start) ballast(parent, start, end, (s, d) => atRail(s, offset + d), fork ? -0.006 : 0)
  for (let k = start; k < end; k += 28) {
    const m = child(parent)
    const stop = Math.min(end, k + 28)
    for (let i = 0; i < 40; i++) {
      const nominal = k + i * sleeperPitch
      if (nominal >= stop) break
      const seat = seats?.(nominal)
      const s = seat?.at ?? nominal
      const p = atRail(s, offset)
      const paved = Math.abs(p.z - road) < 4.25
      const at = (color: number, x: number, y: number, w: number, h: number, d: number) => {
        const o = atRail(s, offset + x)
        m.box(color, o.x, y, o.z, w, h, d, 0, p.yaw)
      }
      if (paved) continue
      const t = !branch && !offset ? junctions.find((t) => s >= t.start && s < t.start + 17) : undefined
      const ext = t ? (profile ? profile.branch(s, 0).x : track(s, t.route).x) : 0
      if (plain || !fork || p.z > fork.start + 16.95) {
        // Wrap the colour around the end of the timber, beyond the fastenings.
        const minus = seat?.minus ? paintWidth : 0
        const plus = seat?.plus ? paintWidth : 0
        const width = 2.63 + Math.abs(ext) - minus - plus
        at(choose(sleepers), (ext + minus - plus) / 2, -0.169, width, 0.153, sleeperDepth)
        if (minus) at(stopYellow, Math.min(0, ext) - paintCentre, -0.169, minus, 0.153, sleeperDepth)
        if (plus) at(stopYellow, Math.max(0, ext) + paintCentre, -0.169, plus, 0.153, sleeperDepth)
        for (const sign of [-1, 1]) {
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
      if (!plain && fork && s - fork.start < 7) continue
      for (let j = 0; j < (main ? 8 : 13); j++) {
        const u = (rand() - 0.5) * 4.1,
          a = atRail(s + (rand() - 0.5) * 0.612, offset + u)
        if (Math.abs(u) < 1.28 && Math.abs(a.z - p.z) < 0.164) continue
        const r = 0.037 + rand() * 0.073
        m.stone(
          choose(stones),
          a.x,
          -0.164 - Math.max(0, Math.abs(u) - 1.512) * 0.208,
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
      const railPoint = (s: number) => atRail(s, offset + sign * gauge)
      if (plain && !fork && !sample) {
        railSegment(m, railPoint(k), railPoint(stop))
        continue
      }
      for (let s = k; s < stop; s += 0.5) {
        const t = plain
          ? undefined
          : (fork ?? (!offset ? junctions.find((t) => s >= t.start && s < t.start + 17) : undefined))
        if (t && sign === (fork ? -t.side : t.side)) {
          const d = s - t.start
          if (d < bladeLength) continue // Supplied by the moving blade
          const begin = (profile?.at ?? crossingDistance)(!!fork, frogStart)
          const end = (profile?.at ?? crossingDistance)(!!fork, frogEnd)
          if (d + 0.5 > begin && d < end) {
            if (d < begin) railSegment(m, railPoint(s), railPoint(t.start + begin))
            if (d + 0.5 > end) railSegment(m, railPoint(t.start + end), railPoint(s + 0.5))
            continue
          }
        }
        railSegment(m, railPoint(s), railPoint(Math.min(stop, s + 0.5)))
      }
    }
    m.finish('detail')
  }
}
function crossing(m: Model, t: Turnout, profile?: Profile) {
  for (const curved of [false, true]) {
    const start = t.start + (profile?.at ?? frog)(curved)
    const side = curved ? -t.side : t.side
    const point = (d: number, x: number) =>
      profile && curved ? profile.branch(start + d, side * x) : track(start + d, curved && t.route, side * x)
    // Check rail opposite the nose, with flared ends.
    for (let j = -5; j < 5; j++) {
      const guard = (i: number) => point((i * guardLength) / 10, -gauge + 0.131 + (Math.abs(i) === 5 ? 0.106 : 0))
      railSegment(m, guard(j), guard(j + 1), 0.064)
    }
  }
  for (const outline of crossingPlan(profile)) {
    casting(
      m,
      outline.map(([x, d]) => [x * t.side, t.start + (profile?.at ?? frog)(false) + d]),
    )
  }
}
export function casting(m: Model, outline: number[][]) {
  const shape = new T.Shape(outline.map(([x, d]) => new T.Vector2(x, -d)))
  for (const [height, y, color] of [
    [0.081, -0.11, rail],
    [0.032, -0.029, 0xd0cdd0],
  ]) {
    const solid = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false })
    m.part(solid, color, 0, y, 0, 1, 1, 1, -PI / 2)
  }
}

function switchGear(
  scene: T.Object3D,
  t: Turnout,
  {
    far = false,
    set,
    lever,
    profile,
  }: { far?: boolean; set?: (s: Sim) => number; lever?: string; profile?: Profile } = {},
) {
  const base = child(scene)
  base.userData.frog = { x: t.side * gauge, z: t.start + (profile?.at ?? frog)(false) }
  crossing(base, t, profile)
  if (!profile) clearanceBar(scene, clearanceMark(t.route))
  // Put both crossover boxes on the outside of the two roads. The
  // second half is a rotated instance, so its outside is on the right.
  const x = far
      ? t === turnouts[1] && scene.scale.x > 0
        ? -3.78
        : -3.2
      : t.name === 'J3'
        ? -3.76
        : -stepSide(0.35, 0.65),
    rodZ = lever ? leverAlong : t.start + 1.04,
    z = far ? t.start - 8.75 : rodZ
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
  const drive = pointDrive(scene, t, rods, x, z, lever)
  const blades = bladePair(scene, (curved, fraction, progress) =>
    blade(t, curved, fraction * bladeLength, progress, profile),
  )
  let previous = -1
  return (s: Sim | number) => {
    const progress = typeof s === 'number' ? s : set ? set(s) : alignment(s, t)
    if (progress === previous) return
    previous = progress
    drive(progress)
    blades(progress)
  }
}
export function clearanceBar(scene: T.Object3D, mark: { x: number; z: number; yaw: number }) {
  const bar = child(scene, mark.x, 0, mark.z)
  bar.name = 'Fouling bar'
  bar.rotation.y = mark.yaw
  // Low concrete marker. The centre is black and both ends are white
  // right around the casting so it reads on approach from either side.
  bar.box(0x736d63, 0, -0.216, 0, 1.53, 0.21, 0.34)
  bar.box(0x181b20, 0, -0.052, 0, 0.68, 0.145, 0.225)
  for (const a of [-1, 1]) bar.box(0xfffdf5, 0.52 * a, -0.052, 0, 0.36, 0.145, 0.225)
  bar.finish()
}

export function pointDrive(
  scene: T.Object3D,
  t: Turnout,
  rods: Model,
  x: number,
  z: number,
  lever?: string,
  offset = leverOffset,
  tie?: (m: Model) => void,
  stroke = throwDistance,
) {
  // A fixed aspect on each face. The whole lantern turns on its spindle.
  // Leave the lever's arc clear on the near side of the spindle.
  const along = rods.position.z
  const indicator = lever ? child(scene, offset, 1.174, along + 0.37) : child(scene, x, 0.572, z)
  indicator.name = (lever ?? t.name) + ' lantern'
  const post = lever ? 0.98 : 0.36
  indicator.cyl(iron, 0, -post / 2, 0, 0.046, post)
  indicator.cyl(black, 0, -0.241, 0, 0.081, 0.122)
  indicator.box(black, 0, 0, 0, 0.32, 0.424, 0.49)
  indicator.cyl(iron, 0, 0.251, 0, 0.069, 0.1)
  indicator.cyl(black, 0, 0.307, 0, 0.084, 0.027)
  for (const a of [-1, 1]) {
    indicator.box(ivory, 0, 0, a * 0.248, 0.111, 0.322, 0.012)
    indicator.box(ivory, a * 0.163, 0, 0, 0.012, 0.111, 0.387)
    indicator.box(iron, 0, a * 0.207, 0, 0.334, 0.022, 0.503)
  }
  indicator.finish()
  const stand = lever ? child(scene, offset, 0.45, along) : null
  const weight = stand ? child(stand, 0, 1.026, 0) : null
  if (lever && stand && weight) {
    const mount = child(scene, offset, 0, along)
    mount.name = lever + ' stand'
    mount.box(0x928877, 0, -0.19, 0, 1.22, 0.26, 0.8)
    mount.box(iron, 0, 0.118, 0, 1.04, 0.57, 0.5)
    mount.cyl(black, 0, 0.45, 0, 0.172, 0.51, 'z')
    mount.cyl(steel, 0, 0.45, 0, 0.088, 0.54, 'z')
    mount.cyl(black, 0, 0.45, 0, 0.054, 0.57, 'z', 6)
    for (const d of [-1, 1])
      for (const a of [-1, 1]) mount.cyl(steel, a * 0.39, 0.413, d * 0.163, 0.043, 0.044, 'y', 6)
    for (const y of [0.06, 0.25]) mount.box(yellow, 0, y, 0, 1.052, 0.074, 0.527)
    mount.box(iron, 0, 0.332, 0.305, 0.209, 0.197, 0.273)
    mount.box(iron, 0.656, 0.146, 0, 0.32, 0.066, 0.085)
    mount.box(iron, 0.802, 0.212, 0, 0.067, 0.16, 0.085)
    // Reflected links need readable numbers from both sides of the track.
    const plate = child(mount, 0.802, 0.418, 0)
    plate.scale.set(scene.scale.x, 1, scene.scale.z)
    board(plate, lever, 0, 0, 0, 0.43, 0.283)
    plate.finish()
    mount.box(0x584032, -offset / 2, -0.183, 0, offset, 0.122, 0.248)
    mount.box(iron, -0.55, -0.051, 0, 0.24, 0.13, 0.21)
    mount.finish()
    // Tie the handle side to the same stretcher as the indicator and blades.
    rods.box(black, offset / 2, -0.068, 0, offset, 0.05, 0.094)
    rods.box(iron, 0.52, -0.065, -0.05, 0.115, 0.05, 0.93)
    stand.cyl(yellow, 0, 0.536, 0, 0.042, 1.09)
    stand.cyl(black, 0, 0.713, 0, 0.057, 0.23)
    weight.name = lever + ' weight'
    // The paint seam runs along the handle. Only the pivot turns.
    weight.rotation.z = (-t.side * PI) / 2
    weight.cyl(black, 0, 0, 0, 0.222, 0.165, 'z', 24)
    // Split enamel on both faces, with a steel rim and pin through the hub.
    const half = new T.CircleGeometry(0.199, 12, 0, PI)
    for (const yaw of [0, PI]) {
      const face = yaw === 0 ? 0.086 : -0.086
      weight.part(half, 0xfffdf5, 0, 0, face, 1, 1, 1, 0, yaw)
      weight.part(half, red, 0, 0, face, 1, 1, 1, 0, yaw, PI)
    }
    weight.cyl(iron, 0, 0, 0, 0.036, 0.27, 'z', 8)
    weight.finish()
    stand.name = lever + ' lever'
    stand.finish()
  }
  if (tie) tie(rods)
  rods.name = (lever ?? t.name) + ' stretcher'
  rods.finish()
  return (progress: number) => {
    // The top follows the selected road. Below the pivot the rod and
    // blade tips travel the opposite way, including on mirrored links.
    if (stand) stand.rotation.z = t.side * (0.5 - progress) * 1.74
    indicator.rotation.y = (t.side * PI * progress) / 2
    rods.position.x = t.side * stroke * (0.5 - progress)
  }
}

export function bladePair(
  scene: T.Object3D,
  point: (curved: boolean, fraction: number, progress: number) => { x: number; z: number; width: number },
) {
  // Tapered steel blades. Only rebuild the instance transforms when the
  // throw changes. Both heel positions stay fixed throughout the throw.
  const n = 32
  const steelwork = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), n * 4)
  receiveSun(steelwork, 'detail')
  scene.add(steelwork)
  const transform = new T.Object3D()
  return (progress: number) => {
    let index = 0
    for (const curved of [false, true]) {
      let a = point(curved, 0, progress)
      for (let i = 1; i <= n; i++) {
        const b = point(curved, i / n, progress)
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
// A single turnout ending on a constant tangent instead of a reverse curve.
export function tangentJunction(
  parent: T.Object3D,
  arc: { theta: number; radius: number; length: number },
  id: string,
  marks: StopMark[] = [],
) {
  const profile = tangentCrossing(arc)
  const straight = 17
  const branch = Math.max(straight, arc.length)
  lineOfWay(parent, 0, 0, branch, localPoint, false, localPoint, false, { sample: profile.branch, profile })
  const seats = markedSleepers(0, straight, marks)
  lineOfWay(parent, 0, 0, straight, undefined, false, localPoint, false, { profile, seats })
  return { toggle: switchGear(parent, localPoint, { lever: id, profile }), straight, extra: branch - arc.length }
}
// The editor mirrors the same two half-curves used by the fixed yard.
// Suppress the second frog where the branch continues as a stub.
export function yardJunction(parent: T.Object3D, arc: number, stub: boolean, id: string, marks: StopMark[] = []) {
  const seats = markedSleepers(0, stub ? arc : 17, marks)
  lineOfWay(parent, 0, 0, arc, localPoint, false, localPoint, stub, { seats: stub ? seats : undefined })
  if (stub) return
  lineOfWay(parent, 0, 0, 17, undefined, false, localPoint, false, { seats })
  return switchGear(parent, localPoint, { lever: id })
}
export function yardBend(
  parent: T.Object3D,
  curve: { length: number; at: (s: number, offset: number) => { x: number; z: number; yaw: number } },
  seats?: WayOptions['seats'],
  start = 0,
  end = curve.length,
) {
  lineOfWay(parent, 0, start, end, undefined, true, localPoint, true, { sample: curve.at, seats })
}
export function yardStraight(parent: T.Object3D, x: number, a: number, b: number, seats?: WayOptions['seats']) {
  lineOfWay(parent, x, a, b, undefined, true, localPoint, true, { seats })
}
export function shuntHead(
  parent: T.Object3D,
  x: number,
  z: number,
  yaw: number,
  code: string,
  arrow = code === 'T4' || code === 'T3',
) {
  const m = child(parent, x, 0, z)
  m.name = 'Shunt ' + code
  m.rotation.y = yaw
  m.box(0x999591, 0, 0.043, 0, 0.486, 0.479, 0.51)
  m.cyl(iron, 0, 0.451, 0, 0.081, 0.663)
  m.box(black, 0, 0.914, 0, 0.462, 0.787, 0.197)
  for (const y of [0.743, 1.08]) {
    m.cyl(0x3d4343, 0, y, 0.094, 0.147, 0.17, 'z', 16)
    m.box(iron, 0, y + 0.142, 0.169, 0.279, 0.024, 0.301, 0.113)
  }
  if (arrow) {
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
    d.name = y > 1 ? 'Red' : 'White'
    d.position.set(0, y, 0.187)
    m.add(d)
    return d.material.color
  }
  const stop = lens(1.08),
    proceed = lens(0.743)
  return (go: boolean, restricted = false) => {
    stop.setHex(go && !restricted ? 0x451819 : 0xff2012)
    proceed.setHex(go ? 0xfffce1 : 0x20282c)
  }
}
type Setting = (s: Sim) => number
// A half crossover owns the straight beneath its blades and crossing.
// Fill only the remaining intervals with plain track to keep flangeways open.
function stationRoads(scene: T.Scene) {
  const points: Array<(s: Sim) => void> = []
  const gaps = new Map<number, [number, number][]>()
  const wire = child(scene)
  function link(x: number, z: number, dir: number, length: number, set: Setting, merge = false) {
    const wide = length === longLink
    const dx = wide ? platformX - outerX : mainX
    const t = wide ? grainPoint : turnouts[1]
    const arc = Math.asin(length / (2 * radius)) * radius
    for (const reverse of [false, true]) {
      const a = reverse ? -1 : 1
      const lane = x + (reverse ? dx : 0),
        toe = z + (reverse ? length * dir : 0)
      const g = new T.Group()
      g.scale.set(a, 1, dir * a)
      g.position.set(lane, 0, toe - t.start * dir * a)
      scene.add(g)
      const plain = merge && !reverse
      lineOfWay(g, 0, t.start, t.start + arc, t, true, t, plain)
      if (!plain) {
        lineOfWay(g, 0, t.start, t.start + 17, undefined, true, t)
        points.push(switchGear(g, t, { far: true, set }))
        const other = toe + 17 * dir * a
        if (!gaps.has(lane)) gaps.set(lane, [])
        gaps.get(lane)!.push([Math.min(toe, other), Math.max(toe, other)])
      }
      const at = (i: number) => {
        const p = track(t.start + (arc * i) / 12, t.route)
        return v(lane + p.x * a, 5.78, toe + (p.z - t.start) * dir * a)
      }
      for (let i = 0; i < 12; i++) wire.line(iron, at(i), at(i + 1), 0.008)
    }
  }
  for (const { sign, bypass, freight, fast } of Object.values(throats)) {
    link(0, sign * bypass, sign, shortLink, (s) =>
      s.phase === 'runround' && !serviceWait(s)
        ? T.MathUtils.smoothstep(s.timer, 0, 1.7) * (1 - T.MathUtils.smoothstep(s.timer, 33, 35))
        : 0,
    )
    // Track 3 terminates in a merge with 2. No additional stub beyond it.
    const active = (s: Sim) =>
      !serviceWait(s) &&
      (sign === 1
        ? (s.phase === 'arrival' && !s.exchangeDone) || (s.phase === 'departure' && s.job === 'roundtrip')
        : (s.phase === 'departure' && s.job !== 'roundtrip') ||
          (s.phase === 'arrival' && s.exchangeDone && s.job !== 'roundtrip'))
    link(mainX, sign * freight, sign, shortLink, (s) => Number(active(s)), true)
    link(outerX, sign * fast, sign, longLink, (s) =>
      Number(active(s) && (sign === 1 ? s.phase === 'arrival' : s.exchangeDone)),
    )
  }
  link(0, J3, 1, farToe - J3, (s) => alignment(s, turnouts[1]))
  const t = turnouts[0]
  lineOfWay(scene, 0, 0, 17, undefined, false, t)
  gaps.get(0)!.push([0, 17])
  points.push(switchGear(scene, t))
  for (const [x, from, to] of [
    [0, -115, 192],
    [mainX, -throats.north.freight, throats.south.freight],
    [outerX, -273, 304],
    [platformX, -273, 304],
  ]) {
    const marks = x === outerX || x === platformX ? platformMarks(passengerStop) : []
    const plain = (a: number, b: number) =>
      lineOfWay(scene, x, a, b, undefined, x !== 0, false, true, { seats: markedSleepers(a, b, marks) })
    let cursor = from
    for (const [start, end] of gaps.get(x)!.sort((a, b) => a[0] - b[0])) {
      if (start > cursor) plain(cursor, start)
      cursor = end
    }
    plain(cursor, to)
  }
  wire.finish()
  return points
}

function overhead(m: Model) {
  const spans = [-272, -239, -206, -173, -140, -107, -74, -44, -10, 26, 57, 87, 118, 150, 182, 214, 246, 278, 304]
  const c = 0x386446
  for (const [i, z] of spans.entries()) {
    const left = z > 120 ? 3.26 : z === 26 ? -11.8 : z < -69 ? -5.4 : -4.38,
      right = platformX + 3.7
    for (const x of [left, right]) {
      m.box(0x918f81, x, 0.15, z, 0.46, 0.82, 0.5)
      for (const a of [-1, 1]) m.box(c, x + a * 0.155, 3.85, z, 0.074, 7.28, 0.164)
      for (let j = 1; j < 14; j++) m.box(c, x, 0.32 + j * 0.51, z, 0.042, 0.62, 0.05, 0, 0, j % 2 ? 0.55 : -0.55)
    }
    for (const h of [6.92, 7.46]) m.box(c, (left + right) / 2, h, z, right - left + 0.47, 0.086, 0.15)
    for (let j = 0; j < 32; j++)
      m.box(
        c,
        left + ((right - left) * (j + 0.5)) / 32,
        7.19,
        z,
        1.127,
        0.049,
        0.064,
        0,
        0,
        j % 2 ? 0.501 : -0.501,
      )
    for (const [x, from, to] of [
      [0, -69, 119],
      [mainX, -throats.north.freight, throats.south.freight],
      [outerX, -272, 304],
      [platformX, -272, 304],
    ]) {
      if (z >= from && z <= to) {
        m.cyl(black, x, 6.62, z, 0.083, 0.45)
        m.cyl(c, x, 6.14, z, 0.03, 0.644)
        m.box(c, x, 5.946, z, 1.12, 0.048, 0.066)
      }
      const start = Math.max(z, from),
        end = Math.min(spans[i + 1] ?? z, to)
      if (end <= start) continue
      m.box(0x524637, x, 5.78, (start + end) / 2, 0.021, 0.019, end - start)
      for (let k = 0; k < 4; k++) {
        const wire = (j: number) => v(x, 6.13 + 0.1 * (j - 2) ** 2, start + ((end - start) * j) / 4)
        const p = wire(k)
        m.line(iron, p, wire(k + 1), 0.013)
        m.line(iron, p, v(x, 5.79, p.z), 0.01)
      }
    }
  }
}
// Both yards measure track length up to the face of the buffers.
export function bufferStop(parent: Model, x: number, at: number, dir: number, stopDistance?: number) {
  const m = child(parent, x, 0, at)
  m.name = 'Buffer stop'
  m.scale.z = dir
  // The concrete footing carries both legs and the rear thrust braces.
  m.box(0x887f73, 0, -0.212, 0.84, 2.64, 0.254, 2.05)
  m.box(0xc8beaa, 0, -0.089, 0.84, 2.54, 0.078, 2.01)
  const z = 0.375
  for (const d of [-1, 1]) {
    const a = d * gauge
    railSegment(m, { x: a, z: -0.006 }, { x: a, z })
    for (const foot of [z, z + 1.18]) {
      m.box(iron, a, -0.03, foot, 0.436, 0.072, 0.364)
      for (const side of [-1, 1]) m.cyl(steel, a + side * 0.158, 0.014, foot, 0.039, 0.018, 'y', 6)
    }
    m.box(black, a, 0.3, z, 0.15, 1.33, 0.15)
    m.line(iron, v(a, 0.805, z), v(a, 0.066, z + 1.18), 0.151, 0.142)
    m.box(black, a, 0.038, z + 0.6, 0.182, 0.112, 1.41)
    m.cyl(black, a, 0.891, z - 0.23, 0.24, 0.29, 'z')
    m.box(ivory, a, 0.784, z - 0.122, 0.548, 0.418, 0.027)
  }
  m.box(red, 0, 0.784, z, 2.622, 0.419, 0.218)
  if (stopDistance !== undefined) {
    const h = sightHeight(stopDistance)
    if (h < -0.04) {
      // The footing overlaps the last sleeper. Paint the top of its shoe.
      const z = stopOffset(-0.04) - stopDistance
      m.box(iron, -dir * 1.08, -0.105, z, 0.38, 0.116, 0.25)
      m.box(stopYellow, -dir * 1.08, -0.044, z, 0.37, 0.008, sleeperDepth)
    } else {
      // Keep the stripe behind the buffer faces and inside the wiper.
      const scale = Math.min(1, (2.92 - h) / 1.95)
      const side = -dir * (0.69 + 0.41 * scale)
      m.box(iron, side, (h + 0.83) / 2, 0.173, 0.065, Math.abs(0.83 - h) + 0.07, 0.2)
      m.box(stopYellow, side, h + 0.04 * scale, 0.04, 0.37 * scale, 0.08 * scale, 0.08)
    }
  }
  m.finish()
}
export function railways(scene: T.Scene) {
  const points = stationRoads(scene)
  lineOfWay(scene, 0, 0, I1, turnouts[0])
  const origin = track(I1)
  const industry = new T.Group()
  industry.position.set(origin.x, 0, origin.z)
  scene.add(industry)
  lineOfWay(industry, 0, 0, I2 - I1, undefined, false, localPoint)
  lineOfWay(industry, 0, 0, PUMP - I1 + 16, localPoint, false, localPoint)
  points.push(switchGear(industry, localPoint, { lever: localPoint.name }))
  const second = track(I2)
  const storage = new T.Group()
  storage.position.set(second.x, 0, second.z)
  scene.add(storage)
  lineOfWay(storage, 0, 0, STORAGE_END + 1 - I2, undefined, false, grainPoint)
  lineOfWay(storage, 0, 0, GRAIN_END + 1 - I2, grainPoint, false, grainPoint)
  points.push(switchGear(storage, grainPoint, { lever: grainPoint.name }))
  const m = child(scene)
  for (const lane of [-18, 0, mainX, outerX, platformX])
    for (const sign of [-1, 1]) {
      const x = lane + sign * 0.754
      m.box(iron, x, -0.061, roadZ, 0.182, 0.09, 8.6)
      m.box(0xc3c6c0, x, 0.002, roadZ, 0.075, 0.011, 8.6)
      m.box(black, x - sign * 0.082, 0.001, roadZ, 0.064, 0.006, 8.62)
    }
  overhead(m)
  for (const end of [track(190, false), track(STORAGE_END), track(PUMP + 15, 'oil'), track(GRAIN_END, 'grain')])
    bufferStop(m, end.x, end.z, 1)
  m.finish()

  const box = child(scene, -stepSide(0.36), 0, -43)
  box.box(0x8b8073, 0, 0.497, 0, 0.11, 1.573, 0.11)
  board(box, '15', 0, 1.24, 0, 0.67, 0.44)
  box.finish()
  const signals = heads.map((head) => {
    const p = placement(head)
    const set = shuntHead(scene, p.x, p.z, p.yaw, head.code)
    return (s: Sim) => set(head.clear(s))
  })
  return (s: Sim) => {
    points.forEach((update) => update(s))
    signals.forEach((update) => update(s))
  }
}
