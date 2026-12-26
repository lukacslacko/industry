import { changeSchedule, scheduleAction, scheduleFields, timetableSummary } from './scheduleEditor'
import { liveries, type Livery } from '../liveries'
import { berths, cargoNames, cargoOf, dockLabel, processLabel, wagonFor } from './industries'
import { listedTracks, numbered, numberTracks, renameParts } from './numbering'
import { crossingUnits } from './crossings'
import {
  terrainTools,
  isTerrainTool,
  stretchArea,
  snapRoad,
  nextShape,
  joinBank,
  handles,
  fitsArea,
  type TerrainHandle,
} from './geography'
import { browseExamples, exampleYard } from './examples'
import { sample, catalogue, variants } from './catalogue'
import type { previewYard } from './preview'
import './yard.css'
import { findPlace, places, type Match } from './find'
import { partView } from './places'
import { editingField, keyboardPan, twoFingers } from './gesture'
import { lots, officeKinds, type TownPiece, type OfficeKind, type Building } from './lots'
import { isOffice, staffOffice, stationOffices, type Office } from './offices'
import { parkAt, populate, lotIssue, neighbourhoods, stationBuilding, townProblems, type Frontage } from './town'
import { planPaint, townSymbols } from './symbols'
import {
  collapseLadder,
  replaceBlock,
  addThrough,
  endBranch,
  grow,
  removeRow,
  moveBlock,
  changeRoutes,
  terminal,
  drawStraight,
  parallelRow,
  type Routes,
  type Shape,
} from './blocks'
import {
  controlMenu,
  spacingField,
  diagonalGuide,
  turnoutPanel,
  diagonalPanel,
  trackLinks,
  tipHandles,
  tipDirection,
  trackWireControls,
} from './switchPanel'
import { fitTrackWires, setTrackWire, trackSections } from './trackWires'
import { project, centreline, fromPort, toPort, samePort } from './layout'
import { LineTool, arrow, lineDistance } from './lineTool'
import { switchHintLayer } from './switchHints'
import { diagonalStart, drawDiagonal, fitDiagonal, nextRow, rowsOn, rowLabel, setSection } from './diagonal'
import { removal, shortenTrack } from './removal'
import { dragTip, sectionSide, trackTip, type TrackTip } from './trackEnds'
import { boundaryName, lowHeads, shuntingSignal, signalName } from './signalling'
import {
  stationFile,
  stationHalf,
  stationView,
  groupYard,
  copyStation,
  moveStation,
  placeStation,
  mainSignal,
  freeEnds,
  alternative,
  reroutes,
  linkStations,
} from './district'
import { clamp } from '../track'
import {
  blank,
  lineBox,
  type Landscape,
  crops,
  type Road,
  parkingSections,
  designCurve,
  isTurn,
  joins,
  nextQuarter,
  plan,
  local,
  heading,
  rotate,
  postsFor,
  connectCurve,
  geometry,
  nearEnd,
  shedAt,
  shedFront,
  fencePosts,
  addFence,
  type Rail,
  type MainSignal,
  problems,
  serves,
  powered,
  lineAt,
  type Station,
  type ShuntSignal,
  shuntIssue,
  directionArrow,
  stationOf,
  type Cargo,
  actions,
  sites,
  vehicles,
  incline,
  ends,
  junctions,
  runningRails,
  diagonal,
  diagonalSections,
  planEnds,
  wired,
  cargoLabel,
  nextName,
  allParts,
  get,
  size,
  trackGrid,
  minCentres,
  maxCentres,
  slipSlope,
  type Gate,
  type Box,
  type Point,
  type Side,
  type Unit,
  type Facility,
  type Vehicle,
  type Layout,
  type Goal,
  type Task,
} from './layout'
import { openNetwork, readLayout, restoreDraft, output, storageKey, shiftStatus } from './files'
import {
  bounds,
  landscapeShape,
  diagram,
  networkSignals,
  esc,
  way,
  unitPaint,
  pathLine,
  shedPlan,
  fenceLine,
  lotPlan,
  townPlan,
} from './drawing'
import { by, btn, field, pair, format, select, logo, dialog } from './ui'
import { Land, hillHeight, riverWidth, terrainSeed, newSeed, farm } from './landform'
import { editorHelp } from './help'
const tools = {
  select: ['Select', 'M5 3l14 11-6 1 4 6-3 1-4-6-4 4z'],
  signal: ['Signal', 'M12 15v7M8 22h8M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM11 6h2m-2 5h2'],
  station: ['Station', 'M2 21h20M4 20V9l8-6 8 6v11M9 20v-6h6v6M12 8v2h2'],
  link: ['Line', 'M4 8v8m16-8v8M4 12h16M8 5h8M8 19h8'],
  river: ['River', 'M2 7q5-4 10 0t10 0M2 12q5-4 10 0t10 0M2 17q5-4 10 0t10 0'],
  lake: ['Lake', 'M2 14c-1-4 3-4 4-7s3-5 7-3 3 6 6 7 5 5 2 7-8-1-11 1-7-1-8-5zM7 14q2-2 5 0t5 0'],
  woods: ['Woods', 'M10 19H2l5-8H4L9 3l5 8h-3l5 8H9v3M16 8l2-4 4 7h-3l4 8h-5v3'],
  hill: ['Hill', 'M2 19L10 6l5 8 3-5 5 10zM7 11h6'],
  field: ['Field', 'M2 7h20M2 21l8-14M9 21l3-14M16 21L14 7M22 21L16 7M6 4h12'],
  track: ['Track', 'M2 8h20M2 16h20M5 5v14M12 5v14M19 5v14'],
  curve: ['Curve', 'M2 19C13 19 11 8 22 8M2 14C11 14 9 3 22 3M5 12v8M17 2v8M9 8l6 6'],
  turn: ['90° turn', 'M2 21C2 10 10 2 21 2M8 21C8 14 14 8 21 8M1 17h9M17 1v9M5 6l7 7'],
  switch: ['Switch', 'M2 17h20M2 17C14 17 12 6 22 6M5 14v6M16 14v6M15 5l4 6'],
  road: ['Road', 'M2 6h20M2 18h20M2 12h4m4 0h4m4 0h4'],
  building: ['Place piece', 'M3 20V9l7-6 7 6v11H3M8 20v-6h4v6M17 7h4v13h-4'],
  populate: ['Populate street', 'M2 21V9l4-3 4 3v12H2M10 21V3h8v18H10M18 10h4v11h-4M13 7h2M13 11h2M13 15h2'],
  gate: ['Gate', 'M3 5v15M21 5v15M3 8h18v9H3M3 17l9-9 9 9'],
  fence: ['Fence', 'M2 9h20M2 16h20M5 20V5l2-2 2 2v15H5M15 20V5l2-2 2 2v15h-4'],
  shed: ['Shed', 'M2 10l10-7 10 7M4 9v12h16V9M8 21V11h8v10m-5-14h2'],
  platform: ['Platform', 'M3 6h18v3H3zM6 9v8m12-8v8M2 17h20v3H2z'],
  industry: ['Industry', 'M2 20V9l6 4V9l6 4V9l3 2V4h3l2 16zM6 16h2m3 0h2m3 0h2'],
  car: ['Vehicle', 'M2 5h20v11H2zM8 6v10M16 6v10M4 16v3h3v-3m10 0v3h3v-3'],
} as const
type Tool = keyof typeof tools
const help: Record<Tool, string> = {
  signal: 'Click a track end for a main signal or along a track for a shunting signal.',
  station: `Click the map to place a station with a ${stationHalf * 2} m track, or enter its centre below.`,
  link: 'Drag between two green K markers or click each one. A gold dot marks an existing line. Use two exits at one station for a loop.',
  river: 'Click the two ends of the river. A bridge spans each line crossing.',
  lake: 'Click opposite corners of the lake. Keep the shoreline clear of buildings.',
  woods: 'Click two opposite corners of the wood.',
  hill: 'Click two opposite corners. Leave room beside the railway.',
  field: 'Click opposite corners. Choose the crop and row direction after placing the field.',
  select: 'Click to edit. Drag a red track end to resize it. Pan with WASD or drag empty space.',
  track: 'Drag or click both ends. Start at a track end to extend it.',
  turn: 'Drag from a straight for a switch or from its end for a bend. You can also click both points.',
  curve: 'Click a free track end, then another row. Snap to a second free end or continue with a new straight.',
  shed: 'Click near a free track end. The doors face the yard. Leave 25 m clear.',
  fence: 'Pick two ends. Snap to a post or draw across a gate to leave its opening clear.',
  switch:
    'Drag between parallel tracks or click each in turn. Short red strokes mark blocked directions. Allow 30 m along for 6 m across.',
  road: 'Pick two ends. Roads snap to a grid or an existing road. Cross a straight track to add a crossing.',
  building: 'Choose a piece and click to place it. R rotates. Esc finishes.',
  populate: 'Choose a road on the plan or in the list. Review the outlined lots before adding them.',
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
const starter = () => exampleYard('example')!
function remember() {
  try {
    const value = localStorage.getItem(storageKey)
    if (value) return restoreDraft(value, starter(), localStorage, exampleYard('district')!)
  } catch {}
  return blank()
}
export function editor() {
  document.title = 'Industry · Yard editor'
  let storage: Storage | undefined
  try {
    storage = localStorage
  } catch {}
  let m = openNetwork(remember(), storage)
  let n = 0,
    owner = m.stations?.[0]?.id
  try {
    const last = storage?.getItem(storageKey + '/station')
    if (last && m.stations?.some((s) => s.id === last)) owner = last
    n = clamp(Number(storage?.getItem(storageKey + '/index')) || 0, 0, m.tasks.length - 1)
  } catch {}
  let tool: Tool = owner ? 'select' : 'station',
    part = '',
    selected = '',
    start: (Point & { tip?: TrackTip }) | undefined,
    tab = 'network'
  let side: Side = 1,
    extension = 0,
    centres = minCentres,
    gridOn = true,
    startLoad = '0',
    livery: Livery = 'red',
    facility: Facility = 'grain',
    berth: Cargo | undefined,
    plant = '',
    kind: Vehicle = 'hopper'
  let template: Layout | undefined,
    source = '',
    stationUpload = false
  let linker: LineTool | undefined
  let firstSignal = '',
    newShuntingLine = false,
    axis = 0
  let signalMode = 'auto',
    signalFacing: ShuntSignal['facing'] = 0
  let newStation = { newName: '', newX: '', newY: '' }
  const town = () => tab === 'town'
  let building: Building = 'house',
    facing = 0,
    variant = 0,
    street = ''
  const fill: Frontage = { style: 'mixed', density: 'medium', side: 'both', seed: 1 }
  let proposals: TownPiece[] = []
  const pageSize = 150
  let listed = pageSize
  let paintLots: ((frame: Box, metres: number) => void) | undefined
  let clearance: Land | undefined
  const townTools = ['road', 'building', 'populate', 'fence']
  const terrain = () => tab === 'terrain'
  const networkTools = ['station', 'link']
  const network = () => tab === 'network'
  const district = () => network() || terrain()
  const localMap = () => stationView(m, owner)
  let offices: Office[] = []
  let planned: Layout | undefined
  function office(id: string) {
    if (planned !== m) {
      offices = stationOffices(m)
      planned = m
    }
    return offices.find((o) => o.station.id === id)
  }
  function placeOffice(lot: TownPiece) {
    const pinned = { ...lot, id: nextName(allParts(m), 'Bld') }
    ;(m.town ??= []).push(pinned)
    choose(pinned.id)
  }
  const switchMarks = switchHintLayer()
  let showScenery = true
  const railPlan = () => tab === 'layout' || tab === 'tasks'
  function shown() {
    if (network() || terrain()) return m
    const yard = localMap()
    return railPlan() && !showScenery ? { ...yard, terrain: [], town: [] } : yard
  }
  let focus = bounds(m),
    scale = 1
  const undo: string[] = [],
    redo: string[] = []
  const task = () => m.tasks[n]
  let focusRow = ''
  let focusSection = -1
  const resetSelection = () => {
    focusRow = ''
    focusSection = -1
    part = selected = firstSignal = source = ''
    template = undefined
    newStation = { newName: '', newX: '', newY: '' }
    tool = 'select'
    start = undefined
  }
  const root = document.createElement('div')
  document.body.append(root)
  root.id = 'editor'
  root.innerHTML =
    '<div class="yardTop">' +
    btn('home', 'Jobs') +
    '<span class="brand">' +
    logo +
    'Yard editor</span><input aria-label="Yard name" maxlength="60" data-field="name" id="yardName"><span class="stretch"></span>' +
    btn('new', 'New') +
    btn('examples', 'Examples') +
    btn(
      'preview',
      '<svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/></svg>3D preview',
      'previewButton',
      '3D preview (V)',
    ) +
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
    '<div id="sheet"><svg id="map" aria-label="Yard plan"><defs>' + townSymbols() + '<pattern id="grid" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3V0H3" stroke="#bccdc1" stroke-width=".17" fill="none"/></pattern><pattern id="rows" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9V0H9" fill="none" stroke="#9caea1" stroke-width=".4"/></pattern></defs><g id="paper"><rect fill="url(#grid)"/><rect fill="url(#rows)"/></g><g id="art"></g><g id="handles"></g><g id="ghost" pointer-events="none" opacity=".7"></g></svg><div class="mapTools">' +
    btn('out', '−', 'mini', 'Zoom out (−)') +
    btn('fit', 'Fit', '', 'Fit plan (F)') +
    btn('in', '+', 'mini', 'Zoom in (+)') +
    btn('find', 'Find', 'findButton', 'Find on plan (/)') +
    btn('snap', 'Snap · 3 m', '', 'Toggle grid snapping') +
    btn(
      'scenery',
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.3"/><path class="strike" d="M4 3L20 21"/></svg><span></span>',
      'sceneryToggle',
    ) +
    '</div>' +
    '<div id="mapNote" hidden></div><div id="ruler"></div></div>' +
    '<div id="strip"><span id="hint"></span><span id="coords"></span></div></section>' +
    '<aside><div class="tabs">' +
    btn('network', 'Network') +
    btn('terrain', 'Terrain') +
    btn('layout', 'Layout') +
    btn('town', 'Town') +
    btn('tasks', 'Tasks') +
    '</div><div id="stationPicker"></div><div id="inspector"></div><div id="launch"></div></aside></div>'
  const svg = root.querySelector<SVGSVGElement>('#map')!
  const message = (s = '') => {
    by('mapNote').textContent = s
    by('mapNote').hidden = !s
  }
  const view = () => {
    if (!svg.clientWidth || !svg.clientHeight) return
    const ratio = svg.clientWidth / svg.clientHeight
    const w = Math.max(focus.w, focus.h * ratio) / scale,
      h = w / ratio
    svg.setAttribute('viewBox', [focus.x - w / 2, focus.y - h / 2, w, h].join(' '))
    const metres = w / svg.clientWidth
    const marks = svg.querySelector<SVGGElement>('[data-switch-hints]')
    if (marks) marks.setAttribute('stroke-width', String(clamp(metres * 1.18, 0.18, 0.58)))
    paintLots?.({ x: focus.x, y: focus.y, w, h }, metres)
    const exits = svg.querySelector<SVGGElement>('[data-network-signals]')
    const radius = Math.max(1.7, metres * 11)
    if (exits && exits.dataset.radius !== String(radius)) {
      exits.innerHTML = networkSignals(m, radius, part)
      exits.dataset.radius = String(radius)
    }
    const area = m.terrain?.find((a) => a.id === part) ?? m.roads.find((a) => a.id === part)
    by('handles').innerHTML = linker
      ? linker.handles(metres)
      : area
        ? handles(area, metres)
        : part && railPlan() && !start
          ? tipHandles(m, part, metres, tool === 'switch', svg.viewBox.baseVal, centres)
          : ''
    const gridScale = 3 ** Math.max(0, Math.ceil(Math.log(metres * 1.35) / Math.log(3)))
    by('grid').setAttribute('patternTransform', 'scale(' + gridScale + ')')
    const station = !district() && m.stations?.find((s) => s.id === owner)
    // Keep the 3 m snap grid global. Major lines follow the row spacing.
    const base = station
      ? 'translate(' + Math.round(station.x / 3) * 3 + ' ' + Math.round(station.y / 3) * 3 + ') '
      : ''
    const rowPitch = station ? centres : 9
    const rows = by('rows')
    rows.setAttribute('patternTransform', base + 'scale(' + gridScale + ')')
    rows.setAttribute('width', String(rowPitch))
    rows.setAttribute('height', String(rowPitch))
    rows.querySelector('path')!.setAttribute('d', `M0 ${rowPitch}V0H${rowPitch}`)
    for (const rect of svg.querySelectorAll('#paper rect')) {
      for (const [k, v] of Object.entries({ x: focus.x - w / 2, y: focus.y - h / 2, width: w, height: h }))
        rect.setAttribute(k, String(v))
    }
    const rule =
      [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].find(
        (i) => i / metres >= 56,
      ) ?? 50000
    by('ruler').style.width = rule / metres + 'px'
    by('ruler').textContent = rule >= 1000 ? rule / 1000 + ' km' : rule + ' m'
    // Keep station names legible when the whole district fits on screen.
    for (const badge of svg.querySelectorAll<SVGGElement>('[data-badge]')) {
      const k = Math.max(1, metres * 1.65)
      badge.setAttribute('transform', 'translate(' + badge.dataset.badge + ') scale(' + k + ')')
    }
  }
  const zoomBy = (factor: number) => {
    const base = Math.max(focus.w, (focus.h * svg.clientWidth) / Math.max(1, svg.clientHeight))
    scale = clamp(scale * factor, base / 120000, base / 18)
    view()
  }
  const resize = new ResizeObserver(view)
  resize.observe(svg)
  const fit = () => {
    const local = railPlan() ? shown() : localMap()
    const building = owner && !district() ? office(owner)?.lot : undefined
    if (building && !local.town?.includes(building)) local.town = [...(local.town ?? []), building]
    focus = bounds(
      district()
        ? network() && tool === 'link' && linker?.change
          ? linker.change.map
          : m
        : { ...local, terrain: [] },
    )
    if (district()) {
      if (!m.stations?.length && !m.terrain?.length) focus.x = focus.y = 0
      focus.w = Math.max(960, focus.w)
      focus.h = Math.max(480, focus.h)
    } else if (railPlan()) {
      // Leave room for labels and a signal moving out to clear new blades.
      focus.w += 26
      focus.h += 12
      // Include a short lead and its destination plate, regardless of how
      // far the line runs or whether it comes back to this same station.
      for (const s of local.signals ?? []) {
        const c = lineAt(m, s)
        if (!c) continue
        const shape = geometry(m, c)
        const d = Math.min(63, shape.length * 0.45)
        const p = shape.at(samePort(s, fromPort(c)) ? d : shape.length - d)
        const dx = Math.sign(p.z - focus.x) * Math.max(0, Math.abs(p.z - focus.x) + 6 - focus.w / 2)
        const dy = Math.sign(-p.x - focus.y) * Math.max(0, Math.abs(-p.x - focus.y) + 6 - focus.h / 2)
        focus.x += dx / 2
        focus.y += dy / 2
        focus.w += Math.abs(dx)
        focus.h += Math.abs(dy)
      }
    }
    scale = district() ? 0.82 : 1
    view()
  }
  // Store the framing relative to the anchor so it moves with the station.
  // Keep this out of the yard file and the shift identity.
  const views = new Map<string, { frame: typeof focus; scale: number }>()
  function rememberView() {
    const s = m.stations?.find((a) => a.id === owner)
    if (!s || network() || terrain()) return
    views.set(s.id, { frame: { ...focus, x: focus.x - s.x, y: focus.y - s.y }, scale })
  }
  function restoreView() {
    const s = m.stations?.find((a) => a.id === owner)
    const saved = s && views.get(s.id)
    if (!s || !saved) return fit()
    focus = { ...saved.frame, x: s.x + saved.frame.x, y: s.y + saved.frame.y }
    scale = saved.scale
    view()
  }
  const historyState = () => ({
    m,
    n,
    owner,
    tab,
    part,
    focusRow,
    focusSection,
    selected,
    focus,
    scale,
    views: [...views],
  })
  const snapshot = () => JSON.stringify(historyState())
  function restore(raw: string) {
    const data: ReturnType<typeof historyState> = JSON.parse(raw)
    resetSelection()
    m = data.m
    owner = data.owner
    tab = data.tab
    n = data.n
    part = data.part
    focusRow = data.focusRow
    focusSection = data.focusSection
    selected = data.selected
    focus = data.focus
    scale = data.scale
    views.clear()
    for (const [id, state] of data.views) views.set(id, state)
  }
  function persist() {
    try {
      localStorage.setItem(storageKey, output(m))
      localStorage.setItem(storageKey + '/index', String(n))
      localStorage.setItem(storageKey + '/station', owner ?? '')
    } catch {
      message('Browser storage unavailable. Use Save JSON to keep changes.')
    }
  }
  function edit(fn: () => void, renumber = true) {
    const prev = snapshot()
    const previousOwner = owner
    const active = tool
    const anchor = start
    const placing = tool === 'station' ? { source, template, newStation } : undefined
    message()
    try {
      const posts = (m.gates ?? []).map((g) => ({ g, old: postsFor(m, g) }))
      fn()
      if (!m.stations?.length) {
        owner = undefined
        if (!district()) throw Error('Place a station first.')
      } else {
        if (!m.stations.some((v) => v.id === owner)) owner = m.stations[0].id
        for (const a of [...runningRails(m), ...m.roads, ...(m.fences ?? []), ...(m.town ?? [])])
          a.station ??= owner
      }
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
            if (f.station !== get(m.tracks, g.rail).station) continue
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
      fitTrackWires(m)
      m = readLayout(output(m))
      // Resolve the building on the finished layout. Its automatic site
      // can move when a row, platform or parcel is added.
      if (
        renumber &&
        owner &&
        (owner === previousOwner || active === 'station') &&
        m.stations?.find((s) => s.id === owner)?.numbering === 'building'
      ) {
        const changes = numberTracks(m, owner, office(owner)!.lot)
        part = changes.get(part) ?? part
        focusRow = changes.get(focusRow) ?? focusRow
      }
    } catch (e) {
      restore(prev)
      if (active === 'switch' || active === 'signal' || active === 'track' || active === 'turn') {
        tool = active
        start = anchor
      }
      if (placing) {
        tool = 'station'
        ;({ source, template, newStation } = placing)
      }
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
  let reference: Layout | undefined
  let issues: Set<string>[]
  function baseline() {
    if (m !== reference) {
      reference = m
      issues = m.tasks.map((t) => new Set(problems(m, t)))
    }
    return issues
  }
  function blockConflict(yard: Layout, before: Set<string>[]) {
    for (const [i, t] of yard.tasks.entries()) {
      const conflict = problems(yard, t).find((p) => !before[i].has(p) && !p.startsWith('Connect '))
      if (conflict) return conflict
    }
  }
  function editSwitchwork(fn: () => string, row = '') {
    edit(() => {
      const before = baseline()
      const focus = fn()
      const conflict = blockConflict(m, before)
      if (conflict) throw Error(conflict)
      choose(focus)
      focusRow = row
    })
  }
  function rowAt(hit: string | undefined, point: Point) {
    if (!m.diagonals?.length) return
    return junctions(m).find((j) => {
      if (j.arms.some((a) => a.id === hit)) return true
      if (hit !== j.d.id && hit !== j.h.id) return false
      const q = local(j.h, point)
      return Math.abs(q.x - j.x) <= 4 && Math.abs(q.y - j.h.y) < 4.5
    })
  }
  function replace(data: Layout) {
    edit(() => {
      views.clear()
      listed = pageSize
      m = openNetwork(data, storage)
      owner = m.stations?.[0]?.id
      n = 0
      tab = 'network'
      resetSelection()
      if (!owner) tool = 'station'
    }, false)
    fit()
  }
  const tracks = (across = tab === 'tasks') =>
    listedTracks(across ? m : localMap()).map((r) => [
      r.id,
      r.id + (across && r.station ? ' · ' + get(m.stations!, r.station).name : ''),
    ])
  const chooser = () =>
    !district() && owner
      ? '<strong>' +
        esc(get(m.stations!, owner).name) +
        '</strong>' +
        btn('office:' + owner, 'Building', 'pale', 'Station master’s building') +
        btn('details:' + owner, 'Settings', 'pale', 'Station settings')
      : ''
  function zoomStation(id: string, layout = network()) {
    rememberView()
    listed = pageSize
    owner = id
    if (layout) tab = 'layout'
    resetSelection()
    persist()
    restoreView()
    draw()
    by('inspector').scrollTop = 0
  }
  function centreOn(p: Point, w = 175, h = 105) {
    focus = { x: p.x, y: p.y, w, h }
    scale = 1
    draw()
  }
  function locate(item: Match) {
    if (item.group === 'station') {
      zoomStation(item.id, true)
      return
    }
    rememberView()
    tab = item.group
    if (item.owner) owner = item.owner
    if (item.task !== undefined) {
      n = item.task
      choose('', item.id)
      const car = get(task().stock, item.id)
      centreOn(project(m, car))
    } else {
      const p = get(allParts(m), item.id)
      choose(item.id)
      if ('x2' in p) {
        const box = lineBox(p)
        centreOn(box, Math.max(105, box.w * 1.24), Math.max(78, box.h * 1.24))
      } else if ('start' in p) {
        const a = plan(p, p.start),
          b = plan(p, p.end)
        centreOn(partView(m, p), Math.max(130, Math.abs(b.x - a.x) + 52), Math.max(88, Math.abs(b.y - a.y) + 52))
      } else if ('line' in p && p.line) {
        const [a, b] = ends(m, p).map((e) => plan(e.rail, e.x))
        centreOn(
          { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
          Math.abs(b.x - a.x) * 1.28 + 360,
          Math.abs(b.y - a.y) * 1.28 + 230,
        )
      } else centreOn(partView(m, p), 130, 88)
    }
    persist()
  }
  const num = (key: string, name: string, x: number) => field(key, name, x, 'number')
  function loads(k: Vehicle) {
    return [['0', 'Empty'], ...options(cargoNames).filter(([id]) => wagonFor[id as Cargo] === k)]
  }
  function lineUse(shunting = false) {
    return select('lineUse', 'Line use', [['main', 'Main line'], ['shunting', 'Shunting · 10 km/h']], shunting ? 'shunting' : 'main')
  }
  function industryFields(kind: Facility, cargo?: Cargo, works = '') {
    if (kind === 'platform') return ''
    const choices = berths(kind)
    return (
      (choices.length > 1 ? select('berth', 'Delivery point', [['', 'All cargo'],
        ...choices.map(c => [c, dockLabel(kind, c)])], cargo ?? '') : '') +
      '<p>' + processLabel(kind) + '</p>' +
      (kind === 'timber' || kind === 'warehouse' ? '' :
        field('plant', 'Works name (optional)', works) +
        '<p>Points of this kind at this station share stock' +
        (kind === 'cable' && !cargo ? ' when given the same name.' : '. Use different names to keep them separate.') +
        '</p>')
    )
  }
  function lotControls(p: Pick<TownPiece, 'building' | 'heading' | 'variant'>) {
    return (
      sample(p.building, p.variant) +
      select(
        'building',
        'Piece',
        Object.entries(lots).map(([id, t]) => [id, t.name]),
        p.building,
      ) +
      pair(
        select(
          'heading',
          'Front faces',
          [
            ['0', '↑ Up'],
            ['1', '→ Right'],
            ['2', '↓ Down'],
            ['3', '← Left'],
          ],
          String(p.heading),
        ),
        select('variant', 'Variant', variants, String(p.variant)),
      ) +
      '<div class="controls">' +
      btn('rotateLot', 'Rotate · R') +
      btn('nextLot', 'Next variant') +
      '</div>'
    )
  }
  function streetControls() {
    const roads = localMap().roads
    if (!roads.length) return btn('tool:road', 'Draw a road', 'gold')
    return (
      select(
        'street',
        'Road',
        [
          ['', 'All local roads'],
          ...roads.map((r) => [r.id, r.id + ' · ' + format(Math.hypot(r.x2 - r.x, r.y2 - r.y))]),
        ],
        street,
      ) +
      select('style', 'Street type', options(neighbourhoods), fill.style) +
      pair(
        select(
          'density',
          'Density',
          [
            ['low', 'Low'],
            ['medium', 'Medium'],
            ['high', 'High'],
          ],
          fill.density,
        ),
        select(
          'frontage',
          'Roadside',
          [
            ['both', 'Both'],
            ['left', 'Left'],
            ['right', 'Right'],
          ],
          fill.side,
        ),
      ) +
      '<label class="parkedOption"><input type="checkbox" data-field="vehicles" ' +
      (fill.vehicles ? 'checked' : '') +
      '>Include parked vehicles</label>' +
      '<p>Left and right follow the road from its first point. Existing pieces stay in place.</p>' +
      '<div class="controls">' +
      btn('shuffle', 'New mix') +
      (proposals.length
        ? btn('applyLots', 'Add ' + proposals.length + (proposals.length === 1 ? ' piece' : ' pieces'), 'gold')
        : '') +
      '</div>' +
      (proposals.length ? '' : '<p>No space for this mix. Try a different road, type or density.</p>')
    )
  }
  function routePreview(p?: Point, hit?: string) {
    if (!linker) return
    const metres = svg.viewBox.baseVal.width / svg.clientWidth
    const to = p ? linker.nearest(p, metres, hit) : linker.ends.find((t) => t.id === hit)
    const { html, text } = linker.preview(metres, to, p)
    by('ghost').innerHTML = html
    by('coords').textContent = text
    const info = by('routePreview')
    if (info) info.textContent = text
  }
  function parallelControls(t?: Rail) {
    if (!t || t.end - t.start < 14) return ''
    const labels = heading(t) % 2 ? ['← Left', '→ Right'] : ['↑ Above', '↓ Below']
    return (
      '<h3>Add parallel to ' +
      esc(t.id) +
      '</h3>' + spacingField(centres) + '<div class="controls">' +
      ([-1, 1] as const)
        .map((dir, i) => {
          const { offset } = parallelRow(m, t, dir, centres)
          return btn('parallel:' + t.id + ':' + dir, labels[i] + ' · ' + format(offset), 'pale')
        })
        .join('') +
      '</div>'
    )
  }
  function parallelTarget(act: string) {
    const [, id, dir] = act.split(':')
    return parallelRow(m, get(m.tracks, id), Number(dir) as Side, centres)
  }
  const highlightEnd = (event: Event) => {
    const act = (event.target as Element).closest<HTMLElement>('[data-act]')?.dataset.act
    if (act?.startsWith('port:')) routePreview(undefined, act.slice(5))
    if (act?.startsWith('parallel:')) {
      const { a, b } = parallelTarget(act)
      by('ghost').innerHTML = way(pathLine(a, b), true)
    } else if (!linker && !start) by('ghost').replaceChildren()
  }
  by('inspector').addEventListener('pointerover', highlightEnd)
  by('inspector').addEventListener('focusin', highlightEnd)
  by('inspector').addEventListener('pointerleave', () => {
    if (!linker && !start) by('ghost').replaceChildren()
    routePreview()
  })
  function directionField(facing: ShuntSignal['facing'], p?: ShuntSignal) {
    return select(
      'facing',
      'Governs travel',
      [
        ['0', 'Both directions'],
        ['1', p ? directionArrow(m, p, 1) + ' Along track' : 'As drawn'],
        ['-1', p ? directionArrow(m, p, -1) + ' Along track' : 'Against drawing direction'],
      ],
      String(facing),
    )
  }
  function settings() {
    const place = () => select('side', 'Side', sideOptions, String(side))
    switch (tool) {
      case 'building':
        return lotControls({ building, heading: facing, variant })
      case 'populate':
        return streetControls()
      case 'station':
        return (
          field('newName', 'Station name (optional)', newStation.newName) +
          select(
            'template',
            'Station layout',
            [['', 'New straight'], ...((template ?? m).stations ?? []).map((s) => [s.id, s.name + ' · ' + s.id])],
            source,
          ) +
          (source
            ? '<p>Copies tracks, equipment and town pieces. Tasks and trains stay in the original yard.</p>'
            : select(
                'axis',
                'Track direction',
                [
                  ['0', '→'],
                  ['1', '↓'],
                  ['2', '←'],
                  ['3', '↑'],
                ],
                String(axis),
              )) +
          btn('useStation', 'Use yard JSON…', 'pale') +
          '<details class="switchMore"' +
          (newStation.newX || newStation.newY ? ' open' : '') +
          '><summary>Place at coordinates</summary>' +
          pair(
            field('newX', 'Centre X (m)', newStation.newX, 'number'),
            field('newY', 'Centre Y (m)', newStation.newY, 'number'),
          ) +
          '<div class="controls">' +
          btn('atStation', 'Place station', 'gold') +
          '</div></details>'
        )
      case 'link':
        return (linker!.previous ? '' : lineUse(newShuntingLine)) + linker!.controls()
      case 'signal':
        return (
          select(
            'signalMode',
            'Signal type',
            [
              ['auto', 'Automatic by position'],
              ['main', 'Station entry and exit'],
              ['low', 'Shunting signal'],
            ],
            signalMode,
          ) +
          (signalMode !== 'low'
            ? '<p>Click a free end for a K exit. Link two exits in Network to add B entries and E advance signals.</p>'
            : '') +
          (signalMode !== 'main'
            ? directionField(signalFacing) +
              '<p>Low signals divide the track into sections. To protect a through track, select the track and change Track use.</p>'
            : '')
        )
      case 'track': {
        if (start) return ''
        const rails = m.tracks.filter((t) => t.station === owner && t.end - t.start >= 14)
        return parallelControls(rails.find((t) => t.id === part) ?? rails.at(-1))
      }
      case 'road':
        return ''
      case 'fence':
        return '<p>Click a fence end to continue it. Press Esc to finish.</p>'

      case 'turn':
        return (
          num('extension', 'Exit straight (m)', extension) +
          '<p>Start on a straight for a switch, or at a free end for a bend. Aim towards the exit. Minimum radius 50 m.</p>' +
          '<p>Use 0 for an arc alone. Extend the tip with Track or continue to 180°.</p>'
        )
      case 'curve':
        return (
          num('extension', 'Exit straight (m)', extension) +
          '<p>Two circular arcs leave and join the tracks tangentially. Minimum radius 50 m.</p>'
        )

      case 'shed':
        return '<p>Use E at the yellow chain to open both doors. Park the diesel about 9 m from the buffers.</p>'
      case 'switch':
        return (
          diagonalGuide(m, start ? '' : part, centres) +
          (part && !start ? btn('piece:' + part, 'Edit ' + esc(part), 'gold') : '')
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
          ) +
          place() +
          industryFields(facility, berth, plant)
        )
      case 'car':
        return (
          select('kind', 'Vehicle', options(vehicles), kind) +
          (kind === 'diesel' ? select('livery', 'Livery', options(liveries), livery) : '') +
          (powered({ kind })
            ? '<p>' +
              (kind === 'diesel'
                ? 'Includes a flagman. T switches roles.'
                : kind === 'electric'
                  ? 'Select a track in Layout to electrify it.'
                  : 'Leave a gap to other vehicles. Add platform calls.') +
              '</p>'
            : select('startLoad', 'Start load', loads(kind), startLoad)) +
          '<p>Touching buffers start coupled. Select the vehicle to edit its work.</p>'
        )
      default:
        return ''
    }
  }
  function locationFields(p: { rail: string; x: number }) {
    return pair(select('rail', 'Track', tracks(false), p.rail), num('x', 'Centre (m)', p.x))
  }
  function trackOrder(st: Station) {
    return select(
      'numbering',
      'Track numbering',
      [
        ['building', 'From building'],
        ['manual', 'Manual IDs'],
      ],
      st.numbering ?? 'manual',
    )
  }
  function officeControls(st: Station) {
    const o = office(st.id)!
    if (o.placed) return btn('office:' + st.id, 'Edit ' + lots[o.lot.building].name.toLowerCase(), 'pale')
    return (
      select(
        'office',
        'Station building',
        [
          ['auto', 'Automatic' + (!st.office ? ' · ' + lots[o.lot.building].name : '')],
          ...officeKinds.map((k) => [k, lots[k].name]),
        ],
        st.office ?? 'auto',
      ) +
      (district()
        ? btn('office:' + st.id, 'Show building', 'pale')
        : '<p>The station master works here. Drag the building to fix its position, or let it follow the tracks.</p>' +
          btn('pinOffice:' + st.id, 'Fix position and edit', 'pale'))
    )
  }
  function piece() {
    const p = get(allParts(m), part)
    let text = field('id', 'end' in p && 'rail' in p ? 'Boundary ID' : 'ID', p.id)
    if ('start' in p && diagonal(p)) return diagonalPanel(m, p, p.id, text, focusRow, focusSection, centres)
    if ('building' in p) {
      const staffed = p.station && office(p.station)?.lot === p
      const another = staffed && m.town?.find((q) => q !== p && q.station === p.station && isOffice(q))
      return (
        (staffed
          ? '<p>Station master · ' + esc(get(m.stations!, p.station!).name) + '</p>'
          : isOffice(p)
            ? btn('staffOffice', 'Move station master here', 'pale')
            : '') +
        text +
        lotControls(p) +
        pair(num('x', 'Centre X', p.x), num('y', 'Centre Y', p.y)) +
        btn('copyLot', 'Place another', 'pale') +
        btn('remove', staffed && !another ? 'Return to automatic placement' : 'Delete ' + esc(p.id), 'remove')
      )
    }
    if ('start' in p) text += trackWireControls(m, p, focusSection)
    if ('line' in p && p.line) text += lineUse(p.shunting)
    if ('from' in p)
      text += select(
        'wired',
        'Overhead wires',
        [['0', 'No'], ['1', 'Electrified'], ...(!('line' in p && p.line) ? [['auto', 'Follow both tracks']] : [])],
        !('line' in p && p.line) && p.wired === undefined ? 'auto' : wired(m, p.id) ? '1' : '0',
      )
    if ('name' in p && !network()) return officeControls(p)
    if ('name' in p)
      return (
        '<div class="controls">' +
        btn('zoom:' + p.id, 'Edit station', 'gold') +
        btn('tool:station', '+ Add station', 'pale') +
        '</div>' +
        field('stationName', 'Station name', p.name) +
        officeControls(p) +
        trackOrder(p) +
        '<p>From building assigns the lowest free T numbers to the nearest tracks. Custom names stay fixed.</p>' +
        pair(num('stationX', 'Centre X', p.x), num('stationY', 'Centre Y', p.y)) +
        btn('stationFile:' + p.id, 'Save station JSON', 'pale') +
        '<p>Station files include tracks, equipment and town pieces. Tasks, trains and terrain stay in the network.</p>' +
        '<p>Drag the station name to move all its tracks and vehicles.</p>' +
        btn('remove', 'Delete station', 'remove')
      )
    if ('facing' in p)
      return (
        text +
        locationFields(p) +
        directionField(p.facing, p) +
        '<p>Drag to move. White clears the next section. Red holds the train short of this signal.</p>' +
        btn('remove', 'Delete shunting signal', 'remove')
      )
    if ('end' in p && 'rail' in p)
      return (
        text +
        '<p>Station boundary · ' +
        esc(p.rail) +
        ' ' +
        arrow(m, p) +
        ' · ' +
        esc(lineAt(m, p)?.id ?? 'Free end') +
        '</p>' +
        (lineAt(m, p)
          ? (lineAt(m, p)?.shunting ? '<p>J reserves the full shunting line at 10 km/h. Edit the line in Network.</p>' :
            '<p>J requests departure. Shift + J requests a shunt to TH. Edit the line in Network.</p>') +
            btn('showLine:' + lineAt(m, p)!.id, 'Show line', 'pale')
          : '<p>The exit stays red until linked. Connecting a line adds the entry signal.</p>' +
            btn('startLink:' + p.id, 'Connect line', 'pale')) +
        btn('network', 'Network') +
        btn('remove', 'Delete signal', 'remove')
      )
    if ('start' in p || 'at' in p) {
      text += select(
        'through',
        'Track use',
        [
          ['0', 'Shunting · On sight'],
          ['1', 'Main / through · Protected'],
        ],
        p.through ? '1' : '0',
      )
      if (p.through) {
        const approaches = lowHeads(m).filter((h) => h.routes.some((r) => r.target === p.id))
        text +=
          '<p>Automatic shunting signals protect approaches from connected tracks.' +
          (approaches.length
            ? ' ' + esc(approaches.map((h) => h.rail + ' ' + directionArrow(m, h, h.dir)).join(' · '))
            : '') +
          '</p>'
      }
    }
    if ('start' in p)
      text =
        text +
        parallelControls(p) +
        trackLinks(m, p) +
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
    else if ('at' in p) {
      if (isTurn(p)) {
        const curve = geometry(m, p)
        return (
          '<h3>90° switch · ' +
          esc(p.from) +
          ' → ' +
          esc(p.to) +
          '</h3>' +
          text +
          controlMenu(p.id, 'Switch control', p.remote !== false) +
          num('at', 'Switch on ' + p.from + ' (m)', p.at) +
          '<p>Radius ' +
          format(curve.radius) +
          ' · Arc ' +
          format(curve.length) +
          '</p>' +
          (nextQuarter(m, p) ? btn('half', 'Continue to 180°', 'pale') : '') +
          btn('remove', 'Remove 90° switch', 'remove')
        )
      }
      return turnoutPanel(m, p, text + num('at', 'First point (m)', p.at))
    } else if ('from' in p) {
      const curve = geometry(m, p)
      if (p.line) {
        const stations = [fromPort(p), toPort(p)]
        const loop = stationOf(m, p.from) === stationOf(m, p.to)
        return (
          text +
          '<p>' +
          (loop ? 'Return loop' : 'Two-way line') +
          ' · ' +
          lineDistance(curve.length) +
          '</p>' +
          stations
            .map((end, i) => {
              const station = stationOf(m, end.rail)
              if (!station) return ''
              const keep = m.signals?.find((s) => samePort(s, stations[1 - i]))
              const signal = m.signals?.find((s) => samePort(s, end))
              const title = end.rail + ' ' + arrow(m, end) + (signal ? ' · ' + signalName(signal.id, 'Exit') : '')
              return (
                '<div class="networkStation">' +
                row('zoom:' + station.id, station.name, title + ' · Edit →') +
                (keep
                  ? btn(
                      'moveEnd:' + keep.id,
                      'Change end',
                      'pale',
                      'Move the ' + station.name + ' end of ' + p.id + ' · ' + title,
                    )
                  : '') +
                '</div>'
              )
            })
            .join('') +
          (p.shunting ? '<p>J reserves the full line for one shunt. Red and white allow 10 km/h. No tail board or TH limit.</p>' :
            '<p>Both signals protect the full line.</p>') +
          btn('reroute:' + p.id, 'Try another route', 'pale') +
          btn('remove', 'Remove line', 'remove')
        )
      }
      text +=
        pair(select('from', 'From', tracks(), p.from), select('to', 'To', tracks(), p.to)) +
        '<p>' +
        (curve.quarter ? '90° · ' : '') +
        format(curve.length) +
        ' · Radius ' +
        format(curve.radius) +
        '</p><p>Move the connected track ends to change the curve.</p>'
      if (nextQuarter(m, p)) text += btn('half', 'Continue to 180°', 'pale')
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
    } else if ('side' in p) {
      text +=
        select('kind', 'Function', options(sites), p.kind) +
        industryFields(p.kind, p.berth, p.plant) +
        locationFields(p) +
        select('side', 'Side', sideOptions, String(p.side))
      const station = stationBuilding(m, p)
      if (station)
        text += m.town?.includes(station)
          ? btn('locate:' + station.id, 'Edit station building', 'pale')
          : btn('addBuilding:' + p.id, 'Add station building', 'pale')
    } else if ('rail' in p) text += locationFields(p)
    else
      text +=
        pair(num('x', 'From X', p.x), num('y', 'From Y', p.y)) +
        pair(num('x2', 'To X', p.x2), num('y2', 'To Y', p.y2))
    if (m.roads.includes(p as (typeof m.roads)[number])) {
      const unit = crossingUnits(m).find((r) => r.roads.includes(p.id))
      if (unit)
        text +=
          '<h3>Level crossing · ' +
          esc(unit.id) +
          '</h3><p>' +
          esc(unit.tracks.map((t) => t.rail).join(' / ')) +
          ' · One road control. Traffic stops outside the outer rails.</p>' +
          controlMenu(unit.id, 'Crossing control', unit.remote)
      text +=
        '<p>Drag the road to move it or a gold end to resize it. Town pieces stay in place.</p>' +
        '<div class="controls">' +
        btn('fillRoad:' + p.id, 'Populate street', 'gold') +
        '</div>'
    }
    if ('x2' in p && 'kind' in p) {
      text += '<p>Drag the shape to move it. Drag a gold handle to resize it.</p>'
      if (p.kind === 'hill')
        text +=
          num('height', 'Ridge height (1–400 m)', hillHeight(p)) + '<p>Slopes taper near tracks and buildings.</p>'
      if (p.kind === 'river') text += num('width', 'Channel width (6–100 m)', riverWidth(p))
      if (p.kind === 'field') {
        const plot = farm(p)
        text +=
          select('crop', 'Crop', options(crops), plot.crop) +
          select(
            'rows',
            'Row direction',
            [
              ['x', 'Horizontal'],
              ['y', 'Vertical'],
            ],
            plot.vertical ? 'y' : 'x',
          )
      } else text += btn('newShape:' + p.id, 'New shape', 'pale')
    }
    return text + btn('remove', ('start' in p ? 'Delete whole track ' : 'Delete ') + esc(p.id), 'remove')
  }
  const workSites = (c: Unit) => m.sites.filter((s) => serves(s, c.kind))
  function vehicleFields(c: Unit, g?: Goal) {
    let h =
      pair(field('unit', 'Vehicle ID', c.id), select('vehicle', 'Type', options(vehicles), c.kind)) +
      locationFields(c)
    if (c.kind === 'diesel') h += select('livery', 'Livery', options(liveries), c.livery ?? 'red')
    if (!powered(c)) h += select('loaded', 'Start load', loads(c.kind), cargoOf(c) ?? '0')
    const passenger = c.kind === 'passenger'
    if (passenger) h += scheduleFields(m, c)
    if (passenger && c.timetable && !g) return h + btn('removeUnit', 'Remove ' + esc(c.id), 'remove')
    h += passenger ? '<hr><h3>One-time task calls</h3>' : '<hr><h3>Work at industries</h3>'
    if (!powered(c) || passenger) {
      const avail = workSites(c)
      for (const [i, a] of (g?.work ?? []).entries()) {
        const s = get(m.sites, a.site)
        h +=
          '<div class="op">' +
          select(
            'action:' + i,
            'Operation',
            actions(s, c.kind).map((v) => [v, v]),
            a.action,
          ) +
          select(
            'site:' + i,
            'At',
            avail.map((o) => [
              o.id,
              o.id +
                ' · ' +
                (m.stations?.find((st) => st.id === get(m.tracks, o.rail).station)?.name ?? sites[o.kind]),
            ]),
            a.site,
          ) +
          btn('drop:' + i, '×', 'mini', 'Remove operation') +
          '</div>'
      }
      h += avail.length
        ? btn('work', passenger ? '+ Add call' : '+ Add operation', 'pale')
        : passenger
          ? '<p>Add a platform on the plan.</p>'
          : '<p>Add a compatible industry on the plan.</p>'
    } else h += '<p>The engine can have a parking position.</p>'
    h +=
      '<h3>Final state</h3>' + select('goalRail', 'Destination', [['', 'Any track'], ...tracks()], g?.rail ?? '')
    if (g?.rail) h += field('goalX', 'Centre (m) · blank for anywhere', g.x ?? '', 'number')
    if (!powered(c))
      h +=
        pair(
          select(
            'goalLoad',
            'End load',
            [
              ['', 'Either'],
              ['0', 'Empty'],
              ['1', 'Loaded'],
            ],
            g?.loaded === undefined ? '' : String(+g.loaded),
          ),
          field('group', 'Coupled group', g?.group ?? ''),
        ) +
        '<p>Use the same group ID to require wagons coupled together in any order. Goal wagons finish detached from the engine.</p>'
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
    if (tab !== 'tasks') return header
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
  function partTitle(id: string) {
    const signal = m.signals?.find((s) => s.id === id)
    return signal ? boundaryName(m, signal) : id
  }
  function form() {
    if (linker?.change) return linker.changeControls(linker.change)
    if (linker?.previous)
      return (
        btn('cancel', '‹ Cancel', 'back') +
        '<h2>Change ' +
        esc(part) +
        ' end</h2><p>Choose a free end on the map or in the list. Esc keeps the current line.</p>' +
        settings()
      )
    if (tool !== 'select')
      return (
        '<h2>' + tools[tool][0] + '</h2><p>' + help[tool] + '</p>' + settings() + btn('cancel', 'Done', 'pale')
      )
    if (part || selected)
      return (
        btn(
          'cancel',
          '‹ ' +
            (network() ? 'Network' : terrain() ? 'Terrain' : town() ? 'Town' : selected ? 'Vehicles' : 'Layout'),
          'back',
        ) +
        '<h2>' +
        esc(part === owner && !district() ? 'Station master' : partTitle(part || selected)) +
        '</h2>' +
        (part
          ? piece()
          : vehicleFields(
              get(task().stock, selected),
              task().goals.find((g) => g.car === selected),
            ))
      )
    if (terrain()) {
      const distance = (a: Landscape) => {
        const b = lineBox(a)
        return Math.hypot(b.x - focus.x, b.y - focus.y)
      }
      return (
        '<h3>Terrain</h3><p>Choose a tool, then mark two points. Terrain is shared across stations.</p>' +
        [...(m.terrain ?? [])]
          .sort((a, b) => distance(a) - distance(b))
          .map((a) => row('area:' + a.id, a.id, a.kind === 'field' ? crops[a.crop ?? 'grain'] : tools[a.kind][0]))
          .join('')
      )
    }
    if (network())
      return (
        (!m.stations?.length ? '<p>Place a station to start drawing tracks.</p>' : '') +
        '<h3>Stations · ' +
        (m.stations?.length ?? 0) +
        '</h3>' +
        (m.stations ?? [])
          .map((s) => {
            const count = m.tracks.filter((t) => t.station === s.id).length
            return (
              '<div class="networkStation">' +
              row(
                'zoom:' + s.id,
                s.name,
                s.id + ' · ' + count + (count === 1 ? ' track' : ' tracks') + ' · Edit →',
              ) +
              btn('piece:' + s.id, 'Settings', 'pale', s.name + ' settings') +
              '</div>'
            )
          })
          .join('') +
        btn('tool:station', '+ Add station', 'gold') +
        (m.stations?.length ? '<h3>Lines</h3><p>Green K marks a free exit. A gold dot marks a connection. Add exits with Signal in Layout.</p>' : '') +
        (m.curves ?? [])
          .filter((c) => c.line)
          .map((c) => {
            const name = (id: string) => stationOf(m, id)?.name ?? id
            return row(
              'piece:' + c.id,
              c.id,
              name(c.from) + ' ↔ ' + name(c.to) + (c.shunting ? ' · Shunt · ' : ' · ') + lineDistance(geometry(m, c).length),
            )
          })
          .join('') +
        (m.stations?.length ? btn('tool:link', 'Connect exit signals', 'pale') + '<hr>' + taskControls() : '') +
        (task().stock.some(c => c.kind === 'passenger') ? '<h3>Passenger timetables</h3>' +
          task().stock.filter(c => c.kind === 'passenger').map(c =>
            row('unit:' + c.id, c.id, timetableSummary(c), unitPaint(c))).join('') : '')
      )
    if (town()) {
      const yard = localMap()
      const pieces = yard.town ?? []
      return (
        '<div class="controls">' +
        btn('tool:building', 'Place piece') +
        btn(
          yard.roads.length ? 'tool:populate' : 'tool:road',
          yard.roads.length ? 'Populate street' : 'Draw road',
          'gold',
        ) +
        '</div>' +
        '<h3>Roads · ' +
        yard.roads.length +
        '</h3>' +
        yard.roads.map((r) => row('piece:' + r.id, r.id, format(Math.hypot(r.x2 - r.x, r.y2 - r.y)))).join('') +
        '<h3>Town pieces · ' +
        pieces.length +
        '</h3>' +
        (pieces.length
          ? pieces
              .slice(0, listed)
              .map((p) => row('locate:' + p.id, p.id, lots[p.building].name, planPaint(p)))
              .join('') +
            (pieces.length > listed
              ? btn('moreLots', 'Show ' + Math.min(pageSize, pieces.length - listed) + ' more', 'pale')
              : '')
          : '<p>Place individual pieces or fill the sides of a road. Drag a piece to move it.</p>')
      )
    }
    if (tab === 'tasks')
      return (
        taskControls() +
        '<h3>Initial positions and goals</h3>' +
        localMap()
          .tasks[n].stock.map((c) => {
            const g = task().goals.find((a) => a.car === c.id)
            return row(
              'unit:' + c.id,
              c.id,
              [
                c.rail + ' · ' + format(c.x),
                c.timetable ? timetableSummary(c) : powered(c) ? vehicles[c.kind] : cargoLabel(c),
                ...(g?.work.map((o) => o.action + ' ' + o.site) ?? []),
                g?.rail,
              ]
                .filter(Boolean)
                .join(' → '),
              unitPaint(c),
            )
          })
          .join('') +
        btn('tool:car', '+ Place vehicle', 'pale') +
        '<p>Select a vehicle to set its starting load, work and final state. Leave goals empty for free shunting.</p>'
      )
    const yard = localMap()
    return (
      taskControls() +
      (yard.signals?.length
        ? '<h3>Main signals</h3>' +
          yard.signals
            .map((s) =>
              row(
                'piece:' + s.id,
                boundaryName(m, s),
                s.rail + ' '+arrow(m,s) + ' · ' + (lineAt(m, s)?.id ?? 'Free'),
              ),
            )
            .join('')
        : '') +
      (yard.shunts?.length
        ? '<h3>Shunting signals</h3>' +
          yard.shunts
            .map((s) =>
              row(
                'piece:' + s.id,
                s.id,
                s.rail + ' ' + (s.facing ? directionArrow(m, s, s.facing) : '↔') + ' · ' + format(s.x),
              ),
            )
            .join('')
        : '') +
      '<div class="trackOrder"><h3>Tracks</h3>' +
      (yard.stations?.length ? trackOrder(yard.stations[0]) : '') +
      '</div>' +
      listedTracks(yard)
        .filter((t) => t.start !== t.end)
        .map((t) =>
          row(
            'piece:' + t.id,
            t.id,
            format(t.end - t.start) +
              (t.through ? ' · Through' : '') +
              (t.wireBreaks?.length ? ' · Part wired' : t.wired ? ' · Wired' : ''),
          ),
        )
        .join('') +
      (!yard.tracks.length ? btn('tool:track', '+ Draw track', 'pale') : '') +
      (yard.curves?.length
        ? '<h3>Curves</h3>' +
          yard.curves
            .map((c) => row('piece:' + c.id, c.id, c.from + ' – ' + c.to + ' · ' + format(geometry(m, c).length)))
            .join('')
        : '') +
      (yard.diagonals?.length
        ? '<h3>Ladders and crossings</h3>' +
          yard.diagonals
            .map((d) => {
              const sections = diagonalSections(m, d)
              const wired = sections.filter((s) => s.wired).length
              return row(
                'piece:' + d.id,
                d.id,
                sections.length +
                  (sections.length === 1 ? ' section' : ' sections') +
                  (wired ? ' · ' + wired + ' wired' : ''),
              )
            })
            .join('')
        : '') +
      '<h3>Switches</h3>' +
      yard.switches.filter(p=>!incline(m,p))
        .map((p) => row('piece:' + p.id, p.id, (isTurn(p) ? '90° · ' : '') + p.from + ' → ' + p.to))
        .join('') +
      btn('tool:switch', '+ Draw diagonal', 'pale') +
      (yard.gates?.length
        ? '<h3>Gates and sheds</h3>' +
          yard.gates
            .map((g) => row('piece:' + g.id, g.id, (g.shed ? 'Shed · ' : '') + g.rail + ' · ' + format(g.x)))
            .join('')
        : '') +
      (yard.fences?.length
        ? '<h3>Fences</h3>' +
          yard.fences.map((f) => row('piece:' + f.id, f.id, format(Math.hypot(f.x2 - f.x, f.y2 - f.y)))).join('')
        : '') +
      '<h3>Sites</h3>' +
      yard.sites.map((s) => row('piece:' + s.id, s.id, (s.berth ? dockLabel(s.kind, s.berth) : sites[s.kind]) + ' · ' + s.rail)).join('') +
      '<h3>Roads</h3>' +
      yard.roads.map((r) => row('piece:' + r.id, r.id, format(Math.hypot(r.x2 - r.x, r.y2 - r.y)))).join('')
    )
  }
  function progress() {
    try {
      if (storage) return shiftStatus(m, n, storage)
    } catch {}
    return { saved: '', restart: false }
  }
  let checked: Layout | undefined,
    checkedTask: Task | undefined,
    errors: string[] = []
  function problemLink(error: string) {
    const id = error.replace(/^(Move|Electrify|Connect(?: destination)?) /, '').split(' ')[0]
    return allParts(m).some((p) => p.id === id) || task().stock.some((c) => c.id === id)
      ? btn('issue:' + id, esc(error), 'problemLink', 'Show ' + id + ' on plan')
      : esc(error)
  }
  // Keep a margin around the view so a short pan does not rebuild the street.
  function visibleLots(pieces: TownPiece[]) {
    const lots = svg.querySelector<SVGGElement>('[data-lots]')!
    const pending = svg.querySelector<SVGGElement>('[data-proposals]')
    let frame: Box | undefined
    let compact = false
    return (view: Box, metres: number) => {
      const small = network() || metres > 2.5
      if (
        frame &&
        small === compact &&
        frame.w <= view.w * 3 &&
        frame.h <= view.h * 3 &&
        Math.abs(frame.x - view.x) * 2 + view.w <= frame.w &&
        Math.abs(frame.y - view.y) * 2 + view.h <= frame.h
      )
        return
      compact = small
      frame = { ...view, w: view.w * 1.6, h: view.h * 1.6 }
      lots.innerHTML = townPlan(pieces, { frame, compact, chosen: part })
      if (pending) pending.innerHTML = townPlan(proposals, { frame, compact, proposed: true })
    }
  }
  function draw() {
    by('ghost').replaceChildren()
    by('coords').textContent = ''
    const snapBtn = root.querySelector<HTMLButtonElement>('[data-act="snap"]')!
    snapBtn.textContent = gridOn ? 'Snap · 3 m' : 'Snap off'
    snapBtn.setAttribute('aria-pressed', String(gridOn))
    const scenery = root.querySelector<HTMLButtonElement>('[data-act="scenery"]')!
    scenery.hidden = !railPlan() || (!m.town?.length && !m.terrain?.length)
    scenery.title = showScenery ? 'Hide scenery' : 'Show scenery'
    scenery.setAttribute('aria-label', scenery.title)
    scenery.setAttribute('aria-pressed', String(showScenery))
    scenery.querySelector('span')!.textContent = scenery.title
    by<HTMLInputElement>('yardName').value = m.name
    linker =
      tool === 'link'
        ? new LineTool(
            m,
            firstSignal,
            m.curves?.find((c) => c.id === part && c.line),
          )
        : undefined
    const planMap = linker?.map ?? shown()
    if (!planMap.roads.some((r) => r.id === street)) street = ''
    proposals =
      tool === 'populate'
        ? populate(
            m,
            planMap.roads.filter((r) => !street || street === r.id),
            fill,
          )
        : []
    clearance = tool === 'building' ? new Land(m) : undefined
    by('stationPicker').innerHTML = chooser()
    const officeHere = owner && !district() ? office(owner) : undefined
    const pieces = planMap.town ?? []
    const large = pieces.length + proposals.length > 250
    by('art').innerHTML = diagram(
      large ? { ...planMap, town: [] } : planMap,
      planMap.tasks[n],
      (tool === 'populate' ? street : '') || firstSignal || part,
      selected,
      undefined,
      network(),
      m,
      terrain(),
      tool === 'link',
      focusSection,
      officeHere ? [officeHere] : [],
      district() ? '' : switchMarks(m, owner, centres),
    )
    if (proposals.length)
      by('art').insertAdjacentHTML(
        'beforeend',
        '<g data-proposals="" pointer-events="none" opacity=".8">' +
          (large ? '' : townPlan(proposals, { proposed: true })) +
          '</g>',
      )
    paintLots = large ? visibleLots(pieces) : undefined
    view()
    svg.classList.toggle('resizeTracks', tool === 'select' && railPlan())
    by('hint').textContent = firstSignal
      ? 'Choose the second exit signal. WASD pans the map. Esc cancels.'
      : terrain() && tool === 'select'
        ? 'Select an area, then drag it or its gold handles. Pan with WASD or drag empty space.'
        : network() && tool === 'select'
          ? 'Select a station to edit its yard. Drag its name to move it. WASD pans the map.'
          : start?.tip
            ? 'Pick the new track end. WASD pans the map. Esc cancels.'
            : start
              ? 'Pick the second end. WASD pans the map. Esc cancels.'
              : tool === 'select' && m.tracks.some((t) => t.id === part)
                ? 'Drag a gold + to resize. Select a free end section and press Delete to remove it.'
                : help[tool]
    const hasStation = !!m.stations?.length
    by('launch').hidden = !hasStation
    root.querySelector<HTMLButtonElement>('[data-act="preview"]')!.disabled = !hasStation && !m.terrain?.length
    for (const b of root.querySelectorAll<HTMLButtonElement>('.tabs button')) {
      const key = b.dataset.act!
      b.hidden = key === 'terrain' ? !district() || !hasStation : key !== 'network' && district()
      if (key === 'network') b.textContent = district() ? 'Network' : '‹ Network'
    }
    for (const b of root.querySelectorAll<HTMLButtonElement>('#toolbar button,.tabs button')) {
      const k = b.dataset.act?.split(':')[1]
      if (k && k !== 'select')
        b.hidden = network()
          ? !networkTools.includes(k) || (k === 'link' && !hasStation)
          : terrain()
            ? !isTerrainTool(k)
            : town()
              ? !townTools.includes(k)
              : networkTools.includes(k) || isTerrainTool(k) || ['building', 'populate'].includes(k)
      b.classList.toggle('active', b.dataset.act === tab || b.dataset.act === 'tool:' + tool)
      if (b.dataset.act === 'undo') b.disabled = !undo.length
      if (b.dataset.act === 'redo') b.disabled = !redo.length
    }
    svg.style.cursor = tool === 'select' ? 'grab' : 'crosshair'
    by('inspector').innerHTML = form()
    if (checked !== m || checkedTask !== task()) {
      checked = m
      checkedTask = task()
      errors = [...problems(m, task()), ...townProblems(m)]
    }
    // An empty task is normal while drawing track. Offer a way to start
    // a train from the local plan and leave the network tools unobstructed.
    if (!task().stock.length && errors.length === 1) {
      by('launch').hidden = !railPlan() || tool !== 'select' || !!part || !planMap.tracks.length
      by('launch').innerHTML = btn('tool:car', 'Place a locomotive', 'gold')
      return
    }
    const { saved, restart } = progress()
    const label = saved
      ? 'Resume shift'
      : restart
        ? 'Restart shift'
        : task().goals.length
          ? 'Start shift'
          : 'Free shunt'
    by('launch').innerHTML =
      (errors.length
        ? '<p class="error">' + errors.slice(0, 2).map(problemLink).join('<br>') + '</p>'
        : '<small>' + esc(task().name) + '</small>') +
      (restart
        ? '<p id="ladderRestart" role="status">This shift used the old ladder routes and can’t resume with individual switches. Restarting keeps your old save.</p>'
        : '') +
      '<button class="gold" data-act="run" ' +
      (restart ? 'aria-describedby="ladderRestart" ' : '') +
      (errors.length ? 'disabled' : '') +
      '>' +
      label +
      '  →</button>'
  }
  function choose(id = '', car = '') {
    resetSelection()
    if (id && m.tracks.some((t) => t.id === id && t.start === t.end))
      id = m.switches.find((p) => p.from === id || p.to === id)?.id ?? id
    const arm = m.switches.find((p) => p.id === id)
    if (arm && incline(m, arm)) {
      focusRow = arm.from
      id = arm.to
    }
    part = id
    selected = car
    if (car) tab = 'tasks'
    else if (!network() && id) {
      if (m.terrain?.some((a) => a.id === id)) tab = 'terrain'
      else if (
        m.town?.some((p) => p.id === id) ||
        (town() && [...m.roads, ...(m.fences ?? [])].some((r) => r.id === id))
      )
        tab = 'town'
      else tab = 'layout'
    }
    const st = ownerAt(car ? get(task().stock, car).rail : id)
    if (st && st.id !== owner) {
      rememberView()
      owner = st.id
      if (!network()) fit()
    }
    by('inspector').scrollTop = 0
  }
  function changeId(old: string, id: string) {
    const track = m.tracks.find((t) => t.id === old)
    if (track?.station && id !== old && numbered(id)) delete get(m.stations!, track.station).numbering
    renameParts(m, new Map([[old, id]]))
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
  // Capture pending entries before station template changes rebuild the inspector.
  root.oninput = (event) => {
    const el = event.target as HTMLInputElement,
      key = el.dataset.field
    if (tool === 'station' && (key === 'newName' || key === 'newX' || key === 'newY')) newStation[key] = el.value
  }
  root.onchange = (event) => {
    const el = event.target as HTMLInputElement,
      key = el.dataset.field
    if (!key) return
    const val = el.value.trim(),
      v = Number(val),
      t = task()
    if (tool === 'station' && Object.hasOwn(newStation, key)) return
    if (tool === 'link' && key === 'lineUse') {
      newShuntingLine = val === 'shunting'
      draw()
      return
    }
    if (key === 'centres') {
      centres = clamp(Math.round(v / trackGrid) * trackGrid || minCentres, minCentres, maxCentres)
      draw()
      return
    }
    if (key === 'numbering') {
      edit(() => {
        const station = get(m.stations!, owner!)
        if (val === 'building') station.numbering = 'building'
        else delete station.numbering
      })
      return
    }
    if (key.startsWith('remote:')) {
      const id = key.split(':')[1]
      edit(() => {
        // Store the choice on all pieces of a shared control, so renaming
        // a road or removing one arm of a slip keeps the same setting.
        const road = crossingUnits(m).find((unit) => unit.id === id)
        const pieces = road
          ? m.roads.filter((r) => road.roads.includes(r.id))
          : junctions(m).find((j) => j.arms.some((p) => p.id === id))?.arms ?? [get(m.switches, id)]
        for (const piece of pieces) {
          if (v) delete piece.remote
          else piece.remote = false
        }
      })
      return
    }
    if (key.startsWith('sectionLength:')) {
      const tip = selectedTip(Number(key.split(':')[1]))
      if (!tip || !val || !Number.isFinite(v) || v < 0) {
        draw()
        message('Enter a length in metres.')
        return
      }
      changeEnd(tip, tip.anchor + tip.dir * v)
      return
    }
    if (key.startsWith('trackWire:')) {
      edit(() => {
        focusSection = Number(key.split(':')[1])
        setTrackWire(m, get(m.tracks, part), focusSection, !!v)
      })
      return
    }
    if (key.startsWith('section:')) {
      const [, index, property] = key.split(':')
      edit(() => {
        const d = get(m.diagonals!, part)
        const i = index === 'all' ? 'all' : Number(index)
        setSection(m, d, i, { [property]: val === 'auto' ? undefined : !!v })
        focusSection = i === 'all' ? -1 : i
        focusRow = ''
      })
      return
    }
    if (tool === 'signal' && (key === 'signalMode' || key === 'facing')) {
      if (key === 'signalMode') signalMode = val
      else signalFacing = v as ShuntSignal['facing']
      draw()
      return
    }
    if (part && key === 'at' && m.switches.some((p) => p.id === part)) {
      editSwitchwork(() => moveBlock(m, part, v - get(m.switches, part).at, gridOn))
      return
    }
    const rail = m.tracks.find((t) => t.id === part)
    if (tool === 'select' && rail && (key === 'start' || key === 'end')) {
      const dir = key === 'start' ? -1 : 1
      const tip = trackTip(m, rail, dir)
      if (tip && (v - tip.edge) * dir < 0) {
        if (val) changeEnd(tip, v)
        else draw()
        return
      }
    }
    if (
      tool === 'select' &&
      rail &&
      ['start', 'end', 'y'].includes(key) &&
      m.diagonals?.some((d) => d.automatic && d.station === rail.station)
    ) {
      editSwitchwork(() => {
        const attached = junctions(m).filter((j) => j.h === rail && j.d.automatic)
        if (key === 'y' && attached.length)
          throw Error('Remove the diagonal before moving ' + rail.id + ' to another row.')
        Object.assign(rail, { [key]: v })
        delete rail.support
        for (const d of m.diagonals!) if (d.automatic) fitDiagonal(m, d, rail)
        return rail.id
      })
      return
    }
    if (tool === 'building' && ['building', 'heading', 'variant'].includes(key)) {
      if (key === 'building') building = val as Building
      if (key === 'heading') facing = v
      if (key === 'variant') variant = v
      draw()
      return
    }
    if (tool === 'populate' && key === 'vehicles') {
      fill.vehicles = el.checked
      draw()
      return
    }
    if (tool === 'populate' && ['style', 'density', 'frontage', 'street'].includes(key)) {
      if (key === 'street') street = val
      else Object.assign(fill, { [key === 'frontage' ? 'side' : key]: val })
      draw()
      return
    }
    if (key === 'template') {
      source = val
      draw()
      return
    }
    if (key === 'axis') {
      axis = v
      return
    }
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
        if (key === 'side') side = v as Side
        if (key === 'kind') {
          kind = val as Vehicle
          startLoad = '0'
        }
        if (key === 'extension') extension = v <= 0 ? 0 : clamp(v, 14, 500)
        if (key === 'livery') livery = val as Livery
        if (key === 'startLoad') startLoad = val
        if (key === 'facility') {
          facility = val as Facility
          berth = undefined
          plant = ''
        }
        if (key === 'berth') berth = val ? val as Cargo : undefined
        if (key === 'plant') plant = val
      } else if (part) {
        const p = get(allParts(m), part)
        if ('kind' in p && p.kind === 'river' && (key === 'x' || key === 'y')) p.seed ??= terrainSeed(p)
        if ('name' in p) {
          if (key === 'stationName') p.name = val
          else if (key === 'office') {
            if (val === 'auto') delete p.office
            else p.office = val as OfficeKind
          } else
            moveStation(m, p, {
              x: key === 'stationX' ? snapValue(v) : p.x,
              y: key === 'stationY' ? snapValue(v) : p.y,
            })
        } else if (key === 'id') changeId(part, val)
        else if ('side' in p && key === 'kind') {
          p.kind = val as Facility
          delete p.berth
          delete p.plant
        } else if ('side' in p && key === 'berth') {
          if (val) p.berth = val as Cargo
          else delete p.berth
        } else if ('side' in p && key === 'plant') {
          if (val) p.plant = val
          else delete p.plant
        } else if (key === 'through' && ('start' in p || 'at' in p)) {
          if (v) p.through = true
          else delete p.through
        } else if (key === 'lineUse' && 'line' in p && p.line) {
          if (val === 'shunting') p.shunting = true
          else delete p.shunting
        } else if (key === 'wired' && ('start' in p || 'from' in p)) {
          if ('start' in p) {
            setTrackWire(m, p, 'all', !!v)
            focusSection = -1
          } else if (val === 'auto') delete p.wired
          else p.wired = !!v
        } else {
          if('start' in p) delete p.support
          Object.assign(p, { [key]: ['rail', 'to', 'from', 'kind', 'building', 'crop', 'rows'].includes(key) ? val : v })
        }
      } else if (selected) {
        const c = get(t.stock, selected)
        if (key === 'unit') {
          for (const g of t.goals) if (g.car === selected) g.car = val
          c.id = selected = val
        } else if (key === 'vehicle') {
          c.kind = val as Vehicle
          delete c.livery
          delete c.timetable
          c.loaded = false
          delete c.cargo
          t.goals = t.goals.filter((g) => g.car !== selected)
        } else if (key === 'rail') {
          c.rail = val
          choose('', c.id)
        } else if (key === 'x') c.x = v
        else if (key.startsWith('timed:')) changeSchedule(c.timetable!, key, val)
        else if (key === 'livery') c.livery = val as Livery
        else if (key === 'loaded') {
          c.loaded = val !== '0'
          if (['0', '1'].includes(val)) delete c.cargo
          else c.cargo = val as Cargo
        } else {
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
          if (key.startsWith('site:')) {
            const a = g.work[idx]
            a.site = val
            const ops = actions(get(m.sites, val), c.kind)
            if (!ops.includes(a.action)) a.action = ops[0]
          }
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
      const data = readLayout(await f.text(), stationUpload ? undefined : storage)
      if (stationUpload) {
        groupYard(data)
        if (!data.stations?.length) throw Error('No station tracks found.')
        template = data
        source = data.stations[0].id
        draw()
      } else replace(data)
    } catch (e) {
      message('Could not open file. ' + (e as Error).message)
    }
  }
  // Loading the 3D scene is optional. Keep the plan and JSON controls
  // available if a scene cannot load, for example after a Pages update.
  async function launch<T>(load: Promise<T>, show: (scene: T) => void, failure: string) {
    const loading = dialog('Loading 3D view…', '', 'Cancel')
    let scene: T
    try {
      scene = await load
    } catch {
      if (loading.open) {
        loading.close()
        message('Could not load the 3D view. Save JSON and reload to try again.')
      }
      return
    }
    if (!loading.open) return
    loading.close()
    try {
      show(scene)
    } catch (e) {
      message(failure + ' ' + (e as Error).message)
    }
  }
  function showPreview(...args: Parameters<typeof previewYard>) {
    void launch(import('./preview'), ({ previewYard }) => previewYard(...args), 'Cannot preview.')
  }
  function showExample(map: Layout) {
    showPreview(map, map.tasks[0], { x: 0, y: 0 }, map.stations?.[0]?.id, '', '', [], {
      load: () => replace(map),
    })
  }
  function confirmRemoval(title: string, affected: string[], apply: () => void) {
    if (!affected.length) return apply()
    dialog(
      title,
      '<p>Also removes</p><ul>' +
        affected.map((a) => '<li>' + esc(a) + '</li>').join('') +
        '</ul><p>Undo restores the whole edit.</p>',
      'Delete together',
      apply,
    )
  }
  function selectedTip(index: number) {
    const t = get(m.tracks, part)
    const dir = sectionSide(m, t, index)
    if (dir) return trackTip(m, t, dir)
  }
  function changeEnd(tip: TrackTip, x: number) {
    const { id, dir, edge, anchor, index } = tip
    if (Math.abs(x - edge) < 1e-5) {
      draw()
      return
    }
    const extend = (x - edge) * dir > 0
    const remove = index >= 0 && Math.abs(x - anchor) < 1e-5
    let result
    try {
      if (!extend) result = shortenTrack(m, id, dir, x)
    } catch (e) {
      draw()
      message((e as Error).message)
      return
    }
    const { map, affected = [] } = result ?? {}
    if (affected.length) draw()
    confirmRemoval((remove ? 'Delete section of ' : 'Shorten ') + id + '?', affected, () => {
      edit(() => {
        const before = baseline()
        let focus = id
        if (map) m = map
        else {
          const t = get(m.tracks, id)
          focus = drawStraight(m, plan(t, edge), plan(t, x), t.station, t, gridOn)
        }
        if (!affected.length) {
          const conflict = blockConflict(m, before)
          if (conflict) throw Error(conflict)
        }
        choose(remove ? '' : focus)
        if (!remove)
          focusSection = extend ? (trackTip(m, get(m.tracks, focus), dir)?.index ?? -1) : index
      })
    })
  }
  function tipPosition(tip: TrackTip, p: Point) {
    const t = get(m.tracks, tip.id)
    const at = local(t, p)
    if ((at.x - tip.edge) * tip.dir > 0) {
      const match = trackEnd(p)
      if (
        match &&
        match.rail !== t &&
        heading(match.rail) % 2 === heading(t) % 2 &&
        Math.abs(local(t, match).y - t.y) < 1e-5
      )
        return local(t, match).x
    }
    return dragTip(tip, snapValue(at.x), gridOn)
  }
  function previewTip(tip: TrackTip, p: Point) {
    const { id, dir, edge, anchor, label, index } = tip
    const t = get(m.tracks, id)
    const x = tipPosition(tip, p)
    const path = pathLine(plan(t, edge), plan(t, x))
    const remove = index >= 0 && x === anchor
    const mark = pathLine(plan(t, x, t.y - 3), plan(t, x, t.y + 3))
    by('ghost').innerHTML =
      ((x - edge) * dir >= 0
        ? way(path, true)
        : `<path d="${path}" stroke="#c53d21" stroke-width="5.6" stroke-dasharray="2 .6"/>`) +
      (remove ? '' : `<path d="${mark}" stroke="#932f1a" stroke-width="1.5" stroke-linecap="round"/>`)
    by('coords').textContent =
      id +
      ' · ' +
      (remove
        ? 'Delete section ' + label[0].toLowerCase() + label.slice(1)
        : (index >= 0 ? label + ' · ' : '') + format(Math.abs(x - anchor)))
  }
  function act(command: string) {
    const [cmd, id] = command.split(':'),
      t = task()
    message()
    switch (cmd) {
      case 'moreLots':
        listed += pageSize
        by('inspector').innerHTML = form()
        return
      case 'area': {
        const a = get(m.terrain!, id)
        choose(id)
        const b = lineBox(a)
        focus = { x: b.x, y: b.y, w: Math.max(104, b.w * 1.35), h: Math.max(80, b.h * 1.35) }
        scale = 1
        break
      }
      case 'newShape': {
        const area = get(m.terrain!, id)
        edit(() => {
          area.seed = nextShape(area)
        })
        return
      }
      case 'locate': {
        tab = 'town'
        const p = get(m.town!, id)
        choose(id)
        focus = { x: p.x, y: p.y, w: 130, h: 88 }
        scale = 1
        break
      }
      case 'fillRoad':
        resetSelection()
        tab = 'town'
        tool = 'populate'
        street = id
        break
      case 'shuffle':
        fill.seed++
        break
      case 'applyLots':
        if (!proposals.length) return
        edit(() => {
          ;(m.town ??= []).push(...proposals)
          resetSelection()
        })
        return
      case 'addBuilding': {
        const station = stationBuilding(m, get(m.sites, id))
        if (station && !m.town?.includes(station))
          edit(() => {
            ;(m.town ??= []).push(station)
            choose(station.id)
          })
        return
      }
      case 'catalogue': {
        const p = m.town?.find((q) => q.id === part)
        catalogue(p?.building ?? building, p?.variant ?? variant, (type, look) => {
          if (p) edit(() => Object.assign(p, { building: type, variant: look }))
          else {
            building = type
            variant = look
            draw()
          }
        })
        return
      }
      case 'staffOffice':
        edit(() => staffOffice(m, get(m.town!, part)))
        return
      case 'copyLot': {
        const p = get(m.town!, part)
        building = p.building
        facing = p.heading
        variant = p.variant
        resetSelection()
        tool = 'building'
        break
      }
      case 'nextLot':
      case 'rotateLot': {
        const rotate = cmd === 'rotateLot'
        const p = m.town?.find((q) => q.id === part)
        if (p) {
          edit(() => {
            if (rotate) p.heading = (p.heading + 1) % 4
            else p.variant = (p.variant + 1) % 6
          })
          return
        }
        if (tool !== 'building') return
        if (rotate) facing = (facing + 1) % 4
        else variant = (variant + 1) % 6
        break
      }
      case 'addRun': {
        const { from, to } = continuation(id, command.split(':')[2])
        layDiagonal(from, to)
        return
      }
      case 'replaceBlock':
        editSwitchwork(() => replaceBlock(m, id, command.split(':')[2] as Shape, gridOn))
        return
      case 'flipBlock': {
        const p = get(m.switches, id)
        editSwitchwork(() =>
          replaceBlock(m, id, ends(m, p).every((e) => !e.stub) ? 'crossover' : 'turnout', gridOn, true),
        )
        return
      }
      case 'shiftBlock':
        editSwitchwork(() => moveBlock(m, id, trackGrid * Number(command.split(':')[2]), gridOn), focusRow)
        return
      case 'closer':
      case 'wider':
        centres = clamp(centres + (cmd === 'closer' ? -trackGrid : trackGrid), minCentres, maxCentres)
        break
      case 'parallel': {
        const { a, b } = parallelTarget(command)
        const drawing = tool === 'track'
        edit(() => {
          const before = baseline()
          const lots = new Set(townProblems(m))
          const added = drawStraight(m, a, b, owner, undefined, gridOn)
          const issue = blockConflict(m, before) ?? townProblems(m).find((s) => !lots.has(s))
          if (issue) throw Error(issue)
          choose(added)
          if (drawing) tool = 'track'
          const r = svg.viewBox.baseVal
          const t = get(m.tracks, added)
          if (heading(t) % 2) focus.x += a.x - clamp(a.x, r.x + r.width * 0.1, r.x + r.width * 0.9)
          else focus.y += a.y - clamp(a.y, r.y + r.height * 0.1, r.y + r.height * 0.9)
        })
        return
      }
      case 'extendTip': {
        const t = get(m.tracks, id)
        resetSelection()
        tool = 'track'
        const dir = command.split(':')[2] === '1' ? 1 : -1
        start = { ...plan(t, dir === 1 ? t.end : t.start), tip: trackTip(m, t, dir) }
        break
      }
      case 'through':
        editSwitchwork(
          () => addThrough(m, get(m.switches, id), get(m.tracks, command.split(':')[2]), gridOn),
          command.split(':')[2],
        )
        return
      case 'endBranch':
        editSwitchwork(() => endBranch(m, get(m.switches, id), get(m.tracks, command.split(':')[2]), gridOn))
        return
      case 'grow':
      case 'trim': {
        const [, , sign, mode] = command.split(':')
        const sense = Number(sign) as Side
        editSwitchwork(() => {
          const d = get(m.diagonals ?? [], id)
          return cmd === 'grow' ? grow(m, d, sense, mode === 'through', gridOn) : removeRow(m, d, sense)
        })
        return
      }
      case 'routes': {
        const [, , rail, mode] = command.split(':')
        editSwitchwork(() =>
          changeRoutes(
            m,
            junctions(m).find((j) => j.d.id === id && j.h.id === rail)!,
            mode as Routes,
            gridOn,
          ),
        rail)
        return
      }
      case 'combineTurnout':
        editSwitchwork(() => collapseLadder(m, get(m.diagonals ?? [], id), gridOn))
        return
      case 'snap':
        gridOn = !gridOn
        draw()
        return
      case 'home':
        location.assign('./')
        return
      case 'help':
        editorHelp()
        return
      case 'new':
        axis = 0
        extension = 0
        gridOn = true
        replace(blank())
        return
      case 'examples':
        browseExamples(replace, showExample)
        return
      case 'office': {
        const o = office(id)
        if (!o) return
        if (owner !== id || district()) zoomStation(id, true)
        choose(o.lot.id)
        centreOn(o.lot, 132, 88)
        return
      }
      case 'pinOffice': {
        const o = office(id)
        if (o && !o.placed) edit(() => placeOffice(o.lot))
        return
      }
      case 'details':
      case 'network':
        rememberView()
        tab = 'network'
        resetSelection()
        if (cmd === 'details') choose(id)
        else if (!m.stations?.length) tool = 'station'
        fit()
        break
      case 'zoom':
        zoomStation(id)
        return
      case 'atStation': {
        const coordinate = (key: string) => root.querySelector<HTMLInputElement>('[data-field="' + key + '"]')!
        const x = coordinate('newX'),
          y = coordinate('newY')
        x.required = y.required = true
        if (x.reportValidity() && y.reportValidity()) addStation(grid({ x: x.valueAsNumber, y: y.valueAsNumber }))
        return
      }
      case 'showLine':
        locate(places(m, n).find((p) => p.group === 'network' && p.id === id)!)
        return
      case 'reroute': {
        const line = get(m.curves!, id)
        const path = alternative(m, line)
        if (!path) return message('No other clear route between these ends.')
        edit(() => {
          line.alignment = path.alignment
        })
        keepLineInView()
        return
      }
      case 'moveEnd':
        firstSignal = id
        tool = 'link'
        break
      case 'applyLines': {
        const change = linker?.change
        if (!change) return
        edit(() => {
          m = change.map
          selectLine(change.link.id)
        })
        keepLineInView()
        return
      }
      case 'cancelLines':
        break
      case 'startLink':
        rememberView()
        resetSelection()
        tab = 'network'
        tool = 'link'
        fit()
        connect(id)
        return
      case 'port':
        connect(id)
        return
      case 'half': {
        const c = get(joins(m), part)
        const tip = nextQuarter(m, c)
        if (!tip) return
        const { track, dir, end } = tip
        editSwitchwork(() => connectCurve(m, track, dir, end, 0, true))
        fit()
        return
      }
      case 'useStation':
      case 'import':
        stationUpload = cmd === 'useStation'
        file.click()
        return
      case 'stationFile':
      case 'export': {
        const data = cmd === 'stationFile' ? stationFile(m, id) : m
        const a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([output(data)], { type: 'application/json' }))
        a.download = data.name.replace(/[^\p{L}\d-]+/gu, '-') + '.json'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 3000)
        return
      }
      case 'in':
      case 'out':
        zoomBy(cmd === 'in' ? 1.4 : 1 / 1.4)
        return
      case 'scenery':
        showScenery = !showScenery
        draw()
        return
      case 'fit':
        fit()
        return
      case 'issue': {
        const match = places(m, n).find((p) => p.id === id && (p.task === undefined || p.task === n))
        if (match) locate(match)
        return
      }
      case 'find':
        findPlace(places(m, n), focus, locate, (p) => {
          if (tool === 'select') resetSelection()
          centreOn(p, 320, 176)
        })
        return
      case 'undo':
      case 'redo': {
        const a = cmd === 'undo' ? undo : redo,
          b = cmd === 'undo' ? redo : undo
        if (a.length) {
          b.push(snapshot())
          restore(a.pop()!)
          persist()
          draw()
        }
        return
      }
      case 'tool': {
        if (district() && id !== 'select' && !networkTools.includes(id) && !isTerrainTool(id)) return
        const base = id === 'track' && m.tracks.find((t) => t.id === part)
        resetSelection()
        if (base) part = base.id
        tool = id as Tool
        if (tool === 'car' && !t.stock.some(powered)) kind = 'diesel'
        if (tool === 'populate') street = ''
        if (!network() && !town() && !terrain()) tab = tool === 'car' ? 'tasks' : 'layout'
        break
      }
      case 'cancel':
        if (linker?.previous) choose(linker.previous.id)
        else resetSelection()
        break
      case 'layout':
      case 'town':
      case 'terrain':
      case 'tasks': {
        if (cmd !== 'terrain' && (district() || !owner)) return
        tab = cmd
        resetSelection()
        break
      }
      case 'unit':
        choose('', id)
        break
      case 'piece':
        choose(id)
        break
      case 'section': {
        const i = command.split(':')[2]
        focusSection = i === 'all' ? -1 : Number(i)
        focusRow = ''
        draw()
        return
      }
      case 'deleteEnd': {
        const tip = selectedTip(focusSection)
        if (tip) changeEnd(tip, tip.anchor)
        else message('Select a section at a free track end to delete it.')
        return
      }
      case 'cutRun':
      case 'remove': {
        const cut = cmd === 'cutRun'
        const target = cut ? id : part
        if (!network() && m.stations?.some((st) => st.id === target)) {
          message('Every station needs a building. Drag it to move it.')
          return
        }
        let result
        try {
          result = removal(m, target, cut ? Number(command.split(':')[2]) : undefined)
        } catch (e) {
          return message((e as Error).message)
        }
        const { map, affected, focus } = result
        const apply = () => {
          if (cut) {
            editSwitchwork(() => {
              m = map
              return focus ?? ''
            })
            return
          }
          edit(() => {
            if (m.stations?.some((s) => s.id === target)) views.delete(target)
            m = map
            resetSelection()
          })
        }
        confirmRemoval(cut ? 'Remove section of ' + target + '?' : 'Delete ' + target + '?', affected, apply)
        return
      }
      case 'removeUnit':
        edit(() => {
          t.stock = t.stock.filter((c) => c.id !== selected)
          t.goals = t.goals.filter((g) => g.car !== selected)
          resetSelection()
        })
        return
      case 'schedule':
      case 'removeCall':
      case 'appendCall':
      case 'fitTimes':
      case 'retime':
      case 'dropSchedule':
      case 'startHere':
        edit(() => {
          const c = get(t.stock, selected)
          scheduleAction(m, t, c, cmd, +id)
          if (cmd === 'startHere') choose('', c.id)
        }, false)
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
          const ops = actions(s, c.kind)
          g.work.push({ site: s.id, action: full && ops.includes('unload') ? 'unload' : ops[0] })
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
      case 'preview': {
        if (!m.stations?.length && !m.terrain?.length) return
        const { width, height } = svg.viewBox.baseVal
        const frame = { x: focus.x, y: focus.y, w: width, h: height }
        const plan = linker?.change?.map ?? m
        showPreview(plan, plan.tasks[n], frame, owner, part, selected, proposals, {
          edit: (id) => act((m.stations?.some((s) => s.id === id) ? 'office:' : 'locate:') + id),
          centre: terrain() || network(),
        })
        return
      }
      case 'run': {
        if (problems(m, t).length || townProblems(m).length) return
        const { saved } = progress()
        persist()
        void launch(
          import('./play'),
          ({ play }) => {
            const stop = play(m, n, saved, () => {
              root.hidden = false
              draw()
            })
            if (stop) root.hidden = true
          },
          'Could not start shift.',
        )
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
  const activePlan = () => !root.hidden && !document.querySelector('dialog[open]')
  const mapPan = keyboardPan(activePlan, (dx, dy) => {
    if (!svg.clientWidth) return
    const k = svg.viewBox.baseVal.width / svg.clientWidth
    focus.x += dx * k
    focus.y += dy * k
    // Keep a mouse drag relative to its original point as the view moves.
    if (down) {
      down.cx += dx * k
      down.cy += dy * k
      down.drag = true
    }
    view()
    if (cursor) movePointer(cursor)
  })
  window.addEventListener('keydown', (e) => {
    if (!activePlan() || editingField(e.target) || mapPan.keydown(e)) return
    if (e.code === 'KeyH' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) act('help')
    if (e.code === 'Escape') {
      cancelDrag()
      act('cancel')
    }
    if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ') {
      e.preventDefault()
      act(e.shiftKey ? 'redo' : 'undo')
    }
    if (e.code === 'KeyV' && !e.repeat && !e.metaKey && !e.ctrlKey) act('preview')
    if (e.code === 'KeyF' && !e.metaKey && !e.ctrlKey) act('fit')
    if (!e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === '/' && !e.repeat) {
        e.preventDefault()
        act('find')
      }
      if (e.key === '+' || e.key === '=') act('in')
      if (e.key === '-') act('out')
    }
    if (e.code === 'KeyR' && !e.metaKey && !e.ctrlKey) act('rotateLot')
    if (e.code === 'Delete' || e.code === 'Backspace') {
      if (e.repeat || (tool !== 'select' && (tool !== 'switch' || start))) return
      e.preventDefault()
      if (focusSection >= 0 && m.tracks.some((t) => t.id === part)) {
        act('deleteEnd')
        return
      }
      // Selecting between rows cuts just that section.
      const selectedRun = m.diagonals?.find((d) => d.automatic && d.id === part)
      if (selectedRun && focusSection >= 0 && rowsOn(m, selectedRun).length > 2) {
        act('cutRun:' + part + ':' + focusSection)
        return
      }
      const rows = part ? junctions(m) : []
      const row = rows.find((j) => j.arms.some((a) => a.id === part) || (part === j.d.id && focusRow === j.h.id))
      if (row?.d.automatic) {
        const group = rowsOn(m, row.d)
        const end = terminal(row)
        if (group.length > 2 && end) act('cutRun:' + row.d.id + ':' + (end === 1 ? group.length - 2 : 0))
        else if (group.length > 2) message('Select a section to remove in the side panel.')
        else act('remove')
        return
      }
      if (row && rows.filter((j) => j.d === row.d).length > 2) {
        const end = terminal(row)
        if (end) act('trim:' + row.d.id + ':' + end)
        else if (row.arms.length) act('routes:' + row.d.id + ':' + row.h.id + ':diamond')
        else message('No slip on ' + row.h.id + '. Select ' + row.d.id + ' to remove the diagonal.')
        return
      }
      if (part) act('remove')
      if (selected) act('removeUnit')
    }
  })
  type Cursor = Pick<MouseEvent, 'clientX' | 'clientY'>
  let cursor: Cursor | undefined
  const point = (ev: Cursor) => {
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
    return { x: p.x, y: p.y }
  }
  // Pointer capture sends drags to the SVG itself. Resolve the visible
  // rail or exit under the pointer for both the preview and the drop.
  const lineHit = (ev: Cursor) =>
    linker
      ? document.elementFromPoint(ev.clientX, ev.clientY)?.closest<SVGElement>('[data-piece]')?.dataset.piece
      : undefined
  const trackEnd = (pos: Point) => {
    const candidates = localMap().tracks.flatMap((rail) =>
      ([1, -1] as const).map((dir) => ({ rail, dir, ...plan(rail, dir === 1 ? rail.end : rail.start) })),
    )
    const dist = (q: Point) => Math.hypot(q.x - pos.x, q.y - pos.y)
    return candidates
      .filter((q) => dist(q) <= 4.3 && (q.rail.end !== q.rail.start || tipDirection(m, q.rail) === q.dir))
      .sort((a, b) => dist(a) - dist(b))[0]
  }
  // Use exactly the same snapped point on mouse-down, in the preview
  // and at commit. A free tangent still takes priority at a buffer.
  function curveStart(p: Point) {
    const end = trackEnd(p)
    if (end) return { ...end, at: undefined }
    if (tool !== 'turn') return
    return localMap()
      .tracks.flatMap((rail) => {
        const q = local(rail, p)
        const at = snapValue(q.x)
        const distance = Math.abs(q.y - rail.y)
        if (distance > 4.3 || at <= rail.start || at >= rail.end) return []
        return [{ ...plan(rail, at), rail, at, distance, dir: 1 as Side }]
      })
      .sort((a, b) => a.distance - b.distance)[0]
  }
  function curvePreview(a: Point, b: Point) {
    let from = curveStart(a)!
    // Starting at the free end of the perpendicular rail is the same
    // gesture in reverse. The switch always belongs to the through rail.
    if (tool === 'turn' && from.at === undefined) {
      const other = curveStart(b)
      if (other?.at !== undefined && heading(other.rail) % 2 !== heading(from.rail) % 2) {
        const q = local(other.rail, a)
        const at = q.x - Math.sign(q.x - other.at) * Math.abs(q.y - other.rail.y)
        from =
          Math.abs(at - other.at) <= 4.3 && at > other.rail.start && at < other.rail.end
            ? { ...other, ...plan(other.rail, at), at }
            : other
        b = a
      }
    }
    const dir = from.at === undefined ? from.dir : local(from.rail, b).x < from.at ? -1 : 1
    const d = designCurve(m, from.rail, dir, b, extension, tool === 'turn', gridOn, from.at)
    const { shape } = d
    let error = d.error
    if (!error && tool === 'turn') {
      const ghost = {
        ...m,
        tracks: [...m.tracks],
        switches: [...m.switches],
        curves: [...(m.curves ?? [])],
        signals: m.signals?.map((s) => ({ ...s })),
      }
      connectCurve(ghost, from.rail, dir, b, extension, true, gridOn, from.at)
      error = blockConflict(ghost, baseline()) ?? ''
    }
    const path = Array.from({ length: 61 }, (_, i) => {
      const p = shape.at((i * shape.length) / 60)
      return (i ? 'L' : 'M') + p.z + ' ' + -p.x
    }).join('')
    let html = error
      ? `<path d="${shape.reason ? pathLine(from, b) : path}" fill="none" stroke="#b53f23" stroke-width="1.25" stroke-dasharray="2 1"/>`
      : way(path, true) +
        (d.existing ? '' : way(pathLine(plan(d.to, d.to.start), plan(d.to, d.to.end)), true))
    if (from.at !== undefined)
      html += `<circle cx="${from.x}" cy="${from.y}" r="2" fill="#ffda62" stroke="${error ? '#b53f23' : '#15554e'}" stroke-width=".58"/>`
    return { from, dir, target: b, shape, error, html }
  }
  const snapValue = (x: number) => (gridOn ? Math.round(x / trackGrid) * trackGrid : digits(x))
  const snap = (pos: Point, moving?: Unit): { x: number; y: number; rail?: Rail } => {
    let x = snapValue(pos.x),
      y = snapValue(pos.y)
    if (tool === 'fence') {
      const anchors = [
        ...fencePosts(localMap()),
        ...(localMap().fences ?? []).flatMap((f) => [
          { x: f.x, y: f.y },
          { x: f.x2, y: f.y2 },
        ]),
      ]
      const d = (p: Point) => Math.hypot(pos.x - p.x, pos.y - p.y)
      const anchor = anchors.sort((a, b) => d(a) - d(b))[0]
      if (anchor && d(anchor) < 2.75) return anchor
      y = snapValue(pos.y)
      for (const gate of localMap().gates ?? [])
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
      const end = start ? trackEnd(pos) : curveStart(pos)
      if (end) return end
      if (!start || tool === 'turn') return { x, y: snapValue(pos.y) }
      const r = trackEnd(start)!.rail,
        a = local(r, pos)
      return plan(r, snapValue(a.x), snapValue(a.y))
    }
    if (tool === 'track') {
      if (!start) return trackEnd(pos) ?? { x, y }
      const existing = trackEnd(start)
      const other = trackEnd(pos)
      if (
        other &&
        (other.rail !== existing?.rail || other.dir !== existing.dir) &&
        (!existing || heading(existing.rail) % 2 === heading(other.rail) % 2) &&
        Math.abs(local(other.rail, start).y - other.rail.y) < 1e-5
      )
        return other
      if (existing) {
        const r = existing.rail
        return plan(r, snapValue(local(r, pos).x))
      }
      return Math.abs(pos.y - start.y) > Math.abs(pos.x - start.x)
        ? { x: start.x, y: snapValue(pos.y) }
        : { x, y: start.y }
    }
    if (tool === 'road' && gridOn) ({ x, y } = snapRoad(localMap().roads, { x, y }))
    if (start) {
      if (tool === 'road' && Math.abs(start.y - y) > Math.abs(start.x - x)) x = start.x
      else y = start.y
    }
    if (tool === 'road') return { x, y }
    const matches = localMap()
      .tracks.map((rail) => ({ rail, p: local(rail, pos) }))
      .filter(({ rail, p }) => p.x >= rail.start - 2 && p.x <= rail.end + 2 && Math.abs(p.y - rail.y) <= 7)
    const bestMatch = matches.sort((a, b) => Math.abs(a.p.y - a.rail.y) - Math.abs(b.p.y - b.rail.y))[0]
    const rail = bestMatch?.rail
    if (rail) {
      x = snapValue(bestMatch.p.x)
      y = rail.y
      if (tool === 'car' || moving) {
        const half = size(moving ?? { kind }) / 2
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
  const grid = (p: Point) => ({ x: snapValue(p.x), y: snapValue(p.y) })
  function blockMove(id: string, from: Point, to: Point) {
    const branch = m.switches.find((p) => p.id === id)
    const rail = branch ? get(m.tracks, branch.from) : get(m.diagonals ?? [], id)
    const p = rotate(-heading(rail), to.x - from.x, to.y - from.y)
    return { id, dx: snapValue(p.x), dy: snapValue(p.y), from, to }
  }
  function switchGuide(a: NonNullable<ReturnType<typeof diagonalStart>>) {
    const t = get(m.tracks, a.rail)
    const circle = (p: Point, r: number, fill: string) =>
      '<circle cx="' +
      p.x +
      '" cy="' +
      p.y +
      '" r="' +
      r +
      '" fill="' +
      fill +
      '" stroke="#0f594e" stroke-width=".58"/>'
    let html = circle(a.point, 2.4, '#ffce48')
    const length = Math.max(4, Math.min(48, Math.ceil(svg.viewBox.baseVal.width / 23)))
    for (const dir of [-1, 1])
      for (const side of [-1, 1]) {
        const row = (i: number) => plan(t, a.at + dir * slipSlope * trackGrid * i, t.y + side * trackGrid * i)
        html +=
          '<path stroke="#166456" stroke-width=".6" stroke-dasharray="2 2" d="' +
          pathLine(a.point, row(length)) +
          '"/>'
        for (let i = minCentres / trackGrid; i <= length; i++)
          html += circle(row(i), (i * trackGrid) % centres === 0 ? 1.5 : 1, 'white')
      }
    return html
  }
  function previewBlock(point: Point, moving?: ReturnType<typeof blockMove>) {
    const target = by('switchPreview')
    if (target) target.textContent = ''
    let html = ''
    let label = ''
    const anchor = !moving && diagonalStart(m, start ?? point, owner, gridOn)
    if (
      !moving &&
      (!start ||
        !anchor ||
        Math.abs(local(get(m.tracks, anchor.rail), point).y - get(m.tracks, anchor.rail).y) < minCentres / 2)
    ) {
      by('ghost').innerHTML = anchor ? switchGuide(anchor) : ''
      by('coords').textContent = anchor ? anchor.rail + ' · ' + format(anchor.at) : 'Start on a straight track'
      return
    }
    const ghost = structuredClone({ ...m, town: [], terrain: [] })
    try {
      const id = moving
        ? moveBlock(ghost, moving.id, moving.dx, gridOn, moving.dy, moving)
        : drawDiagonal(ghost, start!, point, owner, gridOn).id
      const sw = ghost.switches.find((p) => p.id === id)
      const d = sw ? incline(ghost, sw) : ghost.diagonals?.find((d) => d.id === id)
      const group = ghost.switches.filter((p) => (d ? p.to === d.id : p === sw))
      const error = blockConflict(ghost, baseline())
      const colour = error ? '#b53f23' : '#087557'
      const path = (line: string) =>
        '<path fill="none" stroke="' +
        colour +
        '" stroke-width="3.6" d="' +
        line +
        '"/><path fill="none" stroke="#fff9cd" stroke-width=".66" d="' +
        line +
        '"/>'
      const joints = junctions(ghost)
      if (d) {
        const range = planEnds(d, joints)
        html += path(pathLine(plan(d, range.start), plan(d, range.end)))
      }
      for (const row of ghost.tracks) {
        const original = m.tracks.find((t) => t.id === row.id)
        const old =
          original && heading(original) !== heading(row)
            ? { ...original, heading: row.heading, start: -original.end, end: -original.start, y: -original.y }
            : original
        if (!old || old.start !== row.start || old.end !== row.end || old.y !== row.y) {
          if (row.start === row.end) {
            const q = plan(row, row.start)
            html +=
              '<circle cx="' +
              q.x +
              '" cy="' +
              q.y +
              '" r="2.35" stroke="' +
              colour +
              '" fill="#ffda62" stroke-width=".7"/>'
          } else if (!old || old.support) html += path(pathLine(plan(row, row.start), plan(row, row.end)))
          else
            for (const end of ['start', 'end'] as const)
              if (old[end] !== row[end]) html += path(pathLine(plan(old, old[end]), plan(row, row[end])))
        }
      }
      if (!d)
        for (const r of group) {
          const l = ends(ghost, r)[0].length
          html += path(
            Array.from({ length: 45 }, (_, i) => {
              const a = project(ghost, { rail: r.id, x: (i * l) / 44 })
              return (i ? 'L' : 'M') + a.x + ' ' + a.y
            }).join(''),
          )
        }
      if (d && target) {
        const rows = rowsOn(ghost, d)
        target.innerHTML = error
          ? '<p class="error">' + esc(error) + '</p>'
          : rows
              .map(
                (j) =>
                  '<div class="switchRow"><b>' + esc(j.h.id) + '</b><span>' + rowLabel(ghost, j) + '</span></div>',
              )
              .join('')
        for (const j of rows) {
          const q = plan(j.h, j.x)
          html +=
            '<circle cx="' +
            q.x +
            '" cy="' +
            q.y +
            '" r="2.1" stroke="' +
            colour +
            '" stroke-width=".68" fill="#ffda62"/>'
        }
      }
      label =
        error ||
        (moving ? 'Move ' + id : 'Diagonal · 1 in 5') + ' · ' + [...new Set(group.map((p) => p.from))].join(' / ')
    } catch (error) {
      label = (error as Error).message
      if (target) target.textContent = label
      html = '<circle fill="#bd4124" cx="' + point.x + '" cy="' + point.y + '" r="3"/>'
    }
    by('ghost').innerHTML = html
    by('coords').textContent = label
  }
  const ownerAt = (id?: string) => {
    const part = allParts(m).find((t) => t.id === id)
    if (!part) return
    if ('name' in part) return part
    if ('line' in part || ('kind' in part && 'x2' in part)) return
    const station =
      'station' in part
        ? part.station
        : 'from' in part
          ? get(m.tracks, part.from).station
          : 'rail' in part
            ? get(m.tracks, part.rail).station
            : undefined
    return m.stations?.find((t) => t.id === station)
  }
  function addStation(q: Point) {
    edit(() => {
      owner = source ? copyStation(m, template ?? m, source, q) : placeStation(m, q, axis)
      if (newStation.newName.trim()) get(m.stations!, owner).name = newStation.newName.trim()
      choose(owner)
    })
    if (tool !== 'station') {
      const view = svg.viewBox.baseVal
      if (q.x < view.x || q.x > view.x + view.width || q.y < view.y || q.y > view.y + view.height) fit()
    }
  }
  function continuation(id: string, side: string) {
    const rows = rowsOn(m, get(m.diagonals!, id))
    const dir = side === '1' ? 1 : -1
    const end = dir === 1 ? rows.at(-1)! : rows[0]
    return { from: plan(end.h, end.x), to: nextRow(end, dir, centres, m) }
  }
  function layDiagonal(from: Point, to: Point) {
    const drawing = tool === 'switch'
    edit(() => {
      const before = baseline()
      const result = drawDiagonal(m, from, to, owner, gridOn)
      const error = blockConflict(m, before)
      if (error) throw Error(error)
      choose(result.id)
      if (drawing) tool = 'switch'
      // The next row can be just past the edge. Leave enough room to
      // extend its siding, keeping the cursor and zoom steady otherwise.
      const v = svg.viewBox.baseVal
      const { x, y } = result.point
      if (x < v.x || x > v.x + v.width) focus.x += x - clamp(x, v.x + v.width * 0.18, v.x + v.width * 0.82)
      if (y < v.y || y > v.y + v.height) focus.y += y - clamp(y, v.y + v.height * 0.18, v.y + v.height * 0.82)
    })
  }
  async function tryRoutes(pending: LineTool, signal: MainSignal, reason: string) {
    pending.searching = signal
    routePreview()
    const proposals = reroutes(m, pending.first!, signal, pending.previous, reason)
    while (true) {
      await new Promise(requestAnimationFrame)
      if (linker !== pending || pending.searching !== signal) return
      const { value, done } = proposals.next()
      if (done) {
        pending.searching = undefined
        routePreview(undefined, signal.id)
        return message(reason + ' Try a different end or move the station.')
      }
      if (!value) continue
      pending.searching = undefined
      pending.change = value
      for (const p of by('art').querySelectorAll<SVGElement>('[data-piece]'))
        if (p.dataset.piece === value.moved.id) p.style.opacity = '.25'
      by('inspector').innerHTML = form()
      by('inspector').scrollTop = 0
      by('launch').hidden = true
      by('hint').textContent = 'Check both paths. Esc keeps the current lines.'
      fit()
      routePreview()
      return
    }
  }
  function selectLine(id: string) {
    if (!linker?.previous && newShuntingLine) get(m.curves!, id).shunting = true
    newShuntingLine = false
    choose(id)
  }
  function connect(id: string) {
    if (linker?.change) return
    const signal = (linker?.ends ?? freeEnds(m)).find((s) => s.id === id)
    if (!signal) return message('Choose a free K exit. Add exits with Signal in Layout.')
    if (linker?.previous && firstSignal === id) return act('cancel')
    if (!firstSignal || firstSignal === id) {
      firstSignal = firstSignal ? '' : id
      draw()
      return
    }
    const first = linker!.first!
    if (linker!.searching === signal) return
    linker!.searching = undefined
    const choice = linker!.choice(signal)
    if (choice.reason) {
      if (linker!.map.curves?.some((c) => c.line)) {
        void tryRoutes(linker!, signal, choice.reason)
        return
      }
      return message(choice.reason)
    }
    edit(() => selectLine(linkStations(m, first, signal, linker?.previous)))
    keepLineInView()
  }
  function keepLineInView() {
    const c = m.curves?.find((c) => c.id === part && c.line)
    if (!c) return
    // Refit stations whose default frame predates the new destination
    // label. Keep the designer's custom zoom on either end.
    for (const id of [c.from, c.to]) {
      const owner = stationOf(m, id)
      if (owner && views.get(owner.id)?.scale === 1) views.delete(owner.id)
    }
    const v = svg.viewBox.baseVal
    if (
      centreline(geometry(m, c)).some((p) => p.x < v.x || p.x > v.x + v.width || p.y < v.y || p.y > v.y + v.height)
    )
      fit()
  }
  function candidate(p: Point): TownPiece {
    const piece = { ...grid(p), id: '', building, heading: facing, variant, station: owner }
    return parkAt(piece, p, m.roads)
  }
  function movePiece(b: TownPiece, q: Point, start: Point) {
    const p = { x: b.x + q.x - start.x, y: b.y + q.y - start.y }
    return parkAt({ ...b, ...grid(p) }, p, m.roads)
  }
  function terrainPoint(p: Point, kind: Landscape['kind'], except?: Landscape) {
    const q = grid(p)
    return kind === 'river' && gridOn
      ? joinBank(m.terrain ?? [], q, Math.max(3, (10 * svg.viewBox.baseVal.width) / svg.clientWidth), except)
      : q
  }
  function reshape(area: Road | Landscape, handle: TerrainHandle, p: Point, at: Point) {
    let dest = grid(p)
    if (handle === 'move') dest = grid({ x: p.x - at.x, y: p.y - at.y })
    else if ('kind' in area) dest = terrainPoint(p, area.kind, area)
    else if (gridOn) dest = snapRoad(localMap().roads, dest, area)
    return stretchArea(area, handle, dest)
  }
  function place(p: Point, hit?: string, unit?: string) {
    if (tool === 'populate') {
      if (hit && localMap().roads.some((r) => r.id === hit)) {
        street = hit
        draw()
      }
      return
    }
    if (tool === 'building') {
      const q = candidate(p)
      const error = lotIssue(clearance!, q)
      if (error) {
        message(lots[q.building].name + ' · ' + error + '.')
        return
      }
      edit(() => {
        q.id = nextName(allParts(m), 'Bld')
        ;(m.town ??= []).push(q)
      })
      return
    }
    if (network() || terrain()) {
      const q = isTerrainTool(tool) ? terrainPoint(p, tool) : grid(p)
      if (tool === 'select') {
        const station = network() && ownerAt(hit)
        if (station) return zoomStation(station.id)
        if (network() && m.terrain?.some((a) => a.id === hit)) tab = 'terrain'
        choose(hit ?? '')
        draw()
        return
      }
      if (tool === 'station') {
        addStation(q)
        return
      }
      if (tool === 'link') {
        const end = linker?.nearest(p, svg.viewBox.baseVal.width / svg.clientWidth, hit)
        connect(end?.id ?? '')
        return
      }
      if (isTerrainTool(tool)) {
        if (!start) {
          start = q
          draw()
          return
        }
        const a = start,
          kind = tool
        if (!fitsArea({ id: '', kind, ...a, x2: q.x, y2: q.y })) {
          message('Choose a larger area.')
          return
        }
        edit(() => {
          const id = nextName(allParts(m), terrainTools[kind])
          ;(m.terrain ??= []).push({
            id,
            kind,
            ...a,
            x2: q.x,
            y2: q.y,
            seed: kind === 'field' ? undefined : newSeed(a),
          })
          choose(id)
        })
        return
      }
    }
    if (tool === 'switch') {
      if (!start) {
        const anchor = diagonalStart(m, p, owner, gridOn)
        if (!anchor) return message('Start on a straight track or the end of a diagonal.')
        start = anchor.point
        part = ''
        draw()
        previewBlock(start)
        return
      }
      layDiagonal(start, p)
      return
    }
    if (tool === 'signal') {
      const end = signalMode !== 'low' && trackEnd(p)
      const { x, rail } = snap(p)
      if (end) editSwitchwork(() => mainSignal(m, end.rail, end.dir))
      else if (signalMode === 'main') message('Pick a free track end.')
      else if (rail) {
        const error = shuntIssue(m, { id: '', x, rail: rail.id, facing: signalFacing })
        if (error) message(error)
        else edit(() => choose(shuntingSignal(m, { rail: rail.id, x }, signalFacing)))
      } else message('Pick a straight track.')
      return
    }
    const { x, y, rail } = snap(p)
    if (tool === 'select') {
      if (unit) choose('', unit)
      else if (hit) {
        choose(hit)
        focusRow = rowAt(hit, p)?.h.id ?? ''
        const d = m.diagonals?.find((d) => d.id === hit)
        if (d && !focusRow) {
          const x = local(d, p).x
          focusSection = diagonalSections(m, d).findIndex((s) => x >= s.start && x <= s.end)
        }
      } else if (rail) choose(rail.id)
      else resetSelection()
      const track = m.tracks.find((t) => t.id === part)
      if (track) {
        const x = local(track, p).x
        const pieces = trackSections(m, track)
        if (pieces.length > 1) focusSection = pieces.findIndex((s) => x >= s.start && x <= s.end)
      }
      draw()
      return
    }
    if (tool === 'curve' || tool === 'turn') {
      if (!start) {
        const end = curveStart(p)
        if (!end) {
          message(tool === 'turn' ? 'Start on a straight track or at a free end.' : 'Start at a free track end.')
          return
        }
        start = { x: end.x, y: end.y }
        draw()
        return
      }
      const { from, dir, target, error } = curvePreview(start, { x, y })
      if (error) {
        message(error)
        return
      }
      const quarter = tool === 'turn'
      edit(() => choose(connectCurve(m, from.rail, dir, target, extension, quarter, gridOn, from.at)))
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
        addFence(m, first, { x, y }, owner)
        start = { x, y }
      })
      return
    }
    if (tool === 'track' && start?.tip) {
      changeEnd(start.tip, tipPosition(start.tip, p))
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
      const from = trackEnd(a)?.rail,
        to = trackEnd({ x, y })?.rail
      const minimum =
        tool === 'road'
          ? 4
          : (from && from.start !== from.end) || (to && to.start !== to.end) || (from && to && from !== to)
            ? 0.1
            : 14
      if (Math.abs(x - a.x) + Math.abs(y - a.y) < minimum) {
        message('Move the second end farther away.')
        return
      }
      edit(() => {
        if (tool === 'road') m.roads.push({ id: nextName(allParts(m), 'R'), x: a.x, y: a.y, x2: x, y2: y })
        else {
          part = drawStraight(m, a, { x, y }, owner, from, gridOn)
        }
        start = undefined
      })
      return
    }
    if (!rail) {
      message('Click near the centre of a straight track.')
      return
    }
    if (rail.station) owner = rail.station
    edit(() => {
      if (tool === 'shed') {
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
        const id = nextName(
          task().stock,
          { diesel: 'D', electric: 'V', passenger: 'M', box: 'B', tank: 'T', flat: 'G', hopper: 'H' }[kind],
        )
        task().stock.push({
          id,
          rail: rail.id,
          x,
          kind,
          ...(kind === 'diesel' && livery !== 'red' && { livery }),
          loaded: startLoad !== '0',
          cargo: ['1', '0'].includes(startLoad) ? undefined : (startLoad as Cargo),
        })
        if (powered({ kind })) kind = 'hopper'
      } else {
        const k = tool === 'platform' ? 'platform' : facility
        const id = nextName(
          allParts(m),
          { grain: 'M', cable: 'C', platform: 'S', warehouse: 'W', oil: 'L', timber: 'F',
            mill: 'FM', food: 'FD', logging: 'LC', sawmill: 'SM', furniture: 'FF',
            mine: 'IM', foundry: 'IW', port: 'OP', chemical: 'CP' }[k],
        )
        m.sites.push({ id, kind: k, rail: rail.id, x, side,
          ...(k !== 'platform' && berth && { berth }), ...(k !== 'platform' && plant && { plant }) })
        choose(id)
      }
    })
  }
  function preview(p: Point, hit?: string) {
    if (tool === 'track' && start?.tip) return previewTip(start.tip, p)
    if (tool === 'switch') return previewBlock(p)
    if (tool === 'populate') return
    if (tool === 'building') {
      const q = candidate(p)
      const error = lotIssue(clearance!, q)
      by('ghost').innerHTML = lotPlan(q, error ? 'invalid' : 'proposed')
      by('coords').textContent = error || format(q.x) + ' / ' + format(q.y)
      return
    }
    if (network() || terrain()) {
      const q = isTerrainTool(tool) ? terrainPoint(p, tool) : grid(p)
      by('coords').textContent = format(q.x) + ' / ' + format(q.y)
      if (isTerrainTool(tool) && start) {
        const shape = { id: '', kind: tool, ...start, x2: q.x, y2: q.y, seed: newSeed(start) }
        const b = lineBox(shape)
        by('coords').textContent =
          tool === 'river' ? format(Math.hypot(b.w, b.h)) : format(b.w) + ' × ' + format(b.h)
        by('ghost').innerHTML = fitsArea(shape) ? landscapeShape(shape) : ''
        return
      }
      if (linker) return routePreview(p, hit)
      const a = start
      if (tool === 'station' && source) {
        const src = template ?? m,
          st = get(src.stations!, source)
        by('ghost').innerHTML =
          `<g transform="translate(${q.x - st.x} ${q.y - st.y})">` +
          src.tracks
            .filter((r) => r.station === source)
            .map((r) => way(pathLine(plan(r, r.start), plan(r, r.end)), true))
            .join('') +
          '</g>'
        return
      }
      by('ghost').innerHTML =
        tool === 'station'
          ? `<path d="M-${stationHalf} 0h${stationHalf * 2}" transform="translate(${q.x} ${q.y}) rotate(${90 * axis})" stroke="#1b6658" stroke-width="6"/>`
          : a
            ? `<path d="${pathLine(a, q)}" stroke="#146256" stroke-width="5"/>`
            : ''
      return
    }
    if (tool === 'signal') {
      const end = signalMode !== 'low' && trackEnd(p)
      const { x, rail } = snap(p)
      const at = end || (signalMode !== 'main' && rail && plan(rail, x))
      const error = !end && at && rail && shuntIssue(m, { id: '', x, rail: rail.id, facing: signalFacing })
      by('coords').textContent =
        error ||
        (end ? 'Station boundary · ' + end.rail.id : at && rail ? 'Shunting · ' + rail.id + ' · ' + format(x) : '')
      by('ghost').innerHTML = at
        ? `<circle cx="${at.x}" cy="${at.y}" r="${end ? 3 : 2}" fill="${error ? '#d52c1a' : end ? '#ba3718' : '#2c5069'}" stroke="white"/>`
        : ''
      return
    }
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
        const { html, shape, error, from } = curvePreview(start, { x, y })
        h = html
        by('coords').textContent = error ||
          (from.at === undefined ? '' : 'Switch · ') + format(shape.length) + ' · Radius ' + format(shape.radius)
      }
      if (tool === 'fence' && start) h = fenceLine(start, { x, y })
      const anchors =
        tool !== 'fence'
          ? localMap().tracks.flatMap((r) => [r.start, r.end].map((x) => plan(r, x)))
          : fencePosts(localMap())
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
      if (tool === 'shed') {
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
  type Move = { piece: Unit | Layout['sites'][number] | Gate | ShuntSignal; dx: number; dy: number }
  let down:
    | {
        x: number
        y: number
        cx: number
        cy: number
        drag: boolean
        tip?: TrackTip
        extending?: boolean
        drawing?: boolean
        block?: string
        hit?: string
        unit?: string
        move?: Move
        area?: Road | Landscape
        handle: TerrainHandle
        lot?: TownPiece
        station?: Station
        at: Point
      }
    | undefined
  const drop = (ev: Cursor, mv: Move, commit = false) => {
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
    if ('facing' in c) {
      const issue = shuntIssue(m, { ...c, x, rail: rail.id })
      if (issue) {
        by('coords').textContent = issue
        if (commit) message(issue)
        else {
          const q = plan(rail, x)
          ghost.innerHTML = `<circle cx="${q.x}" cy="${q.y}" r="2" fill="#d52c1a" stroke="white"/>`
        }
        return
      }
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
    cursor = e
    const el = e.target as Element,
      p = point(e)
    const run = el.closest<SVGElement>('[data-run]')?.dataset
    if (run?.run) {
      const { from, to } = continuation(run.run, run.end!)
      resetSelection()
      part = run.run
      tool = 'switch'
      start = from
      draw()
      previewBlock(to)
      down = {
        x: e.clientX,
        y: e.clientY,
        cx: focus.x,
        cy: focus.y,
        drag: false,
        drawing: true,
        at: to,
        handle: 'move',
      }
      svg.setPointerCapture(e.pointerId)
      return
    }
    const tip = el.closest<SVGElement>('[data-tip]')?.dataset
    const buffer = tool === 'select' && railPlan() && el.closest<SVGElement>('[data-buffer]')?.dataset
    const id = tip?.tip || (buffer && buffer.buffer)
    if (id) {
      const dir = Number(tip?.end || (buffer && buffer.end)) as Side
      const handle = trackTip(m, get(m.tracks, id), dir)
      if (!handle && tip) act('extendTip:' + id + ':' + dir)
      down = {
        x: e.clientX,
        y: e.clientY,
        cx: focus.x,
        cy: focus.y,
        drag: false,
        tip: handle,
        extending: !!tip,
        hit: id,
        at: p,
        handle: 'move',
      }
      svg.setPointerCapture(e.pointerId)
      return
    }
    const hit = el.closest<SVGElement>('[data-piece]')?.dataset.piece,
      unit = el.closest<SVGElement>('[data-unit]')?.dataset.unit
    const piece =
      tool === 'select' && !district()
        ? unit
          ? task().stock.find((c) => c.id === unit)
          : (m.sites.find((c) => c.id === hit) ??
            m.gates?.find((c) => c.id === hit) ??
            m.shunts?.find((c) => c.id === hit))
        : undefined
    const at = piece && plan(get(m.tracks, piece.rail), piece.x)
    const move = piece && at ? { piece, dx: p.x - at.x, dy: p.y - at.y } : undefined
    down = {
      x: e.clientX,
      y: e.clientY,
      cx: focus.x,
      cy: focus.y,
      drag: false,
      hit,
      unit,
      move,
      block:
        tool === 'select' &&
        railPlan() &&
        (m.switches.some((p) => p.id === hit) || m.diagonals?.some((d) => d.id === hit))
          ? hit
          : undefined,
      area:
        tool === 'select' && hit === part
          ? (m.terrain?.find((a) => a.id === hit) ?? m.roads.find((a) => a.id === hit))
          : undefined,
      handle: (el.getAttribute('data-handle') as TerrainHandle) ?? 'move',
      lot:
        tool === 'select' && !district()
          ? (m.town?.find((q) => q.id === hit) ?? (hit && hit === owner ? office(hit)?.lot : undefined))
          : undefined,
      station: network() && tool === 'select' ? ownerAt(hit) : undefined,
      at: p,
    }
    svg.setPointerCapture(e.pointerId)
  }
  svg.onpointermove = (e) => {
    cursor = e
    movePointer(e)
  }
  function movePointer(e: Cursor) {
    if (down) {
      const dx = e.clientX - down.x,
        dy = e.clientY - down.y
      if (Math.hypot(dx, dy) > 4) down.drag = true
      if (down.drag) {
        if (down.tip) return previewTip(down.tip, point(e))
        if (linker && !firstSignal && !down.drawing) {
          const end = linker.nearest(down.at, svg.viewBox.baseVal.width / svg.clientWidth, down.hit)
          if (end) {
            down.drawing = true
            connect(end.id)
          }
        }
        if (!start && !down.drawing && (tool === 'switch' || tool === 'track' || tool === 'turn')) {
          const anchor =
            tool === 'switch'
              ? diagonalStart(m, down.at, owner, gridOn)?.point
              : tool === 'turn'
                ? curveStart(down.at)
                : snap(down.at)
          if (anchor) {
            start = anchor
            down.drawing = true
            part = ''
            draw()
          }
        }
        if (down.extending || down.drawing) {
          preview(point(e), lineHit(e))
          return
        }
        if (down.block) {
          const q = point(e)
          previewBlock(q, blockMove(down.block, down.at, q))
          return
        }
        if (down.area) {
          const next = reshape(down.area, down.handle, point(e), down.at)
          const b = lineBox(next)
          if ('kind' in next) {
            by('ghost').innerHTML = landscapeShape(next)
            by('coords').textContent = format(b.w) + ' × ' + format(b.h)
          } else {
            const length = Math.hypot(b.w, b.h)
            const color = length < 4 ? '#b53f23' : '#39585c'
            by('ghost').innerHTML =
              `<path d="M${next.x} ${next.y}L${next.x2} ${next.y2}" stroke="${color}" stroke-width="7"/>`
            by('coords').textContent = format(length)
          }
          return
        }
        if (down.lot) {
          const q = point(e)
          const b = down.lot
          const next = movePiece(b, q, down.at)
          clearance ??= new Land({ ...m, town: m.town?.filter((a) => a !== b) })
          const error = lotIssue(clearance, next)
          by('ghost').innerHTML = lotPlan(next, error ? 'invalid' : 'proposed')
          by('coords').textContent = error || format(next.x) + ' / ' + format(next.y)
          return
        }
        if (down.station) {
          const q = point(e),
            dx = snapValue(q.x - down.at.x),
            dy = snapValue(q.y - down.at.y)
          by('ghost').innerHTML =
            `<path d="M${down.station.x} ${down.station.y}l${dx} ${dy}" stroke="#386852" stroke-width="2"/><circle cx="${down.station.x + dx}" cy="${down.station.y + dy}" r="6" fill="#1e6b62"/>`
          by('coords').textContent = format(dx) + ' / ' + format(dy)
          return
        }
        if (down.move) {
          drop(e, down.move)
          return
        }
        const k = svg.viewBox.baseVal.width / svg.clientWidth
        focus.x = down.cx - dx * k
        focus.y = down.cy - dy * k
        view()
      }
    } else {
      preview(point(e), lineHit(e))
    }
  }
  svg.onpointerup = (e) => {
    if (down?.tip && down.drag) {
      changeEnd(down.tip, tipPosition(down.tip, point(e)))
    } else if (down?.tip && down.extending) {
      act('extendTip:' + down.tip.id + ':' + down.tip.dir)
    } else if (down?.extending || down?.drawing) {
      if (down.drawing || down.drag) place(down.drag ? point(e) : down.at, lineHit(e))
    } else if (down && !down.drag) {
      message()
      const p = down.tip ? plan(get(m.tracks, down.tip.id), down.tip.edge) : point(e)
      place(p, down.hit, down.unit)
    } else if (down?.block) {
      const moving = blockMove(down.block, down.at, point(e))
      editSwitchwork(
        () => moveBlock(m, moving.id, moving.dx, gridOn, moving.dy, moving),
        rowAt(moving.id, down.at)?.h.id,
      )
    } else if (down?.area) {
      const a = down.area
      const next = reshape(a, down.handle, point(e), down.at)
      by('ghost').replaceChildren()
      if ('kind' in next && !fitsArea(next)) message('Choose a larger area.')
      else if (Math.hypot(next.x - next.x2, next.y - next.y2) < 4) message('Roads must be at least 4 m long.')
      else edit(() => Object.assign(a, next))
    } else if (down?.lot) {
      const b = down.lot,
        q = point(e)
      const next = movePiece(b, q, down.at)
      const error = lotIssue(clearance ?? new Land({ ...m, town: m.town?.filter((a) => a !== b) }), next)
      clearance = undefined
      if (error) {
        draw()
        message(b.id + ' · ' + error + '.')
      } else
        edit(() => {
          if (!m.town?.includes(b)) return placeOffice(next)
          Object.assign(b, next)
          choose(b.id)
        })
    } else if (down?.station) {
      const s = down.station,
        p = point(e),
        q = grid({ x: p.x - down.at.x, y: p.y - down.at.y })
      edit(() => {
        moveStation(m, s, { x: s.x + q.x, y: s.y + q.y })
        choose(s.id)
      })
    } else if (down?.move) drop(e, down.move, true)
    down = undefined
  }
  const cancelDrag = () => {
    cursor = undefined
    if (down?.lot) clearance = undefined
    if (down?.drawing) start = undefined
    if (down?.tip) by('coords').textContent = ''
    down = undefined
    by('ghost').replaceChildren()
  }
  svg.onpointercancel = cancelDrag
  svg.onpointerleave = () => {
    cursor = undefined
    by('ghost').replaceChildren()
  }
  function zoomAt(from: Cursor, to: Cursor, factor: number) {
    const before = point(from)
    zoomBy(factor)
    const after = point(to)
    focus.x += before.x - after.x
    focus.y += before.y - after.y
    view()
  }
  twoFingers(svg, cancelDrag, (a, b) => zoomAt(a, b, b.span / a.span))
  svg.onwheel = (ev) => {
    ev.preventDefault()
    zoomAt(ev, ev, Math.exp(-ev.deltaY * 0.002))
  }
  draw()
  fit()
  const url = new URL(location.href)
  const demo = exampleYard(url.searchParams.get('yard') ?? '')
  if (demo) {
    url.searchParams.set('yard', '')
    history.replaceState(null, '', url)
    showExample(demo)
  }
}
