import { ballast } from '../ballast'
import * as T from 'three'
import { child, black, iron, steel, choose, rand, type Model } from '../kit'
import { gauge, headWidth, guardLength, localPoint } from '../points'
import { leverAlong } from '../gauge'
import { railSegment, bladePair, pointDrive, casting, clearanceBar, yardBend, tangentJunction } from '../rails'
import { angle, ends, plan, world, type Junction, type Switch } from './layout'
import { noseAt } from './network'
import { doubleSlip, leverSite } from './ladder'
import type { Shift } from './shift'
import type { PlatformStops } from './platforms'

const slipThrow = 0.128
const tipWidth = 0.145 * headWidth
const crossingSeparation = 0.144
const signs = [-1, 1] as const
type Updates = (() => void)[]
export function animatePoints(g: Shift, id: string, update: (value: number) => void, updates: Updates) {
  let value = Number(g.s.points.includes(id)),
    last = g.s.elapsed
  update(value)
  updates.push(() => {
    const travel = Math.max(0, (g.s.elapsed - last) / 0.55)
    const delta = Number(g.s.points.includes(id)) - value
    value += Math.max(-travel, Math.min(travel, delta))
    update(value)
    last = g.s.elapsed
  })
}

// Local Z follows the bisector of the two straight roads. In these
// coordinates all four running rails, the K crossings, the two noses
// and every blade heel have closed-form intersections.
export function diamondPlan(j: Junction) {
  const b = j.theta / 2,
    c = Math.cos(b),
    s = Math.sin(b),
    k = s / c,
    r = j.radius,
    G = gauge / c,
    nose = noseAt(j) * c,
    outer = (r - gauge) * s,
    inner = (r + gauge) * s,
    // Anchor the heels where the two gauge lines of the K crossing
    // separate. Here even a full-width blade clears its stock rail.
    heel = crossingSeparation / (2 * k),
    cut = j.cut
  const straight = (z: number, side: number) => k * z + side * G
  const arc = (z: number, side: number) => r / c - Math.sqrt((r - side * gauge) ** 2 - z * z)
  // One tongue runs beside the straight inner stock rail. The other
  // runs beside the continuous outside rail of the connecting arc.
  function blade(curved: boolean, f: number, progress: number) {
    const side = curved ? -1 : 1,
      tip = curved ? inner : outer
    const z = tip + (heel - tip) * f
    const width = tipWidth + (headWidth - tipWidth) * Math.min(1, f * 1.35)
    const line = straight(z, side),
      turn = arc(z, side)
    const seat = Math.max(0, (width + headWidth) / 2 - (turn - line))
    // Shape the open blade from the running line. Keep it clear past
    // the taper, then meet the closure rail at a fixed, tangent heel.
    const open = (slipThrow + (tipWidth + headWidth) / 2) * (1 - f ** 4) ** 2
    const offset = seat + (open - seat) * (curved ? 1 - progress : progress)
    return { x: (curved ? turn : line) - side * offset, z, width }
  }
  return { s, c, k, G, nose, outer, inner, heel, cut, straight, arc, blade }
}

type Plan = ReturnType<typeof diamondPlan>
function commonCrossing(m: Model, q: Plan, sign: number) {
  const { nose, k } = q,
    w = headWidth / 2,
    separation = crossingSeparation
  // Both wing rails turn away before the theoretical intersection. The
  // two flangeways continue through the throat around a single solid V.
  const start = -1.24,
    end = 1.48,
    split = w / k,
    tip = (-w + 0.009) / k
  for (const d of signs) {
    const edge = (x: number) =>
      [start, -separation / (2 * k), 0, 0.94, end].map((z) => [
        d * (Math.max(-k * z, k * z + separation) + Math.max(z - 0.94, 0) * 0.23) + x,
        sign * (nose + z),
      ])
    casting(m, [...edge(-w), ...edge(w).reverse()])
  }
  casting(
    m,
    [
      [-w - k * tip, tip],
      [-w - k * end, end],
      [w - k * end, end],
      [0, split],
      [-w + k * end, end],
      [w + k * end, end],
      [w + k * tip, tip],
    ].map(([x, z]) => [x, sign * (nose + z)]),
  )
}

