import { inbound } from './track'
import { electricPath, passenger, electricVisible } from './service'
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
  return { x: 222 + p.z * 1.02, y: 106 - p.x * (p.x > 0 ? 3.65 : 2.48) }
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
  branch === 'main' || branch === 'relief'
    ? 269
    : branch === 'loop'
      ? 126
      : branch === 'three'
        ? 137
        : branch === 'oil'
          ? PUMP + 15
          : branch === 'grain'
            ? GRAIN_END
            : branch
              ? STORAGE_END
              : 190
const network =
  line(false, -97, 190) +
  line('one', -210, 268) +
  line('two', -210, 268) +
  line('main', -210, 266) +
  line('loop', -70, 120) +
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
  site(DOCK, true, 'W', 1) + site(MILL, true, 'F', -1) + site(PUMP, 'oil', 'L', 1) + site(SILO, 'grain', 'M', -1)
function rolling(at: number, branch: Route, color: string, length: number) {
  const { x, y } = planPoint(at, branch),
    a = planPoint(at - 1, branch),
    b = planPoint(at + 1, branch)
  if (x < -12 || x > 512) return ''
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
  const width = length * 1.02 - 0.7
  return `<rect fill="${color}" transform="translate(${x} ${y}) rotate(${angle})" x="${-width / 2}" y="-5.5" width="${width}" height="11" rx="2"/>`
}

export function diagram(s: Sim) {
  const current = route(s)
  const active =
    electricMove(s) ||
    s.phase === 'dispatch' ||
    (electricPickup(s) && s.phase === 'done') ||
    (inbound(s) && s.phase === 'request')
      ? electricPath(s)
      : current
  const local = passenger(s)
  const start = active === 'main' || active === 'relief' ? -210 : active === 'loop' ? -78 : -97
  const oil = oilJob(s),
    grain = grainJob(s)
  const box = '#803d21',
    tank = '#ca8417'
  return `<svg style="font-size:13px" viewBox="0 0 510 232" role="img" aria-label="Tracks 1 and 2 flank the island. Freight tracks 3 and 4 connect at both ends. Shed left, works below. Current route in green." text-anchor="middle">
 <path d="M${road} 15V181" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <rect x="205" y="33" width="77" height="15" rx="3" fill="#dec89f"/>
 <text x="244" y="45">Island</text>
 <g stroke="#948670" stroke-width="3.6" fill="none">
   <path d="${network}"/>
   <path stroke="#116458" d="${line(active, start, extent(active))}"/>
   <rect x="${shed.x - 14}" y="${shed.y - 9}" width="28" height="18" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="175" y="13">← 1</text><text x="171" y="51">2 →</text>
 <text x="321" y="75">Track 3</text><text x="369" y="101">Track 4</text>
 <text x="${shed.x}" y="131">Shed</text><text x="169" y="143">Neck</text>
 <text x="201" y="127">J3</text><text x="222" y="127">J</text>
 <text x="${road + 23}" y="13">Road</text><text x="${planPoint(I1, true).x}" y="138">I1</text><text x="${planPoint(I2, true).x}" y="173">I2</text>
 <text x="${planPoint(HOPPER, true).x + 20}" y="165">Storage</text>
 ${local ? rolling(local.z, local.path, '#177898', 35) : ''}
 ${sites}
 ${rolling(s.s, current, '#bc3725', ENGINE)}
 ${rolling(s.car, carRoute(s), grain ? '#1686aa' : oil ? tank : box, WAGON)}
 ${freight(s) ? rolling(s.tail, tailRoute(s), tank, WAGON) : grain ? '' : rolling(TANKER, 'three', oil ? box : tank, WAGON)}
 ${electricVisible(s) ? rolling(s.electric, electricPath(s), '#163b81', ELECTRIC) : ''}
 </svg>`
}
