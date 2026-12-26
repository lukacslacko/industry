import { day } from '../time'
import { liveries } from '../liveries'
import { berths, wagonFor } from './industries'
import { lots, townLimit, officeKinds } from './lots'
import { validAlignment } from './alignment'
import { trackSections } from './trackWires'
import { convertLadders } from './ladder'
import { groupYard } from './district'
import {
  geometry,
  isTurn,
  coordinateLimit,
  railLimits,
  trackMetres,
  fromPort,
  toPort,
  samePort,
  crops,
  sites,
  vehicles,
  incline,
  junctions,
  intersection,
  runningRails,
  powered,
  get,
  allParts,
  openTip,
  slipSlope,
  switchSpan,
  type Layout,
} from './layout'

// Validate the whole document before replacing an open yard. Geometry and
// incomplete orders are editable drafts. Bad references aren't.
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message)
}
function name(x: unknown) {
  return typeof x === 'string' && x.trim().length > 0 && x.length <= 60
}
function id(x: unknown) {
  return typeof x === 'string' && /^[\p{L}\d][\p{L}\d_-]{0,9}$/u.test(x)
}
function number(x: number) {
  return Number.isFinite(x) && Math.abs(x) <= coordinateLimit
}
function list(a: unknown, n: number) {
  check(
    Array.isArray(a) &&
      a.length <= n &&
      a.every((item) => item && typeof item === 'object' && !Array.isArray(item)),
    'Invalid list. Maximum ' + n + ' entries.',
  )
}
function unique(ids: string[]) {
  check(
    ids.every(id) && new Set(ids).size === ids.length,
    'Use distinct IDs of 1–10 letters or digits. Dashes and underscores are allowed after the first character.',
  )
}
type DraftStorage = Pick<Storage, 'getItem' | 'setItem'>

