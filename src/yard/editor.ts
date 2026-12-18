import bendExample from '../../yards/bend.json'
import example from '../../yards/sajo.json'
import { clamp } from '../track'
import {
  blank,
  parkingSections,
  designCurve,
  plan,
  local,
  heading,
  rotate,
  postsFor,
  connectCurve,
  geometry,
  joins,
  nearEnd,
  shedAt,
  shedFront,
  fencePosts,
  addFence,
  type Rail,
  problems,
  accepts,
  actions,
  sites,
  vehicles,
  spacing,
  nextName,
  allParts,
  get,
  siding,
  size,
  run,
  type Gate,
  type Point,
  type Side,
  type Unit,
  type Facility,
  type Vehicle,
  type Layout,
  type Goal,
  type Task,
} from './layout'
import { readLayout, restoreDraft, output, storageKey, saveId } from './files'
import { bounds, diagram, esc, way, curve, paint, pathLine, shedPlan, fenceLine } from './drawing'
import { by, btn, field, pair, format, select, logo } from './ui'
import { play } from './play'
import { editorHelp } from './help'
const tools = {
  select: ['Select', 'M5 3l14 11-6 1 4 6-3 1-4-6-4 4z'],
  track: ['Track', 'M2 8h20M2 16h20M5 5v14M12 5v14M19 5v14'],
  curve: ['Curve', 'M2 19C13 19 11 8 22 8M2 14C11 14 9 3 22 3M5 12v8M17 2v8M9 8l6 6'],
  turn: ['90° turn', 'M2 21C2 10 10 2 21 2M8 21C8 14 14 8 21 8M1 17h9M17 1v9M5 6l7 7'],
  switch: ['Switch', 'M2 17h20M2 17C14 17 12 6 22 6M5 14v6M16 14v6M15 5l4 6'],
  road: ['Road', 'M2 6h20M2 18h20M2 12h4m4 0h4m4 0h4'],
  gate: ['Gate', 'M3 5v15M21 5v15M3 8h18v9H3M3 17l9-9 9 9'],
  fence: ['Fence', 'M2 9h20M2 16h20M5 20V5l2-2 2 2v15H5M15 20V5l2-2 2 2v15h-4'],
  shed: ['Shed', 'M2 10l10-7 10 7M4 9v12h16V9M8 21V11h8v10m-5-14h2'],
  platform: ['Platform', 'M3 6h18v3H3zM6 9v8m12-8v8M2 17h20v3H2z'],
  industry: ['Industry', 'M2 20V9l6 4V9l6 4V9l3 2V4h3l2 16zM6 16h2m3 0h2m3 0h2'],
  car: ['Vehicle', 'M2 5h20v11H2zM8 6v10M16 6v10M4 16v3h3v-3m10 0v3h3v-3'],
} as const
type Tool = keyof typeof tools
const help: Record<Tool, string> = {
  select: 'Click to edit. Drag a site, gate or vehicle to move it. Drag empty space to pan.',
  track: 'Click two points in order of increasing distance. Start at a track end to extend it.',
  turn: 'Click a track end. Move toward the exit to set the turn and radius. Click to lay the bend.',
  curve: 'Click a free track end, then another row. Snap to a second free end or continue with a new straight.',
  shed: 'Click near a free track end. The doors face the yard. Leave 25 m clear.',
  fence: 'Pick two ends. Snap to a post or draw across a gate to leave its opening clear.',
  switch: 'Click a track to branch off. A second track one row away connects automatically.',
  road: 'Pick two ends. Roads snap to a grid or an existing road. Cross a straight track to add a crossing.',
  gate: 'Click a straight track to add a manual gate. It starts closed.',
  platform: 'Click a track to attach a 34 m platform.',
  industry: 'Choose a function, then click its loading point on a track.',
  car: 'Click a track for the vehicle centre. Click near a buffer to snap onto that cut.',
}
const options = (items: Record<string, string>) => Object.entries(items)
const sideOptions = [
  ['-1', 'Left of track'],
  ['1', 'Right of track'],
]
const digits = (n: number) => Math.round(n * 10) / 10
const starter = () => readLayout(JSON.stringify(example))
function remember() {
  try {
    const value = localStorage.getItem(storageKey)
    if (value) return restoreDraft(value, starter(), localStorage)
  } catch {}
  return starter()
}
export function editor() {
  document.title = 'Industry · Yard editor'
  let m = remember(),
    n = 0
  try {
    n = clamp(Number(localStorage.getItem(storageKey + '/index')) || 0, 0, m.tasks.length - 1)
  } catch {}
  let tool: Tool = 'select',
    part = '',
    selected = '',
    start: Point | undefined,
    tab = 'layout'
  let side: Side = 1,
    dir: Side = 1,
    length = 74,
    facility: Facility = 'grain',
    kind: Vehicle = 'hopper'
  let focus = bounds(m),
    scale = 1
  const undo: string[] = [],
    redo: string[] = []
  const task = () => m.tasks[n]
  const resetSelection = () => {
    part = selected = ''
    tool = 'select'
    start = undefined
  }
  const root = document.createElement('div')
  document.body.append(root)
  root.id = 'editor'
  root.innerHTML =
    '<div class="yardTop">' +
    btn('home', '‹ Jobs') +
    '<span class="brand">' +
    logo +
    'Yard editor</span><input aria-label="Yard name" maxlength="60" data-field="name" id="yardName"><span class="stretch"></span>' +
    btn('new', 'New') +
    btn('example', 'Sajó') +
    btn('bend', 'Gömöri') +
    btn('import', 'Open JSON') +
    btn('export', 'Save JSON') +
    btn('help', '?', 'mini', 'Editor help (H)') +
    '<input id="upload" type="file" accept="application/json,.json" hidden></div>' +
    '<div class="workbench"><section id="drawing"><div id="toolbar">' +
    Object.entries(tools)
      .map(
        ([k, [t, path]]) =>
          '<button data-act="tool:' +
          k +
          '"><svg viewBox="0 0 24 24"><path d="' +
          path +
          '"/></svg>' +
          t +
          '</button>',
      )
      .join('') +
    '<span class="stretch"></span>' +
    btn('undo', '↶', 'mini', 'Undo') +
    btn('redo', '↷', 'mini', 'Redo') +
    '</div>' +
    '<div id="sheet"><svg id="map" aria-label="Yard plan"><defs><pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6V0H6" stroke="#bccdc1" stroke-width=".17" fill="none"/></pattern><pattern id="rows" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18" stroke="#9caea1" stroke-width=".4"/></pattern></defs><rect x="-4000" y="-3000" width="8000" height="6000" fill="url(#grid)"/><rect x="-4000" y="-2988" width="8000" height="6000" fill="url(#rows)"/><g id="art"></g><g id="ghost" pointer-events="none" opacity=".7"></g></svg><div class="mapTools">' +
    btn('out', '−', 'mini', 'Zoom out') +
    btn('fit', 'Fit') +
    btn('in', '+', 'mini', 'Zoom in') +
    '</div><div id="mapNote" hidden></div><div id="ruler"></div></div>' +
    '<div id="strip"><span id="hint"></span><span id="coords"></span></div></section>' +
    '<aside><div class="tabs">' +
    btn('layout', 'Layout') +
    btn('tasks', 'Tasks') +
    '</div><div id="inspector"></div><div id="launch"></div></aside></div>'
  const svg = root.querySelector<SVGSVGElement>('#map')!
  const message = (s = '') => {
    by('mapNote').textContent = s
    by('mapNote').hidden = !s
  }
  const view = () => {
    const ratio = svg.clientWidth / Math.max(svg.clientHeight, 1)
    const w = Math.max(focus.w, focus.h * ratio) / scale,
      h = w / ratio
    svg.setAttribute('viewBox', [focus.x - w / 2, focus.y - h / 2, w, h].join(' '))
    const rule = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((i) => (i * svg.clientWidth) / w >= 56) ?? 500
    by('ruler').style.width = (rule * svg.clientWidth) / w + 'px'
    by('ruler').textContent = rule + ' m'
  }
  const resize = new ResizeObserver(view)
  resize.observe(svg)
  const fit = () => {
    focus = bounds(m)
    scale = 1
    view()
  }
  const snapshot = () => JSON.stringify({ m, n })
  function persist() {
    try {
      localStorage.setItem(storageKey, output(m))
      localStorage.setItem(storageKey + '/index', String(n))
    } catch {
      message('Browser storage unavailable. Use Save JSON to keep changes.')
    }
  }
  function load(raw: string) {
    const data = JSON.parse(raw)
    m = data.m
    n = data.n
    resetSelection()
    fit()
    persist()
    draw()
  }
  function edit(fn: () => void) {
    const prev = snapshot()
    message()
    try {
      const posts = (m.gates ?? []).map((g) => ({ g, old: postsFor(m, g) }))
      fn()
      for (const { g, old } of posts) {
        if (!m.gates?.includes(g)) continue
        if (g.shed) {
          g.x = shedAt(get(m.tracks, g.rail), g.shed)
          continue
        }
        postsFor(m, g).forEach((p, i) => {
          const a = old[i]
          if (a.x === p.x && a.y === p.y) return
          for (const f of m.fences ?? []) {
            if (f.x === a.x && f.y === a.y) {
              f.x = p.x
              f.y = p.y
            }
            if (f.x2 === a.x && f.y2 === a.y) {
              f.x2 = p.x
              f.y2 = p.y
            }
          }
        })
      }
      m = readLayout(output(m))
    } catch (e) {
      const p = JSON.parse(prev)
      m = p.m
      n = p.n
      resetSelection()
      draw()
      message((e as Error).message)
      return
    }
    if (snapshot() !== prev) {
      undo.push(prev)
      if (undo.length > 70) undo.shift()
      redo.length = 0
      persist()
    }
    draw()
  }
  function replace(data: Layout) {
    edit(() => {
      m = data
      n = 0
      tab = 'layout'
      resetSelection()
    })
    fit()
  }
  const tracks = () => m.tracks.map((r) => [r.id, r.id])
  const num = (key: string, name: string, x: number) => field(key, name, x, 'number')
  function settings() {
    const place = () => select('side', 'Side', sideOptions, String(side))
    switch (tool) {
      case 'turn':
        return (
          num('length', 'New straight (m)', length) +
          '<p>Minimum radius 50 m. Choose a free end or lay a new straight at right angles. Zoom out for more room.</p>'
        )
      case 'curve':
        return (
          num('length', 'New straight (m)', length) +
          '<p>Two circular arcs leave and join the tracks tangentially. Minimum radius 50 m.</p>'
        )
      case 'fence':
        return '<p>Click a fence end to continue it. Press Esc to finish.</p>'
      case 'shed':
        return '<p>Use E at the yellow chain to open both doors. Park the diesel about 9 m from the buffers.</p>'
      case 'switch':
        return (
          pair(
            select(
              'dir',
              'Branches',
              [
                ['1', 'Increasing'],
                ['-1', 'Decreasing'],
              ],
              String(dir),
            ),
            place(),
          ) +
          num('length', 'New siding length (m)', length) +
          '<p>Sides refer to increasing distance. Allow 6 m behind the points and 59 m for the branch. Extend either end in Select.</p>'
        )
      case 'platform':
        return place()
      case 'industry':
        return (
          select(
            'facility',
            'Site',
            options(sites).filter((a) => a[0] !== 'platform'),
            facility,
          ) + place()
        )
      case 'car':
        return (
          select('kind', 'Vehicle', options(vehicles), kind) +
          '<p>Touching buffers couple at the start. Use Tasks to edit loads and destinations.</p>'
        )
      default:
        return ''
    }
  }
  function locationFields(p: { rail: string; x: number }) {
    return pair(select('rail', 'Track', tracks(), p.rail), num('x', 'Centre (m)', p.x))
  }
  function piece() {
    const p = get(allParts(m), part)
    let text = field('id', 'ID', p.id)
    if ('start' in p)
      text +=
        pair(num('start', 'Start (m)', p.start), num('end', 'End (m)', p.end)) +
        num('y', 'Lateral offset (m)', p.y) +
        '<p>Increasing distance ' +
        ['→', '↓', '←', '↑'][heading(p)] +
        '</p>' +
        '<p>' +
        format(p.end - p.start) +
        ' overall</p><h3>Clear sections</h3>' +
        (parkingSections(m, p)
          .map(([a, b]) => '<p>' + digits(a) + ' – ' + format(b) + ' · ' + format(b - a) + ' clear</p>')
          .join('') || '<p>No clear space</p>')
    else if ('at' in p)
      text +=
        pair(select('from', 'From', tracks(), p.from), select('to', 'To', tracks(), p.to)) +
        num('at', 'First toe (m)', p.at) +
        select(
          'dir',
          'Direction',
          [
            ['1', 'Increasing'],
            ['-1', 'Decreasing'],
          ],
          String(p.dir),
        ) +
        '<p>Second toe at ' +
        format(p.at + p.dir * run) +
        '. Both ends use the same control.</p>'
    else if ('from' in p) {
      const curve = geometry(m, p)
      text +=
        pair(select('from', 'From', tracks(), p.from), select('to', 'To', tracks(), p.to)) +
        '<p>' +
        (curve.quarter ? '90° · ' : '') +
        format(curve.length) +
        ' · Radius ' +
        format(curve.radius) +
        '</p><p>Move the connected track ends to change the curve.</p>'
    } else if ('shed' in p && p.shed) {
      text +=
        pair(
          select('rail', 'Track', tracks(), p.rail),
          select(
            'shed',
            'Track end',
            [
              ['1', 'Start'],
              ['-1', 'End'],
            ],
            String(p.shed),
          ),
        ) +
        '<p>Engine shed · Doors at ' +
        format(p.x) +
        '</p>'
    } else if ('side' in p)
      text +=
        select('kind', 'Function', options(sites), p.kind) +
        locationFields(p) +
        select('side', 'Side', sideOptions, String(p.side))
    else if ('rail' in p) text += locationFields(p)
    else
      text +=
        pair(num('x', 'From X', p.x), num('y', 'From Y', p.y)) +
        pair(num('x2', 'To X', p.x2), num('y2', 'To Y', p.y2))
    return text + btn('remove', 'Delete ' + esc(p.id), 'remove')
  }
  const workSites = (c: Unit) => m.sites.filter((s) => accepts[s.kind] === c.kind)
  function vehicleFields(c: Unit, g?: Goal) {
    let h =
      pair(field('unit', 'Vehicle ID', c.id), select('vehicle', 'Type', options(vehicles), c.kind)) +
      locationFields(c)
    const load = [
      ['0', 'Empty'],
      ['1', 'Loaded'],
    ]
    if (c.kind !== 'diesel') h += select('loaded', 'Start load', load, c.loaded ? '1' : '0')
    h += '<hr><h3>Work at industries</h3>'
    if (c.kind !== 'diesel') {
      const avail = workSites(c)
      for (const [i, a] of (g?.work ?? []).entries()) {
        const s = get(m.sites, a.site)
        h +=
          '<div class="op">' +
          select(
            'action:' + i,
            'Operation',
            actions(s).map((v) => [v, v]),
            a.action,
          ) +
          select(
            'site:' + i,
            'At',
            avail.map((o) => [o.id, o.id]),
            a.site,
          ) +
          btn('drop:' + i, '×', 'mini', 'Remove operation') +
          '</div>'
      }
      h += avail.length ? btn('work', '+ Add operation', 'pale') : '<p>Add a compatible industry on the plan.</p>'
    } else h += '<p>The diesel can have a parking position.</p>'
    h +=
      '<h3>Final state</h3>' + select('goalRail', 'Destination', [['', 'Any track'], ...tracks()], g?.rail ?? '')
    if (g?.rail) h += field('goalX', 'Centre (m) · blank for anywhere', g.x ?? '', 'number')
    if (c.kind !== 'diesel')
      h +=
        pair(
          select(
            'goalLoad',
            'End load',
            [['', 'Either'], ...load],
            g?.loaded === undefined ? '' : String(+g.loaded),
          ),
          field('group', 'Coupled group', g?.group ?? ''),
        ) +
        '<p>Use the same group ID to require wagons coupled together in any order. Goal wagons finish detached from the diesel.</p>'
    return (
      h + (g ? btn('resetGoal', 'Clear goal', 'pale') : '') + btn('removeUnit', 'Remove ' + esc(c.id), 'remove')
    )
  }
  function taskControls() {
    const t = task()
    const header = select(
      'index',
      'Active task',
      m.tasks.map((t, i) => [String(i), t.name]),
      String(n),
    )
    if (tab === 'layout') return header
    return (
      header +
      '<div class="controls">' +
      btn('addTask', '+ New') +
      btn('copy', 'Duplicate') +
      (m.tasks.length > 1 ? btn('delTask', 'Delete', 'remove') : '') +
      '</div>' +
      field('taskName', 'Task name', t.name)
    )
  }
  const row = (act: string, title: string, sub: string, colour = '') =>
    '<button class="item" data-act="' +
    act +
    '"><strong>' +
    (colour ? '<i style="background:' + colour + '"></i>' : '') +
    esc(title) +
    '</strong><span>' +
    esc(sub) +
    '</span></button>'
  function form() {
    if (tool !== 'select')
      return (
        '<h2>' + tools[tool][0] + '</h2><p>' + help[tool] + '</p>' + settings() + btn('cancel', 'Done', 'pale')
      )
    if (part || selected)
      return (
        btn('cancel', '‹ ' + (selected ? 'Vehicles' : 'Layout'), 'back') +
        '<h2>' +
        esc(part || selected) +
        '</h2>' +
        (part
          ? piece()
          : vehicleFields(
              get(task().stock, selected),
              task().goals.find((g) => g.car === selected),
            ))
      )
    if (tab === 'tasks')
      return (
        taskControls() +
        '<h3>Initial positions and goals</h3>' +
        task()
          .stock.map((c) => {
            const g = task().goals.find((a) => a.car === c.id)
            return row(
              'unit:' + c.id,
              c.id,
              [c.rail + ' · ' + format(c.x), ...(g?.work.map((o) => o.action + ' ' + o.site) ?? []), g?.rail]
                .filter(Boolean)
                .join(' → '),
              paint[c.kind],
            )
          })
          .join('') +
        btn('tool:car', '+ Place vehicle', 'pale') +
        '<p>Select a vehicle to set its starting load, work and final state. Leave goals empty for free shunting.</p>'
      )
    return (
      taskControls() +
      '<h3>Tracks</h3>' +
      m.tracks.map((t) => row('piece:' + t.id, t.id, format(t.end - t.start))).join('') +
      (!m.tracks.length ? btn('tool:track', '+ Draw track', 'pale') : '') +
      (m.curves?.length
        ? '<h3>Curves</h3>' +
          m.curves
            .map((c) => row('piece:' + c.id, c.id, c.from + ' – ' + c.to + ' · ' + format(geometry(m, c).length)))
            .join('')
        : '') +
      '<h3>Switches</h3>' +
      m.switches.map((p) => row('piece:' + p.id, p.id, p.from + ' → ' + p.to)).join('') +
      (m.gates?.length
        ? '<h3>Gates and sheds</h3>' +
          m.gates
            .map((g) => row('piece:' + g.id, g.id, (g.shed ? 'Shed · ' : '') + g.rail + ' · ' + format(g.x)))
            .join('')
        : '') +
      (m.fences?.length
        ? '<h3>Fences</h3>' +
          m.fences.map((f) => row('piece:' + f.id, f.id, format(Math.hypot(f.x2 - f.x, f.y2 - f.y)))).join('')
        : '') +
      '<h3>Sites</h3>' +
      m.sites.map((s) => row('piece:' + s.id, s.id, sites[s.kind] + ' · ' + s.rail)).join('') +
      '<h3>Roads</h3>' +
      m.roads.map((r) => row('piece:' + r.id, r.id, format(Math.hypot(r.x2 - r.x, r.y2 - r.y)))).join('')
    )
  }
  function saved() {
    try {
      return localStorage.getItem(saveId(m, n)) ?? ''
    } catch {
      return ''
    }
  }
  function draw() {
    by('ghost').replaceChildren()
    by<HTMLInputElement>('yardName').value = m.name
    by('art').innerHTML = diagram(m, task(), part, selected)
    by('hint').textContent = start ? 'Pick the second end. Esc cancels.' : help[tool]
    for (const b of root.querySelectorAll<HTMLButtonElement>('#toolbar button,.tabs button')) {
      b.classList.toggle('active', b.dataset.act === tab || b.dataset.act === 'tool:' + tool)
      if (b.dataset.act === 'undo') b.disabled = !undo.length
      if (b.dataset.act === 'redo') b.disabled = !redo.length
    }
    svg.style.cursor = tool === 'select' ? 'grab' : 'crosshair'
    by('inspector').innerHTML = form()
    const errors = problems(m, task())
    by('launch').innerHTML =
      (errors.length
        ? '<p class="error">' + errors.slice(0, 2).map(esc).join('<br>') + '</p>'
        : '<small>' + esc(task().name) + '</small>') +
      '<button class="gold" data-act="run" ' +
      (errors.length ? 'disabled' : '') +
      '>' +
      (saved() ? 'Resume shift' : task().goals.length ? 'Start shift' : 'Free shunt') +
      '  →</button>'
  }
  function choose(id = '', car = '') {
    resetSelection()
    part = id
    selected = car
    tab = car ? 'tasks' : 'layout'
    by('inspector').scrollTop = 0
  }
  function changeId(old: string, id: string) {
    get(allParts(m), old).id = id
    for (const p of joins(m)) {
      if (p.from === old) p.from = id
      if (p.to === old) p.to = id
    }
    for (const site of [...m.sites, ...(m.gates ?? [])]) if (site.rail === old) site.rail = id
    for (const t of m.tasks) {
      for (const c of t.stock) if (c.rail === old) c.rail = id
      for (const g of t.goals) {
        if (g.rail === old) g.rail = id
        for (const a of g.work) if (a.site === old) a.site = id
      }
    }
    part = id
  }
  function goal(t: Task) {
    let g = t.goals.find((g) => g.car === selected)
    if (!g) {
      g = { car: selected, work: [] }
      t.goals.push(g)
    }
    return g
  }
  root.onchange = (event) => {
    const el = event.target as HTMLInputElement,
      key = el.dataset.field
    if (!key) return
    const val = el.value.trim(),
      v = Number(val),
      t = task()
    if (key === 'index') {
      n = v
      resetSelection()
      persist()
      draw()
      return
    }
    edit(() => {
      if (key === 'name') m.name = val
      else if (key === 'taskName') t.name = val
      else if (tool !== 'select') {
        if (key === 'dir') dir = v as Side
        if (key === 'side') side = v as Side
        if (key === 'length') length = clamp(v, 14, 500)
        if (key === 'kind') kind = val as Vehicle
        if (key === 'facility') facility = val as Facility
      } else if (part) {
        const p = get(allParts(m), part)
        if (key === 'id') changeId(part, val)
        else Object.assign(p, { [key]: ['rail', 'to', 'from', 'kind'].includes(key) ? val : v })
      } else if (selected) {
        const c = get(t.stock, selected)
        if (key === 'unit') {
          for (const g of t.goals) if (g.car === selected) g.car = val
          c.id = selected = val
        } else if (key === 'vehicle') {
          c.kind = val as Vehicle
          c.loaded = false
          t.goals = t.goals.filter((g) => g.car !== selected)
        } else if (key === 'rail') c.rail = val
        else if (key === 'x') c.x = v
        else if (key === 'loaded') c.loaded = !!v
        else {
          const g = goal(t),
            idx = Number(key.split(':')[1])
          if (key === 'goalRail') {
            g.rail = val || undefined
            delete g.x
          }
          if (key === 'goalX') g.x = val ? v : undefined
          if (key === 'group') g.group = val || undefined
          if (key === 'goalLoad') g.loaded = val ? !!v : undefined
          if (key.startsWith('action:')) g.work[idx].action = val as 'load' | 'unload'
          if (key.startsWith('site:')) g.work[idx].site = val
        }
      }
    })
  }

  const file = by<HTMLInputElement>('upload')
  file.onchange = async () => {
    const f = file.files?.[0]
    file.value = ''
    if (!f) return
    try {
      if (f.size > 1000000) throw Error('Choose a JSON file under 1 MB.')
      replace(readLayout(await f.text()))
    } catch (e) {
      message('Could not open file. ' + (e as Error).message)
    }
  }
  function act(command: string) {
    const [cmd, id] = command.split(':'),
      t = task()
    message()
    switch (cmd) {
      case 'home':
        location.search = ''
        return
      case 'help':
        editorHelp()
        return
      case 'new':
        replace(blank())
        tool = 'track'
        draw()
        return
      case 'bend':
        replace(readLayout(JSON.stringify(bendExample)))
        return
      case 'example':
        replace(starter())
        return
      case 'import':
        file.click()
        return
      case 'export': {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([output(m)], { type: 'application/json' }))
        a.download = m.name.replace(/[^\p{L}\d-]+/gu, '-') + '.json'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 3000)
        return
      }
      case 'in':
      case 'out':
        scale = clamp(scale * (cmd === 'in' ? 1.25 : 0.8), 0.3, 10)
        view()
        return
      case 'fit':
        fit()
        return
      case 'undo':
      case 'redo': {
        const a = cmd === 'undo' ? undo : redo,
          b = cmd === 'undo' ? redo : undo
        if (a.length) {
          b.push(snapshot())
          load(a.pop()!)
        }
        return
      }
      case 'tool':
        resetSelection()
        tool = id as Tool
        if (tool === 'car' && !t.stock.some((u) => u.kind === 'diesel')) kind = 'diesel'
        tab = tool === 'car' ? 'tasks' : 'layout'
        break
      case 'cancel':
        resetSelection()
        break
      case 'layout':
      case 'tasks':
        tab = cmd
        resetSelection()
        break
      case 'unit':
        choose('', id)
        break
      case 'piece':
        choose(id)
        break
      case 'remove':
        edit(() => {
          if (
            m.tracks.some((r) => r.id === part) &&
            (joins(m).some((q) => q.from === part || q.to === part) ||
              m.gates?.some((s) => s.rail === part) ||
              m.sites.some((s) => s.rail === part) ||
              m.tasks.some((t) => t.stock.some((u) => u.rail === part) || t.goals.some((g) => g.rail === part)))
          )
            throw Error('Move or delete connections, gates, sites and vehicle references to ' + part + ' first.')
          if (m.tasks.some((t) => t.goals.some((g) => g.work.some((op) => op.site === part))))
            throw Error('Remove the operations at ' + part + ' from Tasks first.')
          for (const list of [
            m.tracks,
            m.sites,
            m.switches,
            m.roads,
            m.gates ?? [],
            m.curves ?? [],
            m.fences ?? [],
          ]) {
            const i = list.findIndex((p) => p.id === part)
            if (i >= 0) list.splice(i, 1)
          }
          resetSelection()
        })
        return
      case 'removeUnit':
        edit(() => {
          t.stock = t.stock.filter((c) => c.id !== selected)
          t.goals = t.goals.filter((g) => g.car !== selected)
          resetSelection()
        })
        return
      case 'resetGoal':
        edit(() => {
          t.goals = t.goals.filter((g) => g.car !== selected)
        })
        return
      case 'drop':
        edit(() => {
          goal(t).work.splice(+id, 1)
        })
        return
      case 'work':
        edit(() => {
          const c = get(t.stock, selected),
            g = goal(t),
            s = workSites(c)[0]
          const full = g.work.length ? g.work.at(-1)!.action === 'load' : c.loaded
          g.work.push({ site: s.id, action: full && s.kind !== 'grain' ? 'unload' : 'load' })
        })
        return
      case 'copy':
      case 'addTask':
        edit(() => {
          const next = cmd === 'copy' ? structuredClone(t) : blank().tasks[0]
          next.name = cmd === 'copy' ? t.name.slice(0, 54) + ' copy' : 'Task ' + (m.tasks.length + 1)
          n = m.tasks.push(next) - 1
        })
        return
      case 'delTask':
        edit(() => {
          m.tasks.splice(n, 1)
          n = Math.max(0, n - 1)
        })
        return
      case 'run': {
        if (problems(m, t).length) return
        const save = saved()
        persist()
        try {
          const stop = play(m, n, save, () => {
            root.hidden = false
            draw()
          })
          if (stop) root.hidden = true
        } catch (err) {
          message('Could not start shift. ' + (err as Error).message)
        }
        return
      }
    }
    by('inspector').scrollTop = 0
    draw()
  }
  root.onclick = (e) => {
    const action = (e.target as Element).closest<HTMLElement>('[data-act]')?.dataset.act
    if (action) act(action)
  }
  window.addEventListener('keydown', (e) => {
    if (
      root.hidden ||
      document.querySelector('dialog[open]') ||
      /INPUT|SELECT/.test((e.target as Element)?.tagName)
    )
      return
    if (e.code === 'KeyH' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) act('help')
    if (e.code === 'Escape') act('cancel')
    if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ') {
      e.preventDefault()
      act(e.shiftKey ? 'redo' : 'undo')
    }
    if (e.code === 'Delete') {
      if (part) act('remove')
      if (selected) act('removeUnit')
    }
  })
  const point = (ev: MouseEvent) => {
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
    return { x: p.x, y: p.y }
  }
  const trackEnd = (pos: Point) => {
    const candidates = m.tracks.flatMap((rail) =>
      ([1, -1] as const).map((dir) => ({ rail, dir, ...plan(rail, dir === 1 ? rail.end : rail.start) })),
    )
    const dist = (q: Point) => Math.hypot(q.x - pos.x, q.y - pos.y)
    return candidates.filter((q) => dist(q) <= 7).sort((a, b) => dist(a) - dist(b))[0]
  }
  function curvePreview(a: Point, b: Point) {
    const from = trackEnd(a)!
    const dir = from.dir
    const to = trackEnd(b)
    const d = designCurve(m, from.rail, dir, b, length, tool === 'turn')
    const shape = d.shape
    const error = to && to.dir !== -dir ? 'Choose the opposite end of the other track.' : d.error
    const path = Array.from({ length: 61 }, (_, i) => {
      const p = shape.at((i * shape.length) / 60)
      return (i ? 'L' : 'M') + p.z + ' ' + -p.x
    }).join('')
    const html = error
      ? `<path d="${pathLine(a, b)}" stroke="#b53f23" stroke-width="1.25" stroke-dasharray="2 1"/>`
      : way(path, true) + (d.existing ? '' : way(pathLine(plan(d.to, d.to.start), plan(d.to, d.to.end)), true))
    return { from, shape, error, html }
  }
  const snap = (pos: Point, moving?: Unit): { x: number; y: number; rail?: Rail } => {
    let x = Math.round(pos.x),
      y = spacing * Math.round(pos.y / spacing)
    if (tool === 'fence') {
      const anchors = [
        ...fencePosts(m),
        ...(m.fences ?? []).flatMap((f) => [
          { x: f.x, y: f.y },
          { x: f.x2, y: f.y2 },
        ]),
      ]
      const d = (p: Point) => Math.hypot(pos.x - p.x, pos.y - p.y)
      const anchor = anchors.sort((a, b) => d(a) - d(b))[0]
      if (anchor && d(anchor) < 2.75) return anchor
      y = Math.round(pos.y)
      for (const gate of m.gates ?? [])
        if (!gate.shed) {
          const [u, v] = postsFor(m, gate)
          if (u.x === v.x && Math.abs(u.x - x) <= 2) x = u.x
          if (u.y === v.y && Math.abs(u.y - y) <= 2) y = u.y
        }
      if (start) {
        if (Math.abs(x - start.x) < 2.5) x = start.x
        if (Math.abs(y - start.y) < 2.5) y = start.y
      }
      return { x, y }
    }
    if (tool === 'curve' || tool === 'turn') {
      const end = trackEnd(pos)
      if (end) return end
      if (!start || tool === 'turn') return { x, y: Math.round(pos.y) }
      const r = trackEnd(start)!.rail,
        a = local(r, pos)
      return plan(r, Math.round(a.x), r.y + spacing * Math.round((a.y - r.y) / spacing))
    }
    if (tool === 'track') {
      if (!start) return trackEnd(pos) ?? { x, y }
      const existing = trackEnd(start)
      if (existing) {
        const r = existing.rail
        return plan(r, Math.round(local(r, pos).x))
      }
      return Math.abs(pos.y - start.y) > Math.abs(pos.x - start.x)
        ? { x: start.x, y: Math.round(pos.y) }
        : { x, y: start.y }
    }
    if (tool === 'road') {
      y = Math.round(pos.y / 3) * 3
      for (const r of m.roads)
        if (r.x === r.x2 && Math.abs(x - r.x) < 3) x = r.x
        else if (r.y === r.y2 && Math.abs(y - r.y) < 3) y = r.y
    }
    if (start) {
      if (tool === 'road' && Math.abs(start.y - y) > Math.abs(start.x - x)) x = start.x
      else y = start.y
    }
    if (tool === 'road') return { x, y }
    const matches = m.tracks
      .map((rail) => ({ rail, p: local(rail, pos) }))
      .filter(({ rail, p }) => p.x >= rail.start - 2 && p.x <= rail.end + 2 && Math.abs(p.y - rail.y) <= 7)
    const bestMatch = matches.sort((a, b) => Math.abs(a.p.y - a.rail.y) - Math.abs(b.p.y - b.rail.y))[0]
    const rail = bestMatch?.rail
    if (rail) {
      x = Math.round(bestMatch.p.x)
      y = rail.y
      if (tool === 'car' || moving) {
        const half = moving ? size(moving) / 2 : kind === 'diesel' ? 5.8 : 6.2
        let best = Infinity
        for (const u of task().stock.filter((c) => c !== moving && c.rail === rail.id))
          for (const sign of [1, -1]) {
            const at = u.x + sign * (half + size(u) / 2),
              dist = Math.abs(at - bestMatch.p.x)
            if (dist < best && dist <= 5.5) {
              x = digits(at)
              best = dist
            }
          }
      }
    }
    return { x, y, rail }
  }
  function place(p: Point, hit?: string, unit?: string) {
    const { x, y, rail } = snap(p)
    if (tool === 'select') {
      if (unit) choose('', unit)
      else if (hit) choose(hit)
      else if (rail) choose(rail.id)
      else resetSelection()
      draw()
      return
    }
    if (tool === 'curve' || tool === 'turn') {
      if (!start) {
        const end = trackEnd(p)
        if (!end) {
          message('Start at a free track end.')
          return
        }
        start = { x: end.x, y: end.y }
        draw()
        return
      }
      const { from, error } = curvePreview(start, { x, y })
      if (error) {
        message(error)
        return
      }
      const quarter = tool === 'turn'
      edit(() => choose(connectCurve(m, from.rail, from.dir, { x, y }, length, quarter)))
      fit()
      return
    }
    if (tool === 'fence') {
      if (!start) {
        start = { x, y }
        draw()
        return
      }
      const first = start
      if (x === first.x && y === first.y) {
        start = undefined
        draw()
        return
      }
      edit(() => {
        addFence(m, first, { x, y })
        start = { x, y }
      })
      return
    }
    if (tool === 'road' || tool === 'track') {
      if (!start) {
        start = { x, y }
        draw()
        preview(p)
        return
      }
      const a = start
      if (Math.abs(x - a.x) + Math.abs(y - a.y) < (tool === 'road' ? 4 : 14)) {
        message('Move the second end farther away.')
        return
      }
      edit(() => {
        if (tool === 'road') m.roads.push({ id: nextName(allParts(m), 'R'), x: a.x, y: a.y, x2: x, y2: y })
        else {
          const origin = trackEnd(a)
          const h = origin ? heading(origin.rail) : a.x === x ? (y > a.y ? 1 : 3) : x > a.x ? 0 : 2
          const p = rotate(-h, a.x, a.y),
            q = rotate(-h, x, y)
          const lo = Math.min(p.x, q.x),
            hi = Math.max(p.x, q.x)
          const r = m.tracks.find((t) => heading(t) === h && t.y === p.y && (t.start === hi || t.end === lo))
          if (r) {
            r.start = Math.min(lo, r.start)
            r.end = Math.max(hi, r.end)
          } else
            m.tracks.push({ id: nextName(allParts(m), 'T'), heading: h || undefined, start: lo, end: hi, y: p.y })
        }
        start = undefined
      })
      return
    }
    if (!rail) {
      message('Click near the centre of a straight track.')
      return
    }
    edit(() => {
      if (tool === 'switch') {
        const id = siding(m, rail, x, dir, side, length)
        choose(id)
      } else if (tool === 'shed') {
        const id = nextName(allParts(m), 'SH')
        const d = nearEnd(rail, x)
        ;(m.gates ??= []).push({ id, rail: rail.id, x: shedAt(rail, d), shed: d })
        choose(id)
      } else if (tool === 'gate') {
        const id = nextName(allParts(m), 'K')
        m.gates ??= []
        m.gates.push({ id, rail: rail.id, x })
        choose(id)
      } else if (tool === 'car') {
        const id = nextName(task().stock, { diesel: 'D', box: 'B', tank: 'T', flat: 'G', hopper: 'H' }[kind])
        task().stock.push({ id, rail: rail.id, x, kind, loaded: false })
        if (kind === 'diesel') kind = 'hopper'
      } else {
        const k = tool === 'platform' ? 'platform' : facility
        const id = nextName(allParts(m), { grain: 'M', platform: 'S', warehouse: 'W', oil: 'L', timber: 'F' }[k])
        m.sites.push({ id, kind: k, rail: rail.id, x, side })
        choose(id)
      }
    })
  }
  function preview(p: Point) {
    const { x, y, rail } = snap(p)
    by('coords').textContent =
      (rail && tool !== 'road' ? rail.id + ' · ' : '') +
      format(x) +
      ' / ' +
      format(y) +
      (start ? ' · ' + format(Math.hypot(x - start.x, y - start.y)) : '')
    let h = ''
    if (tool === 'curve' || tool === 'turn' || tool === 'fence') {
      if (tool !== 'fence' && start) {
        const { html, shape, error } = curvePreview(start, { x, y })
        h = html
        by('coords').textContent = error || format(shape.length) + ' · Radius ' + format(shape.radius)
      }
      if (tool === 'fence' && start) h = fenceLine(start, { x, y })
      const anchors =
        tool !== 'fence' ? m.tracks.flatMap((r) => [r.start, r.end].map((x) => plan(r, x))) : fencePosts(m)
      h += anchors
        .map((a) => `<circle cx="${a.x}" cy="${a.y}" r="1.8" stroke="#15554e" fill="#ffda62" stroke-width=".58"/>`)
        .join('')
      h += `<circle cx="${x}" cy="${y}" r="1.6" fill="#ce4328"/>`
    } else if (tool === 'track' || tool === 'road')
      h = start
        ? tool === 'track'
          ? way(pathLine(start, { x, y }), true)
          : '<path d="' + pathLine(start, { x, y }) + '" stroke="#39585c" stroke-width="7"/>'
        : '<circle cx="' + x + '" cy="' + y + '" r="2" fill="#ce4328"/>'
    else if (rail && tool !== 'select') {
      if (tool === 'switch') {
        const xx = x + dir * run,
          yy = y + side * spacing
        h = way(curve(x, y, dir * run, side * spacing), true)
        if (!m.tracks.some((t) => heading(t) === heading(rail) && t.y === yy && xx >= t.start && xx <= t.end))
          h += way('M' + xx + ' ' + yy + 'h' + dir * length, true)
      } else if (tool === 'shed') {
        const d = nearEnd(rail, x)
        h = shedPlan(shedAt(rail, d) - d * shedFront, rail.y, d)
      } else if (tool === 'gate') {
        h = '<path stroke="#11745d" stroke-width="1.7" d="M' + x + ' ' + (y - 4) + 'v8"/>'
      } else {
        const w = tool === 'car' ? 12 : tool === 'platform' ? 34 : 20,
          deep = tool === 'car' ? 4 : tool === 'platform' ? 6 : 13
        const yy = tool === 'car' ? y : y + side * (3 + deep / 2)
        h =
          '<rect x="' +
          (x - w / 2) +
          '" y="' +
          (yy - deep / 2) +
          '" width="' +
          w +
          '" height="' +
          deep +
          '" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'
      }
    }
    by('ghost').innerHTML =
      rail && heading(rail) && tool !== 'track' && tool !== 'curve' && tool !== 'turn'
        ? `<g transform="rotate(${90 * heading(rail)})">${h}</g>`
        : h
  }
  type Move = { piece: Unit | Layout['sites'][number] | Gate; dx: number; dy: number }
  let down:
    | { x: number; y: number; cx: number; cy: number; drag: boolean; hit?: string; unit?: string; move?: Move }
    | undefined
  const drop = (ev: PointerEvent, mv: Move, commit = false) => {
    const p = point(ev),
      c = mv.piece,
      isCar = 'loaded' in c
    const { rail, x } = snap({ x: p.x - mv.dx, y: p.y - mv.dy }, isCar ? c : undefined)
    const ghost = by('ghost')
    ghost.replaceChildren()
    if (!rail) {
      by('coords').textContent = 'Drop on a straight track'
      if (commit) message('Move cancelled. Drop on a straight track.')
      return
    }
    if (commit) {
      edit(() => {
        if ('shed' in c && c.shed) {
          c.shed = nearEnd(rail, x)
          c.x = shedAt(rail, c.shed)
        } else c.x = x
        c.rail = rail.id
        if (isCar) choose('', c.id)
        else choose(c.id)
      })
    } else {
      if ('shed' in c && c.shed) {
        const d = nearEnd(rail, x)
        ghost.innerHTML = `<g transform="rotate(${90 * heading(rail)})">${shedPlan(shedAt(rail, d) - d * shedFront, rail.y, d)}</g>`
        return
      }
      const w = isCar ? size(c) : !('side' in c) ? 1.7 : c.kind === 'platform' ? 34 : 20,
        deep = isCar ? 4 : !('side' in c) ? 8 : c.kind === 'platform' ? 6 : 13
      const y = rail.y + ('side' in c ? c.side * (3 + deep / 2) : 0)
      by('coords').textContent = c.id + ' → ' + rail.id + ' · ' + format(x)
      ghost.innerHTML =
        `<g transform="rotate(${90 * heading(rail)})">` +
        '<rect x="' +
        (x - w / 2) +
        '" y="' +
        (y - deep / 2) +
        '" width="' +
        w +
        '" height="' +
        deep +
        '" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/></g>'
    }
  }
  svg.onpointerdown = (e) => {
    const el = e.target as Element,
      p = point(e)
    const hit = el.closest<SVGElement>('[data-piece]')?.dataset.piece,
      unit = el.closest<SVGElement>('[data-unit]')?.dataset.unit
    const piece =
      tool === 'select'
        ? unit
          ? task().stock.find((c) => c.id === unit)
          : (m.sites.find((c) => c.id === hit) ?? m.gates?.find((c) => c.id === hit))
        : undefined
    const at = piece && plan(get(m.tracks, piece.rail), piece.x)
    const move = piece && at ? { piece, dx: p.x - at.x, dy: p.y - at.y } : undefined
    down = { x: e.clientX, y: e.clientY, cx: focus.x, cy: focus.y, drag: false, hit, unit, move }
    svg.setPointerCapture(e.pointerId)
  }
  svg.onpointermove = (e) => {
    if (down) {
      const dx = e.clientX - down.x,
        dy = e.clientY - down.y
      if (Math.hypot(dx, dy) > 4) down.drag = true
      if (down.drag) {
        if (down.move) {
          drop(e, down.move)
          return
        }
        const k = svg.viewBox.baseVal.width / svg.clientWidth
        focus.x = down.cx - dx * k
        focus.y = down.cy - dy * k
        view()
      }
    } else preview(point(e))
  }
  svg.onpointerup = (e) => {
    if (down && !down.drag) {
      message()
      place(point(e), down.hit, down.unit)
    } else if (down?.move) drop(e, down.move, true)
    down = undefined
  }
  svg.onpointercancel = () => {
    down = undefined
    by('ghost').replaceChildren()
  }
  svg.onpointerleave = () => by('ghost').replaceChildren()
  svg.onwheel = (ev) => {
    ev.preventDefault()
    const before = point(ev)
    scale = clamp(scale * Math.exp(-ev.deltaY * 0.002), 0.3, 10)
    view()
    const after = point(ev)
    focus.x += before.x - after.x
    focus.y += before.y - after.y
    view()
  }
  draw()
  fit()
}