function diamondSteel(m: Model, j: Junction, q: Plan) {
  const { s, c, k, G, cut, outer, heel, nose, arc } = q
  for (const zSide of signs) {
    commonCrossing(m, q, zSide)
    for (const side of signs) {
      const hasSlip = j.arms.some((p) => p.dir === side)
      const edge = (z: number) => ({ x: side * (G + k * z), z: zSide * z })
      const inside = (z: number) => ({ x: side * (G - k * z), z: zSide * z })
      // Exact cross-section at the joint with each straight. The two
      // rails meet that plane at different longitudinal positions.
      railSegment(m, edge(hasSlip ? outer : 0), edge(cut * c - gauge * s))
      if (hasSlip) {
        railSegment(m, edge(0), edge(heel))
        const outside = (z: number) => ({ x: side * arc(z, 1), z: zSide * z })
        const closure = (z: number) => ({ x: side * arc(z, -1), z: zSide * z })
        for (let i = 0; i < 24; i++) {
          railSegment(m, outside((i * outer) / 24), outside(((i + 1) * outer) / 24))
          if (i < 8) railSegment(m, closure((i * heel) / 8), closure(((i + 1) * heel) / 8))
        }
      }
      // A solid obtuse knuckle and two facing points, separated so either
      // flange passes the K. The V at the far end replaces both railheads.
      const tip = (0.068 + 0.014) / (2 * k),
        w = headWidth / 2
      const a = G - k * heel,
        b = G - k * tip
      casting(
        m,
        [
          [a - w, heel],
          [a + w, heel],
          [b - w + 0.014, tip],
          [b - w, tip],
        ].map(([x, z]) => [side * x, zSide * z]),
      )
      railSegment(m, inside(heel), inside(nose - 1.24))
      railSegment(m, inside(nose + 1.48), inside(cut * c + gauge * s))
      if (!j.arms.some((p) => p.dir === -side)) {
        const check = (z: number) => ({
          x: side * (G - 0.138 - k * z - Math.max(0, z - 1.64) * 0.23),
          z: zSide * z,
        })
        railSegment(m, check(0), check(1.64), 0.064)
        railSegment(m, check(1.64), check(2.14), 0.064)
      } else {
        // The inner closure rail is also a check rail here. Widen its back
        // towards the knuckle without filling either running flange channel.
        const back = (z: number) => -arc(z, -1)
        const xs = [0, heel * 0.45, heel * 0.75, heel]
        const strip = [
          ...xs.map((z) => [back(z) + 0.017, z]),
          [back(heel) + w, heel],
          ...xs
            .slice(0, -1)
            .reverse()
            .map((z) => [G - 0.101 - k * z, z]),
        ]
        casting(
          m,
          strip.map(([x, z]) => [x * side, z * zSide]),
        )
      }
      // Flared check rails opposite each common crossing, parallel to
      // the stock rail, with running clearance on the gauge face.
      const guard = (i: number) => {
        const z = nose + i * (guardLength / 10) * c
        return { x: side * (G + k * z - (0.131 + (Math.abs(i) === 5 ? 0.106 : 0)) / c), z: zSide * z }
      }
      for (let i = -5; i < 5; i++) railSegment(m, guard(i), guard(i + 1), 0.064)
    }
  }
}

function diamondBed(m: Model, q: Plan) {
  const { cut, c, k, G, outer, nose } = q
  // Put the second bed just below the first where the gravel overlaps.
  for (const sign of signs) {
    ballast(m, -cut, cut, (s, offset) => ({
      x: s * q.s * sign + offset * c,
      z: s * c - offset * q.s * sign,
    }), sign * 0.003)
  }
  // A single set of long sleepers and slide chairs under both roads.
  const n = Math.round((cut * c) / 0.7)
  for (const z of signs) {
    m.box(0x463c36, 0, -0.077, z * nose, 0.78, 0.043, 2.88)
    m.box(0x463c36, z * 0.72, -0.077, 0, 0.79, 0.043, 2.93)
    for (const x of signs)
      for (const d of signs) {
        m.cyl(0x736350, x * 0.308, -0.049, z * nose + d * 0.76, 0.037, 0.026, 'y', 6)
        m.cyl(0x736350, z * 0.72 + x * 0.34, -0.049, d * 0.55, 0.037, 0.026, 'y', 6)
      }
  }
  for (let i = -n; i <= n; i++) {
    const z = (i * (cut * c - 0.35)) / n,
      span = Math.abs(z * k)
    m.box(0x94806b, 0, -0.287, z, 3.66 + 2 * span, 0.23, 0.822)
    m.box(choose([0x705340, 0x82604b, 0x755542, 0x947361, 0x886451]), 0, -0.169, z, 2.63 + 2 * span, 0.153, 0.239)
    m.box(0x484441, 0, -0.097, z, 2 * span + 2 * G + 0.51, 0.037, 0.164)
    for (const side of signs) {
      m.box(0x978367, side * (span + 1.88), -0.318, z, 0.394, 0.131, 0.798)
      for (const x of [span + G + 0.15, Math.abs(span - G) - 0.12]) {
        if (x < 0.05 || (x < 1 && Math.abs(z) < outer + 0.2)) continue
        m.box(0x65574b, x * side, -0.068, z, 0.05, 0.05, 0.061)
      }
      for (let j = 0; j < 7; j++) {
        const dz = z + (rand() - 0.5) * 0.54,
          x = side * (span + 1.22 + rand() * 0.78)
        const r = 0.036 + rand() * 0.066
        m.stone(
          choose([0x837567, 0xa69786, 0x706866, 0x958879]),
          x,
          -0.2 - (Math.abs(x) - span - 1.2) * 0.15,
          dz,
          r,
          r * 0.75,
          r * 0.93,
        )
      }
    }
  }
}

