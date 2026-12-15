import {
  Sim,
  servicing,
  returningRoad,
  releaseRoad,
  ASSEMBLY,
  target,
  contact,
  stopped,
  direction,
  inZone,
  collecting,
  route,
  track,
  TANKER,
  Phase,
  atTanker,
} from './sim'
import { Crew, wagonWork } from './crew'
import { work, Player } from './player'

export type Guide = { objective: string; key: string; hint: string; metres?: number }
export function guide(s: Sim, p: Player, crew?: Crew): Guide {
  const stage = s.phase,
    pickup = collecting(s)
  const shed = servicing(s)
  const objectives = {
    cold: 'Start the diesel',
    shutdown: 'Shut down the diesel',
    stage: 'Spot B17 on track 2',
    request: shed ? 'Shed → Track 2' : pickup ? 'Warehouse W → Track 3' : 'Track 2 → Warehouse W',
    approach: contact(s) ? (s.coupled ? 'Release B17’s handbrake' : 'Couple B17') : 'Approach B17',
    returnGate: 'Protect the crossing',
    neck: 'Request the reversing neck',
    draw: returningRoad(s) ? 'Stop clear of the road' : pickup ? 'Pull clear of J3' : 'Pull clear of the points',
    setting: pickup ? 'Setting track 3' : 'Setting the warehouse route',
    shove: 'Stop before the crossing',
    protect: 'Securing the crossing',
    spot: 'Align B17 at warehouse W',
    assemble: s.joined ? 'Secure B17 and detach' : atTanker(s) ? 'Couple B17 to T21' : 'Push B17 up to T21',
    withdraw: shed ? 'Return to the shed' : pickup ? 'Pull the diesel clear of J3' : 'Pull clear of the platform',
    done: shed ? 'Diesel secured in the shed' : pickup ? 'B17 and T21 on track 3' : 'B17 delivered to warehouse W',
  }
  let objective = releaseRoad(s) ? 'Reopen the road' : objectives[stage]
  const action = (key: string, hint: string, metres?: number): Guide => ({ objective, key, hint, metres })
  if (stage === 'done')
    return action('KeyO', shed ? 'Shed record' : pickup ? 'Departure record' : 'Delivery record')
  if (p.busy) return action('', p.seated ? 'Boarding' : 'Climbing down')
  if (stage === 'protect' || stage === 'setting')
    return action('', stage === 'protect' ? 'Wait for the road to clear' : 'Wait for the signal')
  const todo = work(s)
  if (crew?.auto) return action('', 'Flagman at work')
  if (crew?.manual && !wagonWork(s)) return action('KeyT', 'Return to driver')
  if (s.signalling) {
    const d = Math.max(0, ASSEMBLY - s.s)
    objective = 'Flagman · T21'
    if (atTanker(s) && stopped(s)) return action('KeyE', 'Step down to couple', 0)
    if (s.flag !== 'stop' && d < 0.34) return action('Space', 'Signal stop', d)
    if (s.flag === 'stop' && !stopped(s)) return action('', 'Stopping', d)
    if (d < 11 && s.flag !== 'slow') return action('KeyS', 'Signal slow', d)
    if (s.flag === 'stop') return action('KeyW', 'Signal approach', d)
    return action('Space', 'Signal stop', d)
  }
  if (!p.seated) {
    if (p.outside) return action('KeyC', 'Return to first person')
    const dest = todo ?? 'ladder'
    const names = {
      ladder: 'cab ladder',
      gate: 'crossing controls',
      reopen: 'road release',
      couple: 'coupling',
      join: 'T21 coupling',
      release: 'handbrake',
      secure: 'handbrake',
      split: 'diesel coupling',
    }
    if (!p.near(dest, s)) {
      objective = 'Walk to the ' + names[dest]
      return action('KeyQ', 'Face ' + names[dest], p.distance(dest, s))
    }
    const text = {
      couple: 'Couple B17 and connect air',
      release: 'Release handbrake',
      reopen: pickup ? 'Reopen road and close gate' : 'Reopen road traffic',
      gate: pickup ? 'Stop road traffic' : 'Stop traffic and open gate',
      secure: 'Set handbrake',
      split: 'Uncouple the diesel',
      join: 'Couple B17 and T21',
      ladder: 'Board the shunter',
    }
    return action('KeyE', text[dest])
  }
  if (stage === 'cold') {
    if (!s.battery) return action('KeyY', 'Connect battery')
    if (s.starter) return action('', 'Cranking')
    if (!s.running) return action('KeyY', 'Start diesel')
    if (s.air < 1) return action('', 'Building air · ' + Math.floor(s.air * 100) + '%')
  }
  if (stage === 'shutdown') {
    if (!s.parked) return action('KeyP', 'Set engine handbrake')
    return action('KeyY', s.running ? 'Stop diesel' : 'Isolate battery')
  }
  if (s.parked) return action('KeyP', 'Release engine handbrake')
  if (s.v === 0 && !s.power && !stopped(s)) return action('Space', 'Set at least 50% brake')
  if (stage === 'neck') return action('KeyR', 'Request neck S3')
  if (stage === 'request') return action('KeyR', pickup ? 'Request B17 release' : 'Radio for track 2')
  if (!stopped(s) && (inZone(s) || todo)) {
    return action(
      s.brake === 1 ? '' : 'Space',
      s.brake === 1 ? 'Braking' : 'Brake to a stop',
      Math.abs(s.s - target(s)),
    )
  }
  if (todo) return action('KeyE', 'Climb down')
  if (inZone(s) && stage === 'draw') return action('KeyR', pickup ? 'Request track 3' : 'Request route to W')
  const d = Math.abs(s.s - target(s))
  if (direction(s) !== s.dir) {
    if (!stopped(s)) return action('Space', 'Stop to change direction', d)
    return action('KeyX', direction(s) === 1 ? 'Select reverse' : 'Select forward', d)
  }
  if (!s.power && !s.v) return action('KeyW', s.dir === 1 ? 'Reverse slowly' : 'Apply power', d)
  if (s.brake === 1) return action('', 'Braking', d)
  if (stage === 'approach' && !contact(s) && d < 16) return action('', 'Close the buffer gap', d)
  if ((stage === 'stage' || (stage === 'withdraw' && shed)) && d < 4) return action('', 'Watch the stop mark', d)
  if (stage === 'spot' && d < 3) return action('', 'Watch the door mark', d)
  if (s.power < 3 && d > 16) return action('KeyW', 'Increase power', d)

  if (stage === 'assemble' && d > 11 && !p.external) {
    if (!p.rear) return action('KeyF', 'Look back for flags', d)
    if (p.stance !== 2) return action('LeftWindow', 'Lean out for flags', d)
  }
  if (stage === 'assemble' && d < 8) return action('', 'Close the buffer gap', d)
  if (!p.external && Math.abs(p.stance) < 2 && s.dir === 1 && s.coupled)
    return action('KeyC', 'View leading wagon', d)
  if (!p.external && p.rear !== (s.dir === 1)) return action('KeyF', p.rear ? 'Look ahead' : 'Look back', d)
  return action(
    '',
    stage === 'spot'
      ? 'Approaching the platform'
      : stage === 'withdraw'
        ? 'Withdrawing'
        : stage === 'assemble'
          ? 'Approaching T21'
          : 'Approaching the stop mark',
    d,
  )
}

