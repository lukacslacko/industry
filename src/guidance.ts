import { flagLabel, flagCode, flagFor, signals, type Flag } from './flags'
import { outbound } from './track'
import { serviceWait, passenger, platform, firstService, interval } from './service'
import { inbound } from './track'
import {
  Sim,
  turnaround,
  farCoupling,
  PROCESS_TIME,
  railGreen,
  gateTask,
  gateClear,
  insideWorks,
  oilJob,
  wagonCode,
  transferState,
  OIL_LOAD,
  grainJob,
  atHatch,
  grainState,
  BAY_LOAD,
  servicing,
  returningRoad,
  releaseRoad,
  assembling,
  atMate,
  freight,
  brakingDistance,
  electricMove,
  handover,
  GATE_CLEAR,
  speedLimit,
  requestedFlag,
  sighting,
  target,
  contact,
  stopped,
  direction,
  inZone,
  collecting,
  Phase,
} from './sim'
import { diagram } from './diagram'
import { Crew } from './crew'
import { Player } from './player'

export type Guide = { objective: string; key: string; hint: string; metres?: number }
export function guide(s: Sim, p: Player, crew?: Crew, driverReady = true): Guide {
  const stage = s.phase,
    pickup = collecting(s)
  const shed = servicing(s)
  const oil = oilJob(s),
    grain = grainJob(s),
    car = wagonCode(s)
  const objectives = {
    processing: 'Loading B17 and G32',
    bypass: 'Setting the works lead',
    clearLoop: 'Move the diesel past W signal',
    runround: s.timer < 33 ? 'Electric running around on 4' : 'Electric changing ends',
    arrival: s.exchangeDone ? 'Wait for the electric to clear' : 'Electric freight arriving on 3',
    departure: turnaround(s)
      ? s.exchangeDone
        ? 'Return freight leaving on 2'
        : 'Electric backing onto G32'
      : s.exchangeDone
        ? 'Freight departing on 3'
        : 'Electric approaching on 3',
    fetch: atMate(s) ? (s.paired ? 'Release G32’s handbrake' : 'Couple B17 to G32') : 'Push B17 up to G32',
    clearI2: inZone(s) ? 'Set I2 for the elevator' : 'Pull H43 clear of I2',
    hatch: 'Align hatch ' + (s.bays + 1) + ' at elevator M',
    filling: 'Loading hatch ' + (s.bays + 1),
    stow: turnaround(s)
      ? 'Leave room beyond G32'
      : grain
        ? 'Leave H43 on track 3'
        : 'Leave both wagons on track 3',
    dispatch: turnaround(s) ? 'Call for the run-around' : 'Call for electric pickup',
    mill: 'Spot G32 under the timber crane',
    line: 'Set I1 for the oil depot',
    throw: grain ? 'Setting I2 for M' : 'Setting I1 for L',
    pump: 'Align T21 at pump L',
    transfer: 'Unload T21',
    cold: 'Start the diesel',
    shutdown: 'Shut down the diesel',
    stage: 'Move B17 into track 4',
    request: grain
      ? 'Collect H43 beyond I2'
      : inbound(s)
        ? 'Receive B17 and G32 on 3'
        : outbound(s)
          ? 'Collect B17 and G32'
          : oil
            ? 'Track 4 → Oil depot L'
            : shed
              ? 'Shed → Track 4'
              : pickup
                ? 'Warehouse W → Track 3'
                : 'Track 4 → Warehouse W',
    approach: contact(s) ? (s.coupled ? 'Release ' + car + '’s handbrake' : 'Couple ' + car) : 'Approach ' + car,
    returnGate: 'Protect the crossing',
    neck: 'Request the reversing neck',
    draw: returningRoad(s)
      ? 'Stop clear of the road'
      : pickup || inbound(s)
        ? 'Pull clear of J3'
        : 'Pull clear of the points',
    setting:
      oil || inbound(s) ? 'Setting the works lead' : pickup ? 'Setting track 3' : 'Setting the warehouse route',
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
    done: turnaround(s)
      ? 'B17 and G32 departed on 2'
      : grain
        ? 'H43 departed · 32 t of wheat'
        : inbound(s)
          ? 'G32 at F · B17 at W'
          : outbound(s)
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
  if (p.busy)
    return action(
      '',
      p.isFlagman ? (s.signalling ? 'Boarding step' : 'Stepping down') : p.seated ? 'Boarding' : 'Climbing down',
    )
  if (crew?.changingSide) return action('', 'Walking around the train')
  if (s.buffer) return action('', 'Wait for the buffers to settle')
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
  if (stage === 'processing') {
    objective = s.timer < 15 ? 'Unloading B17 at W' : 'Loading the return freight'
    return action(
      'KeyC',
      (p.outside ? 'Cab view' : 'Watch loading') + ' · ' + Math.ceil(PROCESS_TIME - s.timer) + ' s',
    )
  }
  if (stage === 'bypass') return action('', 'Wait for J3 and J')
  if (electricMove(s)) {
    if (serviceWait(s)) {
      objective = 'Waiting for passenger train'
      return action('KeyC', p.outside ? 'Cab view' : 'Follow passenger train')
    }
    const task = handover(s)
    if (crew?.manual && !task) return action('KeyT', 'Return to driver')
    if (!task) return action('KeyC', p.outside ? 'Cab view' : 'Follow electric')
    objective = {
      secure: 'Set B17’s handbrake',
      split: 'Detach the electric',
      couple: 'Couple the electric to ' + (farCoupling(s) ? 'G32' : car),
      release: 'Release ' + car + '’s handbrake',
    }[task]
    if (crew && !crew.clearsDeparture(s) && !s.signalling) return action('KeyT', 'Step off the departing train')
    if (p.seated)
      return crew?.auto ? action('', 'Flagman at work') : action('KeyK', 'Send flagman · T to take over')
  }
  if (stage === 'throw') return action('', 'Wait for the horizontal bar')
  if (stage === 'filling') {
    const load = grainState(s)
    objective = 'Hatch ' + (s.bays + 1) + ' · ' + load.tonnes.toFixed(1) + ' / ' + 2 * BAY_LOAD + ' t'
    return action('KeyC', p.outside ? 'Cab view' : 'Watch the spout')
  }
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
  if ((stage === 'protect' && !railGreen(s)) || stage === 'setting')
    return action('', stage === 'protect' ? 'Wait for crossing green' : 'Wait for the signal')
  const todo = early ? null : p.workHere(s)
  if (crew?.returning && p.seated)
    return action('', crew.walking ? 'Flagman walking to the step' : 'Flagman boarding')
  if (crew?.auto) return action('', 'Flagman at work')
  if (crew?.manual && (todo === 'points' || todo === 'reopen' || todo === 'holdRoad') && p.near(todo, s))
    return action(
      'KeyE',
      todo === 'points' ? 'Throw switch' : todo === 'reopen' ? 'Reopen the road' : 'Hold the road',
    )
  const call = (flag: Flag, gap?: number) => action(flagCode(flag), 'Signal ' + flagLabel(flag), gap)
  const advice = crew?.advice(s) ?? requestedFlag(s)
  const slow = flagFor('slow', direction(s), crew?.toward() ?? 1)
  if (crew && (crew.manual || s.signalling) && driverReady && !todo && stage === 'hatch') {
    const gap = Math.abs(s.s - target(s))
    if (stopped(s) && atHatch(s)) return action('KeyR', 'Load hatch ' + (s.bays + 1))
    if (!stopped(s) && s.brake === 1) return action('', 'Braking', gap)
    if (s.v && (direction(s) !== s.dir || gap <= brakingDistance(s) + Math.abs(s.v) * 0.46 + 0.12))
      return action('Space', 'Signal stop', gap)
    if (crew.sight(s)) return action('KeyU', 'Change driver window', gap)
    if (!s.flagControl || s.flag !== slow) return call(slow, gap)
    return action('', 'Watch gauge ' + (s.bays + 1), gap)
  }
  if (crew?.manual && driverReady && s.flagControl && !stopped(s)) {
    const gap = sighting(s)?.gap
    if (s.flag === 'stop') return action('', 'Braking', gap)
    if (todo || inZone(s) || (gap !== undefined && gap <= brakingDistance(s)))
      return action('Space', 'Signal stop', gap)
    if (gap !== undefined && requestedFlag(s) === 'slow' && s.flag !== slow) return call(slow, gap)
    return action('', 'Watch the move', gap)
  }
  if (s.signalling) {
    if (stopped(s) && todo)
      return action(
        'KeyG',
        todo === 'points'
          ? 'Step down at ' + (grain ? 'I2' : 'I1')
          : returningRoad(s)
            ? 'Step down at the crossing'
            : 'Step down to work',
      )
    if (!driverReady) return action('KeyT', 'Return to driver')
    if (!assembling(s)) {
      if (stage === 'cold' || stage === 'shutdown' || s.parked) return action('KeyT', 'Return to driver')
      if (stage === 'hatch' && atHatch(s) && stopped(s)) return action('KeyR', 'Load hatch ' + (s.bays + 1))
      if (
        stopped(s) &&
        (stage === 'request' || stage === 'dispatch' || stage === 'neck' || (stage === 'draw' && inZone(s)))
      )
        return action('KeyR', 'Call station')
      const gap = sighting(s)?.gap
      if (s.v && (inZone(s) || todo || (gap !== undefined && gap <= brakingDistance(s))))
        return action('Space', 'Signal stop', gap)
      if (gap !== undefined && requestedFlag(s) === 'slow' && s.flag !== slow) return call(slow, gap)
      if (!s.power && !s.v)
        return call(advice === 'stop' ? flagFor('normal', direction(s), crew?.toward() ?? 1) : advice, gap)
      return action('KeyT', 'Return to driver', gap)
    }
    const d = Math.max(0, target(s) - s.s)
    objective = stage === 'fetch' ? 'Flagman · G32' : 'Flagman · T21'
    if (atMate(s) && stopped(s)) return action('KeyG', 'Step down to couple', 0)
    if (s.flag === 'stop' && !stopped(s)) return action('', 'Stopping', d)
    const requested = requestedFlag(s)
    if (requested === 'stop') return action('Space', 'Signal stop', d)
    if (requested === 'slow' && s.flag !== slow) return call(slow, d)
    if (s.flag === 'stop') return call(advice, d)
    return action(
      '',
      signals[s.flag].speed === 'slow'
        ? 'Watch the buffer gap'
        : stage === 'fetch'
          ? 'Approaching G32'
          : 'Approaching T21',
      d,
    )
  }
  if (!p.seated) {
    if (p.outside) return action('KeyC', 'Return to first person')
    if (p.isFlagman && !todo) {
      if (p.nearestStep(s)) return action('KeyG', 'Board corner step')
      if (!stopped(s) || stage === 'request' || stage === 'dispatch') return action('KeyT', 'Return to driver')
    }
    const dest = p.destinationNow(s)
    if (dest === 'path' || dest === 'bend') {
      objective =
        dest === 'bend' ? 'Follow the curve' : pickup ? 'Walk to the crossing path' : 'Walk back across the road'
      return action('KeyQ', 'Face the path', p.distance(dest, s))
    }
    const names = {
      step: 'corner step',
      points: grain ? 'I2 lever' : 'I1 lever',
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
      step: 'Board corner step',
      points: grain ? 'Set I2 for M' : 'Set I1 for L',
      couple: 'Couple ' + (farCoupling(s) ? 'G32' : car) + ' and connect air',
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
    return action(dest === 'ladder' || dest === 'step' ? 'KeyG' : 'KeyE', text[dest])
  }
  if (returningRoad(s) && releaseRoad(s) && stopped(s)) return action('KeyT', 'Work from the last wagon')
  if (stage === 'fetch' && atMate(s) && stopped(s)) return action('KeyK', 'Send flagman to G32')
  if (gate && stopped(s)) return action('KeyG', 'Climb down')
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
  if (stage === 'hatch' && atHatch(s) && stopped(s)) return action('KeyR', 'Load hatch ' + (s.bays + 1))
  if (stage === 'neck' && stopped(s)) return action('KeyR', 'Request the neck')
  if (stage === 'dispatch')
    return action('KeyR', turnaround(s) ? 'Clear the electric via 4' : 'Call electric locomotive')
  if (stage === 'request')
    return action(
      'KeyR',
      inbound(s) ? 'Admit inbound freight' : pickup ? 'Request ' + car + ' release' : 'Radio for track 4',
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
  if (todo === 'points' && crew && stopped(s))
    return action('KeyT', 'Work ' + (grain ? 'I2' : 'I1') + ' as flagman')
  if (todo) return action('KeyG', 'Climb down')
  if (inZone(s) && stage === 'draw')
    return action(
      'KeyR',
      pickup ? 'Request track 3' : oil || inbound(s) ? 'Request works lead' : 'Request route to W',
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
  if (stage === 'hatch' && d < 10) return action('', 'Creep to the spout', d)
  if (oil && stage === 'pump' && d < 4) return action('', 'Watch the pump', d)
  if ((oil || s.paired) && stage === 'spot' && d < 3) return action('', 'Stop clear of the road', d)
  if (stage === 'spot' && d < 3) return action('', 'Watch the door mark', d)
  if (s.power < 3 && d > 16 && Math.abs(s.v) * 3.6 < 10 && !s.brake) return action('KeyW', 'Increase power', d)

  if (assembling(s) && d > 11 && !p.external) {
    if (!p.rear) return action('KeyF', 'Look back for flags', d)
    const side = crew?.person.corner.side ?? 1
    if (p.stance !== side * 2) return action(side > 0 ? 'LeftWindow' : 'RightWindow', 'Lean out for flags', d)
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

export function order(s: Sim) {
  const pickup = collecting(s)
  const tasks: [string, Phase[]][] = grainJob(s)
    ? [
        ['Couple H43 on the storage track and release its handbrake', ['request', 'approach']],
        ['Pull clear of I2 and set the lever for M', ['clearI2', 'throw']],
        ['Stop under the spout. Radio to fill hatch 1', s.bays === 0 ? ['hatch', 'filling'] : []],
        ['Advance 5.5 m. Stop and radio to fill hatch 2', s.bays === 1 ? ['hatch', 'filling'] : []],
        [
          'Draw up to the gate. Stop traffic, open the gate and call for the neck',
          ['returnGate', 'protect', 'neck'],
        ],
        ['Cross, close the gate and release traffic', s.heldRoad ? ['draw'] : []],
        ['Pull clear of J3 and request track 3', s.heldRoad ? [] : ['draw', 'setting']],
        ['Secure H43 between T3 and the road, then detach', ['stow']],
        ['Withdraw clear of J3 and call for pickup', ['withdraw', 'dispatch']],
        ['Couple the electric and release H43', ['departure']],
      ]
    : inbound(s)
      ? [
          ['Radio for the electric freight on track 3', ['request']],
          ['Secure B17 and detach the electric', ['arrival']],
          ['Couple to the pair and release B17', ['approach']],
          ['Pull both wagons clear of J3 and call for the works', ['draw', 'setting']],
          ['Stop traffic, wait for green and open the gate', ['shove', 'protect']],
          ['Release traffic and close the gate', s.heldRoad || insideWorks(s) ? ['spot'] : []],
          ['Keep I1 straight. Secure G32 under the crane and split', ['mill']],
          ['Pull B17 back to the warehouse door, secure and detach', s.heldRoad ? [] : ['spot']],
          ['Pull the diesel clear of W', ['withdraw']],
        ]
      : outbound(s)
        ? [
            ['Collect B17 from warehouse W', ['request', 'approach']],
            ['Push to F, couple and release G32', ['fetch']],
            [
              'Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck',
              ['returnGate', 'protect', 'neck'],
            ],
            ['Close the gate, then release traffic', s.heldRoad ? ['draw'] : []],
            ['Pull both wagons clear of J3 and call for track 3', s.heldRoad ? [] : ['draw', 'setting']],
            ['Place both wagons between T3 and the road. Secure and detach', ['stow']],
            ['Withdraw the diesel clear of J3', ['withdraw']],
            ['Call for electric pickup', ['dispatch']],
            ['Couple the electric and release B17', ['departure']],
          ]
        : oilJob(s)
          ? [
              ['Request track 4 and couple T21', ['request', 'approach']],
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
                ['Radio for track 4', ['request']],
                ['Couple B17 and release its handbrake', ['approach']],
                ['Move B17 along track 4, secure and detach', ['stage']],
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
                  ['Request permission for track 4', ['request']],
                  ['Couple B17 and release its handbrake', ['approach']],
                  ['Draw into the neck and request W', ['draw', 'setting']],
                  ['Stop traffic, wait for green and open the gate', ['shove', 'protect']],
                  ['Release traffic and close the gate', ['spot']],
                  ['Align the door at W, secure B17 and detach', []],
                  ['Withdraw the diesel from the dock', ['withdraw']],
                ]
  if (s.job === 'roundtrip') {
    if (s.returning) {
      tasks.splice(
        -4,
        4,
        ['Leave B17 and G32 at the T3 end, with room for the electric beyond G32', ['stow']],
        ['Withdraw clear of J3 and wait for the works lead', ['withdraw', 'bypass']],
        ['Park the diesel past W, short of the road', ['clearLoop']],
        ['Radio for the run-around via track 4', ['dispatch', 'runround']],
        ['Couple the electric to G32 and release B17 for track 2', ['departure']],
      )
      tasks.unshift(['Received B17 and G32 on 3 and exchanged both loads at F and W', []])
    } else
      tasks.push(
        ['Wait for sawn boards and six return pallets', ['processing']],
        ['Collect B17 and G32 for the return via track 2', []],
      )
  }
  const done = s.phase === 'done'
  const stage = done
    ? tasks.length
    : freight(s) || grainJob(s)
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
    s.job === 'roundtrip'
      ? '<strong>1 → 3 → F and W → 3 → 2</strong><br>Deliver logs and packaging. Collect boards and six pallets. The electric runs around on 4.'
      : grainJob(s)
        ? '<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.'
        : inbound(s)
          ? '<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.'
          : outbound(s)
            ? '<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.'
            : oilJob(s)
              ? '<strong>Track 4 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.'
              : servicing(s)
                ? '<strong>Engine shed → Track 4 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.'
                : pickup
                  ? '<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.'
                  : '<strong>Gömöri · Track 4</strong><br>B17 · 8 pallets of packaging · Warehouse W'
  const record = turnaround(s)
    ? 'B17 and G32 returned with the same electric via track 2.'
    : grainJob(s)
      ? 'Electric departed with H43 carrying 32 t of wheat.'
      : inbound(s)
        ? 'G32 delivered to F and B17 to W.'
        : outbound(s)
          ? 'Electric departed with B17 and G32.'
          : oilJob(s)
            ? 'Depot L received 24 t. T21 empty, hose stowed.'
            : servicing(s)
              ? 'B17 secured on track 4. Diesel shut down and shed closed.'
              : pickup
                ? 'B17 and empty T21 coupled on track 3.'
                : 'Warehouse crew accepted B17.'

  const summary = done
    ? `<p>${record} <b>${Math.floor(s.elapsed / 60)} min ${Math.floor(s.elapsed % 60)} s</b></p><p>Violations · ${s.violations}${s.incident ? ' · ' + s.incident : ''}<br>Hard contacts or overruns · ${s.impacts}${s.impacts ? ` · Highest speed ${s.worst.toFixed(1)} km/h` : ''}<br>Penalty · ${s.penalty} points &nbsp; <b>Score ${Math.max(0, 100 - s.penalty)}/100</b></p>`
    : '<p>' + manifest + '</p>'
  const legend = grainJob(s)
    ? 'Red diesel · Turquoise H43 · Blue electric · Green route'
    : freight(s)
      ? 'Red diesel · Blue electric · Brown B17 · Gold G32'
      : 'Red diesel · Brown B17 · Gold T21 · Green route'
  const now = passenger(s)
  const clock = (seconds: number) =>
    Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
  const next = (s.booked - firstService) / interval
  const service = done
    ? ''
    : '<p>Shift ' +
      clock(s.elapsed) +
      ' · ' +
      (now
        ? 'Passenger ' + (now.docked ? 'at platform ' : 'on ') + (now.path === 'one' ? '1' : '2') + ' · '
        : '') +
      'Next passenger ' +
      clock(s.booked) +
      ' on ' +
      (platform(next) === 'one' ? '1' : '2') +
      (s.booked <= s.elapsed ? ' · held' : '') +
      '</p>'
  return summary + diagram(s) + service + rows + (done ? '' : '<p>' + legend + '</p>')
}
export const help =
  [
    ['Board or leave the cab at rest', 'G'],
    ['Use a coupling, handwheel, lever, cabinet or chain', 'E'],
    ['Face or inspect the next task', 'Q'],
    ['Radio for a route or a hopper fill', 'R'],
    ['Power up / down', 'W / S'],
    ['Brake ±20%', '[ less / ] more'],
    ['Full brake', 'Space'],
    ['Engine handbrake', 'P'],
    ['Battery / diesel in shed', 'Y'],
    ['Switch driver and flagman at any time', 'T'],
    ['Send flagman to the current task', 'K'],
    ['Driver sends rider across at rest', 'U'],
    ['Flagman changes driver window', 'U'],
    ['Flagman · step on or off up to 3 km/h', 'G'],
    ['Circle toward · slow / normal / fast', '1 / 2 / 3'],
    ['Sweep away · slow / normal / fast', '4 / 5 / 6'],
    ['Raise flag to stop', 'Space'],
    ['From a step · normal / slow / stop', 'W / S / Space'],
    ['Look at driver / buffers on the step', 'F'],
    ['Yard rulebook', 'L'],
    ['Change direction at rest', 'X'],
    ['Walk / walk faster', 'W A S D / Shift'],
    ['Look around', 'Drag or arrows'],
    ['Show or hide the centre dot', '.'],
    ['Step to a side window', 'A / D'],
    ['Lean out', 'Hold or tap twice'],
    ['Return to the desk', 'Z'],
    ['Points / crossing nose / cab', 'V'],
    ['Buffer view / change end', 'I / F'],
    ['Front / rear window', 'F'],
    ['Cab / outside view', 'C'],
    ['Zoom outside', 'Scroll'],
    ['Horn / sound', 'B / M'],
    ['Jobs / order / pause', 'J / O / Esc'],
  ]
    .map(([a, b]) => '<div class="entry"><span>' + a + '</span><strong>' + b + '</strong></div>')
    .join('') +
  '<p>Check the window beside the yellow handwheel. Red and white stripes mean the handbrake is applied. Black means released.</p><p>A and D follow the view. Press the opposite key to return to the desk. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. The gauge follows cylinder pressure. Allow time for it to build or release. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>'
