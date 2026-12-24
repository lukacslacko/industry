import { iron, steel, v, type Model } from '../kit'
import { gauge } from '../gauge'
import { supportPlan, wirePlan, type WireSpan, type Support, type Foot } from './overhead'
import type { Point } from './layout'
import type { Land } from './landform'
import type { Shift } from './shift'
import type { Stream } from './stream'
import { equipment } from './ground'
import { mainHeads, shuntLimit, signalPost } from './signalling'

// All wire and support positions use the plan axes until the final mesh.
const wire = gauge.wire,
  messenger = 6.72,
  chord = 7.24,
  cap = 7.79
const frame = 0x375d50,
  edge = 0x668174,
  copper = 0x473b32,
  porcelain = 0x56372b
const at = (p: Point, h: number) => v(-p.y, h, p.x)
const mix = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const offset = (a: Point, n: Point, d: number) => ({ x: a.x + n.x * d, y: a.y + n.y * d })
const length = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

function span(m: Model, { a, b }: WireSpan, distant: boolean) {
  // The lower wire is one straight conductor at collector height. Only
  // the messenger sags between supports, with vertical droppers.
  m.line(copper, at(a, wire), at(b, wire), 0.023)
  if (distant) return
  const gap = length(a, b)
  const sag = Math.min(0.55, gap * gap * 0.00042)
  const steps = Math.max(2, Math.ceil(gap / 5.5))
  let prev = at(a, messenger)
  for (let i = 1; i <= steps; i++) {
    const t = i / steps,
      p = mix(a, b, t)
    const next = at(p, messenger - 4 * t * (1 - t) * sag)
    m.line(iron, prev, next, 0.018)
    if (i < steps) m.line(iron, at(p, wire), next, 0.012)
    prev = next
  }
}

function mast(m: Model, p: Foot, normal: Point, contact: Point, top: number, distant: boolean, land: Land) {
  const x = -p.y,
    z = p.x
  const base = p.bridge ? 0 : Math.min(1.3, land.height(z, -x) + 0.18)
  if (distant) {
    m.box(frame, x, (base + top) / 2, z, 0.24, top - base, 0.24)
    return
  }
  if (p.bridge) {
    const l = length(contact, p)
    const inner = mix(contact, p, Math.min(1, 2.1 / l))
    m.line(0x3c5960, at(inner, -0.36), at(p, -0.36), 0.32, 0.42)
    m.line(0x3c5960, at(inner, -0.84), at(p, -0.36), 0.1, 0.12)
  }
  m.box(0x978e7e, x, base + 0.04, z, 0.66, 0.84, 0.66)
  m.box(0xc3b9a2, x, base + 0.46, z, 0.72, 0.12, 0.72)
  m.box(iron, x, base + 0.55, z, 0.55, 0.08, 0.45)
  for (const sign of [-1, 1]) {
    const q = offset(p, normal, 0.182 * sign)
    m.line(frame, at(q, base + 0.56), at(q, top), 0.098, 0.131)
    m.line(
      edge,
      at(offset(q, normal, 0.034 * sign), base + 0.56),
      at(offset(q, normal, 0.034 * sign), top),
      0.046,
      0.164,
    )
  }
  const pitch = (top - base - 0.59) / 14
  for (let i = 0; i < 14; i++) {
    const t = base + 0.59 + i * pitch,
      side = i % 2 ? 0.185 : -0.185
    m.line(frame, at(offset(p, normal, side), t), at(offset(p, normal, -side), t + pitch), 0.047, 0.048)
  }
  for (const h of [base + 0.8, base + 2.35, top - 0.58, top])
    m.line(frame, at(offset(p, normal, -0.23), h), at(offset(p, normal, 0.23), h), 0.095, 0.16)
  m.box(0xe4b84a, x, base + 1.79, z, 0.48, 0.13, 0.19)
}

function suspension(m: Model, p: Point, towards: Point) {
  m.line(iron, at(p, messenger), at(p, chord), 0.052)
  for (let i = 0; i < 5; i++) m.cyl(porcelain, -p.y, 6.83 + i * 0.074, p.x, 0.109, 0.045, 'y', 8)
  m.cyl(steel, -p.y, messenger, p.x, 0.085, 0.102, 'y', 8)
  // The steady arm meets the top of the contact wire. Nothing projects
  // below it into the sweep of the pantograph.
  const brace = mix(p, towards, Math.min(0.88 / length(p, towards), 0.85))
  m.line(iron, at(brace, chord), at(brace, 6.06), 0.033)
  m.line(frame, at(brace, 6.06), at(p, 5.808), 0.028)
  m.line(iron, at(p, messenger), at(p, wire), 0.019)
  m.cyl(iron, -p.y, 5.82, p.x, 0.054, 0.064, 'y', 8)
}

