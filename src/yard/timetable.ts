import { clockText, day } from '../time'
import type { Layout, Unit } from './layout'

// A public time is local seconds since midnight. Keep platform IDs as the
// reference so moving a platform or renumbering its track updates every call.
export type Call = { site: string; arrive: number; depart: number }
export type Timetable = { period: number; auto: boolean; calls: Call[] }
export const doorTime = 6
export const clockSecond = (n: number) => ((n % day) + day) % day
export function setFirstDeparture(t: Timetable, time: number) {
  if (!t.calls.length) return
  const delta = time - t.calls[0].depart
  for (const a of t.calls) {
    a.arrive = clockSecond(a.arrive + delta)
    a.depart = clockSecond(a.depart + delta)
  }
}
export const dwell = (c: Call) => clockSecond(c.depart - c.arrive)
export const interval = (t: Timetable, index: number) => {
  const current = t.calls[index]
  return index < t.calls.length - 1
    ? clockSecond(t.calls[index + 1].arrive - current.arrive)
    : t.period * 60 - clockSecond(current.arrive - t.calls[0].arrive)
}
export function timetableIssue(m: Layout, t: Timetable) {
  if (!Number.isInteger(t.period) || t.period < 1 || t.period > 1440)
    return 'Repeat every 1 to 1440 whole minutes.'
  if (t.calls.length < 2) return 'Add at least two platform calls.'
  let elapsed = 0
  for (const [i, c] of t.calls.entries()) {
    const next = t.calls[(i + 1) % t.calls.length]
    if (!m.sites.some((s) => s.id === c.site && s.kind === 'platform')) return c.site + ' needs a platform.'
    if (c.site === next.site)
      return 'Choose a different platform after ' + c.site + '. The last call returns to the first.'
    if (dwell(c) < doorTime) return 'Allow at least ' + doorTime + ' seconds for doors at ' + c.site + '.'
    const spacing = interval(t, i)
    if (i < t.calls.length - 1 && (spacing <= dwell(c) || elapsed + spacing >= day))
      return 'Arrival at ' + next.site + ' must follow departure from ' + c.site + '.'
    if (elapsed + dwell(c) >= t.period * 60)
      return (
        'Finish before the next cycle at ' +
        clockText(t.calls[0].arrive + t.period * 60) +
        ' or increase the period.'
      )
    elapsed += spacing
  }
  return ''
}

export type Calling = {
  index: number
  arrival: number
  phase: 'approach' | 'boarding' | 'ready'
  doors: number
  stops: number
  last?: { site: string; arrived: number; departed?: number }
}
export function startCall(u: Unit, m: Layout, now: number): Calling {
  const t = u.timetable!
  const today = now - clockSecond(now),
    period = t.period * 60
  // A set can call at the same platform several times per cycle.
  const calls = t.calls.map((c, index) => {
    const aligned = m.sites.some((s) => s.id === c.site && s.rail === u.rail && Math.abs(s.x - u.x) <= 1.25)
    const first = today + c.arrive
    const cycles = Math.ceil((now - first - (aligned ? dwell(c) : 0)) / period)
    const arrival = first + cycles * period
    return { index, arrival, departure: arrival + dwell(c), aligned }
  })
  const { index, arrival } =
    calls.filter((c) => c.aligned).sort((a, b) => a.departure - b.departure)[0] ?? calls[0]
  return { index, arrival, phase: 'approach', doors: 0, stops: 0 }
}
export function callTimes(t: Timetable, run: Calling, ahead = 0) {
  let index = run.index,
    arrive = run.arrival
  for (let i = 0; i < ahead; i++) {
    arrive += interval(t, index)
    index = (index + 1) % t.calls.length
  }
  const c = t.calls[index]
  return { site: c.site, index, arrive, depart: arrive + dwell(c) }
}
export function depart(t: Timetable, run: Calling, now: number) {
  if (run.last) run.last.departed = now
  const next = callTimes(t, run, 1)
  run.arrival = next.arrive
  run.index = next.index
  run.phase = 'approach'
  run.doors = 0
}

// Drop whole missed cycles after a pause. Never skip an intermediate stop,
// move the train in wall time or replay a day's worth of doors and orders.
export function resync(t: Timetable, run: Calling, now: number) {
  const period = t.period * 60
  const late = now - callTimes(t, run).depart
  if (late >= period) run.arrival += Math.floor(late / period) * period
  if (late < -period * 2) run.arrival += Math.ceil(late / period) * period
}
