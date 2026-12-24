import { trackSections } from './trackWires'
import { freeTip, sectionSide } from './trackEnds'
import { rowsOn, rowLabel, nextRow } from './diagonal'
import { shapes, routes, terminal, type Routes, type Shape } from './blocks'
import { compactTurnout, connectionType, leverSite } from './ladder'
import {
  ends,
  boundary,
  diagonalSections,
  heading,
  incline,
  junctions,
  plan,
  rotate,
  joins,
  minCentres,
  maxCentres,
  trackGrid,
  get,
  type Layout,
  type Switch,
  type Diagonal,
  type Rail,
  type Point,
  type Side,
} from './layout'
import { esc } from './drawing'
import { btn, format, option, select } from './ui'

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
const directions = [
  [1, -1],
  [1, 1],
  [-1, 1],
  [-1, -1],
] as const
const arrow = (t: Rail, dir: number) => ['→', '↓', '←', '↑'][(heading(t) + (dir > 0 ? 0 : 2)) % 4]

function card(act: string, shape: Shape, selected: boolean, label: string, dx = 1, dy = -1, tip = notes[shape]) {
  const [lines, branch] = symbols[shape]
  return `<button data-act="${act}" aria-pressed="${selected}" title="${esc(tip)}"><svg viewBox="0 0 82 30" aria-hidden="true"><g transform="translate(${dx > 0 ? 0 : 82} ${dy < 0 ? 0 : 30}) scale(${dx} ${-dy})"><path d="${lines}"/>${branch ? `<path class="branch" d="${branch}"/>` : ''}</g></svg>${label}</button>`
}
export function spacingField(centres: number) {
  return (
    '<div class="rowSpacing"><label for="trackCentres">Track centres (m)</label>' +
    btn('closer', '−', 'pale', 'Decrease by 3 m', centres === minCentres) +
    '<input id="trackCentres" type="number" data-field="centres" min="' +
    minCentres +
    '" max="' +
    maxCentres +
    '" step="' +
    trackGrid +
    '" value="' +
    centres +
    '">' +
    btn('wider', '+', 'pale', 'Increase by 3 m', centres === maxCentres) +
    '</div>'
  )
}

export function diagonalGuide(m: Layout, id: string, centres = minCentres) {
  const d = m.diagonals?.find((d) => d.automatic && d.id === id)
  return (
    (d ? extendControls(m, d, centres) : '') +
    '<div class="junctionGuide">' +
    [
      ['2', 'Curve', 'M2 23H27L76 4'],
      ['3', 'Switch', 'M2 23H76 M27 23L76 4'],
      ['4', 'Double slip', 'M2 15H76 M2 27L76 3'],
    ]
      .map(
        ([n, label, path]) =>
          '<div><svg aria-hidden="true" viewBox="0 0 80 30"><path d="' +
          path +
          '"/></svg><span>' +
          n +
          ' ends</span><strong>' +
          label +
          '</strong></div>',
      )
      .join('') +
    '</div><p>Extend from either end to continue a ladder. Cross a straight for a double slip with one lever.</p><div id="switchPreview"></div>'
  )
}

function extendControls(m: Layout, d: Diagonal, centres: number, rows = rowsOn(m, d)) {
  const extend = (dir: Side) => {
    const row = dir === 1 ? rows.at(-1)! : rows[0]
    const v = rotate(heading(d), dir, dir * Math.sign(d.slope))
    const icon = arrows[directions.findIndex(([x, y]) => x === v.x && y === v.y)]
    return btn('addRun:' + d.id + ':' + dir, icon + ' From ' + esc(row.h.id), 'pale')
  }
  return (
    '<h3>Extend ' +
    esc(d.id) +
    ' by one row</h3>' +
    spacingField(centres) +
    '<div class="controls">' +
    extend(-1) +
    extend(1) +
    '</div>'
  )
}

function sectionMenu(field: string, label: string, value: string, options: string[][]) {
  return (
    '<select aria-label="' +
    esc(label) +
    '" data-field="' +
    field +
    '">' +
    (value === 'mixed' ? '<option value="mixed" selected disabled>Mixed</option>' : '') +
    options.map(([v, name]) => option(v, name, value)).join('') +
    '</select>'
  )
}

export function controlMenu(id: string, label: string, remote = true) {
  return (
    '<label class="controlMode">' +
    esc(label) +
    sectionMenu('remote:' + id, label + ' · Control', remote ? '1' : '0', [
      ['1', 'Remote'],
      ['0', 'Local only'],
    ]) +
    '</label>'
  )
}

