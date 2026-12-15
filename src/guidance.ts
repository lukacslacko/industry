import {
  Sim,
  railGreen,
  gateTask,
  gateClear,
  insideWorks,
  oilJob,
  wagonCode,
  transferState,
  OIL_LOAD,
  I1,
  PUMP,
  servicing,
  returningRoad,
  releaseRoad,
  assembling,
  atMate,
  freight,
  carRoute,
  tailRoute,
  brakingDistance,
  electricMove,
  handover,
  GATE_CLEAR,
  speedLimit,
  requestedFlag,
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
} from './sim'
import { Crew, wagonWork } from './crew'
import { work, Player } from './player'

export type Guide = { objective: string; key: string; hint: string; metres?: number }
export function guide(s: Sim, p: Player, crew?: Crew): Guide {
  const stage = s.phase,
    pickup = collecting(s)
  const shed = servicing(s)
  const oil = oilJob(s),
    car = wagonCode(s)
  const objectives = {
    arrival: s.exchangeDone ? 'Wait for the electric to clear' : 'Electric freight arriving on 3',
    departure: s.exchangeDone ? 'Freight departing on 3' : 'Electric approaching on 3',
    fetch: atMate(s) ? (s.paired ? 'Release G32’s handbrake' : 'Couple B17 to G32') : 'Push B17 up to G32',
    stow: 'Leave both wagons on track 3',
    dispatch: 'Call for electric pickup',
    mill: 'Spot G32 under the timber crane',
    line: 'Set I1 for the oil depot',
    throw: 'Setting I1 for L',
    pump: 'Align T21 at pump L',
    transfer: 'Unload T21',
    cold: 'Start the diesel',
    shutdown: 'Shut down the diesel',
    stage: 'Move B17 into track 2',
    request:
      s.job === 'inbound'
        ? 'Receive B17 and G32 on 3'
        : s.job === 'outbound'
          ? 'Collect B17 and G32'
          : oil
            ? 'Track 2 → Oil depot L'
            : shed
              ? 'Shed → Track 2'
              : pickup
                ? 'Warehouse W → Track 3'
                : 'Track 2 → Warehouse W',
    approach: contact(s) ? (s.coupled ? 'Release ' + car + '’s handbrake' : 'Couple ' + car) : 'Approach ' + car,
    returnGate: 'Protect the crossing',
    neck: 'Request the reversing neck',
    draw: returningRoad(s)
      ? 'Stop clear of the road'
      : pickup || s.job === 'inbound'
        ? 'Pull clear of J3'
        : 'Pull clear of the points',
    setting:
      oil || s.job === 'inbound'
        ? 'Setting the works lead'
        : pickup
          ? 'Setting track 3'
          : 'Setting the warehouse route',
    shove: 'Stop before the crossing',
    protect: 'Securing the crossing',
    spot: oil || s.paired ? 'Clear the road before I1' : 'Align B17 at warehouse W',
    assemble: s.joined ? 'Secure B17 and detach' : atMate(s) ? 'Couple B17 to T21' : 'Push B17 up to T21',
    withdraw: oil
      ? 'Pull clear of the pump'
      : shed
        ? 'Return to the shed'
        : pickup
          ? 'Pull the diesel clear of J3'
          : 'Pull clear of the platform',
    done:
      s.job === 'inbound'
        ? 'G32 at F · B17 at W'
        : s.job === 'outbound'
          ? 'Electric freight departed'
          : oil
            ? 'T21 empty at depot L'
            : shed
              ? 'Diesel secured in the shed'
              : pickup
                ? 'B17 and T21 on track 3'
                : 'B17 delivered to warehouse W',
  }
  const aimingForDoor = stage === 'spot' && !oil && !s.paired && !stopped(s)
  const entering = stage === 'spot' && (s.heldRoad || insideWorks(s)) && !gateClear(s)
  const drawUp = stage === 'returnGate' && p.seated && s.s > GATE_CLEAR + 4
  const early = drawUp || (!stopped(s) && (stage === 'shove' || aimingForDoor || entering))
  let objective = releaseRoad(s) && !aimingForDoor ? 'Reopen the road' : objectives[stage]
  if (drawUp) objective = 'Draw up short of the gate'
  if (entering && (!stopped(s) || !s.heldRoad)) objective = 'Move clear of the works gate'
  const gate = gateTask(s)
  if (gate && stopped(s))
    objective = {
      openWorks: 'Open the works gate',
      closeWorks: 'Close the works gate',
      openShed: 'Open the shed doors',
      closeShed: 'Close the shed doors',
    }[gate]
  const action = (key: string, hint: string, metres?: number): Guide => ({ objective, key, hint, metres })
  if (s.gateMotion) {
    const opening = s.gateMotion > 0
    objective = (opening ? 'Opening ' : 'Closing ') + (shed ? 'shed doors' : 'works gate')
    const progress = shed ? s.shedDoors : s.worksGate
    return action('', Math.round(100 * (opening ? progress : 1 - progress)) + '%')
  }
  if (s.overrun && p.seated) {
    objective = s.incident
    if (s.v !== 0)
      return s.overrun.direction === s.dir ? action('', 'Emergency braking') : action('Space', 'Brake once clear')
    if (s.overrun.direction === s.dir) return action('KeyX', 'Reverse to clear the limit')
    return action('KeyW', 'Move back clear')
  }
  if (electricMove(s)) {
    const task = handover(s)
    if (crew?.manual && !task) return action('KeyT', 'Return to driver')
    if (!task) return action('KeyC', p.outside ? 'Cab view' : 'Watch track 3')
    objective = {
      secure: 'Set B17’s handbrake',
      split: 'Detach the electric',
      couple: 'Couple the electric to B17',
      release: 'Release B17’s handbrake',
    }[task]
    if (!crew?.manual)
      return crew?.auto ? action('', 'Flagman at work') : action('KeyK', 'Send flagman · T to take over')
  }
  if (stage === 'throw') return action('', 'Wait for the horizontal bar')
  if (stage === 'transfer') {
    const { time, tonnes } = transferState(s)
    objective =
      time < 3
        ? 'Connecting the hose'
        : time >= 15
          ? 'Stowing the hose'
          : 'Oil received · ' + tonnes.toFixed(1) + ' / ' + OIL_LOAD + ' t'
    return action('KeyC', p.outside ? 'Cab view' : 'Watch the pump')
  }
  if (stage === 'done')
    return action('KeyO', shed ? 'Shed record' : pickup ? 'Departure record' : 'Delivery record')
  if (p.busy) return action('', p.seated ? 'Boarding' : 'Climbing down')
  if ((stage === 'protect' && !railGreen(s)) || stage === 'setting')
    return action('', stage === 'protect' ? 'Wait for crossing green' : 'Wait for the signal')
  const todo = early ? null : work(s)
  if (crew?.returning && p.seated)
    return action('', crew.walking ? 'Flagman walking to the last wagon' : 'Flagman boarding')
  if (crew?.auto) return action('', 'Flagman at work')
  if (crew?.manual && !wagonWork(s)) return action('KeyT', 'Return to driver')
  if (s.signalling) {
    if (returningRoad(s)) return action('KeyE', 'Step down at the crossing')
    const d = Math.max(0, target(s) - s.s)
    objective = stage === 'fetch' ? 'Flagman · G32' : 'Flagman · T21'
    if (atMate(s) && stopped(s)) return action('KeyE', 'Step down to couple', 0)
    if (s.flag === 'stop' && !stopped(s)) return action('', 'Stopping', d)
    const requested = requestedFlag(s)
    if (requested === 'stop') return action('Space', 'Signal stop', d)
    if (requested === 'slow' && s.flag !== 'slow') return action('KeyS', 'Signal slow', d)
    if (s.flag === 'stop') return action('KeyW', 'Signal approach', d)
    return action(
      '',
      s.flag === 'slow' ? 'Watch the buffer gap' : stage === 'fetch' ? 'Approaching G32' : 'Approaching T21',
      d,
    )
  }
  if (!p.seated) {
    if (p.outside) return action('KeyC', 'Return to first person')
    const dest = p.destinationNow(s)
    if (dest === 'path' || dest === 'bend') {
      objective =
        dest === 'bend' ? 'Follow the curve' : pickup ? 'Walk to the crossing path' : 'Walk back across the road'
      return action('KeyQ', 'Face the path', p.distance(dest, s))
    }
    const names = {
      points: 'I1 lever',
      ladder: 'cab ladder',
      holdRoad: 'crossing cabinet',
      openWorks: 'gate handwheel',
      closeWorks: 'gate handwheel',
      openShed: 'shed door chain',
      closeShed: 'shed door chain',
      reopen: 'road release',
      couple: 'coupling',
      join: stage === 'fetch' ? 'G32 coupling' : 'T21 coupling',
      splitTail: 'G32 coupling',
      secureTail: 'G32 handbrake',
      releaseTail: 'G32 handbrake',
      release: 'handbrake',
      secure: 'handbrake',
      split: electricMove(s) ? 'electric coupling' : 'diesel coupling',
    }
    if (!p.near(dest, s)) {
      objective = 'Walk to the ' + names[dest]
      return action('KeyQ', 'Face ' + names[dest], p.distance(dest, s))
    }
    const text = {
      points: 'Set I1 for L',
      couple: 'Couple ' + car + ' and connect air',
      release: 'Release handbrake',
      reopen: 'Reopen road traffic',
      holdRoad: 'Stop road traffic',
      openWorks: 'Crank gate open',
      closeWorks: 'Crank gate shut',
      openShed: 'Pull chain to open doors',
      closeShed: 'Pull chain to close doors',
      secure: 'Set handbrake',
      split: electricMove(s) ? 'Uncouple the electric' : 'Uncouple the diesel',
      join: stage === 'fetch' ? 'Couple B17 and G32' : 'Couple B17 and T21',
      splitTail: 'Uncouple G32',
      secureTail: 'Set G32 handbrake',
      releaseTail: 'Release G32 handbrake',
      ladder: stage === 'returnGate' ? 'Board or walk to the cabinet' : 'Board the shunter',
    }
    return action('KeyE', text[dest])
  }
  if (returningRoad(s) && releaseRoad(s) && stopped(s)) return action('KeyT', 'Work from the last wagon')
  if (stage === 'fetch' && atMate(s) && stopped(s)) return action('KeyK', 'Send flagman to G32')
  if (gate && stopped(s)) return action('KeyE', 'Climb down')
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
  if (stage === 'neck' && stopped(s)) return action('KeyR', 'Request the neck')
  if (stage === 'dispatch') return action('KeyR', 'Call electric locomotive')
  if (stage === 'request')
    return action(
      'KeyR',
      s.job === 'inbound' ? 'Admit inbound freight' : pickup ? 'Request B17 release' : 'Radio for track 2',
    )
  const stopFlag = assembling(s) && requestedFlag(s) === 'stop'
  const gap = Math.abs(s.s - target(s))
  const closing = s.v * (target(s) - s.s) > 0
  const contactMove = stage === 'approach' || assembling(s)
  const mustBrake =
    closing && gap <= brakingDistance(s) + Math.abs(s.v) * 0.46 && (!contactMove || Math.abs(s.v) * 3.6 > 3)
  if (
    !stopped(s) &&
    ((!early && inZone(s)) ||
      todo ||
      stopFlag ||
      mustBrake ||
      (early && (gap < 1 || (s.v !== 0 && (s.s - target(s)) * s.v > 0))))
  ) {
    return action(
      s.brake === 1 ? '' : 'Space',
      s.brake === 1 ? 'Braking' : 'Brake to a stop',
      Math.abs(s.s - target(s)),
    )
  }
  if (todo) return action('KeyE', 'Climb down')
  if (inZone(s) && stage === 'draw')
    return action(
      'KeyR',
      pickup ? 'Request track 3' : oil || s.job === 'inbound' ? 'Request works lead' : 'Request route to W',
    )
  const d = Math.abs(s.s - target(s))
  if (direction(s) !== s.dir) {
    if (!stopped(s)) return action('Space', 'Stop to change direction', d)
    return action('KeyX', direction(s) === 1 ? 'Select reverse' : 'Select forward', d)
  }
  if (!s.power && !s.v) return action('KeyW', s.dir === 1 ? 'Reverse slowly' : 'Apply power', d)
  if (s.brake === 1) return action('', 'Braking', d)
  if (Math.abs(s.v) * 3.6 > speedLimit(s) + 0.3 && s.brake < 0.5) return action('BracketRight', 'Ease down', d)
  if (stage === 'withdraw' && !pickup && !shed && d > 16 && s.power === 1) return action('', 'Pull clear', d)
  if (stage === 'approach' && !contact(s) && d < 16) return action('', 'Close the buffer gap', d)
  if ((stage === 'stage' || (stage === 'withdraw' && shed)) && d < 4) return action('', 'Watch the buffers', d)
  if (oil && stage === 'pump' && d < 4) return action('', 'Watch the pump', d)
  if ((oil || s.paired) && stage === 'spot' && d < 3) return action('', 'Stop clear of the road', d)
  if (stage === 'spot' && d < 3) return action('', 'Watch the door mark', d)
  if (s.power < 3 && d > 16 && Math.abs(s.v) * 3.6 < 10 && !s.brake) return action('KeyW', 'Increase power', d)

  if (assembling(s) && d > 11 && !p.external) {
    if (!p.rear) return action('KeyF', 'Look back for flags', d)
    if (p.stance !== 2) return action('LeftWindow', 'Lean out for flags', d)
  }
  if (assembling(s) && d <= 11) return action('', 'Watch the buffer gap', d)
  if (!p.external && Math.abs(p.stance) < 2 && s.dir === 1 && s.coupled)
    return action('KeyC', 'View leading wagon', d)
  if (!p.external && p.rear !== (s.dir === 1)) return action('KeyF', p.rear ? 'Look ahead' : 'Look back', d)
  return action(
    '',
    stage === 'pump'
      ? 'Approaching pump L'
      : stage === 'spot'
        ? 'Approaching the platform'
        : stage === 'withdraw'
          ? 'Withdrawing'
          : stage === 'assemble'
            ? 'Approaching T21'
            : stage === 'fetch'
              ? 'Approaching G32'
              : stage === 'mill'
                ? 'Approaching the crane'
                : 'Watch the clearance',
    d,
  )
}