// Project the same three track alignments used by the game onto the order.
function diagram(s: Sim) {
  const shed = servicing(s)
  const start = shed ? -100 : -60
  const point = (at: number, branch: ReturnType<typeof route>) => {
    const p = track(at, branch)
    return { x: shed ? 184 + p.z * 1.69 : 145 + p.z * 2.12, y: 94 + p.x * (p.x > 0 ? 7.8 : 3) }
  }
  const line = (branch: ReturnType<typeof route>, end: number) => {
    let path = ''
    for (let i = start; i <= end; i++) {
      const { x, y } = point(i, branch)
      path += (i === start ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
    }
    return path
  }
  const rolling = (at: number, branch: ReturnType<typeof route>, color: string, length: number) => {
    const { x, y } = point(at, branch),
      a = point(at - 1, branch),
      b = point(at + 1, branch)
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
    return `<rect fill="${color}" transform="translate(${x} ${y}) rotate(${angle})" x="${-length / 2}" y="-6" width="${length}" height="12" rx="2"/>`
  }
  const current = route(s)
  return `<svg viewBox="0 0 408 160" role="img" aria-label="Yard diagram. The current route is highlighted.">
    <g transform="translate(${shed ? 12 : 0},0)"><path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M286 9V150"/></g>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${line(false, 112)}${line(true, 116)}${line('three', 112)}"/>
      <path stroke="#116458" d="${line(current, current === true ? 116 : 112)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="6" d="${shed ? 'M322 29H381' : 'M319 29H388'}"/>
    ${shed ? '<rect x="21" y="81" width="42" height="26" stroke="#315454" fill="none" stroke-width="2"/><text x="26" y="72">Shed</text><text x="249" y="78">B17</text>' : ''}
    <g transform="translate(${shed ? 52 : 0},0)"><text x="17" y="78">Neck</text><text x="85" y="76">J3</text><text x="140" y="115">J</text></g>
    <text x="329" y="116">Track 2</text><text x="329" y="155">Track 3</text>
    <text x="233" y="21">Road</text><text x="316" y="18">Warehouse</text>
    ${rolling(s.s, current, '#bc3725', 23)}
    ${rolling(s.car, current, '#7e3d21', 24)}
    ${rolling(TANKER, 'three', '#c38121', 24)}
  </svg>`
}
export function order(s: Sim) {
  const pickup = collecting(s)
  const tasks: [string, Phase[]][] = servicing(s)
    ? [
        ['Connect battery, start and charge air', ['cold']],
        ['Radio for track 2', ['request']],
        ['Couple B17 and release its handbrake', ['approach']],
        ['Push to the B17 mark, secure and detach', ['stage']],
        ['Return to the D 07 mark in the shed', ['withdraw']],
        ['Set handbrake, stop and isolate', ['shutdown']],
      ]
    : pickup
      ? [
          ['Request B17 and couple up', ['request', 'approach']],
          ['Stop road traffic at the W cabinet', ['returnGate', 'protect']],
          ['Cross and reopen the road on foot', ['neck']],
          ['Pull clear of J3', ['draw']],
          ['Request track 3 and push up to T21', ['setting', 'assemble']],
          ['Join the wagons, secure B17 and split', []],
          ['Withdraw the diesel past J3', ['withdraw']],
        ]
      : [
          ['Request permission for track 2', ['request']],
          ['Couple B17 and release its handbrake', ['approach']],
          ['Draw into the neck and request W', ['draw', 'setting']],
          ['Stop for the road and open the gate', ['shove', 'protect']],
          ['Spot B17 and reopen the road on foot', ['spot']],
          ['Secure B17 and detach', []],
          ['Withdraw the diesel from the dock', ['withdraw']],
        ]
  const done = s.phase === 'done'
  const stage = done
    ? tasks.length
    : s.phase === 'assemble' && atTanker(s)
      ? 5
      : returningRoad(s)
        ? 2
        : s.phase === 'spot' && !s.heldRoad
          ? 5
          : tasks.findIndex(([, phases]) => phases.includes(s.phase))
  const rows = tasks
    .map(
      ([label], i) =>
        `<div class="entry ${stage > i ? 'done' : stage === i ? 'active' : ''}"><strong>${label}</strong><span>${stage > i ? '✓' : stage === i ? 'Current' : ''}</span></div>`,
    )
    .join('')
  const manifest = servicing(s)
    ? '<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.'
    : pickup
      ? '<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.'
      : '<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W'
  const record = servicing(s)
    ? 'B17 secured on track 2. Diesel shut down.'
    : pickup
      ? 'B17 and empty T21 coupled on track 3.'
      : 'Warehouse crew accepted B17.'
  return (
    '<p>' +
    manifest +
    '</p>' +
    diagram(s) +
    rows +
    (done
      ? `<p>${record} <b>${Math.floor(s.elapsed / 60)} min ${Math.floor(s.elapsed % 60)} s</b></p>`
      : '<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>')
  )
}
export const help =
  [
    ['Board or work within reach', 'E'],
    ['Face or inspect the next task', 'Q'],
    ['Radio', 'R'],
    ['Power up / down', 'W / S'],
    ['Brake ±20%', '[ less / ] more'],
    ['Full brake', 'Space'],
    ['Engine handbrake', 'P'],
    ['Battery / diesel in shed', 'Y'],
    ['Crew role / assign wagon work', 'T / K'],
    ['Flag approach / slow / stop', 'W / S / Space'],
    ['Yard rulebook', 'L'],
    ['Change direction at rest', 'X'],
    ['Walk / walk faster', 'W A S D / Shift'],
    ['Look around', 'Drag or arrows'],
    ['Step to a side window', 'A / D'],
    ['Lean out', 'Hold or tap twice'],
    ['Return to the desk', 'Z'],
    ['Points / crossing nose / cab', 'V'],
    ['Buffer view / change end', 'I / F'],
    ['Front / rear window', 'F'],
    ['Cab / outside view', 'C'],
    ['Zoom outside', 'Scroll'],
    ['Climb down', 'G'],
    ['Horn / sound', 'B / M'],
    ['Jobs / order / pause', 'J / O / Esc'],
  ]
    .map(([a, b]) => '<div class="entry"><span>' + a + '</span><strong>' + b + '</strong></div>')
    .join('') +
  '<p>A and D follow the view. In buffer view, F changes ends. With B17 coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. The governor slows the train near the dock. Use Space when the stop prompt appears.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>'