export function readLayout(data: string, storage?: DraftStorage): Layout {
  check(data.length < 1_000_000, 'Choose a yard JSON under 1 MB.')
  const m: Layout = JSON.parse(data)
  check(m?.version === 1 && name(m.name), 'Expected a version 1 yard with a name.')
  list(m.tracks, railLimits.tracks)
  if (m.stations !== undefined) {
    list(m.stations, 64)
    for (const s of m.stations) {
      check(name(s.name) && number(s.x) && number(s.y), 'Invalid station.')
      check(s.office === undefined || officeKinds.includes(s.office), 'Invalid station building.')
      check(s.numbering === undefined || s.numbering === 'building', 'Invalid track numbering.')
    }
  }
  if (m.signals !== undefined) {
    list(m.signals, 256)
    for (const s of m.signals) {
      get(m.tracks, s.rail)
      check([1, -1].includes(s.end), 'Invalid signal end.')
    }
  }
  if (m.shunts !== undefined) {
    list(m.shunts, 512)
    for (const s of m.shunts) {
      get(m.tracks, s.rail)
      check(number(s.x) && [0, 1, -1].includes(s.facing), 'Invalid shunting signal ' + s.id + '.')
    }
  }
  if (m.terrain !== undefined) {
    list(m.terrain, 256)
    for (const a of m.terrain)
      check(
        ['river', 'woods', 'hill', 'lake', 'field'].includes(a.kind) &&
          [a.x, a.y, a.x2, a.y2].every(number) &&
          (a.crop === undefined ||
            (a.kind === 'field' && typeof a.crop === 'string' && Object.hasOwn(crops, a.crop))) &&
          (a.rows === undefined || (a.kind === 'field' && (a.rows === 'x' || a.rows === 'y'))) &&
          (a.seed === undefined || (Number.isInteger(a.seed) && a.seed >= 0 && a.seed <= 0xffffffff)) &&
          (a.height === undefined ||
            (a.kind === 'hill' && number(a.height) && a.height >= 1 && a.height <= 400)) &&
          (a.width === undefined || (a.kind === 'river' && number(a.width) && a.width >= 6 && a.width <= 100)),
        'Invalid scenery.',
      )
  }
  if (m.town !== undefined) {
    list(m.town, townLimit)
    for (const p of m.town) {
      check(
        number(p.x) &&
          number(p.y) &&
          typeof p.building === 'string' &&
          Object.hasOwn(lots, p.building) &&
          [0, 1, 2, 3].includes(p.heading) &&
          Number.isInteger(p.variant) &&
          p.variant >= 0 &&
          p.variant < 6,
        'Invalid town piece ' + p.id + '.',
      )
      if (m.stations?.length || p.station !== undefined) get(m.stations ?? [], p.station!)
    }
  }
  list(m.switches, railLimits.switches)
  if (m.diagonals !== undefined) {
    list(m.diagonals, railLimits.diagonals)
    for (const d of m.diagonals) {
      check(
        d.wireBreaks === undefined &&
          number(d.origin) &&
          number(d.slope) &&
          Math.abs(d.slope) >= 1.4 &&
          Math.abs(d.slope) <= 6 &&
          (d.grid === undefined || (d.grid === true && Math.abs(d.slope) === slipSlope)) &&
          (d.automatic === undefined || (d.automatic === true && Math.abs(d.slope) === slipSlope)),
        'Invalid diagonal ' + d.id + '.',
      )
      if (d.sections === undefined) continue
      list(d.sections, 320)
      let previous = -Infinity
      for (const s of d.sections) {
        check(
          Number.isFinite(s.start) &&
            Number.isFinite(s.end) &&
            s.start >= previous - 1e-5 &&
            s.end > s.start &&
            s.start >= d.start - 20 &&
            s.end <= d.end + 20 &&
            (s.wired === undefined || typeof s.wired === 'boolean') &&
            (s.through === undefined || typeof s.through === 'boolean'),
          'Invalid section on ' + d.id + '.',
        )
        previous = s.end
      }
    }
  }
  for (const t of m.tracks) check(!('slope' in t), 'Use diagonals for oblique track.')

  list(m.roads, 512)
  list(m.sites, 160)
  for (const part of [...runningRails(m), ...m.roads])
    if (m.stations?.length || part.station !== undefined) get(m.stations ?? [], part.station!)
  if (m.curves !== undefined) {
    list(m.curves, 160)
    for (const c of m.curves) {
      get(m.tracks, c.from)
      get(m.tracks, c.to)
      check(
        !('at' in c) && !('turnEnd' in c) &&
          (c.shunting === undefined || (c.line === true && c.shunting === true)) &&
          (c.wired === undefined || typeof c.wired === 'boolean') &&
          [c.fromEnd, c.toEnd].every((d) => d === undefined || d === 1 || d === -1) &&
          !samePort(fromPort(c), toPort(c)) &&
          (c.line === true
            ? c.alignment === undefined || validAlignment(c.alignment)
            : c.line === undefined && c.from !== c.to && c.alignment === undefined),
        'Invalid curve ' + c.id + '.',
      )
    }
  }
  if (m.fences !== undefined) {
    list(m.fences, 160)
    let length = 0
    for (const f of m.fences) {
      check([f.x, f.x2, f.y, f.y2].every(number), 'Invalid fence ' + f.id + '.')
      if (m.stations?.length || f.station !== undefined) get(m.stations ?? [], f.station!)
      length += Math.hypot(f.x2 - f.x, f.y2 - f.y)
    }
    check(length < 5000, 'Keep total fencing under 5 km.')
  }
  if (m.gates !== undefined) {
    list(m.gates, 160)
    for (const gate of m.gates) {
      get(m.tracks, gate.rail)
      check(
        number(gate.x) && (gate.shed === undefined || gate.shed === 1 || gate.shed === -1),
        'Invalid gate ' + gate.id + '.',
      )
    }
  }
  for (const r of [...runningRails(m), ...m.switches, ...(m.curves ?? [])])
    check(r.wired === undefined || typeof r.wired === 'boolean', 'Invalid electrification on ' + r.id + '.')
  for (const r of [...m.switches, ...m.roads])
    check(r.remote === undefined || typeof r.remote === 'boolean', 'Invalid remote control on ' + r.id + '.')
  list(m.tasks, 32)
  check(m.tasks.length, 'Include at least one task.')
  unique(allParts(m).map((t) => t.id))
  for (const r of runningRails(m)) {
    check(
      [r.start, r.end, r.y].every(number) &&
        (r.end > r.start || openTip(m, r)) &&
        (r.support === undefined || r.support === true) &&
        (r.through === undefined || typeof r.through === 'boolean') &&
        (r.heading === undefined || [0, 1, 2, 3].includes(r.heading)),
      'Invalid track ' + r.id + '. Use metres between −25000 and 25000.',
    )
  }
  for (const p of m.switches)
    if ('ladder' in p)
      check(id(p.ladder) && number(p.at) && [1, -1].includes(p.dir), 'Invalid ladder on ' + p.id + '.')
  // Conversion replaces complete routes with independent slips. Capture
  // the original task identities before those switch IDs change meaning.
  const routeKeys = storage && m.switches.some((p) => 'ladder' in p) ? m.tasks.map((_, i) => saveId(m, i)) : []
  convertLadders(m)
  const slips = new Set<string>()
  for (const p of m.switches) {
    const d = incline(m, p)
    check(p.through === undefined || (!d && typeof p.through === 'boolean'), 'Invalid switch use on ' + p.id + '.')
    if (d) {
      const h = get(m.tracks, p.from),
        q = intersection(h, d)
      const key = [h.id, d.id, p.dir].join('/')
      check(
        !slips.has(key) &&
          Math.abs(q.x - p.dir * q.toe - p.at) < 1e-5 &&
          h.station === d.station &&
          (h.heading ?? 0) === (d.heading ?? 0),
        'Invalid slip ' + p.id + '.',
      )
      slips.add(key)
    }
    const from = get(m.tracks, p.from)
    const to = get(runningRails(m), p.to)
    if (isTurn(p)) {
      check(
        !d &&
          [1, -1].includes(p.turnEnd) &&
          p.span === undefined &&
          !('alignment' in p) &&
          !('fromEnd' in p) &&
          !('toEnd' in p) &&
          from.station === to.station,
        'Invalid 90° switch ' + p.id + '.',
      )
      const shape = geometry(m, p)
      check(
        shape.quarter && !shape.reason && p.at > from.start && p.at < from.end,
        'Invalid 90° branch on ' + p.from + '.',
      )
    }
    check(
      !('line' in p) && p.from !== p.to && number(p.at) && [1, -1].includes(p.dir) &&
        (p.span === undefined || (!d && number(p.span) && p.span >= switchSpan(Math.abs(to.y - from.y), false) && p.span <= 120)),
      'Invalid switch ' + p.id + '.',
    )
  }
  check(trackMetres(m) <= railLimits.metres, 'Keep straight tracks, curves and lines within 100 km in total.')
  const split = m.tracks.filter((t) => t.wireBreaks !== undefined)
  if (split.length) {
    const joints = junctions(m)
    for (const t of split) {
      const cuts = t.wireBreaks!
      check(
        Array.isArray(cuts) && cuts.length && cuts.length <= 96 && cuts.every(number),
        'Invalid electrification on ' + t.id + '.',
      )
      const sections = trackSections(m, t, joints).slice(1)
      check(
        cuts.every((x, i) => (!i || x > cuts[i - 1] + 1e-5) && sections.some((s) => Math.abs(x - s.start) < 1e-6)),
        'Change electrification at a switch on ' + t.id + '.',
      )
    }
  }
  for (const r of m.roads) check([r.x, r.y, r.x2, r.y2].every(number), 'Invalid road ' + r.id + '.')
  const length = (r: { x: number; y: number; x2: number; y2: number }) => Math.hypot(r.x2 - r.x, r.y2 - r.y)
  check(m.roads.reduce((sum, r) => sum + length(r), 0) <= 100000, 'Keep roads within 100 km in total.')
  check(
    (m.terrain ?? []).reduce((sum, r) => sum + (r.kind === 'river' ? length(r) : 0), 0) <= 100000,
    'Keep rivers within 100 km in total.',
  )
  for (const s of m.sites) {
    get(m.tracks, s.rail)
    check(
      number(s.x) && [1, -1].includes(s.side) && typeof s.kind === 'string' && Object.hasOwn(sites, s.kind) &&
        (s.berth === undefined || berths(s.kind).includes(s.berth)) &&
        (s.plant === undefined || (s.kind !== 'platform' && name(s.plant))),
      'Invalid site ' + s.id + '.',
    )
  }
  for (const t of m.tasks) {
    check(name(t.name), 'Give the task a name of up to 60 characters.')
    list(t.stock, 32)
    list(t.goals, 32)
    unique(t.stock.map((c) => c.id))
    unique(t.goals.map((c) => c.car))
    for (const c of t.stock) {
      get(m.tracks, c.rail)
      if (c.timetable !== undefined) {
        const schedule = c.timetable
        check(c.kind === 'passenger' && schedule && typeof schedule.auto === 'boolean' &&
          Number.isInteger(schedule.period) && schedule.period >= 1 && schedule.period <= 1440,
        'Invalid passenger timetable on ' + c.id + '.')
        list(schedule.calls, 32)
        for (const call of schedule.calls) {
          get(m.sites, call.site)
          check([call.arrive, call.depart].every(n => Number.isInteger(n) && n >= 0 && n < day),
            'Invalid arrival or departure time on ' + c.id + '.')
        }
      }
      check(
        number(c.x) &&
          typeof c.loaded === 'boolean' &&
          typeof c.kind === 'string' &&
          Object.hasOwn(vehicles, c.kind) &&
          !(powered(c) && c.loaded) &&
          (c.livery === undefined || (c.kind === 'diesel' && typeof c.livery === 'string' && Object.hasOwn(liveries, c.livery))) &&
          (c.cargo === undefined ||
            (c.loaded && typeof c.cargo === 'string' && Object.hasOwn(wagonFor, c.cargo) && wagonFor[c.cargo] === c.kind)),
        'Invalid vehicle ' + c.id + '.',
      )
    }
    for (const g of t.goals) {
      get(t.stock, g.car)
      if (g.rail !== undefined) get(m.tracks, g.rail)
      check(
        (g.x === undefined || (g.rail && number(g.x))) &&
          (g.group === undefined || id(g.group)) &&
          (g.loaded === undefined || typeof g.loaded === 'boolean'),
        'Invalid final state for ' + g.car + '.',
      )
      list(g.work, 32)
      for (const op of g.work) {
        get(m.sites, op.site)
        check(['load', 'unload', 'stop'].includes(op.action), 'Expected load, unload or stop at ' + op.site + '.')
      }
    }
  }
  // Only associate validated imports. Keep browser metadata out of yard JSON.
  if (storage) {
    try {
      for (const [i, old] of routeKeys.entries()) {
        const key = saveId(m, i)
        if (key !== old && storage.getItem(old) && storage.getItem(noticeKey(key)) === null)
          storage.setItem(noticeKey(key), old)
      }
    } catch {
      // A storage restriction must not prevent opening a yard.
    }
  }
  return m
}
export const output = (m: Layout) => JSON.stringify(m, null, 2) + '\n'
export const storageKey = 'industry/yard/v1'
const shiftPrefix = storageKey + '/shift/'
export const saveId = (m: Layout, n: number) => {
  // Simply inspecting Network should preserve resumable legacy shifts.
  const legacy = m.stations?.length === 1 && !m.signals?.length && !m.terrain?.length
  const parts = <T extends { station?: string }>(items: T[]) =>
    legacy ? items.map(({ station, ...rest }) => rest) : items
  const source = JSON.stringify([
    parts(m.tracks),
    ...(m.diagonals?.length ? [parts(m.diagonals.map(({ automatic, ...d }) => d))] : []),
    m.switches,
    parts(m.roads),
    m.sites,
    m.tasks[n],
    ...(m.gates?.length ? [m.gates] : []),
    ...(m.curves?.length ? [m.curves] : []),
    ...(!legacy && m.stations?.length ? [m.stations.map(({ numbering, ...s }) => s)] : []),
    ...(m.signals?.length ? [m.signals] : []),
    ...(m.shunts?.length ? [m.shunts] : []),
    ...(m.terrain?.length ? [m.terrain] : []),
    ...(m.fences?.length ? [parts(m.fences)] : []),
    ...(m.town?.length ? [parts(m.town)] : []),
  ])
  let hash = 2166136261
  for (const ch of source) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619)
  return shiftPrefix + (hash >>> 0).toString(36)
}

