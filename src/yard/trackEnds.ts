import { fitDiagonal } from './diagonal'
import {
  boundary,
  ends,
  incline,
  isTurn,
  joins,
  junctions,
  pointLead,
  trackGrid,
  wireRuns,
  type Layout,
  type Rail,
  type Side,
} from './layout'
import { fitTrackWire, trackSections } from './trackWires'

const eps = 1e-5

export function freeTip(
  m: Layout,
  t: Rail,
  dir: Side,
  attached = joins(m)
    .filter((p) => p.from === t.id || p.to === t.id)
    .flatMap((p) => ends(m, p)),
) {
  return (
    !attached.some((e) => e.rail === t && e.stub && e.dir === dir) &&
    !m.gates?.some((g) => g.rail === t.id && g.shed === -dir)
  )
}

// Use the section's position along the rail, even when the row was drawn right to left.
export function sectionSide(m: Layout, t: Rail, index: number, pieces = trackSections(m, t)) {
  if (pieces.length < 2) return
  const side = index === 0 ? -1 : index === pieces.length - 1 ? 1 : undefined
  if (side && freeTip(m, t, side)) return side
}

// The length in the inspector runs to the switch centre. Keep the minimum
// approach on a partial trim. At the centre itself the whole arm can go.
export function trackTip(m: Layout, t: Rail, dir: Side) {
  if (t.start === t.end || !freeTip(m, t, dir)) return
  const joints = junctions(m)
  const pieces = trackSections(m, t, joints)
  const index = dir < 0 ? 0 : pieces.length - 1
  const section = pieces[index]
  const edge = boundary(t, dir)
  const anchor = dir < 0 ? section.end : section.start
  const signal = m.signals?.some((s) => s.rail === t.id && s.end === dir)
  let limit = boundary(t, dir === 1 ? -1 : 1) * dir + 14
  for (const j of joints) {
    if (j.h !== t) continue
    limit = Math.max(limit, j.x * dir + (j.through ? j.cut : j.toe + 6))
    if (signal) for (const p of j.arms) limit = Math.max(limit, p.at * dir + 22)
  }
  for (const p of m.switches) {
    if ((p.from !== t.id && p.to !== t.id) || incline(m, p)) continue
    const e = ends(m, p).find((e) => e.rail === t)!
    limit = Math.max(limit, e.x * dir + Math.max(signal ? 22 : 0, e.dir === dir ? pointLead(m, p) : 6))
  }
  return {
    id: t.id,
    dir,
    edge,
    anchor,
    limit: limit * dir,
    index: pieces.length > 1 ? index : -1,
    label: section.label,
  }
}
export type TrackTip = NonNullable<ReturnType<typeof trackTip>>

export function dragTip(tip: TrackTip, x: number, grid: boolean) {
  const { dir, edge, anchor, index, limit } = tip
  if ((x - edge) * dir >= 0) return x
  if (index >= 0 && (x - anchor) * dir <= trackGrid) return anchor
  const min = grid ? Math.ceil((limit * dir - eps) / trackGrid) * trackGrid : limit * dir
  return dir * Math.min(edge * dir, Math.max(min, x * dir))
}

// Unlike Cut on a junction, trimming an end never starts a second track.
export function trimEnd(m: Layout, t: Rail, dir: Side, x: number) {
  const tip = trackTip(m, t, dir)
  if (!tip) throw Error('Choose a free end of ' + t.id + '.')
  const { anchor, index, limit, edge } = tip
  const remove = index >= 0 && Math.abs(x - anchor) < eps
  if (!Number.isFinite(x) || (x - edge) * dir > eps || (!remove && (x - limit) * dir < -eps))
    throw Error(
      'Leave at least ' +
        Math.ceil((limit - anchor) * dir * 10) / 10 +
        ' m' +
        (index >= 0 ? ' or delete the section.' : '.'),
    )
  const runs = wireRuns(t)
  const key = dir === 1 ? 'end' : 'start'
  if (remove) {
    const joint = junctions(m).find((j) => j.h === t && Math.abs(j.x - anchor) < eps)
    if (joint?.d.automatic) {
      // Refit just this junction. A turnout may become a fixed curve,
      // or a double slip a turnout. The tangent is set by the fitter.
      t[key] = anchor
      fitDiagonal(m, joint.d, t)
    } else {
      const arm = m.switches.find(
        (p) =>
          (p.from === t.id || p.to === t.id) &&
          ends(m, p).some(
            (e) =>
              e.rail === t && e.dir === dir && Math.abs(e.x - (joint ? anchor - dir * joint.toe : anchor)) < eps,
          ),
      )
      if (!arm) throw Error('This end is the common approach. Edit the switch first.')
      t[key] = joint ? anchor - dir * joint.toe : anchor
      if (isTurn(arm)) {
        m.switches = m.switches.filter((p) => p !== arm)
        ;(m.curves ??= []).push({
          id: arm.id, from: t.id, fromEnd: dir, to: arm.to, toEnd: arm.turnEnd, wired: arm.wired,
        })
      }
      if (joint) m.switches = m.switches.filter((p) => !joint.arms.includes(p) || p === arm)
      m.signals = m.signals?.filter((s) => s.rail !== t.id || s.end !== dir)
    }
    // A slip has two internal arms but one visible name. Keep that name
    // whichever arm survives as the new turnout.
    if (joint?.arms.length === 2) {
      const remaining = joint.arms.find((p) => m.switches.includes(p))
      if (remaining) remaining.id = joint.arms[0].id
    }
  } else t[key] = x
  fitTrackWire(m, t, runs)
}