function singleDrive(scene: T.Scene, g: Shift, j: Junction, p: Switch) {
  const a = leverSite(g.map, p, j)!
  const base = child(scene, a.x, 0, a.z)
  base.rotation.y = a.yaw
  base.scale.set(a.flip, 1, a.dir)
  const rods = child(base, 0, 0, leverAlong)
  // The two sets of tongues which lead onto this curve are interlocked
  // by a rod alongside the track. Both cranks share the lever's throw.
  const span = j.toe * 2 - leverAlong * 2
  const drive = pointDrive(
    base,
    localPoint,
    rods,
    0,
    0,
    p.id,
    a.offset,
    (link) => {
      const distance = (span * (1 + Math.cos(j.theta))) / 2 - 0.38
      const x = 3.08
      link.box(iron, x, -0.062, distance / 2, 0.081, 0.079, distance)
      for (let i = 1; i < 4; i++) {
        const z = leverAlong + (distance * i) / 4
        base.box(0x776b5a, x, -0.2, z, 0.49, 0.18, 0.34)
        base.box(steel, x, -0.115, z, 0.38, 0.07, 0.217)
        for (const side of signs) base.cyl(iron, x + side * 0.153, -0.066, z, 0.029, 0.035, 'y', 6)
      }
      for (const z of [0, distance]) {
        const end = z ? -(0.83 + (j.toe - leverAlong - 0.38) * Math.sin(j.theta)) : -0.82
        base.box(0x584032, (x + end) / 2, -0.192, z + leverAlong, x - end + 0.24, 0.129, 0.229)
        link.box(black, (x + end) / 2, -0.067, z, x - end, 0.052, 0.092)
        link.cyl(steel, x, -0.034, z, 0.092, 0.057)
        link.cyl(black, x, 0.002, z, 0.046, 0.023, 'y', 6)
        base.box(0x51483b, x, -0.155, z + leverAlong, 0.36, 0.105, 0.36)
        for (const side of signs) link.cyl(0xac8f6c, side * 0.54 + (z ? end + 0.83 : 0), -0.043, z, 0.054, 0.04)
      }
    },
    slipThrow,
  )
  base.finish()
  return drive
}