// Project the same track alignments used by the game onto the order.
function diagram(s: Sim) {
  const shed = servicing(s)
  const start = shed ? -100 : -60
  const point = (at: number, branch: ReturnType<typeof route>) => {
    const p = track(at, branch)
    if (freight(s)) return { x: 114 + p.z * 1.685, y: 99 + p.x * (p.x > 0 ? 6.35 : 3.14) }
    if (oilJob(s)) return { x: 95 + p.z * 1.371, y: 105 + p.x * (p.x > 0 ? 6 : 2.17) }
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
  if (freight(s)) {
    const path =
      electricMove(s) || s.phase === 'dispatch' || (s.job === 'outbound' && s.phase === 'done') ? 'main' : current
    return `<svg viewBox="0 0 408 165" role="img" aria-label="Through track 3, crossover to the neck and works lead to W and F">
    <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M227 16V150"/>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${line(false, 120)}${line(true, 167)}${line('oil', 155)}${line('three', 120)}${line('main', 163)}"/>
      <path stroke="#116458" d="${line(path, path === true || path === 'main' ? 163 : 120)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="5" d="M265 30H303 M347 30H377"/>
    <text x="13" y="83">Neck</text><text x="78" y="82">J3</text><text x="118" y="120">J</text>
    <text x="287" y="86">Track 2</text><text x="316" y="155">Track 3</text>
    <text x="199" y="13">Road</text><text x="277" y="21">W</text><text x="311" y="63">I1</text><text x="356" y="21">F</text>
    ${rolling(s.s, current, '#bc3725', 19)}
    ${rolling(s.car, carRoute(s), '#7e3d21', 20)}
    ${rolling(s.tail, tailRoute(s), '#c38121', 20)}
    ${rolling(s.electric, 'main', '#175b9c', 24)}
    </svg>`
  }
  if (oilJob(s)) {
    const end = current === 'oil' ? PUMP + 15 : current ? I1 : 96
    return `<svg viewBox="0 0 408 162" role="img" aria-label="Track 2 to the works lead via J. Stop at W, then set I1 for oil depot L.">
      <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M188 15V156"/>
      <g stroke="#8d816f" stroke-width="4" fill="none">
        <path d="${line(false, 96)}${line(true, I1 + 42)}${line('three', 96)}${line('main', 96)}${line('oil', PUMP + 15)}"/>
        <path stroke="#116458" d="${line(current, end)}"/>
      </g>
      <path stroke="#bf8839" stroke-width="5" d="M220 55H253 M358 15H382"/>
      <text x="19" y="88">Neck</text><text x="58" y="124">J3</text><text x="92" y="124">J</text>
      <text x="239" y="109">Track 2</text><text x="239" y="142">Track 3</text>
      <text x="146" y="34">Road</text><text x="228" y="45">W</text><text x="258" y="84">I1</text><text x="333" y="52">L · Oil depot</text>
      ${rolling(s.s, current, '#bc3725', 15)}
      ${rolling(s.car, current, '#c38121', 16)}
      ${rolling(TANKER, 'three', '#7e3d21', 16)}
      </svg>`
  }
  return `<svg viewBox="0 0 408 160" role="img" aria-label="Yard diagram. The current route is highlighted.">
    <g transform="translate(${shed ? 12 : 0},0)"><path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M286 9V150"/></g>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${line(false, 112)}${line(true, 116)}${line('three', 112)}${line('main', 112)}"/>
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
  const tasks: [string, Phase[]][] =
    s.job === 'inbound'
      ? [
          ['Radio for the electric freight on track 3', ['request']],
          ['Flagman · Secure B17 and detach the electric', ['arrival']],
          ['Couple to the pair and release B17', ['approach']],
          ['Pull both wagons clear of J3 and call for the works', ['draw', 'setting']],
          ['Stop traffic, wait for green and open the gate', ['shove', 'protect']],
          ['Release traffic and close the gate', s.heldRoad || insideWorks(s) ? ['spot'] : []],
          ['Keep I1 straight. Secure G32 under the crane and split', ['mill']],
          ['Pull B17 back to the warehouse door, secure and detach', s.heldRoad ? [] : ['spot']],
          ['Pull the diesel clear of W', ['withdraw']],
        ]
      : s.job === 'outbound'
        ? [
            ['Collect B17 from warehouse W', ['request', 'approach']],
            ['Push to F. Have the flagman couple and release G32', ['fetch']],
            [
              'Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck',
              ['returnGate', 'protect', 'neck'],
            ],
            ['Close the gate, then release traffic', s.heldRoad ? ['draw'] : []],
            ['Pull both wagons clear of J3 and call for track 3', s.heldRoad ? [] : ['draw', 'setting']],
            ['Place both wagons between T3 and the road. Secure and detach', ['stow']],
            ['Withdraw the diesel clear of J3', ['withdraw']],
            ['Call for electric pickup', ['dispatch']],
            ['Flagman · Couple the electric and release B17', ['departure']],
          ]
        : oilJob(s)
          ? [
              ['Request track 2 and couple T21', ['request', 'approach']],
              ['Draw clear and request the works lead', ['draw', 'setting']],
              ['Stop traffic, wait for green and open the gate', ['shove', 'protect']],
              ['Release traffic and close the gate', ['spot']],
              ['Walk to I1 and set the lever for L', ['line', 'throw']],
              ['Align T21 with the pump, secure and detach', ['pump']],
              ['Pull clear and stop the diesel', ['withdraw']],
              ['Wait for 24 t and the hose to be stowed', ['transfer']],
            ]
          : servicing(s)
            ? [
                ['Open the shed doors with the chain', s.shedDoors < 1 ? ['cold'] : []],
                ['Connect battery, start and charge air', s.shedDoors === 1 ? ['cold'] : []],
                ['Radio for track 2', ['request']],
                ['Couple B17 and release its handbrake', ['approach']],
                ['Move B17 along track 2, secure and detach', ['stage']],
                ['Park the whole diesel inside the shed', ['withdraw']],
                ['Set handbrake, stop and isolate', s.battery ? ['shutdown'] : []],
                ['Climb down and close the shed doors', !s.battery ? ['shutdown'] : []],
              ]
            : pickup
              ? [
                  ['Request B17 and couple up', ['request', 'approach']],
                  ['Stop traffic, wait for green and open the gate', ['returnGate', 'protect']],
                  ['Call for the neck, cross, close gate and release traffic', ['neck']],
                  ['Pull clear of J3', ['draw']],
                  ['Request track 3 and push up to T21', ['setting', 'assemble']],
                  ['Join the wagons, secure B17 and split', []],
                  ['Withdraw the diesel past J3', ['withdraw']],
                ]
              : [
                  ['Request permission for track 2', ['request']],
                  ['Couple B17 and release its handbrake', ['approach']],
                  ['Draw into the neck and request W', ['draw', 'setting']],
                  ['Stop traffic, wait for green and open the gate', ['shove', 'protect']],
                  ['Release traffic and close the gate', ['spot']],
                  ['Align the door at W, secure B17 and detach', []],
                  ['Withdraw the diesel from the dock', ['withdraw']],
                ]
  const done = s.phase === 'done'
  const stage = done
    ? tasks.length
    : freight(s)
      ? tasks.findIndex(([, phases]) => phases.includes(s.phase))
      : s.phase === 'assemble' && atMate(s)
        ? 5
        : returningRoad(s)
          ? 2
          : s.phase === 'spot' && !s.heldRoad && !s.worksGate
            ? 5
            : tasks.findIndex(([, phases]) => phases.includes(s.phase))
  const rows = tasks
    .map(
      ([label], i) =>
        `<div class="entry ${stage > i ? 'done' : stage === i ? 'active' : ''}"><strong>${label}</strong><span>${stage > i ? '✓' : stage === i ? 'Current' : ''}</span></div>`,
    )
    .join('')
  const manifest =
    s.job === 'inbound'
      ? '<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.'
      : s.job === 'outbound'
        ? '<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.'
        : oilJob(s)
          ? '<strong>Track 2 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.'
          : servicing(s)
            ? '<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.'
            : pickup
              ? '<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.'
              : '<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W'
  const record =
    s.job === 'inbound'
      ? 'G32 delivered to F and B17 to W.'
      : s.job === 'outbound'
        ? 'Electric departed with B17 and G32.'
        : oilJob(s)
          ? 'Depot L received 24 t. T21 empty, hose stowed.'
          : servicing(s)
            ? 'B17 secured on track 2. Diesel shut down and shed closed.'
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
      ? `<p>${record} <b>${Math.floor(s.elapsed / 60)} min ${Math.floor(s.elapsed % 60)} s</b></p><p>Violations · ${s.violations}${s.incident ? ' · ' + s.incident : ''}<br>Hard contacts or overruns · ${s.impacts}${s.impacts ? ` · Highest speed ${s.worst.toFixed(1)} km/h` : ''}<br>Penalty · ${s.penalty} points &nbsp; <b>Score ${Math.max(0, 100 - s.penalty)}/100</b></p>`
      : freight(s)
        ? '<p>Red diesel · Blue electric · Brown B17 · Gold G32</p>'
        : '<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>')
  )
}
export const help =
  [
    ['Board or work within reach', 'E'],
    ['Cabinet, gate wheel or shed chain on foot', 'E'],
    ['Face or inspect the next task', 'Q'],
    ['Radio', 'R'],
    ['Power up / down', 'W / S'],
    ['Brake ±20%', '[ less / ] more'],
    ['Full brake', 'Space'],
    ['Engine handbrake', 'P'],
    ['Battery / diesel in shed', 'Y'],
    ['Crew role / send flagman', 'T / K'],
    ['Flag approach / slow / stop', 'W / S / Space'],
    ['Look at driver / buffers on the step', 'F'],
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
  '<p>A and D follow the view. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>'
