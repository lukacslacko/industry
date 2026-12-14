import * as T from 'three'
import { PI, v } from './kit'
import { stepZ } from './stock'
import { roadZ } from './landscape'
import { Sim, clamp, contact, atCrossing, aligned, direction, onBranch, track } from './sim'

export type Work = 'couple' | 'release' | 'gate' | 'secure' | 'split'
export function work(s: Sim): Work | null {
  if (s.phase === 'approach' && contact(s)) return s.coupled ? 'release' : 'couple'
  if (s.phase === 'shove' && atCrossing(s)) return 'gate'
  if (s.phase === 'spot' && aligned(s)) return s.handbrake ? 'split' : 'secure'
  return null
}
const ease = (t: number) => t * t * (3 - 2 * t)
const point = (m: T.Object3D, x: number, y: number, z: number) =>
  v(x, y, z).applyQuaternion(m.quaternion).add(m.position)
const start = v(-8.7, 2.159, 8)
const eye = 1.5
const worldUp = v(0, 1, 0)
const facing = (from: T.Vector3, to: T.Vector3) =>
  new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(from, to, worldUp))

export class Player {
  seated = false
  outside = false
  pos = start.clone()
  yaw = 0
  pitch = 0
  fov = 33
  orbit = 0
  elevation = 0
  zoom = 1
  lean = 0
  private doorTravel = 3
  private boarding = false
  get doorOpen() {
    const t = this.doorTravel
    if (this.boarding) return ease(clamp((t - 0.55) * 2, 0, 1)) * ease(clamp((2.34 - t) * 2.9, 0, 1))
    return ease(clamp(t * 6, 0, 1)) * ease(clamp((0.97 - t) * 2.9, 0, 1))
  }
  private location = 'ground'
  private path: { end: T.Vector3; rotation: T.Quaternion; fov: number; time: number }[] = []
  private stage = 0
  private from = start.clone()
  private rot = new T.Quaternion()
  private previousFov = 33
  private age = 0
  private facingRear = false
  constructor(
    readonly camera: T.PerspectiveCamera,
    readonly engine: T.Group,
    readonly wagon: T.Group,
  ) {
    this.look(start, v(0.25, 1.948, 21.9))
  }
  get busy() {
    return this.path.length > 0
  }
  get rear() {
    return Math.cos(this.yaw) < 0
  }
  get dock() {
    return this.location === 'dock'
  }
  private look(from: T.Vector3, to: T.Vector3) {
    const angle = new T.Euler().setFromQuaternion(facing(from, to), 'YXZ')
    this.yaw = angle.y
    this.pitch = angle.x
  }
  private enqueue(p: T.Vector3, to: T.Vector3, fov: number, time: number) {
    if (!this.busy) {
      this.from.copy(this.camera.position)
      this.rot.copy(this.camera.quaternion)
      this.previousFov = this.camera.fov
      this.stage = 0
    }
    this.path.push({ end: p, rotation: facing(p, to), fov, time })
    this.pos.copy(p)
    this.look(p, to)
    this.fov = fov
  }
  private side(s: Sim) {
    return onBranch(s) ? 1 : -1
  }
  private station(stand: Work, s: Sim) {
    if (stand === 'gate') return { p: v(-15.73, 1.62, roadZ - 8.51), target: v(-15.48, 1.36, roadZ - 5.1) }
    const side = this.side(s)
    const coupling = stand === 'couple' || stand === 'split'
    // Look down from the side over the buffer head to see the draw hook.
    const p = point(this.wagon, side * (coupling ? 1.38 : 2.83), coupling ? 2.015 : eye, coupling ? -6.22 : -4.82)
    return {
      p,
      target: point(
        this.wagon,
        side * (coupling ? 0.028 : 1.456),
        coupling ? 0.988 : 0.966,
        coupling ? -6.2 : -4.69,
      ),
    }
  }
  near(action: Work, s: Sim) {
    return !this.outside && this.pos.distanceTo(this.station(action, s).p) < 1.15
  }
  approach(action: Work, s: Sim) {
    this.outside = false
    const { p, target } = this.station(action, s)
    if (action === 'gate') {
      const q = track(s.car, true, 3.07)
      this.enqueue(v(q.x, eye, q.z), p, 64, 0.52)
    }
    this.enqueue(p, target, action === 'gate' ? 61 : 58, action === 'gate' ? 0.84 : 0.52)
  }
  board(s: Sim, instant = false) {
    const side = this.side(s),
      body = this.engine
    const offset = (x: number, y: number, z = stepZ) => point(body, x * side, y, z)
    this.seated = true
    this.outside = false
    this.location = 'cab'
    this.fov = 61
    this.facingRear = s.phase !== 'request' && direction(s) === 1
    this.yaw = this.facingRear ? PI : 0
    this.pitch = this.facingRear ? -0.084 : -0.211
    if (!instant) {
      this.boarding = true
      this.doorTravel = 0
      if (this.pos.distanceTo(this.engine.position) > 17 && onBranch(s)) {
        this.doorTravel = -0.47
        const q = track(s.car, true, 3.07)
        this.enqueue(v(q.x, eye, q.z), offset(2.5, eye), 63, 0.47)
      }
      this.enqueue(offset(3.121, eye, stepZ - 0.4), offset(1.427, 1.275), 69, 0.78)
      this.enqueue(offset(2.02, 2.71), offset(1.221, 2.027), 72, 0.54)
      this.enqueue(offset(1.889, 3.27), offset(0.584, 3.074), 68, 0.24)
      const p = point(body, 0.738, 3.35, 3.087)
      this.enqueue(
        p,
        point(body, 0.738, this.facingRear ? 3.194 : 2.844, this.facingRear ? 4.94 : 0.726),
        61,
        0.336,
      )
      this.yaw = this.facingRear ? PI : 0
      this.pitch = this.facingRear ? -0.084 : -0.211
    }
  }
  leave(s: Sim, task: Work | null) {
    const side = this.side(s),
      body = this.engine
    if (this.outside) {
      this.outside = false
      this.update(0, s, new Set())
    }
    this.boarding = false
    this.doorTravel = 0
    this.outside = false
    this.seated = false
    this.location = 'ground'
    const offset = (x: number, y: number, z = stepZ) => point(body, x * side, y, z)
    this.enqueue(offset(1.932, 3.18), offset(1.423, 1.423), 69, 0.42)
    this.enqueue(offset(3.213, eye, stepZ - 0.39), offset(1.407, 1.26), 69, 0.637)
    if (task) this.approach(task, s)
  }
  finish(s: Sim) {
    this.location = 'dock'
    this.outside = false
    this.seated = false
    const z = track(s.car).z
    this.pos.set(-23.028, 3.754, z - 5.764)
    this.look(this.pos, v(-20.834, 2.545, z))
    this.fov = 64
  }
  toggle() {
    if (this.busy) return
    this.outside = !this.outside
    if (this.outside) {
      this.orbit = 0
      this.elevation = 0
      this.zoom = 1
    }
  }
  turn() {
    this.yaw = this.rear ? 0 : PI
    this.pitch = this.rear ? -0.084 : -0.211
    this.outside = false
  }
  drag(x: number, y: number) {
    if (this.busy) return
    if (this.outside) {
      this.orbit -= x * 0.006
      this.elevation = clamp(this.elevation + y * 0.005, -1.11, 1.11)
    } else {
      this.yaw -= x * 0.0047
      this.pitch = clamp(this.pitch - y * 0.0047, -1.34, 1.29)
    }
  }
  update(dt: number, s: Sim, keys: Set<string>) {
    this.doorTravel += dt
    const c = this.camera
    const pressed = (name: string) => Number(keys.has(name))
    const dx = pressed('ArrowRight') - pressed('ArrowLeft'),
      dy = pressed('ArrowDown') - pressed('ArrowUp')
    if (dx || dy) this.drag(dx * 375 * dt, dy * 315 * dt)
    let fov = this.fov
    if (this.busy) {
      const b = this.path[0]
      this.stage += dt
      const t = ease(Math.min(1, this.stage / b.time))
      c.position.lerpVectors(this.from, b.end, t)
      c.quaternion.slerpQuaternions(this.rot, b.rotation, t)
      fov = this.previousFov * (1 - t) + t * b.fov
      if (t === 1) {
        this.stage = 0
        this.path.shift()
        this.from.copy(b.end)
        this.rot.copy(b.rotation)
        this.previousFov = b.fov
      }
    } else if (this.outside) {
      const p = (this.dock ? this.wagon : this.engine).position.clone()
      if (s.coupled) p.lerp(this.wagon.position, 0.48)
      p.y = 1.77
      // Sweep over the neck before the curve. Follow the open side of the
      // siding, then look down the track between the two warehouse roofs.
      const curve = onBranch(s) ? ease(clamp((p.z + 26) / 36, 0, 1)) : 0
      const dock = ease(clamp((p.z - 56) / 30, 0, 1))
      const angle = this.orbit - 1.19 - 2.84 * curve + 0.61 * dock
      const tilt = clamp(
        0.356 + 0.284 * curve + 0.352 * dock + 0.32 * Math.sin(curve * PI) + this.elevation,
        0.052,
        1.47,
      )
      const zoom =
        (s.coupled ? 20.45 + curve * 5.2 + dock * 2.6 : 15.81 + curve * 3.5) *
        this.zoom *
        Math.max(1, 1.49 / c.aspect)
      const r = zoom * Math.cos(tilt)
      c.position.set(p.x + r * Math.sin(angle), p.y + zoom * Math.sin(tilt), p.z + r * Math.cos(angle))
      c.lookAt(p)
      fov = 51
    } else if (this.seated) {
      this.lean += (pressed('KeyD') - pressed('KeyA') - this.lean) * Math.min(1, dt * 8)
      c.position.copy(
        point(
          this.engine,
          0.738 + this.lean * 0.548,
          3.35 + Math.sin(s.elapsed * 13) * Math.abs(s.v) * 0.0018,
          3.087,
        ),
      )
      c.rotation.set(this.pitch, this.engine.rotation.y + this.yaw, 0, 'YXZ')
    } else {
      const fore = pressed('KeyW') - pressed('KeyS'),
        side = pressed('KeyD') - pressed('KeyA')
      if ((fore || side) && !this.dock) {
        this.age += dt
        const stride = (dt * (pressed('ShiftLeft') ? 5.6 : 3.3)) / Math.hypot(fore, side)
        const next = this.pos
          .clone()
          .add(v(side, 0, -fore).applyAxisAngle(worldUp, this.yaw).multiplyScalar(stride))
        const allowed = (p: T.Vector3) => {
          const nearStock = [this.engine, this.wagon].some((m) => {
            const q = p.clone().sub(m.position).applyAxisAngle(worldUp, -m.rotation.y)
            return Math.abs(q.x) < 1.82 && Math.abs(q.z) < (m === this.engine ? 6 : 6.46)
          })
          return (
            !nearStock &&
            p.distanceTo(this.engine.position) < 32 &&
            p.x < 3.28 &&
            p.x > -22.42 &&
            !(p.z > 82 && p.x < -19.71) &&
            !(p.z > 80 && p.x > -14.36 && p.x < -6.67) &&
            Math.abs(p.z - roadZ) > 4.65 &&
            p.z < roadZ === this.engine.position.z < roadZ
          )
        }
        const trial = this.pos.clone()
        trial.x = next.x
        if (allowed(trial)) this.pos.x = next.x
        trial.copy(this.pos)
        trial.z = next.z
        if (allowed(trial)) this.pos.z = next.z
        this.pos.y = eye + 0.041 * Math.sin(this.age * 12)
        this.fov = Math.min(65, this.fov + dt * 60)
      }
      c.position.copy(this.pos)
      c.rotation.set(this.pitch, this.yaw, 0, 'YXZ')
    }
    const scaled = Math.min(99, fov * Math.max(1, 1.41 / c.aspect))
    if (Math.abs(scaled - c.fov) > 0.004) {
      c.fov = scaled
      c.updateProjectionMatrix()
    }
  }
}
