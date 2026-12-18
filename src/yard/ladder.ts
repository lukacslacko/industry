import {
  allParts,
  ends,
  get,
  heading,
  ladderSlope,
  nextName,
  spacing,
  toe,
  type Layout,
  type Rail,
  type Side,
  type Switch,
} from './layout'

// The shallow diagonal is a shared physical track. Store one path per
// selectable pair of arms, so offsets along a train have a single well-defined
// distance even when the head has cleared two diamonds and the tail hasn't.
export type Arm = 'out' | 'in' | 'through' | 'throughIn' | 'throughOut'
export function layLadder(m: Layout, from: Rail, at: number, dir: Side, side: Side, arms: Arm[], length: number) {
  if (arms.length < 2 || arms.length > 5 || !['out', 'through'].includes(arms.at(-1)!))
    throw Error('End the ladder with an exit or a through track.')
  const ladder = nextName(
    m.switches.map((p) => ({ id: p.ladder ?? '' })),
    'LD',
  )
  const rows = [from]
  const entry = (i: number) => at + dir * i * spacing * ladderSlope
  for (const [k, arm] of arms.entries()) {
    const i = k + 1
    const y = from.y + side * i * spacing
    const near = entry(i),
      far = near + dir * toe * 2
    const a = arm === 'out' ? far : near - dir * length
    const b = arm === 'in' ? near : far + dir * length
    let r = m.tracks.find(
      (t) =>
        t.station === from.station &&
        heading(t) === heading(from) &&
        t.y === y &&
        t.start <= Math.max(a, b) &&
        t.end >= Math.min(a, b),
    )
    if (!r) {
      r = {
        id: nextName(allParts(m), 'T'),
        y,
        start: Math.min(a, b),
        end: Math.max(a, b),
        heading: from.heading,
        station: from.station,
      }
      m.tracks.push(r)
    } else if (
      !arm.startsWith('through') &&
      Math.abs((arm === 'in' ? near : far) - ((arm === 'in') === (dir === 1) ? r.end : r.start)) > 0.0001
    )
      throw Error('Use Through on row ' + (i + 1) + ' to cross ' + r.id + '.')
    rows.push(r)
  }
  const routes: Switch[] = []
  for (let i = 0; i < arms.length; i++)
    if (i === 0 || !['out', 'throughOut'].includes(arms[i - 1])) {
      for (let j = i + 1; j <= arms.length; j++)
        if (!['in', 'throughIn'].includes(arms[j - 1])) {
          const p = { id: nextName(allParts(m), 'P'), from: rows[i].id, to: rows[j].id, at: entry(i), dir, ladder }
          routes.push(p)
          m.switches.push(p)
        }
    }
  return routes
}
export function ladders(m: Layout) {
  const groups = new Map<string, Switch[]>()
  for (const p of m.switches)
    if (p.ladder) {
      if (!groups.has(p.ladder)) groups.set(p.ladder, [])
      groups.get(p.ladder)!.push(p)
    }
  return [...groups.values()]
}
export function spine(m: Layout, group: Switch[]) {
  return group.reduce((a, b) => (ends(m, a)[0].length >= ends(m, b)[0].length ? a : b))
}
export function ladderProblem(m: Layout, group: Switch[]) {
  const p = spine(m, group)
  const ref = get(m.tracks, p.from),
    last = get(m.tracks, p.to)
  const count = Math.abs(last.y - ref.y) / spacing,
    sign = Math.sign(last.y - ref.y)
  const rows = new Map<number, string>()
  const pairs = new Set<string>()
  for (const r of group) {
    const indices = [r.from, r.to].map((id) => {
      const t = get(m.tracks, id)
      const i = (sign * (t.y - ref.y)) / spacing
      if (
        (rows.has(i) && rows.get(i) !== id) ||
        !Number.isInteger(i) ||
        i < 0 ||
        i > count ||
        t.station !== ref.station ||
        heading(t) !== heading(ref)
      )
        return -1
      rows.set(i, id)
      return i
    })
    const [a, b] = indices
    if (
      a < 0 ||
      a >= b ||
      r.dir !== p.dir ||
      Math.abs(r.at - p.at - p.dir * a * spacing * ladderSlope) > 0.0001 ||
      pairs.has(indices.join())
    )
      return true
    pairs.add(indices.join())
  }
  return count < 2 || count > 5 || rows.size !== count + 1
}
// One bank of mechanically interlocked controls on the outside of row 1.
export function routeStand(m: Layout, p: Switch) {
  const routes = m.switches.filter((r) => r.ladder === p.ladder)
  const base = spine(m, routes)
  const t = get(m.tracks, base.from)
  const side = Math.sign(t.y - get(m.tracks, base.to).y)
  return { rail: t.id, x: base.at + base.dir * (routes.indexOf(p) * 1.48 - 2), offset: -side * 3.65 }
}
