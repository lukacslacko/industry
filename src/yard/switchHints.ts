import { diagonalAnchor, diagonalReach, drawDiagonal, parallelRows, rowClearance, rowSnap } from './diagonal'
import {
  boundary,
  checkDiagonal,
  coordinateLimit,
  cutsBox,
  diagonalLine,
  ends,
  fixedGeometry,
  footprint,
  heading,
  hitsDiagonal,
  incline,
  joins,
  junctionReach,
  junctions,
  junctionZone,
  minCentres,
  overlapsRail,
  plan,
  planEnds,
  pointLead,
  problems,
  railBox,
  railLimits,
  runningRails,
  runsAlong,
  siteLength,
  size,
  slipSlope,
  slipToe,
  trackGrid,
  trackMetres,
  type Diagonal,
  type Layout,
  type Rail,
  type Side,
} from './layout'

const sides = [-1, 1] as const
const eps = 1e-5
const toe = slipToe({ slope: slipSlope, grid: true })
const reach = junctionReach(slipSlope)
const across = diagonalReach(slipSlope)
export type SwitchHint = { track: Rail; x: number; dir: Side; side: Side }

// Test the first leg, up to the nearest parallel reached by the diagonal.
// When there is no rail to meet, use the same empty row as the green +.
// Work in the starting straight's frame, including on reversed tracks.
export function switchHints(m: Layout, station?: string, centres = minCentres) {
  const hints: SwitchHint[] = []
  const joints = junctions(m)
  const fixed = fixedGeometry(m)
  const boxes = m.tracks.map(railBox)
  const remaining = railLimits.metres - trackMetres(m)
  const full =
    (m.diagonals?.length ?? 0) >= railLimits.diagonals || m.switches.length + 2 > railLimits.switches
  const lines = (m.diagonals ?? []).map(diagonalLine)
  const tracks = m.tracks.filter((t) => t.station === station)
  const spans = new Map<string, { start: number; end: number }[]>()
  function exclude(id: string, start: number, end: number) {
    if (!spans.has(id)) spans.set(id, [])
    spans.get(id)!.push({ start, end })
  }
  for (const j of joints) {
    const z = j.zones[0]
    exclude(j.h.id, z.start, z.end)
  }
  for (const p of joins(m))
    if (!incline(m, p))
      for (const c of ends(m, p)) {
        const lead = pointLead(m, p)
        exclude(c.rail.id, c.x - (c.dir === -1 ? lead : 19), c.x + (c.dir === 1 ? lead : 19))
      }
  for (const s of m.sites) exclude(s.rail, s.x - siteLength(s) / 2, s.x + siteLength(s) / 2)
  for (const s of m.shunts ?? []) exclude(s.rail, s.x - 1.5 + 1e-6, s.x + 1.5 - 1e-6)
  for (const g of m.gates ?? []) exclude(g.rail, g.x - 4, g.x + 4)
  for (const task of m.tasks) {
    for (const c of task.stock) exclude(c.rail, c.x - size(c) / 2, c.x + size(c) / 2)
    for (const g of task.goals) {
      const c = task.stock.find((a) => a.id === g.car)
      if (c && g.rail && g.x !== undefined) exclude(g.rail, g.x - size(c) / 2, g.x + size(c) / 2)
    }
  }

  // At a free end the tool can move a buffer, join two rails or extend a
  // ladder. In those cases try the actual edit, isolated from the open map.
  let baseline: Set<string>[] | undefined
  function trial(t: Rail, x: number, target: number, y: number) {
    const ghost = structuredClone({ ...m, town: [], terrain: [] })
    try {
      const end = plan(t, target, y)
      const result = drawDiagonal(ghost, plan(t, x), end, station)
      if (Math.hypot(result.point.x - end.x, result.point.y - end.y) > eps) return true
      // Fitting or merging may use an existing diagonal or move a track end.
      if (
        ghost.tracks.length > railLimits.tracks ||
        ghost.switches.length > railLimits.switches ||
        ghost.diagonals!.length > railLimits.diagonals ||
        trackMetres(ghost) > railLimits.metres ||
        runningRails(ghost).some(
          (r) => Math.max(Math.abs(r.y), Math.abs(r.start), Math.abs(r.end)) > coordinateLimit,
        )
      )
        return true
      const old = (baseline ??= m.tasks.map((task) => new Set(problems(m, task))))
      return ghost.tasks.some((task, i) =>
        problems(ghost, task, fixed).some((s) => !old[i].has(s) && !s.startsWith('Connect ')),
      )
    } catch {
      return true
    }
  }

  // The common case is a new, independent leg with no moved ends. Its
  // only changes are the two clearance zones, the diagonal and possibly
  // a bare tangent tip. Avoid rebuilding every other route per grid dot.
  function blocked(t: Rail, x: number, dir: Side) {
    const z = junctionZone(t, x, dir < 0 ? reach : toe, dir > 0 ? reach : toe)
    return spans.get(t.id)?.some((other) => other.end > z.start && other.start < z.end)
  }
  function needsFit(t: Rail, x: number, dir: Side) {
    return (
      sides.some((i) => {
        const signed = m.signals?.some((s) => s.rail === t.id && s.end === i)
        return (boundary(t, i) - x) * i < rowClearance(toe + 6, toe, i, [dir], !!signed, true) - eps
      }) || m.gates?.some((g) => g.rail === t.id && g.shed && (x - g.x) * g.shed < 30)
    )
  }
  function tipBlocked(t: Rail, x: number, y: number) {
    if (m.tracks.length >= railLimits.tracks || Math.max(Math.abs(x), Math.abs(y)) > coordinateLimit)
      return true
    const tip: Rail = { id: '', heading: t.heading, y, start: x, end: x }
    const b = railBox(tip)
    return (
      m.tracks.some((r) => overlapsRail(tip, r)) ||
      m.roads.some((r) => runsAlong(tip, r)) ||
      fixed.hits(tip) ||
      lines.some((line) => cutsBox(line, b, 3.2)) ||
      m.fences?.some((f) => cutsBox(f, b, 2.96)) ||
      m.sites.some((s) => cutsBox({ id: '', ...b, x2: b.x, y2: b.y }, footprint(m, s), 2.95))
    )
  }
  for (const t of tracks) {
    if (t.start === t.end) continue
    const parallel = parallelRows(m, t).sort((a, b) => a.run - b.run)
    const rows = joints.filter((j) => j.h === t)
    const { start, end } = planEnds(t, rows)
    for (let x = Math.ceil((start - eps) / trackGrid) * trackGrid; x <= end + eps; x += trackGrid) {
      const anchor = diagonalAnchor(t, x, rows, true)
      const row = anchor.row
      for (const dir of sides) {
        const onStraight = x > t.start && x < t.end
        const occupied = !row && onStraight && blocked(t, x, dir)
        for (const side of sides) {
          const slope = slipSlope * dir * side
          // The tool snaps nearby starts onto the joint. On the joint
          // itself keep the continuation of an unfinished ladder open.
          if (
            occupied ||
            Math.abs(anchor.x - x) > eps ||
            (row && (row.d.slope !== slope || (boundary(row.d, dir) - row.s) * dir > 0))
          ) {
            hints.push({ track: t, x, dir, side })
            continue
          }
          const next = parallel.find(
            (a) => (a.y - t.y) * side >= minCentres - eps && a.gap(x + dir * a.run) <= rowSnap,
          )
          const y = next?.y ?? t.y + side * centres
          const target = x + slope * (y - t.y)
          const sign = next?.sign ?? 1
          const endX = target * sign
          const opposite = (-dir * sign) as Side
          const refit =
            row ||
            (next && joints.some((j) => j.h === next.t && Math.abs(j.x - endX) <= j.toe + 1)) ||
            parallel.some(
              (a) =>
                a !== next && ((a.y === t.y && a.gap(x) <= across) || (a.y === y && a.gap(target) <= across)),
            )
          if (refit || !onStraight || (next && (endX <= next.t.start || endX >= next.t.end))) {
            if (trial(t, x, target, y)) hints.push({ track: t, x, dir, side })
            continue
          }
          const length = Math.abs(y - t.y) * Math.hypot(1, slipSlope)
          if (
            full ||
            length - 2 * toe > remaining ||
            length - toe > coordinateLimit ||
            (next && blocked(next.t, endX, opposite))
          ) {
            hints.push({ track: t, x, dir, side })
            continue
          }
          const d: Diagonal = {
            id: '',
            heading: t.heading,
            y: t.y,
            slope,
            origin: x,
            start: dir > 0 ? toe : toe - length,
            end: dir > 0 ? length - toe : -toe,
            grid: true,
          }
          let conflict = false
          checkDiagonal(
            m,
            d,
            (a) => a === t || a === next?.t,
            () => {
              conflict = true
            },
            boxes,
          )
          if (
            conflict ||
            lines.some((line) => hitsDiagonal(line, d)) ||
            fixed.hits(d) ||
            (!next && tipBlocked(t, target + dir * toe, y)) ||
            ((needsFit(t, x, dir) || (next && needsFit(next.t, endX, opposite))) && trial(t, x, target, y))
          )
            hints.push({ track: t, x, dir, side })
        }
      }
    }
  }
  return hints
}