// One cross-rod drives the far side directly. A rocking arm reverses
// its throw for the near side. Stagger the four ties under the blades
// so the two opposite strokes never run through one another.
function doubleDrive(m: Model, q: Plan, id: string, offset: number) {
  const reach = 2.52,
    pivot = 2.08,
    arm = 0.38
  const direct = child(m),
    reverse = child(m)
  const rocker = child(m, pivot, 0, arm)
  rocker.name = id + ' rocker'
  reverse.name = id + ' return rod'
  m.box(0x584032, -reach / 2, -0.183, 0, reach + 0.28, 0.122, 0.248)
  m.box(0x776b5a, pivot, -0.173, arm, 0.48, 0.232, 0.44)
  m.cyl(iron, pivot, -0.016, arm, 0.11, 0.136)
  rocker.box(iron, 0, 0, 0, 0.122, 0.066, arm * 2 + 0.14)
  for (const z of [-arm, 0, arm]) {
    rocker.cyl(steel, 0, -0.013, z, 0.082, 0.132)
    rocker.cyl(black, 0, 0.059, z, 0.046, 0.027, 'y', 6)
  }
  rocker.finish()
  direct.box(black, -reach / 2, -0.068, 0, reach, 0.05, 0.094)
  reverse.box(black, (pivot + reach) / 2, -0.064, 2 * arm, reach - pivot, 0.058, 0.092)
  for (const side of signs) {
    const link = side < 0 ? direct : reverse
    const x = side * reach
    const span = q.outer - (side < 0 ? 0.19 : 0.54)
    link.box(iron, x, -0.018, 0, 0.084, 0.07, 2 * span)
    for (const z of [-span, side < 0 ? 0 : 2 * arm, span]) {
      m.box(0x594536, x, -0.185, z, 0.52, 0.16, 0.31)
      m.box(steel, x, -0.101, z, 0.41, 0.035, 0.24)
      link.cyl(iron, x, -0.036, z, 0.087, 0.115)
      link.cyl(steel, x, 0.031, z, 0.048, 0.031, 'y', 6)
    }
    for (const end of signs) {
      const z = end * span
      m.box(0x584032, side * 1.19, -0.19, z, 3.02, 0.128, 0.195)
      link.box(black, side * 1.08, -0.063, z, reach + 0.36, 0.047, 0.086)
      for (const curved of [true, false]) {
        const blade = q.blade(curved, 0, 0.5)
        const f = (blade.z - span) / (blade.z - q.heel)
        link.cyl(0xac8f6c, side * q.blade(curved, f, 0.5).x, -0.044, z, 0.049, 0.053)
      }
    }
  }
  reverse.finish()
  const drive = pointDrive(m, localPoint, direct, 0, 0, id, offset, undefined, slipThrow)
  return (v: number) => {
    drive(v)
    reverse.position.x = -direct.position.x
    rocker.rotation.y = Math.asin(reverse.position.x / arm)
  }
}

function diamondDrive(scene: T.Scene, g: Shift, m: Model, q: Plan, j: Junction, updates: Updates) {
  const first = j.arms[0]
  if (!first) return
  const drive = doubleSlip(j)
    ? doubleDrive(m, q, first.id, leverSite(g.map, first, j)!.offset)
    : singleDrive(scene, g, j, first)
  const pairs = j.arms.flatMap(({ dir }) =>
    signs.map((end) =>
      bladePair(m, (curved, f, progress) => {
        const a = q.blade(curved, f, progress)
        return { x: a.x * dir, z: a.z * end, width: a.width }
      }),
    ),
  )
  animatePoints(
    g,
    first.id,
    (v) => {
      drive(v)
      for (const move of pairs) move(v)
    },
    updates,
  )
}

export function slipTrack(scene: T.Scene, g: Shift, j: Junction, updates: Updates, stops?: PlatformStops) {
  const cuts: { id: string; start: number; end: number }[] = []
  function trim(id: string, a: number, b: number) {
    if (Math.abs(b - a) > 1e-6) cuts.push({ id, start: Math.min(a, b), end: Math.max(a, b) })
  }
  for (const p of j.marks) clearanceBar(scene, { x: -p.y, z: p.x, yaw: p.yaw })
  if (j.through) {
    const p = plan(j.h, j.x)
    const m = child(scene, -p.y, 0, p.x)
    m.name = j.h.id + ' / ' + j.d.id + ' diamond'
    m.rotation.y = -angle(j.h) - (j.side * j.theta) / 2
    m.scale.x = -j.side
    const q = diamondPlan(j)
    for (const z of j.zones) trim(z.rail.id, z.mid - q.cut, z.mid + q.cut)
    diamondBed(m, q)
    diamondSteel(m, j, q)
    diamondDrive(scene, g, m, q, j, updates)
    m.finish()
  } else
    for (const sw of j.arms) {
      const a = leverSite(g.map, sw, j)
      if (!a) {
        // A two-arm bend has continuous rails and no moving parts.
        yardBend(
          scene,
          {
            length: j.length,
            at: (x, offset) => {
              const p = world(g.map, { rail: sw.id, x })
              return { ...p, x: p.x + offset * Math.cos(p.yaw), z: p.z - offset * Math.sin(p.yaw) }
            },
          },
          stops?.track(sw.id, 0, j.length),
        )
        continue
      }
      const base = child(scene, a.x, 0, a.z)
      base.rotation.y = a.yaw
      base.scale.set(a.flip, 1, a.dir)
      const toe = g.net.nodes.find((n) => n.id === sw.id && !n.stub)!
      const { toggle, straight, extra } = tangentJunction(base, j, sw.id, stops?.turnout(toe, a.flip))
      animatePoints(g, sw.id, toggle, updates)
      for (const e of ends(g.map, sw)) {
        const length = e.stub ? -extra : straight
        trim(e.rail.id, e.x, e.x + e.dir * length)
      }
      base.finish()
    }
  return cuts
}
