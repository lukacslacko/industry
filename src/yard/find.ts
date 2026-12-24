import { boundaryName, signalName } from './signalling'
import { listedTracks } from './numbering'
import { crops, diagonal, junctions, lineAt, runningRails, sites, vehicles, type Layout, type Point } from './layout'
import { doubleSlip, leverSite } from './ladder'
import { lots } from './lots'
import { esc } from './drawing'
import { field } from './ui'

export type Match = {
  id: string
  group: 'station' | 'layout' | 'network' | 'terrain' | 'town' | 'tasks'
  owner?: string
  task?: number
  title: string
  detail: string
  label?: string
  terms: string
}

const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Build this once when opening Find. Station and vehicle IDs may overlap,
// and the same vehicle may appear in several independent tasks.
export function places(m: Layout, active: number) {
  const items: Match[] = []
  const stations = new Map(m.stations?.map((s) => [s.id, s.name]))
  const tracks = new Map(runningRails(m).map((t) => [t.id, t.station]))
  function add(
    group: Match['group'],
    id: string,
    title: string,
    owner?: string,
    hint = '',
    alias = '',
    task?: number,
  ) {
    const detail = [hint, owner && group !== 'station' && stations.get(owner)].filter(Boolean).join(' · ')
    const terms = fold([id, title, detail, owner, alias].join(' '))
    const item: Match = { group, id, owner, task, title, detail, terms }
    items.push(item)
    return item
  }
  for (const s of m.stations ?? []) add('station', s.id, s.name, s.id, 'Station')
  for (const c of m.curves ?? []) {
    if (c.line)
      add(
        'network',
        c.id,
        'Line',
        undefined,
        [c.from, c.to].map((id) => stations.get(tracks.get(id)!) ?? id).join(' ↔ '),
      )
    else add('layout', c.id, 'Curve', tracks.get(c.from), c.from + ' ↔ ' + c.to)
  }
  for (const t of [...listedTracks(m), ...(m.diagonals ?? [])])
    if (t.start !== t.end)
      add('layout', t.id, diagonal(t) ? 'Diagonal' : t.through ? 'Through track' : 'Track', t.station)
  const rows = junctions(m)
  for (const p of m.switches) {
    const j = rows.find((j) => j.arms.includes(p))
    if (j && !leverSite(m, p, j)) continue
    add(
      'layout',
      p.id,
      j && doubleSlip(j) ? 'Double slip' : 'Switch',
      tracks.get(p.from),
      p.from + ' ↔ ' + p.to,
      'switch points',
    )
  }
  for (const s of m.shunts ?? []) add('layout', s.id, 'Shunting signal', tracks.get(s.rail), s.rail)
  for (const s of m.signals ?? []) {
    const label = boundaryName(m, s) + (lineAt(m, s) ? ' / ' + signalName(s.id, 'Distant') : '')
    add('layout', s.id, 'Main signal', tracks.get(s.rail), s.rail, label).label = label
  }
  for (const s of m.sites) add('layout', s.id, sites[s.kind], tracks.get(s.rail), s.rail, s.kind)
  for (const g of m.gates ?? []) add('layout', g.id, g.shed ? 'Shed' : 'Gate', tracks.get(g.rail), g.rail)
  for (const r of m.roads) add('town', r.id, 'Road', r.station, '', 'street')
  for (const f of m.fences ?? []) add('town', f.id, 'Fence', f.station)
  for (const i of [active, ...m.tasks.map((_, i) => i).filter((i) => i !== active)]) {
    for (const c of m.tasks[i].stock)
      add('tasks', c.id, vehicles[c.kind], tracks.get(c.rail), m.tasks[i].name + ' · ' + c.rail, c.kind, i)
  }
  for (const a of m.terrain ?? [])
    add(
      'terrain',
      a.id,
      a.kind[0].toUpperCase() + a.kind.slice(1),
      undefined,
      a.kind === 'field' ? crops[a.crop ?? 'grain'] : 'Terrain',
    )
  for (const p of m.town ?? []) add('town', p.id, lots[p.building].name, p.station, '', p.building)
  return items
}

export function matches(items: Match[], input: string) {
  const query = fold(input.trim())
  if (!query) return items
  const terms = query.split(/\s+/)
  const rank = (p: Match) =>
    fold(p.id) === query ? 0 : fold(p.title) === query ? 1 : p.terms.startsWith(query) ? 2 : 3
  return items.filter((p) => terms.every((t) => p.terms.includes(t))).sort((a, b) => rank(a) - rank(b))
}

export function findPlace(items: Match[], centre: Point, select: (item: Match) => void, go: (p: Point) => void) {
  const panel = document.createElement('dialog')
  panel.className = 'yardDialog finder'
  panel.setAttribute('aria-label', 'Find on plan')
  panel.innerHTML =
    '<div class="head"><h1>Find on plan</h1><button aria-label="Close">×</button></div>' +
    '<label>Name, ID or type<input autofocus type="search" autocomplete="off"></label>' +
    '<div role="status"></div><div class="matches"></div>' +
    '<form>' +
    field('x', 'X (m)', +centre.x.toFixed(1), 'number') +
    field('y', 'Y (m)', +centre.y.toFixed(1), 'number') +
    '<button class="pale">Go to coordinates</button></form>'
  const input = panel.querySelector<HTMLInputElement>('input[type=search]')!
  const results = panel.querySelector<HTMLElement>('.matches')!
  const count = panel.querySelector<HTMLElement>('[role=status]')!
  const coords = panel.querySelector('form')!
  const [x, y] = coords.querySelectorAll('input')
  x.required = y.required = true
  coords.onsubmit = (e) => {
    e.preventDefault()
    panel.close()
    go({ x: x.valueAsNumber, y: y.valueAsNumber })
  }
  panel.querySelector('button')!.onclick = () => panel.close()
  function render(limit = 80) {
    const list = matches(items, input.value)
    count.textContent = !list.length
      ? 'No matches'
      : list.length > limit
        ? 'First ' + limit + ' of ' + list.length + ' matches'
        : list.length + (list.length === 1 ? ' match' : ' matches')
    results.innerHTML = list
      .slice(0, limit)
      .map(
        (p) =>
          '<button type="button"><strong>' +
          esc(p.label ?? p.id) +
          '</strong> ' +
          esc(p.title) +
          '<span>' +
          esc(p.detail) +
          '</span></button>',
      )
      .join('')
    if (limit === 80) results.scrollTop = 0
    results.querySelectorAll('button').forEach((b, i) => {
      b.onclick = () => {
        panel.close()
        select(list[i])
      }
    })
    if (list.length > limit) {
      const more = document.createElement('button')
      more.textContent = 'Show more'
      more.onclick = () => {
        render(limit + 80)
        results.querySelectorAll('button')[limit].focus()
      }
      results.append(more)
    }
  }
  panel.onkeydown = (e) => {
    if (e.target === input && e.key === 'Enter') {
      e.preventDefault()
      results.querySelector('button')?.click()
    }
    if (e.target !== input && !results.contains(e.target as Node)) return
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const options = [input, ...results.querySelectorAll('button')]
    options[options.indexOf(e.target as HTMLButtonElement) + (e.key === 'ArrowUp' ? -1 : 1)]?.focus()
  }
  input.oninput = () => render()
  render()
  panel.onclose = () => panel.remove()
  document.body.append(panel)
  panel.showModal()
}
