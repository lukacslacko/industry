import { isCrossing, shapes, routes, terminal, type Routes, type Shape, type Block } from './blocks'
import { compactTurnout, connectionType } from './ladder'
import {
  ends,
  boundary,
  heading,
  incline,
  junctions,
  plan,
  rotate,
  joins,
  get,
  type Layout,
  type Switch,
  type Diagonal,
  type Rail,
  type Side,
} from './layout'
import { esc } from './drawing'
import { btn, pair, select, format } from './ui'

const notes: Record<Shape, string> = {
  turnout: 'Click where the branch leaves the straight. On a crossover, click the end that stays straight.',
  crossover: 'Connect two parallel tracks. Click the first set of points.',
  ladder: 'Start a diagonal. Add more rows after placing it.',
  diamond: 'Two routes cross. Click the centre of the crossing.',
  single: 'One curved route at a crossing. Click the centre.',
  double: 'Two curved routes at a crossing. Click the centre.',
}
const symbols: Record<Shape, string[]> = {
  turnout: ['M4 23H78', 'M19 23C41 23 43 6 67 6H78'],
  crossover: ['M4 23H78M4 6H78', 'M18 23C41 23 43 6 65 6'],
  ladder: ['M4 26H78M40 15H78M66 4H78', 'M12 26Q22 26 29 22L57 7Q63 4 71 4M39 17Q44 15 50 15'],
  diamond: ['M4 15H78M10 28L72 2', ''],
  single: ['M4 15H78M10 28L72 2', 'M12 15Q37 15 53 10L72 2'],
  double: ['M4 15H78M10 28L72 2', 'M12 15Q37 15 53 10L72 2M70 15Q45 15 29 20L10 28'],
}
const arrows = ['↗', '↘', '↙', '↖']
export const directions = [
  [1, -1],
  [1, 1],
  [-1, 1],
  [-1, -1],
] as const
const sideName = ['upper right', 'lower right', 'lower left', 'upper left']
const arrow = (t: Rail, dir: number) => ['→', '↓', '←', '↑'][(heading(t) + (dir > 0 ? 0 : 2)) % 4]

function card(act: string, shape: Shape, selected: boolean, label: string, dx = 1, dy = -1, tip = notes[shape]) {
  const [lines, branch] = symbols[shape]
  return `<button data-act="${act}" aria-pressed="${selected}" title="${esc(tip)}"><svg viewBox="0 0 82 30" aria-hidden="true"><g transform="translate(${dx > 0 ? 0 : 82} ${dy < 0 ? 0 : 30}) scale(${dx} ${-dy})"><path d="${lines}"/>${branch ? `<path class="branch" d="${branch}"/>` : ''}</g></svg>${label}</button>`
}
export function palette(b: Block) {
  const { shape, dx, dy } = b
  return (
    '<div class="switchCards">' +
    (Object.keys(shapes) as Shape[]).map((k) => card('shape:' + k, k, k === shape, shapes[k], dx, dy)).join('') +
    '</div><p>' +
    notes[shape] +
    '</p>' +
    '<h3>Direction · R to rotate</h3><div class="switchAim">' +
    directions
      .map(
        ([x, y], i) =>
          `<button data-act="aim:${i}" aria-pressed="${dx === x && dy === y}" aria-label="Branch to ${sideName[i]}">${arrows[i]}</button>`,
      )
      .join('') +
    '</div>' +
    pair(
      select(
        'vertical',
        'On empty ground',
        [
          ['0', 'Horizontal'],
          ['1', 'Vertical'],
        ],
        String(+b.vertical),
      ),
      isCrossing(shape) || shape === 'ladder'
        ? ''
        : select(
            'gap',
            'Track spacing',
            [
              ['9', '9 m'],
              ['18', '18 m'],
            ],
            String(b.gap),
          ),
    ) +
    '<p>Existing rails set the axis. Click a switch to replace it. Drag a gold + to draw track.</p>'
  )
}

function shift(id: string, t: Rail) {
  return (
    '<div class="controls">' +
    ([-1, 1] as const)
      .map((i) =>
        btn('shiftBlock:' + id + ':' + i, arrow(t, i) + ' 3 m', 'pale', 'Move switch ' + arrow(t, i) + ' 3 m'),
      )
      .join('') +
    '</div>'
  )
}

export function throughRow(m: Layout, p: Switch, t: Rail) {
  const end = ends(m, p).find((e) => e.rail === t)!
  if (!end.stub) return ''
  return (
    '<div class="switchEnd">' +
    (t.start === t.end ? btn('extendTip:' + t.id, 'Draw track ' + arrow(t, -end.dir), 'gold') : '') +
    btn('through:' + p.id + ':' + t.id, 'Add through track ' + arrow(t, end.dir), 'pale') +
    '</div>'
  )
}

