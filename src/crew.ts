import { Player, work, eye } from './player'
import { stopped, Sim, Flag, giveFlag, indication } from './sim'

export function wagonWork(s: Sim) {
  const task = work(s)
  return task && task !== 'gate' && task !== 'reopen' && task !== 'points' && stopped(s) ? task : null
}
export const riding = (s: Sim) => s.phase === 'assemble' && !s.joined
export const flagName: Record<Flag, string> = { approach: 'Approach', slow: 'Slow', stop: 'Stop' }

// Each crew member keeps their own position when switching roles.
export class Crew {
  manual = false
  auto = false
  deployed = false
  working = 0
  walking = false
  constructor(readonly person: Player) {
    person.fov = 67
  }
  get occupied() {
    return this.manual || this.auto
  }
  view(driver: Player, s: Sim) {
    return s.signalling || this.manual ? this.person : driver
  }
  available(s: Sim, seated = true) {
    return this.occupied || !!wagonWork(s) || (seated && riding(s) && !s.parked)
  }
  private deploy(s: Sim) {
    const task = wagonWork(s)
    if (!task) return
    const f = this.person
    if (!this.deployed) {
      this.deployed = true
      if (riding(s)) {
        f.pos.set(2.391, eye, 5.86).applyQuaternion(f.wagon.quaternion).add(f.wagon.position)
      } else {
        f.pos.copy(f.destination(task === 'secure' ? 'split' : 'ladder', s))
      }
    }
    f.face(task, s)
    this.working = 0
    this.walking = false
  }
  swap(s: Sim) {
    if (this.auto || !this.available(s)) return false
    if (this.manual) {
      this.manual = false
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
      this.person.yaw = Math.PI - 0.156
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
  // Use the same reach checks and the same mechanical actions as E.
  update(s: Sim, dt: number) {
    this.walking = false
    if (!this.occupied && !wagonWork(s)) this.deployed = false
    if (!this.auto) return false
    const task = wagonWork(s)
    if (!task) {
      this.auto = false
      return false
    }
    const f = this.person
    const target = f.destination(task, s)
    const delta = target.sub(f.pos)
    const distance = delta.length()
    if (distance > 0.09) {
      this.walking = true
      f.yaw = Math.atan2(-delta.x, -delta.z)
      f.pos.addScaledVector(delta.normalize(), Math.min(dt * 2.1, distance))
      return false
    }
    f.yaw = (f.side(s) * Math.PI) / 2
    this.working += dt
    if (this.working < 1.32) return false
    this.working = 0
    const success = f.operate(s)
    this.auto = success && !!wagonWork(s)
    return success
  }
  save() {
    const f = this.person
    return {
      manual: this.manual,
      auto: this.auto,
      deployed: this.deployed,
      pos: f.pos.toArray(),
      yaw: f.yaw,
      pitch: f.pitch,
    }
  }
  restore(data: ReturnType<Crew['save']> | undefined) {
    if (!data || data.pos?.length !== 3 || ![...data.pos, data.yaw, data.pitch].every(Number.isFinite)) return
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
