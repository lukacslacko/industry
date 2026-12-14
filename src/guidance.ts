import { Sim, target, contact, stopped, direction, inZone } from './sim'
import { work, Player } from './player'

export type Guide = { objective: string; key: string; hint: string; metres?: number }
export function guide(s: Sim, p: Player): Guide {
  const stage = s.phase
  const objectives = {
    request: 'Track 2 → Warehouse W',
    approach: contact(s) ? 'Couple B17' : 'Approach B17',
    draw: 'Pull clear of the points',
    setting: 'Setting the warehouse route',
    shove: 'Stop before the crossing',
    protect: 'Securing the crossing',
    spot: 'Align B17 at warehouse W',
    withdraw: 'Pull clear of the platform',
    done: 'B17 delivered to warehouse W',
  }
  const objective = objectives[stage]
  const action = (key: string, hint: string, metres?: number): Guide => ({ objective, key, hint, metres })
  if (stage === 'done') return action('KeyO', 'Delivery record')
  if (p.busy) return action('', p.seated ? 'Boarding' : 'On foot')
  if (stage === 'protect' || stage === 'setting')
    return action('', stage === 'protect' ? 'Wait for the road to clear' : 'Wait for the signal')
  const todo = work(s)
  if (!p.seated) {
    if (todo) {
      if (!p.near(todo, s)) return action('KeyE', todo === 'gate' ? 'Go to the crossing' : 'Go to B17')
      const text = {
        couple: 'Couple B17 and connect air',
        release: 'Release handbrake',
        gate: 'Stop traffic and open gate',
        secure: 'Set handbrake',
        split: 'Uncouple B17',
      }
      return action('KeyE', text[todo])
    }
    return action('KeyE', 'Board the shunter')
  }
  if (stage === 'request')
    return stopped(s) ? action('KeyR', 'Radio for track 2') : action('Space', 'Set the brake')
  if (!stopped(s) && (inZone(s) || todo || (s.v === 0 && !s.power))) {
    return action(
      s.brake === 1 ? '' : 'Space',
      s.brake === 1 ? 'Braking' : 'Brake to a stop',
      Math.abs(s.s - target(s)),
    )
  }
  if (todo) return action('KeyE', todo === 'gate' ? 'Climb down at crossing' : 'Climb down at B17')
  if (inZone(s) && stage === 'draw') return action('KeyR', 'Request route to W')
  const d = Math.abs(s.s - target(s))
  if (direction(s) !== s.dir) {
    if (!stopped(s)) return action('Space', 'Stop to change direction', d)
    return action('KeyX', direction(s) === 1 ? 'Select reverse' : 'Select forward', d)
  }
  if (!s.power && !s.v) return action('KeyW', s.dir === 1 ? 'Reverse slowly' : 'Apply power', d)
  if (s.brake === 1) return action('', 'Braking', d)
  if (stage === 'approach' && !contact(s)) return action('', 'Close the buffer gap', d)
  if (stage === 'spot' && d < 3) return action('', 'Watch the door mark', d)
  if (s.power < 3 && d > 16) return action('KeyW', 'Increase power', d)
  if (!p.outside && s.dir === 1 && s.coupled) return action('KeyC', 'View leading wagon', d)
  if (!p.outside && p.rear !== (s.dir === 1)) return action('KeyF', p.rear ? 'Look ahead' : 'Look back', d)
  return action(
    '',
    stage === 'spot'
      ? 'Approaching the platform'
      : stage === 'withdraw'
        ? 'Withdrawing'
        : 'Approaching the stop mark',
    d,
  )
}

export function order(s: Sim) {
  const stage = ['request', 'approach', 'draw', 'setting', 'shove', 'protect', 'spot', 'withdraw', 'done'].indexOf(
    s.phase,
  )
  const row = (label: string, step: number) =>
    '<div class="entry ' +
    (stage > step ? 'done' : stage === step ? 'active' : '') +
    '"><strong>' +
    label +
    '</strong><span>' +
    (stage > step ? '✓' : step === stage ? 'Current' : '') +
    '</span></div>'
  const toX = (pos: number) => 73 + (pos + 31) * 2.13
  const trackY = (pos: number) => (stage >= 4 ? Math.max(41, 100 - (Math.max(0, pos) / 61) * 59) : 100)
  const carY = trackY(s.car),
    locoY = trackY(s.s)
  return (
    '<p><strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W</p>' +
    '<svg viewBox="0 0 408 130" aria-label="Route from track 2 via the reversing neck to the warehouse">' +
    '<path fill="none" stroke="#746552" stroke-width="4" d="M22 100H385M139 100C199 100 217 41 274 41H381"/>' +
    '<path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M288 9V84"/>' +
    '<path stroke="#116458" stroke-width="4" fill="none" d="M22 100H139' +
    (stage < 4 ? 'H385' : 'C199 100 217 41 274 41H381') +
    '"/>' +
    '<path stroke="#bf8839" stroke-width="6" d="M319 29H382"/>' +
    '<text x="23" y="83">Neck S</text><text x="132" y="121">J</text><text x="321" y="120">Track 2</text><text x="224" y="21">Road</text><text x="314" y="18">Warehouse</text>' +
    '<rect fill="#bc3725" x="' +
    (toX(s.s) - 12) +
    '" y="' +
    (locoY - 7) +
    '" width="24" height="14" rx="3"/>' +
    '<rect fill="#7e3d21" x="' +
    (toX(s.car) - 11.5) +
    '" y="' +
    (carY - 7) +
    '" width="24" height="14" rx="2"/></svg>' +
    row('Request permission for track 2', 0) +
    row('Couple B17 and release its handbrake', 1) +
    row('Draw into the neck and request W', 2) +
    row('Stop for the road and open the gate', 4) +
    row('Spot the side door, secure and detach', 6) +
    row('Withdraw the diesel from the dock', 7) +
    (stage === 8
      ? '<p>Warehouse crew accepted B17. Delivery time <b>' +
        Math.floor(s.elapsed / 60) +
        ' min ' +
        Math.floor(s.elapsed % 60) +
        ' s</b>.</p>'
      : '<p>Red marks the diesel. Brown marks B17. Stop with the entire cut clear before changing routes.</p>')
  )
}
export const help =
  [
    ['Next ground action or board', 'E'],
    ['Radio', 'R'],
    ['Power up / down', 'W / S'],
    ['Brake to a stop', 'Space'],
    ['Change direction at rest', 'X'],
    ['Walk on foot', 'W A S D'],
    ['Look around', 'Drag or arrows'],
    ['Lean in the cab', 'A / D'],
    ['Front / rear window', 'F'],
    ['Cab / outside view', 'C'],
    ['Zoom outside', 'Scroll'],
    ['Climb down', 'G'],
    ['Horn / sound', 'B / M'],
    ['Order / pause', 'O / Esc'],
  ]
    .map(([a, b]) => '<div class="entry"><span>' + a + '</span><strong>' + b + '</strong></div>')
    .join('') +
  '<p>Tap W to release the brake and add power. The governor slows the train near the dock. Use Space when the stop prompt appears.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>'