function replacements(id: string, current: Shape, turnoutChoices = '') {
  return (
    '<details class="switchMore"><summary>Replace switch</summary>' +
    (turnoutChoices
      ? '<p>For a turnout, choose which rail ends at the switch. Any long section beyond it stays separate. Add through track reconnects it.</p>'
      : '') +
    '<div class="switchCards">' +
    (Object.keys(shapes) as Shape[])
      .filter((k) => k !== current)
      .map((k) =>
        k === 'turnout' && turnoutChoices
          ? turnoutChoices
          : card('replaceBlock:' + id + ':' + k, k, false, shapes[k]),
      )
      .join('') +
    '</div></details>'
  )
}

export function turnoutPanel(m: Layout, p: Switch, properties: string) {
  const ab = ends(m, p)
  const type = ab.every((e) => !e.stub) ? 'Crossover' : connectionType(m, p)
  const a = get(m.tracks, p.from)
  const choices =
    type === 'Crossover'
      ? ab
          .map(({ rail, dir }, i) => {
            const straight = ab[1 - i].rail
            const v = rotate(heading(rail), -dir, Math.sign(rail.y - straight.y))
            return card(
              'endBranch:' + p.id + ':' + rail.id,
              'turnout',
              false,
              'Turnout · ' + esc(rail.id) + ' ends',
              v.x,
              v.y,
              'Keep ' + straight.id + ' straight and end ' + rail.id + ' at ' + p.id,
            )
          })
          .join('')
      : ''
  return (
    '<h3>' +
    type +
    ' · ' +
    esc(p.from) +
    ' / ' +
    esc(p.to) +
    '</h3>' +
    '<p>Drag to move. A connected switch follows its track. Drag a gold + to extend a rail.</p>' +
    shift(p.id, a) +
    ab.map((e) => throughRow(m, p, e.rail)).join('') +
    btn('remove', 'Remove switch', 'remove') +
    '<p>Drawn rails and their equipment stay in place.</p>' +
    '<div class="controls">' +
    btn('flipBlock:' + p.id, type === 'Crossover' ? 'Reverse crossover' : 'Reverse branch', 'pale') +
    btn('replaceBlock:' + p.id + ':ladder', 'Convert to ladder', 'pale') +
    '</div>' +
    replacements(p.id, type === 'Crossover' ? 'crossover' : 'turnout', choices) +
    '<details class="switchMore"><summary>Position and wiring</summary>' +
    properties +
    '</details>'
  )
}

export function diagonalPanel(m: Layout, d: Diagonal, focus: string, properties: string, focusRow = '') {
  const rows = junctions(m)
    .filter((j) => j.d === d)
    .sort((a, b) => a.s - b.s)
  const selected =
    rows.find((j) => j.h.id === focusRow) ??
    rows.find((j) => j.arms.some((p) => p.id === focus)) ??
    rows.find((j) => j.through)
  const main = selected?.through ? ['Diamond', 'Single slip', 'Double slip'][selected.arms.length] : 'Ladder'
  const editRows = [...rows].sort((a, b) => Number(b === selected) - Number(a === selected))
  return (
    '<h3>' +
    main +
    ' · ' +
    esc(d.id) +
    '</h3>' +
    shift(d.id, d) +
    btn(
      'remove',
      rows.length > 2 ? 'Remove ' + esc(d.id) + ' · all ' + rows.length + ' rows' : 'Remove whole switch',
      'remove',
    ) +
    (rows.length <= 3
      ? replacements(
          focus,
          selected?.through ? (['diamond', 'single', 'double'] as const)[selected.arms.length] : 'ladder',
        )
      : '') +
    editRows
      .map((j) => {
        const t = j.h,
          label = esc(t.id) + ' · ' + format(j.x)
        const command = 'routes:' + d.id + ':' + t.id + ':'
        if (!j.through) {
          const shape = j.arms.length ? connectionType(m, j.arms[0]) : 'Open end'
          const end = terminal(j)
          return (
            '<div class="switchRow"><b>' +
            label +
            '</b><span>' +
            shape +
            '</span></div>' +
            (j.arms[0] ? throughRow(m, j.arms[0], t) : '') +
            '<div class="controls">' +
            btn(
              command + 'double',
              'Double slip here',
              'pale',
              'Continue both tracks and add a double slip on ' + t.id,
            ) +
            (end && rows.length > 2
              ? btn('trim:' + d.id + ':' + end, 'Remove row', 'pale', 'Remove the end connection at ' + t.id)
              : !end
                ? btn(
                    command + 'diamond',
                    'Keep as diamond',
                    'pale',
                    'Continue ' + t.id + ' straight and remove its slip',
                  )
                : '') +
            '</div>'
          )
        }
        const route = routes(j)
        return (
          '<div class="switchRow"><b>' +
          label +
          '</b>' +
          (j.arms.length
            ? btn(command + 'diamond', 'Remove slip', 'pale', 'Keep the diamond crossing on ' + t.id)
            : '<span>Diamond</span>') +
          '</div><div class="switchCards">' +
          (['diamond', 'plus', 'minus', 'double'] as Routes[])
            .map((mode) => {
              const dir = mode === 'minus' ? -1 : 1
              const title =
                mode === 'diamond' ? 'Diamond' : mode === 'double' ? 'Double slip' : 'Single ' + arrow(t, dir)
              return card(
                command + mode,
                mode === 'diamond' || mode === 'double' ? mode : 'single',
                route === mode,
                title,
                dir,
                dir * j.side,
              )
            })
            .join('') +
          '</div>'
        )
      })
      .join('') +
    '<h3>Extend diagonal</h3>' +
    ([-1, 1] as const)
      .map((dir) => {
        const aimed = rotate(heading(d), dir, dir * Math.sign(d.slope))
        const icon = arrows[directions.findIndex(([x, y]) => x === aimed.x && y === aimed.y)]
        const target = d.id + ':' + dir
        return (
          '<div class="controls">' +
          btn('grow:' + target, icon + ' Branch', 'pale') +
          btn('grow:' + target + ':through', icon + ' Through', 'pale') +
          '</div>'
        )
      })
      .join('') +
    (compactTurnout(m, d) ? btn('combineTurnout:' + d.id, 'Convert to turnout', 'pale') : '') +
    '<details class="switchMore"><summary>IDs and wiring</summary>' +
    properties +
    [d, ...m.switches.filter((p) => p.to === d.id)]
      .filter((p) => p.id !== focus)
      .map((p) => btn('piece:' + p.id, esc(p.id), 'pale'))
      .join('') +
    '</details>'
  )
}

