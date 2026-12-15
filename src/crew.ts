import { Player, work, eye } from './player'
import { stopped, Sim, Flag, giveFlag, indication, assembling, track, RECEIVING, gateTask } from './sim'

export function wagonWork(s: Sim) {
  const task = work(s)
  return task && !gateTask(s) && task !== 'holdRoad' && task !== 'reopen' && task !== 'points' && stopped(s)
    ? task
    : null
}
export const riding = (s: Sim) => assembling(s) && !s.joined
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
      this.climb = 1
      f.pos.copy(this.step())
    } else f.pos.copy(f.destination('couple', s))
    f.yaw = Math.PI / 2
  }
  private step() {
    const f = this.person
    return f.pos.clone().set(1.835, eye, 5.205).applyQuaternion(f.wagon.quaternion).add(f.wagon.position)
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
    return this.occupied || !!wagonWork(s) || (seated && riding(s) && !s.parked && !this.deployed)
  }
  private deploy(s: Sim) {
    const task = wagonWork(s)
    if (!task) return
    const f = this.person
    this.init(s)
    if (!this.deployed) {
      this.deployed = true
      f.pos.set(2.391, eye, 5.86).applyQuaternion(f.wagon.quaternion).add(f.wagon.position)
    }
    f.face(task, s)
    this.working = 0
    this.walking = false
  }
  swap(s: Sim) {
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
    if (wagonWork(s)) {
      this.deploy(s)
      this.manual = true
    } else if (riding(s)) {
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
    if (!this.swap(s)) return false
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
      if (!s.coupled && s.phase === 'withdraw') {
        this.deployed = true
        f.yaw = Math.PI / 2
      } else return false
    }
    const boarding = this.needsStep(s)
    if (this.climb > 0 && !boarding) {
      this.climb = Math.max(0, this.climb - dt * 2)
      if (this.auto) return false
    }
    if (!this.occupied) {
      if (!s.coupled && s.phase === 'withdraw' && !s.joined && f.distance('join', s) < 1.9)
        this.walkTo(f.destination('join', s), dt)
      if (boarding) {
        this.returning = true
        const step = this.step()
        if (this.walkTo(step.clone(), dt)) {
          this.climb = Math.min(1, this.climb + dt * 2)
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
    if (!task) {
      this.auto = false
      return false
    }
    if (!this.walkTo(f.destination(task, s), dt)) return false
    f.yaw = (f.side(s) * Math.PI) / 2
    this.working += dt
    if (this.working < 1.32) return false
    this.working = 0
    const success = f.operate(s)
    this.auto = success && !!wagonWork(s)
    this.returning = success && this.needsStep(s)
    return success
  }
  save() {
    const f = this.person
    return {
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
  if (flag === 'slow') return { x: 0.355 + 0.192 * Math.sin(seconds * 3.7), y: -0.305, tilt: -0.91 }
  const t = seconds * 3.95
  return { x: 0.38 + 0.238 * Math.cos(t), y: 0.238 * Math.sin(t), tilt: 0 }
}