export function trackWireControls(m: Layout, t: Rail, selected: number) {
  const pieces = trackSections(m, t)
  const options = [
    ['1', 'Wired'],
    ['0', 'Bare'],
  ]
  const whole = t.wireBreaks?.length ? 'mixed' : t.wired ? '1' : '0'
  if (pieces.length === 1) return select('wired', 'Overhead wires', options, whole)
  function row(index: number | 'all', label: string, length: number, value: string) {
    const canResize = index !== 'all' && sectionSide(m, t, index, pieces)
    const metres = Math.round(length * 10) / 10
    const title = esc(label + ' · Length in metres')
    const measure = canResize
      ? `<input aria-label="${title}" title="${title}" data-field="sectionLength:${index}" type="number" min="0" step="any" value="${metres}">`
      : '<span>' + metres + '</span>'
    const remove =
      canResize && index === selected
        ? btn('deleteEnd', 'Delete section ' + esc(label[0].toLowerCase() + label.slice(1)), 'remove')
        : ''
    return (
      '<div class="sectionRow' +
      (index === selected ? ' current' : '') +
      '">' +
      btn('section:' + t.id + ':' + index, esc(label), '', 'Show ' + label + ' on plan') +
      measure +
      sectionMenu(index === 'all' ? 'wired' : 'trackWire:' + index, label + ' · Overhead wires', value, options) +
      remove +
      '</div>'
    )
  }
  const rows = pieces.map((s, i) => row(i, s.label, s.end - s.start, s.wired ? '1' : '0'))
  if (heading(t) >= 2) rows.reverse()
  return (
    '<div class="sectionTable trackWires"><div class="sectionRow"><b>Section</b><b>Length (m)</b><b>Wires</b></div>' +
    rows.join('') +
    row('all', 'Whole track', t.end - t.start, whole) +
    '</div>'
  )
}

function sectionControls(m: Layout, d: Diagonal, selected: number) {
  const pieces = diagonalSections(m, d)
  if (!pieces.length) return ''
  function row(index: number | 'all', label: string, wire: string, use: string, auto = 'Auto') {
    const menu = (key: string, title: string, value: string, options: string[][]) =>
      sectionMenu('section:' + index + ':' + key, label + ' · ' + title, value, options)
    return (
      '<div class="sectionRow' +
      (index === selected ? ' current' : '') +
      '">' +
      btn('section:' + d.id + ':' + index, esc(label), '', 'Show ' + label + ' on plan') +
      menu('wired', 'Overhead wires', wire, [
        ['1', 'Wired'],
        ['0', 'Bare'],
        ...(d.automatic ? [['auto', auto]] : []),
      ]) +
      menu('through', 'Track use', use, [
        ['0', 'Shunting'],
        ['1', 'Through'],
      ]) +
      '</div>'
    )
  }
  const wire = pieces.map((s) => (s.auto ? 'auto' : s.wired ? '1' : '0'))
  const use = pieces.map((s) => (s.through ? '1' : '0'))
  const common = (vals: string[]) => (vals.every((v) => v === vals[0]) ? vals[0] : 'mixed')
  return (
    '<div class="sectionTable"><div class="sectionRow"><b>Section</b><b>Wires</b><b>Track use</b></div>' +
    pieces
      .map((s, i) =>
        row(i, s.from.id + ' – ' + s.to.id, wire[i], use[i], 'Auto · ' + (s.autoWired ? 'on' : 'off')),
      )
      .join('') +
    (pieces.length > 1 ? row('all', 'All', common(wire), common(use)) : '') +
    '</div>' +
    (d.automatic ? '<p>Auto follows the two track sections that turn onto each diagonal.</p>' : '')
  )
}

export function fittedPanel(m: Layout, d: Diagonal, focus: string, properties: string, focusRow: string, centres = minCentres) {
  const rows = rowsOn(m, d)
  return (
    extendControls(m, d, centres, rows) +
    rows
      .map((j) => {
        const a = j.arms[0]
        const selected = j.h.id === focusRow || j.arms.some((p) => p.id === focus)
        const label = '<b>' + esc(j.h.id) + '</b><span>' + rowLabel(m, j) + '</span>'
        const add = a && throughRow(m, a, j.h)
        if (!a || add)
          return '<div class="switchRow' + (selected ? ' selected' : '') + '">' + label + '</div>' + add
        const cut = j.arms
          .map((p) =>
            btn(
              'endBranch:' + p.id + ':' + j.h.id,
              'Cut ' + arrow(j.h, p.dir),
              'pale',
              'End ' + j.h.id + ' here. Keep the track beyond the crossing separate.',
            ),
          )
          .join('')
        return (
          '<details class="switchMore rowCut"' +
          (selected ? ' open' : '') +
          '><summary>' +
          label +
          '</summary>' +
          '<div class="controls">' +
          cut +
          '</div><p>Keep the track beyond the crossing separate.</p></details>'
        )
      })
      .join('') +
    (rows.length > 2
      ? '<h3>Remove a section</h3><div class="controls runCuts">' +
        rows
          .slice(1)
          .map((j, i) => btn('cutRun:' + d.id + ':' + i, esc(rows[i].h.id) + ' – ' + esc(j.h.id), 'remove'))
          .join('') +
        '</div>'
      : '') +
    btn('remove', rows.length > 2 ? 'Remove whole diagonal' : 'Remove diagonal', 'remove') +
    '<p>Drawn tracks stay in place. Drag the diagonal along them to move it.</p>' +
    '<details class="switchMore"><summary>Position and ID</summary>' +
    shift(d.id, d) +
    properties +
    '</details>'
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
    (ab.every((e) => e.stub) ? '' : controlMenu(p.id, 'Switch control', p.remote)) +
    properties +
    '<p>Drag to move. A connected switch follows its track. Drag a gold + to extend a rail.</p>' +
    shift(p.id, a) +
    ab.map((e) => throughRow(m, p, e.rail)).join('') +
    btn('remove', 'Remove switch', 'remove') +
    '<p>Drawn rails and their equipment stay in place.</p>' +
    '<div class="controls">' +
    btn('flipBlock:' + p.id, type === 'Crossover' ? 'Reverse crossover' : 'Reverse branch', 'pale') +
    btn('replaceBlock:' + p.id + ':ladder', 'Convert to ladder', 'pale') +
    '</div>' +
    replacements(p.id, type === 'Crossover' ? 'crossover' : 'turnout', choices)
  )
}

