import {
  ends,
  heading,
  incline,
  junctions,
  trackWire,
  wireRuns,
  type Junction,
  type Layout,
  type Rail,
} from './layout'

const eps = 1e-5
type Section = ReturnType<typeof wireRuns>[number]

// Point labels follow the plan. A double slip has two tangent arcs but
// just one lever, and neither a fixed bend nor a diamond splits a track.
export function trackSections(m: Layout, t: Rail, joints = junctions(m)) {
  const cuts = joints.filter((j) => j.h === t && j.arms.length).map((j) => ({ x: j.x, id: j.arms[0].id }))
  for (const p of m.switches) {
    if ((p.from !== t.id && p.to !== t.id) || incline(m, p)) continue
    const e = ends(m, p).find((e) => e.rail === t)!
    if (!e.stub) cuts.push({ x: e.x, id: p.id })
  }
  const points = cuts
    .filter((p) => p.x > t.start + eps && p.x < t.end - eps)
    .sort((a, b) => a.x - b.x)
    .filter((p, i, all) => !i || p.x > all[i - 1].x + eps)
  const h = heading(t)
  const before = ['Left of ', 'Above ', 'Right of ', 'Below '][h]
  const after = ['Right of ', 'Below ', 'Left of ', 'Above '][h]
  return Array.from({ length: points.length + 1 }, (_, i) => {
    const a = points[i - 1],
      b = points[i]
    const start = a?.x ?? t.start,
      end = b?.x ?? t.end
    const label =
      a && b ? (h < 2 ? a.id + ' – ' + b.id : b.id + ' – ' + a.id) : a ? after + a.id : b ? before + b.id : 'All'
    return { start, end, label, wired: trackWire(t, (start + end) / 2) }
  })
}

function store(t: Rail, sections: Section[]) {
  t.wired = sections[0].wired
  const cuts = sections.filter((s, i) => i && s.wired !== sections[i - 1].wired).map((s) => s.start)
  if (cuts.length) t.wireBreaks = cuts
  else delete t.wireBreaks
}

export function setTrackWire(m: Layout, t: Rail, index: number | 'all', on: boolean) {
  const joints = junctions(m)
  const sections = trackSections(m, t, joints)
  if (index !== 'all' && !sections[index]) throw Error('Choose a section of the track.')
  for (const [i, s] of sections.entries()) {
    if (index !== 'all' && i !== index) continue
    s.wired = on
    // Remove legacy arc overrides only on the side being edited.
    for (const j of joints)
      if (j.h === t) for (const p of j.arms) if (p.at >= s.start - eps && p.at <= s.end + eps) delete p.wired
  }
  store(t, sections)
}

// Preserve the powered parts when cutting or joining straights. If a
// switch disappears, do not silently wire over a previously bare gap.
export function fitTrackWire(m: Layout, t: Rail, runs?: Section[], joints?: Junction[]) {
  if (!runs && !t.wireBreaks?.length) return
  const sections = trackSections(m, t, joints)
  const old = runs ?? wireRuns(t)
  for (const s of sections) {
    const overlap = old.filter((r) => r.start < s.end - eps && r.end > s.start + eps)
    if (overlap.length) s.wired = overlap.every((r) => r.wired)
  }
  store(t, sections)
}

export function moveWireBreak(t: Rail, from: number, to: number) {
  if (t.wireBreaks)
    t.wireBreaks = t.wireBreaks.map((x) => (Math.abs(x - from) < eps ? to : x)).sort((a, b) => a - b)
}

export function fitTrackWires(m: Layout) {
  const split = m.tracks.filter((t) => t.wireBreaks?.length)
  if (!split.length) return
  const joints = junctions(m)
  for (const t of split) fitTrackWire(m, t, undefined, joints)
}
