import type { Point, Side } from './layout'

// Plan coordinates have positive y downwards. Angle and positive turns
// run clockwise from the right. All lengths are metres of centreline.
type Pose = Point & { angle: number }
export type Guide = Point & { turn: Side }
type Segment = { start: Pose; length: number; curvature: number }
const tau = 2 * Math.PI
const eps = 1e-7
const sides = [1, -1] as const
const bearing = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x)
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
function travel(p: Pose, d: number, k: number): Pose {
  const a = p.angle,
    b = a + d * k
  return {
    x: p.x + (k ? (Math.sin(b) - Math.sin(a)) / k : d * Math.cos(a)),
    y: p.y + (k ? (Math.cos(a) - Math.cos(b)) / k : d * Math.sin(a)),
    angle: b,
  }
}
const centre = (p: Pose, r: number) => ({ x: p.x - r * Math.sin(p.angle), y: p.y + r * Math.cos(p.angle) })

// Save the centres and turning sides of tangent arcs. Moving a
// station then preserves the side of a loop and the ends remain tangent.
export type Alignment = { radius: number } & (
  { first: Side; last: Side; via?: Guide[] } | { first: Side; middle: Side } | { offset: number }
)
export function validAlignment(a: Alignment) {
  if (!a || !Number.isFinite(a.radius) || a.radius < 50 || a.radius > 1000) return false
  if (
    'via' in a &&
    (!('last' in a) ||
      'middle' in a ||
      'offset' in a ||
      !Array.isArray(a.via) ||
      a.via.length > 12 ||
      !a.via.every(
        (g) => g && sides.includes(g.turn) && [g.x, g.y].every((v) => Number.isFinite(v) && Math.abs(v) <= 40000),
      ))
  )
    return false
  if ('offset' in a) return Number.isFinite(a.offset) && Math.abs(a.offset) <= 2000
  return sides.includes(a.first) && sides.includes('middle' in a ? a.middle : a.last)
}

class Path {
  segments: Segment[] = []
  length = 0
  constructor(
    public p: Pose,
    readonly radius: number,
  ) {}
  private append(d: number, k: number) {
    if (d < eps) return
    this.segments.push({ start: this.p, length: d, curvature: k })
    this.length += d
    this.p = travel(this.p, d, k)
  }
  turn(side: Side, to: number) {
    const a = ((((to - this.p.angle) * side) % tau) + tau) % tau
    if (a < tau - eps) this.append(a * this.radius, side / this.radius)
  }
  straight(d: number) {
    this.append(d, 0)
  }
  at(d: number, side = 0) {
    for (const s of this.segments) {
      if (d <= s.length || s === this.segments.at(-1)) {
        const p = travel(s.start, d, s.curvature)
        return { x: -p.y + side * Math.cos(p.angle), z: p.x + side * Math.sin(p.angle), yaw: -p.angle }
      }
      d -= s.length
    }
    return { x: -this.p.y, z: this.p.x, yaw: -this.p.angle }
  }
  // Preserve tight curves even on a line several kilometres long.
  samples() {
    const points: Point[] = []
    for (const s of this.segments) {
      const steps = s.curvature ? Math.ceil(s.length / 4) : 1
      for (let i = 0; i < steps; i++) points.push(travel(s.start, (i * s.length) / steps, s.curvature))
    }
    points.push(this.p)
    return points
  }
}

// Two tangent circles with the same radius. The projection between
// centres onto the common normal is zero or two radii.
export function guide(p: Pose, turn: Side, radius: number): Guide {
  return { ...centre(p, turn * radius), turn }
}
export function commonTangent(a: Guide, b: Guide, radius: number) {
  const shift = (b.turn - a.turn) * radius,
    d = distance(a, b)
  if (d < Math.abs(shift) - eps || d <= eps) return
  return {
    angle: bearing(a, b) - Math.asin(Math.max(-1, Math.min(1, shift / d))),
    length: Math.sqrt(Math.max(0, d * d - shift * shift)),
  }
}
function tangent(p: Path, b: Pose, first: Side, last: Side, via: Guide[] = []) {
  let a = guide(p.p, first, p.radius)
  for (const z of [...via, guide(b, last, p.radius)]) {
    const tangent = commonTangent(a, z, p.radius)
    if (tangent) {
      p.turn(a.turn, tangent.angle)
      p.straight(tangent.length)
    } else if (a.turn !== z.turn || distance(a, z) > eps) return false
    a = z
  }
  p.turn(last, b.angle)
  return true
}

function route(a: Pose, b: Pose, choice: Alignment) {
  const r = choice.radius,
    p = new Path(a, r)
  if ('offset' in choice) {
    // A through route past an intervening yard or another line.
    const angle = bearing(a, b),
      side = choice.offset > 0 ? 1 : -1
    const via = {
      x: (a.x + b.x) / 2 - Math.sin(angle) * choice.offset,
      y: (a.y + b.y) / 2 + Math.cos(angle) * choice.offset,
      angle,
    }
    const back = -side as Side
    if (!tangent(p, via, side, back) || !tangent(p, b, back, side)) return
  } else if ('middle' in choice) {
    // Nearby parallel ends need a wider return loop. Join the two end
    // circles with a reverse arc tangent to each at its midpoint.
    const sign = choice.first,
      c = centre(a, sign * r),
      z = centre(b, sign * r)
    const d = distance(c, z)
    if (d < eps || d > 4 * r) return
    const h = choice.middle * Math.sqrt(4 * r * r - (d * d) / 4)
    const mid = { x: (c.x + z.x) / 2 - ((z.y - c.y) * h) / d, y: (c.y + z.y) / 2 + ((z.x - c.x) * h) / d }
    p.turn(sign, bearing(c, mid) + (sign * Math.PI) / 2)
    p.turn(-sign as Side, bearing(mid, z) - (sign * Math.PI) / 2)
    p.turn(sign, b.angle)
  } else if (!tangent(p, b, choice.first, choice.last, choice.via)) return
  if (p.length < 20 || distance(p.p, b) > 1e-4) return
  return p
}

export function alignmentShape(a: Pose, b: Pose, choice: Alignment) {
  const p = route(a, b, choice)
  if (!p) return
  return {
    radius: p.radius,
    length: p.length,
    reason: '',
    quarter: false,
    at: p.at.bind(p),
    samples: p.samples.bind(p),
  }
}

export function* alignments(a: Pose, b: Pose) {
  const gap = distance(a, b)
  // Start with a 75 m turn to leave room for return lines. Include
  // 50 m bends for tight spaces and broader ones for long loops.
  for (const radius of [75, 50, 110, 160, 240, 360, 540]) {
    const choices: Alignment[] = []
    for (const first of sides)
      for (const last of sides) {
        choices.push({ radius, first, last })
        if (gap <= 6 * radius) choices.push({ radius, first, middle: last })
      }
    if (gap > 2 * radius)
      for (const dir of sides) for (const k of [0.6, 1.8, 3.2]) choices.push({ radius, offset: dir * radius * k })
    const paths = choices
      .flatMap((alignment) => {
        const shape = alignmentShape(a, b, alignment)
        return shape ? [{ alignment, shape }] : []
      })
      .sort((l, r) => l.shape.length - r.shape.length)
    yield* paths
  }
}