export function diagonalPanel(
  m: Layout,
  d: Diagonal,
  focus: string,
  properties: string,
  focusRow = '',
  section = -1,
  centres = minCentres,
) {
  const levers = rowsOn(m, d).flatMap((j) =>
    j.arms
      .filter((p) => leverSite(m, p, j))
      .map((p) =>
        controlMenu(
          p.id,
          p.id + ' · ' + j.h.id,
          j.arms.every((a) => a.remote !== false),
        ),
      ),
  )
  const controls =
    sectionControls(m, d, section) + (levers.length ? '<h3>Switch control</h3>' + levers.join('') : '')
  if (d.automatic) return controls + fittedPanel(m, d, focus, properties, focusRow, centres)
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
    controls +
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
    '<details class="switchMore"><summary>Diagonal ID</summary>' +
    properties +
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
  for (const j of junctions(m)) if (j.h === t) ids.set(j.d.id, rowLabel(m, j))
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
type Frame = Point & { width: number; height: number }
// Keep the handle on its guide near the edge. A click still reaches
// the exact next row, even if the pointer is short of it.
function onGuide(a: Point, b: Point, inset: number, frame?: Frame) {
  if (!frame) return b
  const { x, y, width, height } = frame
  const dx = b.x - a.x,
    dy = b.y - a.y
  const t = Math.min(
    1,
    ((dx > 0 ? x + width - inset : x + inset) - a.x) / dx,
    ((dy > 0 ? y + height - inset : y + inset) - a.y) / dy,
  )
  return t > 0 && (t === 1 || t * Math.hypot(dx, dy) > 2 * inset) ? { x: a.x + t * dx, y: a.y + t * dy } : b
}
export function tipHandles(m: Layout, id: string, metres: number, drawing = false, frame?: Frame, centres = minCentres) {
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
      if (drawing && t.start !== t.end) continue
      if (!freeTip(m, t, dir, attached)) continue
      const p = plan(t, boundary(t, dir))
      const loose = t.start === t.end
      const cursor = loose ? 'crosshair' : heading(t) % 2 ? 'ns-resize' : 'ew-resize'
      const hint = loose ? 'Extend ' + t.id + ' ' + arrow(t, dir) : 'Drag to shorten or extend ' + t.id
      html += `<g data-tip="${t.id}" data-end="${dir}" transform="translate(${p.x} ${p.y}) scale(${scale})" style="cursor:${cursor}"><title>${hint}</title><circle r="1" fill="#ffda62" stroke="#173537" stroke-width=".16"/><path d="M-.5 0H.5M0 -.5V.5" stroke="#173537" stroke-width=".2" stroke-linecap="round"/></g>`
    }
  if (d?.automatic) {
    const connected = rowsOn(m, d)
    for (const dir of [-1, 1] as const) {
      const j = dir > 0 ? connected.at(-1) : connected[0]
      if (!j) continue
      const a = plan(j.h, j.x),
        b = onGuide(a, nextRow(j, dir, centres, m), scale * 1.6, frame)
      html +=
        '<path d="M' +
        a.x +
        ' ' +
        a.y +
        ' L' +
        b.x +
        ' ' +
        b.y +
        '" stroke="#105d53" stroke-width=".58" stroke-dasharray="2 2" pointer-events="none"/>' +
        '<g data-run="' +
        d.id +
        '" data-end="' +
        dir +
        '" transform="translate(' +
        b.x +
        ' ' +
        b.y +
        ') scale(' +
        scale +
        ')" style="cursor:crosshair"><title>Continue diagonal from ' +
        j.h.id +
        '</title><circle r="1" fill="#146054" stroke="#fff9cd" stroke-width=".15"/><path d="M-.48 0H.48M0 -.48V.48" stroke="#fff9cd" stroke-width=".16" stroke-linecap="round"/></g>'
    }
  }
  return html
}
