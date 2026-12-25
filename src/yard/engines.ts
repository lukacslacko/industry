import { esc, unitPaint } from './drawing'
import { powered, size, stationOf, vehicles } from './layout'
import type { Shift } from './shift'
import { dialog, format } from './ui'

export function chooseEngine(g: Shift, drive: (id: string) => void) {
  const engines = g.s.stock.filter(powered)
  const panel = dialog('Choose engine', '<div class="engineList"></div>')
  const list = panel.querySelector<HTMLElement>('.engineList')!
  const choices = () => [...list.querySelectorAll<HTMLButtonElement>('button:enabled')]
  function draw() {
    const blocked = g.handoverBlock
    const park = !blocked && !g.automatic && !g.s.handbrakes.includes(g.engine.id)
    const rows = engines.map((u, i) => {
      const current = u === g.engine
      const station = stationOf(g.map, u.rail)
      const length = g.cut(u.id).reduce((n, id) => n + size(g.unit(id)), 0)
      const label = u.kind === 'diesel' ? 'Diesel + flagman' : vehicles[u.kind]
      const where = [station?.name, u.rail, format(length) + ' long'].filter(Boolean).join(' · ')
      const run = g.passengers.run(u.id)
      const state = current ? 'Current' : run?.auto ? 'Watch' : blocked || park ? 'Parked' : 'Take over'
      return `<button data-engine="${i}" ${current ? 'aria-current="true"' : ''}
        ${current || blocked || park ? 'disabled' : ''}>
        <b style="background:${unitPaint(u)}">${esc(u.id)}</b>
        <span>${label}${run?.auto ? ' · Automatic' : ''}<small>${esc(where)}</small></span><strong>${state}</strong></button>`
    })
    list.innerHTML =
      (blocked
        ? '<p>' + esc(blocked) + '</p>'
        : park
          ? '<button class="park">P · Set ' + esc(g.engine.id) + ' handbrake</button>'
          : '') + rows.join('')
    choices()[0]?.focus()
  }
  list.onclick = (event) => {
    const b = (event.target as Element).closest('button')
    if (!b || b.disabled) return
    if (b.classList.contains('park')) {
      g.handbrake(g.engine.id)
      draw()
    } else {
      panel.close()
      drive(engines[Number(b.dataset.engine)].id)
    }
  }
  panel.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || !['KeyN', 'KeyP', 'ArrowUp', 'ArrowDown'].includes(e.code)) return
    e.preventDefault()
    e.stopPropagation()
    if (e.code === 'KeyN') {
      if (!e.repeat) panel.close()
    } else if (e.code === 'KeyP') list.querySelector<HTMLButtonElement>('.park')?.click()
    else {
      const rows = choices()
      if (!rows.length) return
      const index = rows.indexOf(document.activeElement as HTMLButtonElement)
      rows[(index + (e.code === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length].focus()
    }
  }
  draw()
}
