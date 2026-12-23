import { inbound, gateZ, SHED, SILO, DOCK } from './track'
import { flagFor, signals, towardFlag } from './flags'
import { cabSight } from './sight'
import { Vector3 } from 'three'
import { mainX } from './gauge'
import { footpath } from './footpath'
import { Player, work, eye } from './player'
import { canStep, type Corner, sameCorner } from './steps'
import {
  stopped,
  electricPickup,
  Sim,
  Flag,
  direction,
  requestedFlag,
  brakingDistance,
  giveFlag,
  track,
  RECEIVING,
  gateTask,
  sighting,
  returningRoad,
  releaseRoad,
  electricMove,
  handover,
} from './sim'

// K delegates a specific job. T always changes who's looking, including
// while the other crew member is walking or a load is being transferred.
export function wagonWork(s: Sim) {
  if (!stopped(s) || s.overrun) return null
  const task = work(s)
  if (
    (returningRoad(s) && releaseRoad(s)) ||
    (task === 'closeWorks' && (s.phase === 'draw' || s.phase === 'neck'))
  )
    return task
  return task && !gateTask(s) && task !== 'holdRoad' && task !== 'reopen' ? task : null
}
export const riding = (s: Sim) => !!sighting(s)
export { flagPose } from './flags'

export class Crew {
  private windowSide?: number
  get window() {
    return this.windowSide ?? this.person.corner.side
  }
  otherWindow() {
    this.windowSide = -this.window
  }
  toward() {
    const f = this.person
    return towardFlag(
      { x: f.engine.position.x, z: f.engine.position.z, yaw: f.engine.rotation.y },
      this.deployed ? f.pos : f.stepPoint(),
    )
  }
  advice(s: Sim) {
    const pace = requestedFlag(s),
      dir = direction(s)
    if (s.v * dir < 0) return 'stop'
    return flagFor(
      pace === 'approach' && (sighting(s)?.gap ?? 0) > 48 + brakingDistance(s) ? 'fast' : signals[pace].speed,
      dir,
      this.toward(),
    )
  }
  aspect(s: Sim) {
    return s.signalling || (this.manual && s.flagControl) ? s.flag : this.advice(s)
  }
  sight(s: Sim) {
    const f = this.person
    const pose = (body: Player['engine']) => ({
      x: body.position.x,
      z: body.position.z,
      yaw: body.rotation.y,
    })
    const flag = this.deployed ? f.pos : f.stepPoint()
    const { blocked, intersects } = cabSight(pose(f.engine), this.window, flag, this.deployed)
    if (blocked) return blocked
    for (const car of [f.wagon, f.tank, f.electric]) {
      if (car?.visible && intersects(pose(car), 1.46, car === f.electric ? 6.66 : 5.24, 4.1))
        return 'Wagon blocks view'
    }
    if (
      (s.worksGate < 1 && intersects({ x: -18, z: gateZ, yaw: 0 }, 3.25, 0.1, 2.45)) ||
      (s.shedDoors < 1 && intersects({ x: 0, z: SHED + 10.63, yaw: 0 }, 3, 0.1, 5))
    )
      return 'Gate blocks view'
    if (
      intersects({ x: -32.65, z: track(DOCK).z, yaw: 0 }, 7, 17, 9) ||
      intersects({ x: -17.92, z: track(SILO, 'grain').z, yaw: 0 }, 3.71, 12, 16)
    )
      return 'Building blocks view'
    return ''
  }
  // A ground signal works the same controller as a step signal. Keep
  // s.signalling for the step camera so WASD still walks on the ground.
  signal(s: Sim, flag: Flag) {
    if (!this.manual && !s.signalling) return 'Take the flag with T.'
    const blocked = this.sight(s)
    if (blocked) {
      giveFlag(s, 'stop', this.manual)
      return 'Driver braking · ' + blocked + '. Move into view or press U, then signal again.'
    }
    return giveFlag(s, flag, this.manual, this.toward()) ? '' : 'Check the route and brakes.'
  }
  checkSignal(s: Sim) {
    if ((!this.manual && !s.signalling) || (s.flagControl ? s.flag === 'stop' : !s.v && !s.power)) return ''
    if (this.sight(s)) return this.signal(s, 'stop')
    if (s.flagControl && s.flagDir) s.flag = flagFor(signals[s.flag].speed, s.flagDir, this.toward())
    return ''
  }
  moved = false
  manual = false
  auto = false
  deployed = true
  working = 0
  walking = false
  private initialized = false
  returning = false
  climb = 0
  facing = 0
  private chosen = false
  private stepView?: { corner: Corner; yaw: number; pitch: number }
  private crossing?: Corner
  private path: Vector3[] = []
  private walkingTo?: Vector3
  private retry = 0
  blocked = false
  get changingSide() {
    return !!this.crossing
  }
  private watch(s: Sim, dt: number) {
    const side = this.person.corner.side
    const goal = s.signalling ? this.person.yaw : side * ((s.v || s.dir) > 0 ? Math.PI - 0.14 : 0.07)
    const delta = Math.atan2(Math.sin(goal - this.facing), Math.cos(goal - this.facing))
    this.facing += Math.sign(delta) * Math.min(Math.abs(delta), dt * 6.5)
  }
  constructor(
    readonly person: Player,
    s?: Sim,
  ) {
    person.fov = 67
    person.isFlagman = true
    if (s) this.init(s)
  }
  private init(s: Sim) {
    if (this.initialized) return
    const f = this.person
    this.initialized = true
    this.watch(s, 1)
    if (inbound(s) && ['request', 'arrival'].includes(s.phase)) {
      f.pos.set(mainX + 2.48, eye, track(RECEIVING, 'main').z - 5)
    } else if (s.coupled && !s.joined && s.phase !== 'approach') {
      this.deployed = false
      f.corner = f.defaultStep(s)
      this.climb = 1
      f.pos.copy(f.stepPoint())
    } else f.pos.copy(f.destination('couple', s))
    f.yaw = Math.PI / 2
  }
  showingFlag(s: Sim) {
    if (this.manual && s.flagControl) return true
    if (this.deployed && !this.walking && !this.occupied && !this.person.busy && !this.manual && riding(s))
      return true
    if (!this.deployed) return riding(s) || (s.signalling && s.flagControl)
    return (
      s.phase === 'approach' && !!sighting(s) && !this.occupied && !this.walking && this.person.near('couple', s)
    )
  }
  private forgetPath() {
    this.walkingTo = undefined
    this.path = []
    this.retry = 0
  }
  private walkTo(s: Sim, target: Vector3, dt: number) {
    const f = this.person
    if (f.pos.distanceTo(target) < 0.04) return true
    if (!this.walkingTo || target.distanceTo(this.walkingTo) > 0.04) {
      this.walkingTo = target
      this.path = footpath(f, s, f.pos, target) ?? []
      this.retry = 1
    }
    const next = this.path[0]
    if (!next) {
      this.retry -= dt
      if (this.retry <= 0) this.forgetPath()
      if (this.auto || this.crossing) {
        this.blocked = true
        this.auto = false
        this.crossing = undefined
      }
      this.returning = false
      return false
    }
    const delta = next.clone().sub(f.pos)
    const distance = delta.length()
    f.yaw = Math.atan2(-delta.x, -delta.z)
    const at = f.pos.clone().addScaledVector(delta.normalize(), Math.min(dt * 2.35, distance))
    if (!f.walkable(at, s)) {
      this.forgetPath()
      return false
    }
    f.pos.copy(at)
    this.walking = true
    if (distance <= dt * 2.35 + 0.0001) this.path.shift()
    return false
  }
  get occupied() {
    return this.manual || this.auto
  }
  view(driver: Player, s: Sim) {
    return s.signalling || this.manual ? this.person : driver
  }
  swap(s: Sim) {
    this.init(s)
    const f = this.person
    this.moved = true
    const takingOver = !(this.manual || s.signalling)
    if (!takingOver) {
      this.windowSide = undefined
      this.stepView = this.deployed ? undefined : { corner: f.corner, yaw: f.yaw, pitch: f.pitch }
    }
    this.auto = false
    this.working = 0
    this.walking = false
    this.forgetPath()
    if (takingOver) this.crossing = undefined
    s.flagControl = false
    s.flagDir = 0
    if (takingOver && !this.deployed) {
      const saved = this.stepView && sameCorner(this.stepView.corner, f.corner) ? this.stepView : undefined
      f.yaw = saved?.yaw ?? this.facing
      f.pitch = saved?.pitch ?? -0.25
      f.outside = false
      s.flag = s.brake || (!s.v && !s.power) ? 'stop' : this.advice(s)
    }
    this.manual = takingOver && this.deployed
    s.signalling = takingOver && !this.deployed
    this.returning = !!this.crossing || (!takingOver && this.needsStep(s))
    return true
  }
  // The pickup can leave as soon as its second fitting is worked.
  // Keep it waiting if a rider is still on the departing stock.
  clearsDeparture(s: Sim) {
    const task = handover(s)
    if (task !== 'split' && task !== 'release') return true
    if (this.deployed && !this.climb && !this.changingSide) return true
    const vehicle = this.crossing?.vehicle ?? this.person.corner.vehicle
    return vehicle === 'engine' || (task === 'split' && vehicle !== 'electric')
  }
  private canLand(s: Sim) {
    const f = this.person
    return (
      canStep(s.v) &&
      !f.busy &&
      (!electricMove(s) || !!handover(s) || f.stepCar === f.engine) &&
      f.walkable(f.stepPoint(f.corner, true), s)
    )
  }
  stepDown(s: Sim) {
    this.init(s)
    if (!s.signalling || this.deployed || !this.canLand(s)) return false
    const f = this.person
    s.signalling = false
    if (!s.v) s.flagControl = false
    this.deployed = this.manual = true
    this.chosen = false
    this.climb = 0
    f.pos.copy(f.stepPoint(f.corner, true))
    f.outside = false
    f.descendStep()
    return true
  }
  board(s: Sim) {
    const f = this.person,
      corner = f.nearestStep(s)
    if (!this.manual || !corner || this.changingSide || this.climb > 0 || f.outside) return false
    f.corner = corner
    this.chosen = true
    this.deployed = this.manual = false
    this.climb = 1
    f.ascendStep()
    s.signalling = true
    this.watch(s, 1)
    if (!s.v) {
      s.flagControl = false
      s.flag = 'stop'
    }
    return true
  }
  changeSide(s: Sim) {
    this.init(s)
    const f = this.person
    if (
      !stopped(s) ||
      this.auto ||
      this.changingSide ||
      f.busy ||
      s.gateMotion ||
      (electricMove(s) && !handover(s))
    )
      return false
    const current = this.deployed ? (f.nearestStep(s) ?? f.defaultStep(s)) : f.corner
    const to: Corner = { ...current, side: current.side === 1 ? -1 : 1 }
    const start = this.deployed ? f.pos : f.stepPoint(current, true)
    const goal = f.stepPoint(to, true)
    if (!this.deployed && !this.canLand(s)) return false
    const path = footpath(f, s, start, goal)
    if (!path) return false
    this.walkingTo = goal
    this.path = path
    this.crossing = to
    this.chosen ||= this.deployed
    this.moved = true
    this.manual ||= s.signalling
    s.signalling = s.flagControl = false
    this.deployed = this.returning = true
    f.outside = false
    return true
  }
  assign(s: Sim) {
    this.init(s)
    if (
      !wagonWork(s) ||
      this.auto ||
      this.changingSide ||
      this.person.busy ||
      (!this.deployed && !this.canLand(s))
    )
      return false
    this.manual = s.signalling = s.flagControl = false
    this.moved = true
    this.deployed = this.auto = true
    this.working = 0
    this.chosen = false
    this.forgetPath()
    return true
  }
  private needsStep(s: Sim) {
    if (!this.deployed || this.occupied || this.person.busy || s.gateMotion || !stopped(s)) return false
    if (s.phase === 'withdraw') return !electricPickup(s)
    if (s.phase === 'returnGate') return true
    return s.coupled && !work(s) && !s.joined && s.phase !== 'approach'
  }
  // K and U share the same walk and climb, so an interrupted walk can be
  // resumed from the actual position. No move changes the engineer's seat.
  update(s: Sim, dt: number) {
    this.walking = false
    this.init(s)
    const f = this.person
    this.returning = false
    if (f.busy) return false
    if (!this.deployed) {
      f.pos.copy(f.stepPoint())
      this.watch(s, dt)
      const mustLeave =
        (s.phase === 'withdraw' && f.corner.vehicle !== 'engine') ||
        (s.phase === 'processing' && !this.chosen) ||
        (inbound(s) && s.phase === 'spot' && !s.paired && f.corner.vehicle === 'tank')
      if (
        s.signalling ||
        !stopped(s) ||
        (!mustLeave && (this.chosen || !s.coupled || sameCorner(f.corner, f.defaultStep(s))))
      )
        return false
      this.deployed = true
      this.chosen = false
      this.forgetPath()
    }
    const boarding = !!this.crossing || this.needsStep(s)
    const to = this.crossing ?? f.defaultStep(s)
    const climbing = boarding && sameCorner(to, f.corner) && !this.walkingTo
    if (this.climb > 0 && (!climbing || this.climb === 1)) {
      this.climb = Math.max(0, this.climb - dt * 2)
      f.pos.lerpVectors(f.stepPoint(f.corner, true), f.stepPoint(), this.climb)
      f.yaw = f.stepCar.rotation.y + (f.corner.side * Math.PI) / 2
      this.returning = boarding
      return false
    }
    if (this.auto) {
      if (s.gateMotion) return false
      const task = wagonWork(s)
      if (!task) {
        this.auto = false
        return false
      }
      const next = f.nextStop(task, s)
      if (!this.walkTo(s, f.destination(next, s), dt) || task !== next) return false
      f.face(task, s)
      this.working += dt
      if (this.working < 1.32) return false
      this.working = 0
      const success = f.operate(s)
      this.auto = success && (!!wagonWork(s) || !!s.gateMotion)
      this.returning = success && this.needsStep(s)
      return success
    }
    if (boarding) {
      this.returning = true
      const foot = f.stepPoint(to, true)
      if (this.climb > 0 || this.walkTo(s, foot, dt)) {
        f.corner = to
        this.forgetPath()
        this.climb = Math.min(1, this.climb + dt * 2)
        f.pos.lerpVectors(foot, f.stepPoint(), this.climb)
        if (this.climb === 1) {
          this.watch(s, 1)
          this.returning = this.deployed = false
          this.crossing = undefined
          if (this.manual) {
            this.manual = false
            s.signalling = true
            s.flag = 'stop'
            f.yaw = this.facing
            f.pitch = -0.25
          }
        }
      }
    } else if (
      !this.manual &&
      ((s.phase === 'approach' && !s.coupled) ||
        s.phase === 'processing' ||
        (s.phase === 'withdraw' && electricPickup(s)))
    ) {
      if (this.walkTo(s, f.destination('couple', s), dt)) f.yaw = f.wagon.rotation.y
    }
    return false
  }
  save() {
    const f = this.person
    return {
      corner: f.corner,
      windowSide: this.windowSide,
      chosen: this.chosen,
      crossing: this.crossing,
      working: this.working,
      manual: this.manual,
      auto: this.auto,
      deployed: this.deployed,
      climb: this.climb,
      facing: this.facing,
      returning: this.returning,
      pos: f.pos.toArray(),
      yaw: f.yaw,
      pitch: f.pitch,
    }
  }
  restore(data: (ReturnType<Crew['save']> & { tailStep?: boolean }) | undefined) {
    if (!data || data.pos?.length !== 3 || ![...data.pos, data.yaw, data.pitch].every(Number.isFinite)) return
    if (data.climb === undefined && !data.manual && !data.auto) return
    this.initialized = true
    if (Number.isFinite(data.facing)) this.facing = data.facing
    this.moved = true
    this.person.corner = data.corner ?? { vehicle: data.tailStep ? 'tank' : 'wagon', side: 1, end: 1 }
    if (data.windowSide === 1 || data.windowSide === -1) this.windowSide = data.windowSide
    this.chosen = !!data.chosen
    this.crossing = data.crossing
    this.working = data.working ?? 0
    this.climb = data.climb ?? 0
    this.returning = !!data.returning
    this.person.restorePosition(data.pos, !data.corner)
    this.person.yaw = data.yaw
    this.person.pitch = data.pitch
    this.manual = !!data.manual
    this.auto = !!data.auto
    this.deployed = !!data.deployed
  }
}