export function trackLinks(m: Layout, t: Rail) {
  const ids = new Map<string, string>()
  for (const p of m.switches)
    if (p.from === t.id || p.to === t.id) {
      const d = incline(m, p)
      ids.set(d?.id ?? p.id, d ? 'Ladder' : p.from === t.id ? p.to : p.from)
    }
  for (const j of junctions(m))
    if (j.h === t) ids.set(j.d.id, j.through ? ['Diamond', 'Single slip', 'Double slip'][j.arms.length] : 'Ladder')
  return ids.size
    ? '<h3>Connected switches</h3>' +
        [...ids]
          .map(([id, label]) =>
            btn(
              'piece:' + id,
              '<strong>' + esc(id) + '</strong><span>' + esc(label) + ' · Edit →</span>',
              'item',
              'Edit ' + id,
            ),
          )
          .join('')
    : ''
}
export function tipDirection(m: Layout, t: Rail): Side | undefined {
  const blocked = joins(m)
    .filter((j) => j.from === t.id || j.to === t.id)
    .flatMap((j) => ends(m, j))
    .filter((e) => e.rail === t && e.stub)
  return ([-1, 1] as const).find((dir) => !blocked.some((e) => e.dir === dir))
}
export function tipHandles(m: Layout, id: string, metres: number) {
  const branch = m.switches.find((p) => p.id === id)
  const d = branch ? incline(m, branch) : m.diagonals?.find((d) => d.id === id)
  const rows = d
    ? junctions(m)
        .filter((j) => j.d === d)
        .map((j) => j.h)
    : branch
      ? ends(m, branch).map((e) => e.rail)
      : m.tracks.filter((t) => t.id === id)
  if (!rows.length) return ''
  const scale = Math.max(1.65, Math.min(3.2, metres * 10))
  const attached = joins(m)
    .filter((p) => rows.some((t) => t.id === p.from || t.id === p.to))
    .flatMap((p) => ends(m, p))
  let html = ''
  for (const t of rows)
    for (const dir of [-1, 1] as const) {
      if (
        attached.some((e) => e.rail === t && e.stub && e.dir === dir) ||
        m.signals?.some((s) => s.rail === t.id && s.end === dir) ||
        m.gates?.some((g) => g.rail === t.id && g.shed === -dir)
      )
        continue
      const p = plan(t, boundary(t, dir))
      html += `<g data-tip="${t.id}" data-end="${dir}" transform="translate(${p.x} ${p.y}) scale(${scale})" style="cursor:crosshair"><title>Extend ${t.id} ${arrow(t, dir)}</title><circle r="1" fill="#ffda62" stroke="#173537" stroke-width=".16"/><path d="M-.5 0H.5M0 -.5V.5" stroke="#173537" stroke-width=".2" stroke-linecap="round"/></g>`
    }
  return html
}
