import { clockText } from '../time'
import { esc } from './drawing'
import { get, stationOf } from './layout'
import type { Run } from './passenger'
import { platformLabel } from './scheduleEditor'
import type { Shift } from './shift'
import { callTimes } from './timetable'
import { btn } from './ui'

function status(g: Shift, r: Run) {
  const u = g.unit(r.id),
    t = u.timetable!
  const c = callTimes(t, r)
  if (r.reason) return r.reason
  const mode = r.phase === 'approach' ? 'Arrive' : r.phase === 'boarding' ? 'Doors open · Depart' : 'Depart'
  const time = r.phase === 'approach' ? c.arrive : c.depart
  const late = Math.floor(g.now - time)
  const wait = r.auto ? '' : g.passengers.wait(r, g.now)
  if (wait.startsWith('Press R')) return wait + ' Depart ' + clockText(c.depart)
  return mode + ' ' + clockText(time) + (late > 4 ? ' · ' + late + ' s late' : '')
}
export function serviceSummary(g: Shift, r: Run) {
  const t = g.unit(r.id).timetable!
  const here = callTimes(t, r),
    next = callTimes(t, r, 1)
  const stop = platformLabel(g.map, here.site)
  const nextStop = r.phase === 'approach' ? '' : ' → ' + platformLabel(g.map, next.site)
  return (
    '<b>' +
    (r.auto ? 'Auto' : 'Manual') +
    ' · ' +
    esc(stop + nextStop) +
    '</b><span>' +
    esc(status(g, r)) +
    '</span>'
  )
}

// Update the board in place. A moving train must not steal focus or reset
// the scroll position while the player is choosing a driver.
export function timetablePanel(root: HTMLElement, g: Shift) {
  const panel = document.createElement('section')
  panel.id = 'passengerBoard'
  panel.setAttribute('aria-label', 'Passenger timetables')
  panel.hidden = true
  panel.innerHTML =
    '<header><h2>Timetable</h2><time></time>' +
    btn('timetable', '×', 'mini', 'Close timetable') +
    '</header><div class="scheduleRows"></div>'
  root.querySelector('.workbench')!.appendChild(panel)
  const rows = panel.querySelector<HTMLElement>('.scheduleRows')!
  const clock = panel.querySelector('time')!
  const list = [...g.passengers.runs].sort((a, b) =>
    a.id === g.s.activeEngine
      ? -1
      : b.id === g.s.activeEngine
        ? 1
        : a.id.localeCompare(b.id, undefined, { numeric: true }),
  )
  const updates = list.map((r) => {
    const current = g.s.activeEngine === r.id,
      u = g.unit(r.id),
      t = u.timetable!
    const section = document.createElement('article')
    section.innerHTML =
      '<div class="reading"><strong>' +
      esc(r.id) +
      (current ? ' · Current' : '') +
      '</strong><span>Every ' +
      t.period +
      ' min</span></div><p></p><table><thead><tr>' +
      '<th>Station</th><th>Track</th><th>Arrive</th><th>Depart</th></tr></thead><tbody></tbody></table>' +
      '<div class="controls">' +
      btn('operator:' + r.id, 'Driver', 'pale') +
      (current ? '' : btn('ride:' + r.id, 'Watch', 'pale')) +
      '</div>'
    rows.appendChild(section)
    const buttons = section.querySelectorAll('button')
    const body = section.querySelector('tbody')!,
      message = section.querySelector('p')!
    let stamp = ''
    return () => {
      const mode = r.auto ? (r.handover ? 'Manual at next stop' : 'Automatic') : 'Manual'
      const text = mode + ' · ' + status(g, r)
      if (message.textContent !== text) message.textContent = text
      message.classList.toggle('blocked', !!r.reason)
      const action = !r.auto
        ? 'Run automatically'
        : r.handover
          ? 'Keep automatic'
          : (r.plan && !(current && g.stopped && r.reason)) || r.phase === 'boarding'
            ? 'Manual at next stop'
            : current
              ? 'Take control'
              : 'Park for manual driving'
      if (buttons[0].textContent !== action) buttons[0].textContent = buttons[0].title = action
      const ride = (r.auto ? 'Watch ' : 'Drive ') + r.id
      if (buttons[1] && buttons[1].textContent !== ride) buttons[1].textContent = buttons[1].title = ride
      const next = [r.arrival, r.index, r.phase].join('/')
      if (stamp === next) return
      stamp = next
      body.innerHTML = t.calls
        .map((_, i) => {
          const c = callTimes(t, r, i)
          const p = get(g.map.sites, c.site)
          const name = stationOf(g.map, p.rail)?.name ?? p.id
          return (
            '<tr' +
            (i ? '' : ' aria-current="true"') +
            '><td>' +
            esc(name) +
            '<small>' +
            esc(p.id) +
            '</small></td><td>' +
            esc(p.rail) +
            '</td><td>' +
            clockText(c.arrive) +
            '</td><td>' +
            clockText(c.depart) +
            '</td></tr>'
          )
        })
        .join('')
    }
  })
  let last = -Infinity
  return {
    get visible() {
      return !panel.hidden
    },
    toggle() {
      panel.hidden = !panel.hidden
      root.classList.toggle('showTimetable', !panel.hidden)
      if (panel.hidden) return
      this.refresh(true)
    },
    refresh(force = false) {
      if (panel.hidden || (!force && g.s.elapsed < last + 0.2)) return
      last = g.s.elapsed
      clock.textContent = clockText(g.now)
      for (const update of updates) update()
    },
  }
}
