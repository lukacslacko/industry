import { Player, work, eye } from './player'
import {
  stopped,
  electricPickup,
  Sim,
  Flag,
  giveFlag,
  indication,
  assembling,
  track,
  RECEIVING,
  gateTask,
  sighting,
  returningRoad,
  releaseRoad,
  roadZ,
} from './sim'

export function wagonWork(s: Sim) {
  if (s.overrun) return null
  const task = work(s)
  if (returningRoad(s) && releaseRoad(s) && stopped(s)) return task
  return task && !gateTask(s) && task !== 'holdRoad' && task !== 'reopen' && task !== 'points' && stopped(s)
    ? task
    : null
}
export const riding = (s: Sim) => s.coupled && !!sighting(s)
export const flagName: Record<Flag, string> = { approach: 'Approach', slow: 'Slow', stop: 'Stop' }

// Each crew member keeps their own position when switching roles.
export class Crew {
  manual = false
  auto = false
  deployed = true
  working = 0
  walking = false
  private initialized = false
  returning = false
  climb = 0
  // Around the vertical axis of the wagon. The handrail and flag stay
  // on their respective sides of the worker when he changes his stance.
  facing = 0
  private watch(s: Sim, dt: number) {
    const goal = s.signalling ? this.person.yaw : (s.v || s.dir) > 0 ? Math.PI - 0.14 : -0.07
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
  // The flagman waits beside the arriving wagon. While travelling he
  // rides its step, then stays with the delivery when the diesel leaves.
  private init(s: Sim) {
    if (this.initialized) return
    const f = this.person
    this.initialized = true
    this.watch(s, 1)
    if (s.job === 'inbound' && ['request', 'arrival'].includes(s.phase)) {
      f.pos.set(7.93, eye, track(RECEIVING, 'main').z - 5)
    } else if (s.coupled && !s.joined && s.phase !== 'approach') {
      this.deployed = false
      f.tailStep = s.paired
      this.climb = 1
      f.pos.copy(this.step())
    } else f.pos.copy(f.destination('couple', s))
    f.yaw = Math.PI / 2
  }
  showingFlag(s: Sim) {
    if (!this.deployed) return riding(s)
    return (
      s.phase === 'approach' && !!sighting(s) && !this.occupied && !this.walking && this.person.near('couple', s)
    )
  }
  private step() {
    const f = this.person
    return f.pos.clone().set(1.835, eye, 5.205).applyQuaternion(f.stepCar.quaternion).add(f.stepCar.position)
  }
  // Stay on the outside of the S bend on a long walk back from the
  // road. A direct chord to the wagon would cut through the train.
  private pathTo(target: Player['pos']) {
    const p = this.person.pos
    if (p.z > roadZ - 7.9 && target.z < roadZ - 9.2) return p.clone().set(-15.66, eye, roadZ - 8)
    if (p.z > 20.1 && target.z < 18.8 && p.x < 2.4) return p.clone().set(2.56, eye, 20)
    return target
  }
  private walkTo(target: Player['pos'], dt: number) {
    const f = this.person,
      delta = target.sub(f.pos)
    delta.y = 0
    const distance = delta.length()
    if (distance < 0.04) return true
    this.walking = true
    f.yaw = Math.atan2(-delta.x, -delta.z)
    f.pos.addScaledVector(delta.normalize(), Math.min(dt * 2.35, distance))
    return false
  }
  get occupied() {
    return this.manual || this.auto
  }
  view(driver: Player, s: Sim) {
    return s.signalling || this.manual ? this.person : driver
  }
  available(s: Sim, seated = true) {
    return (
      this.occupied ||
      s.signalling ||
      !!wagonWork(s) ||
      (seated && assembling(s) && !s.joined && !s.parked && !this.deployed)
    )
  }
  private deploy(s: Sim) {
    const task = wagonWork(s)
    if (!task) return
    const f = this.person
    this.init(s)
    if (!this.deployed) {
      this.deployed = true
      f.pos.set(2.391, eye, 5.86).applyQuaternion(f.stepCar.quaternion).add(f.stepCar.position)
    }
    f.outside = false
    f.face(f.nextStop(task, s), s)
    this.working = 0
    this.walking = false
  }
  swap(s: Sim, onGround = false) {
    this.init(s)
    if (this.auto || !this.available(s)) return false
    if (this.manual) {
      this.manual = false
      this.returning = this.needsStep(s)
      return true
    }
    if (s.signalling) {
      s.signalling = false
      return true
    }
    if (!onGround && !this.deployed && returningRoad(s) && wagonWork(s)) {
      s.signalling = true
      this.person.yaw = Math.PI - 0.2
      this.person.pitch = -0.27
      this.person.outside = false
      return true
    }
    if (wagonWork(s)) {
      this.deploy(s)
      this.manual = true
    } else if (assembling(s) && !this.deployed) {
      // Hand over at the current speed, or hold if the driver was braking.
      s.signalling = true
      this.person.pitch = -0.289
      this.person.yaw = (s.v || s.dir) < 0 ? -0.156 : Math.PI - 0.156
      this.person.outside = false
      const flag = s.brake || s.dir < 0 || !s.power ? 'stop' : indication({ ...s, signalling: false })
      giveFlag(s, flag)
    } else return false
    return true
  }
  stepDown(s: Sim) {
    if (!s.signalling || !wagonWork(s)) return false
    s.signalling = false
    const wasExternal = this.person.outside
    if (!this.swap(s, true)) return false
    if (!wasExternal) this.person.descendStep()
    return true
  }
  assign(s: Sim) {
    if (!wagonWork(s) || this.auto) return false
    this.manual = s.signalling = false
    this.auto = true
    this.deploy(s)
    return true
  }
  private needsStep(s: Sim) {
    return (
      this.deployed &&
      !this.occupied &&
      s.coupled &&
      !wagonWork(s) &&
      !s.gateMotion &&
      !s.joined &&
      s.phase !== 'approach' &&
      stopped(s)
    )
  }
  // Use the same reach checks and the same mechanical actions as E.
  update(s: Sim, dt: number) {
    this.walking = false
    this.init(s)
    const task = wagonWork(s),
      f = this.person
    this.returning = false
    if (!this.deployed) {
      this.watch(s, dt)
      f.pos.copy(this.step())
      if ((!s.coupled && s.phase === 'withdraw') || (s.coupled && s.paired !== f.tailStep)) {
        this.deployed = true
        f.yaw = Math.PI / 2
      } else return false
    }
    if (!this.occupied && s.phase === 'approach' && !s.coupled) {
      if (this.walkTo(f.destination('couple', s), dt)) f.yaw = f.wagon.rotation.y
      return false
    }
    const boarding = this.needsStep(s)
    if (!this.auto && !this.manual && !boarding && this.climb === 0 && !s.coupled && s.phase === 'withdraw') {
      if (electricPickup(s)) this.walkTo(f.destination('couple', s), dt)
      return false
    }
    if (this.climb > 0 && (!boarding || f.tailStep !== s.paired)) {
      this.climb = Math.max(0, this.climb - dt * 2)
      if (this.auto || boarding) {
        this.returning = boarding
        return false
      }
    }
    if (!this.occupied) {
      if (!s.coupled && s.phase === 'withdraw' && !s.joined && f.distance('join', s) < 1.9)
        this.walkTo(f.destination('join', s), dt)
      if (boarding) {
        this.returning = true
        f.tailStep = s.paired
        const step = this.step()
        // Walk beside the car first. The final half metre is the climb,
        // keeping the signaller out of grab rails and handbrakes.
        const foot = step.clone()
        foot.x += 0.61 * Math.cos(f.stepCar.rotation.y)
        foot.z -= 0.61 * Math.sin(f.stepCar.rotation.y)
        const next = returningRoad(s) || (s.phase === 'draw' && s.job !== 'inbound') ? this.pathTo(foot) : foot
        if (this.climb > 0 || (this.walkTo(next.clone(), dt) && next === foot)) {
          this.climb = Math.min(1, this.climb + dt * 2)
          f.pos.lerpVectors(foot, step, this.climb)
          if (this.climb >= 1) {
            this.watch(s, 1)
            this.returning = false
            this.deployed = false
            f.pos.copy(step)
          }
        }
      }
      return false
    }
    if (!this.auto) return false
    if (s.gateMotion) return false
    if (!task) {
      this.auto = false
      return false
    }
    const next = f.nextStop(task, s)
    if (!this.walkTo(f.destination(next, s), dt) || task !== next) return false
    f.face(task, s)
    this.working += dt
    if (this.working < 1.32) return false
    this.working = 0
    const success = f.operate(s)
    this.auto = success && (!!wagonWork(s) || !!s.gateMotion)
    this.returning = success && this.needsStep(s)
    return success
  }
  save() {
    const f = this.person
    return {
      tailStep: f.tailStep,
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
  restore(data: ReturnType<Crew['save']> | undefined) {
    if (!data || data.pos?.length !== 3 || ![...data.pos, data.yaw, data.pitch].every(Number.isFinite)) return
    // Old idle saves had no persistent worker position.
    if (data.climb === undefined && !data.manual && !data.auto) return
    this.initialized = true
    if (Number.isFinite(data.facing)) this.facing = data.facing
    this.person.tailStep = data.tailStep ?? this.person.tailStep
    this.climb = data.climb ?? 0
    this.returning = !!data.returning
    this.person.pos.fromArray(data.pos)
    this.person.yaw = data.yaw
    this.person.pitch = data.pitch
    this.manual = !!data.manual
    this.auto = !!data.auto
    this.deployed = !!data.deployed
  }
}

// Wrist and staff angle in the plane facing the driver. Colours stay fixed.
export function flagPose(flag: Flag, seconds: number) {
  if (flag === 'stop') return { x: 0.147, y: 0.614, tilt: 0 }
  if (flag === 'slow') return { x: 0.355 + 0.192 * Math.sin(seconds * 3.7), y: -0.305, tilt: -0.38 }
  const t = seconds * 3.95
  return { x: 0.38 + 0.238 * Math.cos(t), y: 0.238 * Math.sin(t), tilt: 0 }
}
