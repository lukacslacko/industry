import { mainX } from './gauge'
import {
  Sim,
  Route,
  track,
  carRoute,
  route,
  tailRoute,
  TANKER,
  freight,
  grainJob,
  oilJob,
  electricMove,
  electricPickup,
  J3,
  I1,
  I2,
  PUMP,
  STORAGE_END,
  GRAIN_END,
  roadZ,
  ENGINE,
  WAGON,
  ELECTRIC,
  SHED,
  DOCK,
  MILL,
  SILO,
  HOPPER,
} from './sim'

// From above, +Z points right and +X points up. Widen the gap between
// station roads for legibility. All symbols share this same projection.
export function planPoint(at: number, branch: Route) {
  const p = track(at, branch)
  return { x: 141 + p.z * 1.39, y: 74 - p.x * (p.x > 0 ? 33 / mainX : 2.85) }
}
function line(branch: Route, start: number, end: number) {
  let path = ''
  for (let at = start; at <= end; at++) {
    const { x, y } = planPoint(at, branch)
    path += (at === start ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return path
}
const extent = (branch: Route) =>
  branch === 'main' || branch === 'three'
    ? 250
    : branch === 'oil'
      ? PUMP + 15
      : branch === 'grain'
        ? GRAIN_END
        : branch
          ? STORAGE_END
          : 191
const network =
  line(false, -97, 191) +
  line('main', -95, 250) +
  line('three', J3, 16) +
  line(true, 0, STORAGE_END) +
  line('oil', I1, PUMP + 15) +
  line('grain', I2, GRAIN_END)
const shed = planPoint(SHED, false)
const road = planPoint(roadZ, false).x
function site(at: number, branch: Route, code: string, offset: number, beside = false) {
  const { x, y } = planPoint(at, branch)
  return `<path d="M${x - 12} ${y + offset * 12}h24" stroke="#b57929" stroke-width="5"/><text x="${beside ? x + 25 : x}" y="${y + offset * (beside ? 12 : 25) + 4}">${code}</text>`
}
const sites =
  site(DOCK, true, 'W', 1) +
  site(MILL, true, 'F', -1) +
  site(PUMP, 'oil', 'L', -1, true) +
  site(SILO, 'grain', 'M', 1)
function rolling(at: number, branch: Route, color: string, length: number) {
  const { x, y } = planPoint(at, branch),
    a = planPoint(at - 1, branch),
    b = planPoint(at + 1, branch)
  if (x < -12 || x > 512) return ''
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
  const width = length * 1.39 - 1.4
  return `<rect fill="${color}" transform="translate(${x} ${y}) rotate(${angle})" x="${-width / 2}" y="-5.5" width="${width}" height="11" rx="2"/>`
}

export function diagram(s: Sim) {
  const current = route(s)
  const active =
    electricMove(s) ||
    s.phase === 'dispatch' ||
    (electricPickup(s) && s.phase === 'done') ||
    (s.job === 'inbound' && s.phase === 'request')
      ? 'main'
      : current
  const oil = oilJob(s),
    grain = grainJob(s)
  const box = '#803d21',
    tank = '#ca8417'
  return `<svg style="font-size:13px" viewBox="0 0 500 193" role="img" aria-label="Yard from above. Shed left, track 3 above track 2, works below. Current route in green." text-anchor="middle">
 <path d="M${road} 25V179" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <g stroke="#948670" stroke-width="4" fill="none">
   <path d="${network}"/>
   <path stroke="#116458" d="${line(active, active === 'main' ? -95 : -97, extent(active))}"/>
   <rect x="${shed.x - 15}" y="${shed.y - 11}" width="30" height="22" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="26" y="58">Shed</text><text x="71" y="94">Neck</text>
 <text x="111" y="94">J3</text><text x="139" y="94">J</text>
 <text x="302" y="31">Track 3</text><text x="302" y="64">Track 2</text>
 <text x="${road}" y="17">Road</text><text x="${planPoint(I1, true).x - 4}" y="114">I1</text><text x="${planPoint(I2, true).x}" y="146">I2</text>
 <text x="${planPoint(HOPPER, true).x + 11}" y="142">Storage</text>
 ${sites}
 ${rolling(s.s, current, '#bc3725', ENGINE)}
 ${rolling(s.car, carRoute(s), grain ? '#1686aa' : oil ? tank : box, WAGON)}
 ${freight(s) ? rolling(s.tail, tailRoute(s), tank, WAGON) : grain ? '' : rolling(TANKER, 'three', oil ? box : tank, WAGON)}
 ${freight(s) || grain ? rolling(s.electric, 'main', '#163b81', ELECTRIC) : ''}
 </svg>`
}