const noticeKey = (key: string) => storageKey + '/ladder/' + key.slice(shiftPrefix.length)
// Older standalone yards with terrain used a different shift key after
// grouping. Only migrate on opening that actual yard, never on a preview.
export function openNetwork(m: Layout, storage?: DraftStorage) {
  // Existing 1 in 5 ladders can use the same editor without changing
  // a toe or a lever. Leave diamonds and single slips as drawn.
  const joints = junctions(m)
  for (const d of m.diagonals ?? []) {
    if (d.automatic || Math.abs(d.slope) !== slipSlope) continue
    const rows = joints.filter((j) => j.d === d)
    if (
      rows.length >= 2 &&
      rows.every((j) => j.arms.length === (j.through ? 2 : 1)) &&
      rows.some((j) => j.s < d.start) &&
      rows.some((j) => j.s > d.end)
    )
      d.automatic = true
  }
  if (m.stations?.length) return m
  const keys = storage && m.terrain?.length ? m.tasks.map((_, i) => saveId(m, i)) : []
  groupYard(m)
  if (storage) {
    try {
      for (const [i, old] of keys.entries()) {
        const key = saveId(m, i)
        const saved = storage.getItem(old)
        if (saved && !storage.getItem(key)) storage.setItem(key, saved)
        const notice = storage.getItem(noticeKey(old))
        if (notice && storage.getItem(noticeKey(key)) === null) storage.setItem(noticeKey(key), notice)
      }
    } catch {
      // Editing remains available with storage disabled.
    }
  }
  return m
}
function previousRouteKey(key: string, storage: Pick<Storage, 'getItem'>) {
  // The published d373aa0 example may already have been converted and
  // re-saved before we recorded this association. Only match that exact task.
  return storage.getItem(noticeKey(key)) ?? (key === shiftPrefix + '1tangm5' ? shiftPrefix + 'u999zt' : '')
}

