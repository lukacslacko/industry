import { clockText, day, localTime } from '../time'
import { Network } from './network'
import { runningTime, serviceWarning } from './serviceRoute'
import { esc } from './drawing'
import { get, stationOf, type Layout, type Task, type Unit } from './layout'
import { clockSecond, doorTime, dwell, setFirstDeparture, timetableIssue, type Timetable } from './timetable'
import { btn, field, pair, select } from './ui'

export function platformLabel(m: Layout, id: string) {
  const s = get(m.sites, id)
  const name = stationOf(m, s.rail)?.name
  return [name, s.rail, s.id].filter(Boolean).join(' · ')
}
export function timetableSummary(c: Unit) {
  const t = c.timetable
  return t
    ? (t.auto ? 'Auto' : 'Manual') + ' · ' + t.calls.length + ' calls · ' + t.period + ' min'
    : 'Add timetable'
}

const platforms = (m: Layout) => m.sites.filter((s) => s.kind === 'platform')
// Recalculate only the new calls when appending. Keep the entered stops and
// their dwell times, including the first departure and the overnight return.
function fitTimes(m: Layout, t: Timetable, mode: 'new' | 'append' | 'fit') {
  const { calls } = t
  if (calls.length < 2) return
  let net: Network
  try {
    net = new Network(m)
  } catch {
    if (mode === 'fit') throw Error('Finish the track connections to calculate running times.')
    return
  }
  const first = mode === 'append' ? calls.length - 2 : 0
  const times = calls.map((c) => ({ ...c }))
  let total = clockSecond(calls[first].arrive - calls[0].arrive)
  for (let i = first; i < calls.length; i++) {
    const stop = calls[i],
      next = calls[(i + 1) % calls.length]
    const trip = runningTime(net, get(m.sites, stop.site), get(m.sites, next.site))
    if (mode === 'fit' && (stop.site === next.site || trip === undefined))
      throw Error('Choose a connected platform after ' + stop.site + '.')
    if (i > first) {
      times[i].arrive = clockSecond(calls[0].arrive + total)
      times[i].depart = clockSecond(times[i].arrive + dwell(stop))
    }
    if (mode === 'fit' && dwell(stop) < doorTime) throw Error('Allow 6 s for doors at ' + stop.site + '.')
    total += dwell(stop) + (trip ?? 100)
  }
  if (total > day) {
    if (mode === 'fit') throw Error('Check the stop times. The whole service must fit in one day.')
    return
  }
  t.period = Math.max(mode === 'append' ? t.period : 1, Math.ceil(total / 60))
  t.calls = times
}
function suggested(m: Layout, task: Task, c: Unit): Timetable {
  const sites = platforms(m)
  const start = sites
    .filter((s) => s.rail === c.rail)
    .sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x))[0]
  const ids = task.goals.find((g) => g.car === c.id)?.work.map((op) => op.site) ?? []
  if (start && ids[0] !== start.id) ids.unshift(start.id)
  if (ids.length > 1 && ids[0] === ids.at(-1)) ids.pop()
  if (!ids.length && sites.length) ids.push(sites[0].id)
  if (ids.length === 1) {
    const other =
      sites.find((s) => stationOf(m, s.rail) !== stationOf(m, get(m.sites, ids[0]).rail)) ??
      sites.find((s) => s.id !== ids[0])
    if (other) ids.push(other.id)
  }
  const time = localTime()
  const timetable = {
    auto: true,
    period: Math.max(4, Math.min(32, ids.length) * 2),
    calls: ids.slice(0, 32).map((site, i) => ({
      site,
      arrive: clockSecond(time + 120 * i),
      depart: clockSecond(time + 120 * i + 20),
    })),
  }
  fitTimes(m, timetable, 'new')
  return timetable
}
export function scheduleFields(m: Layout, c: Unit) {
  const t = c.timetable
  const options = platforms(m).map((s) => [s.id, platformLabel(m, s.id)])
  let h = '<hr><h3>Passenger timetable</h3>'
  if (!t)
    return (
      h +
      (options.length
        ? btn('schedule', '+ Add timetable', 'pale')
        : '<p>Add platforms to schedule this train.</p>')
    )
  h += pair(
    select(
      'timed:mode',
      'Driver',
      [
        ['auto', 'Automatic'],
        ['manual', 'Manual'],
      ],
      t.auto ? 'auto' : 'manual',
    ),
    '<label>Repeat every (min)<input data-field="timed:period" type="number" min="1" max="1440" step="1" value="' +
      t.period +
      '"></label>',
  )
  let issue = timetableIssue(m, t)
  if (!issue && t.auto) {
    // Incomplete geometry is still editable. The layout inspector shows
    // those errors separately and the running checks use live occupancy.
    try {
      issue = serviceWarning(new Network(m), c)
    } catch {
      issue = 'Finish the track connections to check the running times.'
    }
  }
  if (issue) h += '<p class="scheduleIssue">' + esc(issue) + '</p>'
  h += '<p>Local time. Allow 6 s for doors. The last call returns to the first.</p>'
  for (const [i, a] of t.calls.entries()) {
    h +=
      '<div class="scheduleStop"><div class="op">' +
      select('timed:site:' + i, 'Call ' + (i + 1) + ' · Station, track, platform', options, a.site) +
      btn('removeCall:' + i, '×', 'mini', 'Remove call ' + (i + 1)) +
      '</div>' +
      pair(
        field('timed:arrive:' + i, 'Arrive', clockText(a.arrive), 'time'),
        field('timed:depart:' + i, 'Depart', clockText(a.depart), 'time'),
      ) +
      '</div>'
  }
  if (options.length && t.calls.length < 32) h += btn('appendCall', '+ Add call', 'pale')
  if (t.calls.length > 1)
    h += btn(
      'fitTimes',
      'Fit running times',
      'pale',
      'Recalculate later calls and repeat period. Keep the first departure and time at each stop.',
    )
  if (t.calls.length)
    h +=
      '<div class="controls">' +
      btn('startHere', 'Place at first call', 'pale', 'Move the train to the first platform') +
      btn('retime', 'Depart in 20 s', 'pale', 'Shift all calls to start in 20 seconds') +
      '</div>'
  return h + btn('dropSchedule', 'Remove timetable', 'remove')
}
export function changeSchedule(t: Timetable, key: string, value: string) {
  const [, prop, row] = key.split(':')
  if (prop === 'mode') t.auto = value === 'auto'
  if (prop === 'period') t.period = Number(value)
  if (prop === 'site') t.calls[+row].site = value
  if (prop === 'arrive' || prop === 'depart') {
    if (!value) throw Error('Enter a local time.')
    const [h, m, s = 0] = value.split(':').map(Number)
    t.calls[+row][prop] = 3600 * h + 60 * m + s
  }
}
export function scheduleAction(m: Layout, task: Task, c: Unit, action: string, index: number) {
  const t = c.timetable!
  if (action === 'schedule') c.timetable = suggested(m, task, c)
  if (action === 'dropSchedule') delete c.timetable
  if (action === 'removeCall') t.calls.splice(index, 1)
  if (action === 'startHere') {
    const p = get(m.sites, t.calls[0].site)
    c.rail = p.rail
    c.x = p.x
  }
  if (action === 'retime') setFirstDeparture(t, localTime() + 20)
  if (action === 'fitTimes') fitTimes(m, t, 'fit')
  if (action === 'appendCall') {
    const prev = t.calls.at(-1)
    const sites = platforms(m)
    const site =
      sites.find((s) => s.id !== prev?.site && s.id !== t.calls[0]?.site) ??
      sites.find((s) => s.id !== prev?.site) ??
      sites[0]
    const arrive = prev ? prev.depart + 100 : localTime()
    t.calls.push({ site: site.id, arrive: clockSecond(arrive), depart: clockSecond(arrive + 20) })
    fitTimes(m, t, 'append')
  }
}