// One non-interactive SVG path per affected straight. Reuse it across
// selection, tool and task changes. Edits and undo replace the layout.
export function switchHintLayer() {
  let previous: { map: Layout; owner?: string; centres: number; key: string; svg: string } | undefined
  return (map: Layout, owner: string | undefined, centres: number) => {
    const sameView = previous?.owner === owner && previous?.centres === centres
    if (sameView && previous?.map === map) return previous.svg
    // Editing scenery also replaces the document, but only railway and
    // obstacle changes require a fresh pass over the station.
    const key = JSON.stringify({ ...map, town: undefined, terrain: undefined })
    if (sameView && previous?.key === key) {
      previous.map = map
      return previous.svg
    }
    const paths = new Map<Rail, string>()
    for (const { track, x, dir, side } of switchHints(map, owner, centres)) {
      const dash = `M${x + dir * 0.32} ${side * 1.72}l${dir * 0.93} ${side * 1.04}`
      paths.set(track, (paths.get(track) ?? '') + dash)
    }
    const marks = [...paths]
      .map(([t, d]) => `<path transform="rotate(${90 * heading(t)}) translate(0 ${t.y})" d="${d}"/>`)
      .join('')
    const svg = marks
      ? `<g data-switch-hints="" pointer-events="none" aria-hidden="true" fill="none" stroke="#c03e29" stroke-linecap="round" opacity=".83">${marks}</g>`
      : ''
    previous = { map, owner, centres, key, svg }
    return svg
  }
}