export function shiftStatus(m: Layout, index: number, storage: Pick<Storage, 'getItem'>) {
  const key = saveId(m, index)
  const saved = storage.getItem(key) ?? ''
  // A legacy entry is evidence of progress only. Never pass it to Shift.
  const old = !saved && previousRouteKey(key, storage)
  return { saved, restart: !!(old && storage.getItem(old)) }
}

export function clearShift(key: string, storage: DraftStorage & Pick<Storage, 'removeItem'>) {
  storage.removeItem(key)
  // A finished or explicitly reset shift shouldn't prompt again on reimport.
  if (previousRouteKey(key, storage)) storage.setItem(noticeKey(key), '')
}

// Only migrate the unedited sample. The old 20 m beyond G would put
// the leading buffers past the end when spotting the second hopper.
export function restoreDraft(data: string, sample: Layout, storage: DraftStorage, valley?: Layout) {
  const draft = readLayout(data, storage)
  const previous = structuredClone(sample)
  // Upgrade only the exact bundled layouts. Never decorate a custom yard.
  if (!draft.town) delete previous.town
  const bare = !draft.town && !!sample.town && output(previous) === output(draft)
  get(previous.tracks, 'M').end = 254
  if (!bare && output(previous) !== output(draft)) {
    if (!valley) return draft
    // Edition 17 wired every route in the valley. Only migrate the
    // unchanged example. An edited layout remains the player's decision.
    const old = structuredClone(valley)
    for (const t of old.tracks) delete t.wired
    if (output(old) !== output(draft)) return draft
    sample = valley
  }
  try {
    for (const i of draft.tasks.keys()) {
      const save = storage.getItem(saveId(draft, i))
      const key = saveId(sample, i)
      if (save && !storage.getItem(key)) storage.setItem(key, save)
    }
    return sample
  } catch {
    return draft
  }
}