function girder(m: Model, a: Point, b: Point, distant: boolean) {
  const size = length(a, b)
  if (size < 0.01) return
  m.line(frame, at(a, chord), at(b, chord), 0.11, 0.15)
  if (distant) return
  m.line(edge, at(a, cap), at(b, cap), 0.092, 0.15)
  const steps = Math.min(140, Math.ceil(size / 0.83))
  for (let i = 0; i < steps; i++) {
    const p = mix(a, b, i / steps),
      q = mix(a, b, (i + 1) / steps)
    m.line(frame, at(p, i % 2 ? cap : chord), at(q, i % 2 ? chord : cap), 0.052, 0.07)
    if (!(i % 4)) m.line(frame, at(p, chord), at(p, cap), 0.055, 0.07)
  }
}
function support(m: Model, land: Land, r: Support, distant: boolean) {
  const { feet, contacts, normal } = r
  const a = contacts[0],
    b = contacts.at(-1)!
  for (const foot of feet) mast(m, foot, normal, length(foot, a) < length(foot, b) ? a : b, cap, distant, land)
  if (feet.length === 1 && contacts.length === 1) {
    const p = feet[0]
    const end = mix(a, p, -0.22)
    m.line(frame, at(p, chord), at(end, chord), 0.1, 0.105)
    if (!distant) {
      m.line(frame, at(p, 5.37), at(mix(a, p, 0.22), chord), 0.074, 0.074)
      m.line(iron, at(p, cap), at(end, chord), 0.034)
    }
  } else {
    // At crossings the foundations can be set back from the span.
    // Carry the bridge out to the actual suspension points.
    if (feet.length === 2) {
      girder(m, feet[0], a, distant)
      girder(m, b, feet[1], distant)
    } else {
      const p = feet[0]
      const near = length(p, a) < length(p, b) ? a : b
      girder(m, p, near, distant)
      m.line(frame, at(p, 5.27), at(near, chord), 0.106, 0.102)
    }
    girder(m, a, b, distant)
  }
  for (const p of contacts) {
    if (distant) m.line(frame, at(p, chord), at(p, wire), 0.044)
    else if (feet.length || a !== b) {
      const along = length(p, a) > length(p, b) ? a : b
      suspension(m, p, a === b ? feet[0] : along)
    }
  }
}

export function catenary(g: Shift, land: Land, stream: Stream) {
  const plan = wirePlan(g.map)
  if (!plan.spans.length) return
  const posts = [
    ...equipment(g),
    ...mainHeads(g.map),
    ...g.signalling.distants.map((h) => signalPost(g.map, h, h.dir)),
    ...g.signalling.distants.map(shuntLimit).map((h) => signalPost(g.map, h, h.dir)),
    ...g.signalling.heads.map((h) => signalPost(g.map, h, h.dir)),
  ]
  const frames = supportPlan(
    plan,
    land,
    posts.map((p) => ({ x: p.z, y: -p.x })),
  )
  const tiles = new Map<string, { centre: Point; spans: WireSpan[]; supports: Support[] }>()
  function tile(p: Point) {
    const x = Math.floor(p.x / 96),
      y = Math.floor(p.y / 96)
    const key = x + ',' + y
    if (!tiles.has(key)) tiles.set(key, { centre: { x: x * 96 + 48, y: y * 96 + 48 }, spans: [], supports: [] })
    return tiles.get(key)!
  }
  for (const s of plan.spans) tile(mix(s.a, s.b, 0.5)).spans.push(s)
  for (const r of frames) {
    for (const p of r.feet) {
      land.masts.span(p, p, 0.6)
      land.hard.span(p, p, 0.46)
    }
    tile(r.contacts[0]).supports.push(r)
  }
  for (const { centre, spans, supports } of tiles.values()) {
    const build = (distant: boolean) => (m: Model) => {
      m.name = 'Overhead wires'
      for (const s of spans) span(m, s, distant)
      for (const s of supports) support(m, land, s, distant)
    }
    stream.add(-centre.y, centre.x, 490, build(false), build(true))
  }
}
