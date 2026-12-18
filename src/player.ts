import { farCoupling } from './sim'
import { electricPath, serviceWait, passenger } from './service'
import { inbound } from './track'
import { canStep, type Vehicle, type Corner, signs, footX, stepAlong, stepX, lengthOf, stepY } from './steps'
import { mainX, leverOffset } from './gauge'
import * as T from 'three'
import {
  stepZ,
  handover,
  route,
  farToe,
  throughOffset,
  atLocalPoints,
  I1,
  I2,
  canThrowLocal,
  grainJob,
  electricPickup,
  SILO,
  PUMP,
  oilJob,
  atPump,
  releaseRoad,
  returningRoad,
  atStage,
  servicing,
  SHED,
  roadZ,
  cabinetZ,
  cabinetX,
  gateZ,
  gateTask,
  GateTask,
  railGreen,
  Sim,
  clamp,
  contact,
  groundAction,
  stopped,
  atCrossing,
  atMate,
  atStow,
  millWork,
  electricMove,
  aligned,
  direction,
  collecting,
  inspectJ3,
  MILL,
  onBranch,
  onThree,
  track,
  J3,
} from './sim'

import { frog } from './points'
const PI = Math.PI
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export type Work =
  | 'couple'
  | 'release'
  | 'holdRoad'
  | GateTask
  | 'secure'
  | 'split'
  | 'join'
  | 'reopen'
  | 'points'
  | 'secureTail'
  | 'splitTail'
  | 'releaseTail'
export type Destination = Work | 'ladder' | 'path' | 'bend' | 'step'
export function work(s: Sim): Work | null {
  if (s.gateMotion || s.overrun) return null
  if (electricMove(s)) return handover(s)
  const gate = gateTask(s)
  if (gate) return gate
  if (canThrowLocal(s)) return 'points'
  if (s.phase === 'pump' && atPump(s)) return s.handbrake ? 'split' : 'secure'
  if (releaseRoad(s)) return 'reopen'
  if (s.phase === 'fetch' && atMate(s)) return s.paired ? 'releaseTail' : 'join'
  if (millWork(s)) return s.tailBrake ? 'splitTail' : 'secureTail'
  if (s.phase === 'stow' && atStow(s)) return s.handbrake ? 'split' : 'secure'
  if (s.phase === 'stage' && atStage(s)) return s.handbrake ? 'split' : 'secure'
  if (s.phase === 'approach' && contact(s)) return s.coupled ? 'release' : 'couple'
  if ((s.phase === 'shove' && atCrossing(s)) || s.phase === 'returnGate') return 'holdRoad'
  if (s.phase === 'assemble' && atMate(s)) return !s.joined ? 'join' : s.handbrake ? 'split' : 'secure'
  if (s.phase === 'spot' && !s.heldRoad && !s.worksGate && aligned(s)) return s.handbrake ? 'split' : 'secure'
  return null
}
const deskX = 0.738,
  sill = 1.12,
  lean = 2.02
const ease = (t: number) => t * t * (3 - 2 * t)
const point = (m: T.Object3D, x: number, y: number, z: number) =>
  v(x, y, z).applyQuaternion(m.quaternion).add(m.position)
export const eye = 1.84
const start = v(-8.7, eye, 8)
const worldUp = v(0, 1, 0)
const facing = (from: T.Vector3, to: T.Vector3) =>
  new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(from, to, worldUp))

// The suspension responds to distance travelled. Both bogies pass the
// same joints at different times. A parked engine never idles up and down.
export function cabHeave(s: Sim) {
  const speed = Math.abs(s.v)
  if (!speed) return 0
  const road = route(s)
  const x = s.s
  const rough = Math.sin(x * 2.67) * 0.46 + Math.sin(x * 4.51) * 0.31 + Math.sin(x * 1.307) * 0.23
  const pulse = (z: number) => {
    const d = Math.abs(x - z)
    if (d > 4.6) return 0
    const t = (d - 2.93) / 0.41
    return (1 - 2 * t * t) * Math.exp(-t * t)
  }
  let joint = pulse(J3) + pulse(J3 + frog(road === 'three'))
  if (road === 'three') joint += pulse(farToe - throughOffset) + pulse(farToe - throughOffset - frog(true))
  else joint += pulse(0) + pulse(frog(!!road))
  if ((road === true || road === 'grain') && onBranch(s)) joint += pulse(I2) + pulse(I2 + frog(road === 'grain'))
  if (road === true || road === 'oil' || road === 'grain') joint += pulse(I1) + pulse(I1 + frog(road === 'oil'))
  return rough * 0.0015 * Math.min(2, (speed / 4.2) ** 2) + joint * 0.0032 * Math.min(1.5, speed / 3)
}

export class Player {
  seated = false
  outside = false
  pos = start.clone()
  yaw = 0
  pitch = 0
  fov = 65
  isFlagman = false
  corner: Corner = { vehicle: 'wagon', side: 1, end: 1 }
  get stepCar() {
    return this[this.corner.vehicle] ?? this.wagon
  }
  stepPoint(corner = this.corner, foot = false) {
    const body = this[corner.vehicle] ?? this.wagon
    return point(body, corner.side * (foot ? footX : stepX), eye, corner.end * stepAlong(lengthOf(corner.vehicle)))
  }
  defaultStep(s: Sim): Corner {
    const engine =
      !s.coupled &&
      (s.phase === 'withdraw' ||
        s.phase === 'shutdown' ||
        s.phase === 'cold' ||
        s.phase === 'done' ||
        s.phase === 'transfer')
    return {
      vehicle: engine ? 'engine' : s.paired ? 'tank' : 'wagon',
      end: engine ? -1 : 1,
      side: this.corner.side,
    }
  }
  ascendStep(yaw: number) {
    const spot = this.stepEye()
    this.inspect = false
    this.lift = 0
    this.enqueue(spot, spot.clone().add(v(-Math.sin(yaw), -0.24, -Math.cos(yaw))), 73, 0.49)
    this.pos.copy(this.stepPoint())
    this.fov = 67
  }
  nearestStep(s: Sim, radius = 1.06) {
    if (!canStep(s.v) || this.busy || !this.isFlagman) return
    let nearest: Corner | undefined
    for (const vehicle of ['engine', 'wagon', 'tank', 'electric'] as Vehicle[]) {
      if (!this[vehicle]?.visible) continue
      if (vehicle !== 'engine' && ((electricMove(s) && !handover(s)) || (inbound(s) && s.phase === 'request')))
        continue
      for (const side of signs)
        for (const end of signs) {
          const corner = { vehicle, side, end }
          const d = this.pos.distanceTo(this.stepPoint(corner, true))
          if (d < radius && this.walkable(this.stepPoint(corner, true), s)) {
            nearest = corner
            radius = d
          }
        }
    }
    return nearest
  }
  // Inspection and orbit cameras never move the crew member's ears.
  listener(s: Sim) {
    const onStep = this.isFlagman && s.signalling
    const cab = this.seated && !this.isFlagman
    const p = this.busy
      ? this.camera.position
      : onStep
        ? this.stepEye()
        : cab
          ? point(this.engine, this.headX, 3.49, 3.087)
          : this.pos
    return {
      x: p.x,
      y: p.y,
      z: p.z,
      yaw: this.yaw + (onStep ? this.stepCar.rotation.y : cab ? this.engine.rotation.y : 0),
      cab: cab ? 1 - ease(clamp((Math.abs(this.headX) - 1.08) / 0.4, 0, 1)) : 0,
    }
  }
  private stepEye() {
    const { vehicle, side, end } = this.corner
    return point(this.stepCar, side * 1.99, stepY + 1.621, end * (stepAlong(lengthOf(vehicle)) + 0.192))
  }
  orbit = 0
  elevation = 0
  zoom = 1

  headX = deskX
  stance = 0
  private hold = 0
  private centering = false
  private inspect = false
  private lift = 0
  points = false
  crossing = false
  buffers = false
  private doorTravel = 3
  private boarding = false
  get doorOpen() {
    const t = this.doorTravel
    if (this.boarding) return ease(clamp((t - 0.55) * 2, 0, 1)) * ease(clamp((2.34 - t) * 2.9, 0, 1))
    return ease(clamp(t * 6, 0, 1)) * ease(clamp((0.97 - t) * 2.9, 0, 1))
  }

  private path: { end: T.Vector3; rotation: T.Quaternion; fov: number; time: number }[] = []
  private stage = 0
  private from = start.clone()
  private rot = new T.Quaternion()
  private previousFov = 65
  private age = 0
  private facingRear = false
  constructor(
    readonly camera: T.PerspectiveCamera,
    readonly engine: T.Group,
    readonly wagon: T.Group,
    readonly tank: T.Group,
    s: Sim,
    readonly electric?: T.Group,
  ) {
    if (inbound(s)) {
      this.pos.set(2.54, eye, -36)
      this.look(this.pos, point(this.engine, 0, 2.09, 2.22))
    } else if (servicing(s)) {
      this.pos.set(-2.48, eye, SHED + 6.15)
      this.look(this.pos, v(-1.41, 1.97, SHED + 10.52))
      this.fov = 67
    } else if (grainJob(s)) {
      this.pos.set(-15.47, eye, track(140).z + 9)
      this.look(this.pos, point(this.engine, 0.53, 2.14, 2.32))
      this.fov = 65
    } else if (collecting(s)) {
      this.pos.set(-14.99, eye, roadZ + 22)
      this.look(this.pos, point(this.engine, 0.45, 2.21, 2.25))
      this.fov = 63
    } else this.look(start, point(this.engine, 0.25, 1.948, 1.9))
  }
  restorePosition(pos: number[], legacy: boolean) {
    this.pos.fromArray(pos)
    // The old track 3 walkway now intersects the wider step envelope.
    const oldMain = 5.45
    if (legacy && this.pos.z >= farToe && this.pos.x > oldMain) this.pos.x += mainX - oldMain
  }
  get busy() {
    return this.path.length > 0
  }
  get rear() {
    return Math.cos(this.yaw) < 0
  }
  get external() {
    return this.outside || this.points || this.buffers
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

  side(s: Sim) {
    return this.isFlagman ? this.corner.side : inbound(s) || onBranch(s) || onThree(s) ? 1 : -1
  }
  // Positions on the ground are only guidance and reach checks. Only the
  // ladder animation can move the driver without a walking input.
  // The siding curves away from the protected strip through the road.
  // Guide the player via the station-side path without steering the avatar.
  // A ground task doesn't reserve the crew. In particular the driver
  // may board at the mill and draw up, or walk straight to the cabinet.
  workHere(s: Sim) {
    // At the outbound cabinet the road can be released before shutting the gate.
    if (releaseRoad(s) && returningRoad(s) && this.near('reopen', s)) return 'reopen'
    if (s.phase === 'returnGate' && !s.overrun && this.near('openWorks', s)) {
      const wheel = gateTask(s, true)
      if (wheel) return wheel
    }
    return work(s)
  }
  destinationNow(s: Sim): Destination {
    const task = this.workHere(s)
    if (
      !this.isFlagman &&
      s.phase === 'returnGate' &&
      s.s > 100 &&
      this.pos.z >= this.destination('ladder', s).z - 1.4
    )
      return 'ladder'
    return this.nextStop(task ?? (this.isFlagman ? 'step' : 'ladder'), s)
  }
  nextStop(action: Destination, s: Sim): Destination {
    const z = this.pos.z
    // A long pull into the neck puts the wagons across the direct walk
    // to the cabinet. Follow the outside of the curve in both directions.
    if (collecting(s) && (s.phase === 'draw' || s.phase === 'neck') && s.s < 6) {
      if (action === 'closeWorks' && z < 18.8) return 'bend'
      if (action === 'ladder' && z > 21.2) return 'bend'
    }
    if (railGreen(s)) {
      if (
        action === 'ladder' &&
        s.phase === 'spot' &&
        z > roadZ - 6.8 &&
        this.destination('ladder', s).z < roadZ - 7
      )
        return 'path'
      if (action === 'closeWorks' && collecting(s) && z < roadZ - 9.2) return 'path'
    }
    return action
  }
  destination(action: Destination, s: Sim) {
    if (action === 'step') return this.stepPoint(this.nearestStep(s) ?? this.defaultStep(s), true)
    if (action === 'bend') return v(2.56, eye, 20)
    if (action === 'path') return v(-15.66, eye, roadZ - 8)
    const side = this.side(s)
    if (action === 'points') return v(-18 + leverOffset - 0.71, eye, track(grainJob(s) ? I2 : I1).z - 0.42)
    if (action === 'ladder') return point(this.engine, side * 2.56, eye, stepZ)
    if (action === 'openShed' || action === 'closeShed') return v(-2.36, eye, SHED + 9.16)
    if (action === 'openWorks' || action === 'closeWorks') {
      // Work from the same side of the fence as the train.
      const inside = collecting(s) === (action === 'openWorks')
      return v(-15.38, eye, gateZ + (inside ? 1 : -1) * 1.57)
    }
    if (action === 'holdRoad' || action === 'reopen') {
      const pickup = collecting(s) !== (action === 'reopen')
      return v(-15.54, eye, cabinetZ(pickup) + (pickup ? 1 : -1) * 1.72)
    }
    if (action === 'couple' && farCoupling(s)) {
      const flank = this.pos.x - this.tank.position.x
      return point(
        this.tank,
        (Math.abs(flank) < 3.25 && Math.abs(flank) > 1.7 ? Math.sign(flank) : side) * 2.48,
        eye,
        6.2,
      )
    }
    const tail = action === 'secureTail' || action === 'releaseTail'
    const body = tail ? this.tank : this.wagon
    const flank = this.pos.clone().sub(body.position).applyAxisAngle(worldUp, -body.rotation.y).x
    const reachable = Math.abs(flank) < 3.25 && Math.abs(flank) > 1.7 ? Math.sign(flank) : side
    if (tail) return point(this.tank, reachable * 2.48, eye, -4.69)
    const z =
      action === 'join' || action === 'splitTail' ? 6.2 : action === 'couple' || action === 'split' ? -6.2 : -4.69
    return point(this.wagon, reachable * 2.48, eye, z)
  }
  distance(action: Destination, s: Sim) {
    const a = this.destination(action, s)
    return Math.hypot(a.x - this.pos.x, a.z - this.pos.z)
  }
  near(action: Destination, s: Sim) {
    return !this.seated && !this.busy && this.distance(action, s) < (action === 'ladder' ? 1.37 : 1.12)
  }
  face(action: Destination, s: Sim) {
    this.outside = false
    this.inspect = false
    const target = this.destination(action, s)
    if (this.near(action, s)) {
      if (action === 'path' || action === 'bend') return
      if (action === 'openShed' || action === 'closeShed') target.set(-2.49, 1.43, SHED + 10)
      else if (action === 'openWorks' || action === 'closeWorks') target.set(-14.65, 1.32, gateZ)
      else if (action === 'holdRoad' || action === 'reopen')
        target.set(cabinetX, 1.238, cabinetZ(collecting(s) !== (action === 'reopen')))
      else if (action === 'points') target.set(-18 + leverOffset, 0.85, track(grainJob(s) ? I2 : I1).z + 1.05)
      else if (action === 'step')
        target.copy(this.stepPoint(this.nearestStep(s) ?? this.defaultStep(s))).setY(1.15)
      else if (action === 'ladder') target.copy(point(this.engine, this.side(s) * 1.44, 1.63, stepZ))
      else {
        this.inspect = action === 'splitTail' || action === 'join' || action === 'split' || action === 'couple'
        target.copy(
          point(
            action === 'secureTail' || action === 'releaseTail' || (action === 'couple' && farCoupling(s))
              ? this.tank
              : this.wagon,
            this.side(s) * (this.inspect ? 0 : 1.55),
            1.04,
            action === 'join' || action === 'splitTail' || (action === 'couple' && farCoupling(s))
              ? 6.2
              : action === 'couple' || action === 'split'
                ? -6.2
                : -4.69,
          ),
        )
      }
    } else target.y -= Math.min(1.16, 0.15 * this.pos.distanceTo(target))
    this.look(this.inspect ? this.pos.clone().addScaledVector(worldUp, 0.32) : this.pos, target)
  }
  operate(s: Sim) {
    const action = this.workHere(s)
    return (
      !!action &&
      !(this.isFlagman && s.signalling) &&
      !this.external &&
      this.near(action, s) &&
      groundAction(s, action === 'openWorks' ? 'wheel' : action === 'reopen' ? 'cabinet' : undefined)
    )
  }
  board(s: Sim, instant = false) {
    if (
      !instant &&
      (s.gateMotion ||
        (gateTask(s) && servicing(s)) ||
        this.isFlagman ||
        !this.near('ladder', s) ||
        this.external ||
        !stopped(s))
    )
      return
    const side = this.side(s),
      body = this.engine
    const offset = (x: number, y: number, z = stepZ) => point(body, x * side, y, z)
    this.inspect = false
    this.lift = 0
    this.seated = true
    this.outside = false
    this.fov = 61
    this.headX = deskX
    this.stance = 0
    this.hold = 0
    this.facingRear = !['request', 'cold', 'shutdown'].includes(s.phase) && direction(s) === 1
    if (!instant) {
      this.boarding = true
      this.doorTravel = 0
      this.enqueue(offset(2.55, eye), offset(1.427, 1.695), 69, 0.45)
      this.enqueue(offset(2.02, 2.71), offset(1.221, 2.027), 72, 0.54)
      this.enqueue(offset(1.889, 3.27), offset(0.584, 3.074), 68, 0.24)
      const p = point(body, deskX, 3.49, 3.087)
      this.enqueue(
        p,
        point(body, deskX, this.facingRear ? 3.335 : 2.905, this.facingRear ? 4.94 : 0.726),
        61,
        0.46,
      )
    }
    this.yaw = this.facingRear ? PI : 0
    this.pitch = this.facingRear ? -0.084 : -0.243
  }
  canLeave(s: Sim) {
    const foot = this.destination('ladder', s)
    return (
      stopped(s) &&
      s.phase !== 'transfer' &&
      s.phase !== 'filling' &&
      s.phase !== 'setting' &&
      Math.abs(foot.z - roadZ) > 5.66 &&
      (Math.abs(foot.x - cabinetX) > 0.58 ||
        (Math.abs(foot.z - cabinetZ(true)) > 0.48 && Math.abs(foot.z - cabinetZ(false)) > 0.48))
    )
  }
  leave(s: Sim) {
    if (!this.seated || this.busy || !this.canLeave(s)) return
    const side = this.side(s),
      body = this.engine
    this.outside = this.points = this.buffers = this.crossing = false
    this.update(0, s, new Set())
    this.boarding = false
    this.seated = false
    this.doorTravel = 0
    const offset = (x: number, y: number, z = stepZ) => point(body, x * side, y, z)
    if (Math.abs(this.headX) > 1.25 || side * this.headX < 0) {
      this.enqueue(offset(0.68, 3.27), offset(1.9, 2.8), 64, 0.46)
      this.doorTravel = -0.46
    }
    this.headX = deskX
    this.stance = 0
    this.enqueue(offset(1.932, 3.18), offset(1.423, 1.423), 69, 0.42)
    this.enqueue(this.destination('ladder', s), offset(1.407, 1.26), 65, 0.637)
  }
  descendStep() {
    // The flagman starts on the end step. Set one foot down beside the
    // buffer beam before looking into the joint, without moving the driver.
    const landing = this.pos.clone()
    const target = point(this.stepCar, 0, 1.04, (this.corner.end * lengthOf(this.corner.vehicle)) / 2)
    this.enqueue(landing, target, 67, 0.52)
    this.look(landing.clone().addScaledVector(worldUp, 0.32), target)
  }
  shift(side: number, full = false) {
    this.outside = this.points = this.buffers = this.crossing = false
    this.hold = 0
    // One opposite press retracts the lean. Holding that same key
    // must never carry the driver across the cab.
    this.centering = side * this.stance < 0
    this.stance = side === 0 || this.centering ? 0 : side * (full || this.stance * side > 0 ? 2 : 1)
    if (side === 0) {
      this.yaw = 0
      this.pitch = -0.243
    }
  }
  viewSide(side: number) {
    return this.rear ? -side : side
  }
  toggleBuffers() {
    this.buffers = !this.buffers
    this.outside = this.points = this.crossing = false
  }
  togglePoints() {
    if (this.crossing) this.points = this.crossing = false
    else if (this.points) this.crossing = true
    else this.points = true
    this.outside = this.buffers = false
  }
  toggle() {
    if (this.points || this.buffers) {
      this.points = this.crossing = this.buffers = false
      return
    }
    this.outside = !this.outside
    this.orbit = this.elevation = 0
    this.zoom = 1
  }
  watchDriver() {
    this.outside = false
    const { side, end, vehicle } = this.corner
    const driverBehind = vehicle === 'engine' && end < 0
    if (this.rear === driverBehind) {
      this.yaw = driverBehind ? side * 0.156 : side * (PI - 0.156)
      this.pitch = -0.289
      return
    }
    this.look(this.stepEye(), point(this.engine, side * 1.86, 3.17, 3.37))
    this.yaw -= this.stepCar.rotation.y
  }
  turn() {
    this.yaw = this.rear ? 0 : PI
    this.pitch = Math.abs(this.stance) === 2 ? -0.23 : this.rear ? -0.084 : -0.243
    this.outside = this.points = this.crossing = false
  }
  drag(x: number, y: number) {
    if (this.busy || this.points || this.buffers) return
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
      if (this.isFlagman && s.signalling) {
        // The target keeps moving during a boarding animation.
        b.end.copy(this.stepEye())
        this.pos.copy(this.stepPoint())
      }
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
    } else if (this.isFlagman && s.signalling && !this.outside) {
      c.position.copy(this.stepEye())
      c.rotation.set(this.pitch, this.stepCar.rotation.y + this.yaw, 0, 'YXZ')
      fov = 73
    } else if (this.buffers) {
      const end = this.rear ? 1 : -1
      const leadingCar = s.coupled && this.rear
      const model = leadingCar ? (s.paired ? this.tank : this.wagon) : this.engine
      const side = Math.sign(this.headX) || 1
      const z = end * (leadingCar ? 6.2 : 5.8)
      c.position.copy(point(model, side * 2.11, 2.38, z - end * 0.59))
      c.lookAt(point(model, 0.24 * side, 0.94, z + end * 0.32))
      fov = 69
    } else if (this.points && atLocalPoints(s)) {
      const o = track(grainJob(s) ? I2 : I1)
      const z = o.z + (this.crossing ? frog(false) : 0)
      const x = o.x + (this.crossing ? (grainJob(s) ? 0.752 : -0.752) : 0)
      c.position.set(x + (this.crossing ? 0 : 1.56), 3.5, z - (this.crossing ? 2.24 : 3.21))
      c.lookAt(x, 0, z + (this.crossing ? 0 : 1.38))
      fov = this.crossing ? 46 : 52
    } else if (this.crossing) {
      const z = (inspectJ3(s) ? J3 : 0) + frog(false)
      const x = inspectJ3(s) ? 0.752 : -0.752
      c.position.set(x, 3.42, z - 2.24)
      c.lookAt(x, 0, z)
      fov = 46
    } else if (this.points) {
      const z = inspectJ3(s) ? J3 : 0
      c.position.set(inspectJ3(s) ? -1.52 : 1.52, 3.1, z - 3.07)
      c.lookAt(0, 0, z + 1.38)
      fov = 48
    } else if (this.outside && serviceWait(s)) {
      const local = passenger(s)!
      const { x, z } = track(local.z, local.path)
      const a = this.orbit - 1.05,
        distance = 30 * this.zoom
      c.position.set(x + Math.sin(a) * distance, 13.5 + this.elevation * 6, z + Math.cos(a) * distance)
      c.lookAt(x, 1.8, z)
      fov = 48
    } else if (this.outside && electricMove(s)) {
      const { x, z } = track(s.electric, electricPath(s))
      const d = this.zoom * 25.5
      const consist = inbound(s)
        ? 1 - ease(clamp((s.timer - 21) / 4, 0, 1))
        : ease(clamp((s.timer - 16) / 6, 0, 1))
      const center = clamp(z + consist * (s.job === 'roundtrip' && s.returning ? -4 : 4), -231, 237)
      // Rise over the lineside trees by the shed and the factory roofs,
      // then descend to window height for the handover at the station.
      const high = ease(clamp(Math.max((center - 51) / 31, (-center - 22) / 26), 0, 1))
      const a = this.orbit + (s.phase === 'departure' ? -0.56 + 0.26 * high : -2.586 - 0.26 * high)
      c.position.set(x + Math.sin(a) * d, 7.34 + high * 11 + this.elevation * 5, center + Math.cos(a) * d)
      c.lookAt(x, 2.5, center)
      fov = 37 + 5 * high
    } else if (
      this.outside &&
      inbound(s) &&
      ((s.phase === 'processing' && s.timer < 16) ||
        (s.phase === 'mill' && s.tail >= MILL - 12) ||
        (s.millTime > 0 && s.millTime < 15))
    ) {
      const a = this.orbit - 0.75,
        d = 16 * this.zoom
      const pos = this.tank.position
      c.position.set(pos.x + Math.sin(a) * d, 7.6 + this.elevation * 5, pos.z + Math.cos(a) * d)
      c.lookAt(pos.x + 1.36, 2.73, pos.z)
      fov = 51
    } else if (this.outside && oilJob(s) && (s.phase === 'transfer' || s.phase === 'done')) {
      const o = track(PUMP, 'oil')
      const d = 7.85 * this.zoom
      c.position.set(
        o.x + 3 + Math.sin(this.orbit + 0.31) * d,
        3.91 + this.elevation * 2.4,
        o.z - Math.cos(this.orbit + 0.31) * d,
      )
      c.lookAt(o.x + 2.88, 1.87, o.z + 0.29)
      fov = 57
    } else if (
      this.outside &&
      (s.phase === 'processing' || (s.phase === 'done' && (s.job === 'delivery' || inbound(s))))
    ) {
      const z = track(s.car).z
      const d = 6.1 * this.zoom
      c.position.set(
        -20.834 + Math.sin(this.orbit - 0.37) * d,
        3.754 + this.elevation * 2,
        z - Math.cos(this.orbit - 0.37) * d,
      )
      c.lookAt(-20.834, 2.545, z)
      fov = 64
    } else if (this.outside && servicing(s) && this.engine.position.z < -69) {
      const d = clamp(this.zoom * 12.8, 9.5, 26)
      c.position.set(
        -5.9 + Math.sin(this.orbit) * d,
        4.05 + this.elevation * 3,
        Math.max(-73, this.engine.position.z + 10) + d * 0.68,
      )
      c.lookAt(0, 2.21, Math.max(-77, this.engine.position.z))
      fov = 57
    } else if (this.outside) {
      const p = (s.phase === 'done' && !electricPickup(s) ? this.wagon : this.engine).position.clone()
      if (s.phase === 'done' && !electricPickup(s)) p.lerp(this.tank.position, 0.5)
      if (s.coupled) p.lerp(s.paired ? this.tank.position : this.wagon.position, 0.48)
      // As B17 closes on the tank wagon, frame both buffer faces.
      const approach =
        s.phase === 'fetch'
          ? ease(clamp((s.s - 96) / 29, 0, 1))
          : s.phase === 'assemble'
            ? ease(clamp((s.s + 13) / 28, 0, 1))
            : 0
      if (approach) p.lerp(this.tank.position, 0.44 * approach)
      p.y = 1.77
      // Sweep over the neck before the curve. Follow the open side of the
      // siding, then look down the track between the two warehouse roofs.
      const curve = onBranch(s) ? ease(clamp((p.z + 26) / 36, 0, 1)) : 0
      const dock = ease(clamp((p.z - 56) / 30, 0, 1))
      // Follow the hopper around the bend, then look down into the hatch.
      // Blend by distance in either direction, even when loading is paused.
      const elevator = grainJob(s) && s.coupled ? ease(clamp((s.car - I2 - 14) / 41, 0, 1)) : 0
      if (elevator) {
        const focus = this.wagon.position.clone()
        focus.y = 3.66
        focus.z += clamp((track(SILO, 'grain').z - focus.z) * 0.48, -2.5, 2.5)
        p.lerp(focus, elevator)
      }
      const angle = this.orbit - 1.19 - 2.84 * curve + 0.61 * dock - 0.18 * approach - 1.69 * elevator
      const tilt = clamp(
        0.356 +
          0.284 * curve +
          0.352 * dock +
          0.09 * approach +
          0.32 * Math.sin(curve * PI) -
          0.482 * elevator +
          this.elevation,
        0.052,
        1.47,
      )
      const zoom =
        (s.phase === 'done'
          ? 24
          : s.coupled
            ? (s.paired ? 30 : 20.45) + curve * 5.2 + dock * 2.6 + 7.5 * approach - 15.35 * elevator
            : 15.81 + curve * 3.5) *
        this.zoom *
        Math.max(1, 1.49 / c.aspect)
      const r = zoom * Math.cos(tilt)
      c.position.set(p.x + r * Math.sin(angle), p.y + zoom * Math.sin(tilt), p.z + r * Math.cos(angle))
      c.lookAt(p)
      fov = 51
    } else if (this.seated) {
      const move = this.viewSide(pressed('KeyD') - pressed('KeyA'))
      this.hold = move && !this.centering ? this.hold + dt : 0
      if (this.hold > 0.42) this.stance = move * 2
      const goal = this.stance === 0 ? deskX : Math.sign(this.stance) * (Math.abs(this.stance) === 1 ? sill : lean)
      this.headX += clamp((goal - this.headX) * (1 - Math.exp(-12 * dt)), -dt * 5.4, dt * 5.4)
      const window = ease(clamp((Math.abs(this.headX) - 0.8) / 0.5, 0, 1))
      const out = ease(clamp((Math.abs(this.headX) - 1.2) / 0.8, 0, 1))
      c.position.copy(point(this.engine, this.headX, 3.49 - out * 0.29 + cabHeave(s), 3.087 + window * 0.29))
      c.rotation.set(this.pitch - out * 0.054, this.engine.rotation.y + this.yaw, 0, 'YXZ')
      fov += out * 8
    } else {
      const fore = pressed('KeyW') - pressed('KeyS'),
        side = pressed('KeyD') - pressed('KeyA')
      if ((fore || side) && !s.gateMotion) {
        this.inspect = false
        this.age += dt
        const speed = pressed('ShiftLeft') || pressed('ShiftRight') ? 5.6 : 3.3
        const delta = v(side, 0, -fore)
          .applyAxisAngle(worldUp, this.yaw)
          .normalize()
          .multiplyScalar(dt * speed)
        // Split long frames to keep corners and narrow posts solid.
        const steps = Math.max(1, Math.ceil(delta.length() / 0.14))
        for (let i = 0; i < steps; i++)
          for (const axis of ['x', 'z'] as const) {
            const next = this.pos.clone()
            next[axis] += delta[axis] / steps
            if (this.walkable(next, s)) this.pos[axis] = next[axis]
          }
        this.pos.y = eye + 0.032 * Math.sin(this.age * 12)
      }
      // Q raises the viewpoint to see over the buffers. The driver's
      // ground position and reach do not change while inspecting the link.
      this.lift += clamp((this.inspect ? 1 : 0) - this.lift, -dt * 4, dt * 4)
      c.position.copy(this.pos)
      c.position.y += ease(this.lift) * 0.32
      c.rotation.set(this.pitch, this.yaw, 0, 'YXZ')
    }
    const scaled = Math.min(99, fov * Math.max(1, (fov < 40 ? 1.62 : 1.41) / c.aspect))
    if (Math.abs(scaled - c.fov) > 0.004) {
      c.fov = scaled
      c.updateProjectionMatrix()
    }
  }

  walkable(p: T.Vector3, s: Sim, margin = 0) {
    // The path beside the siding is usable only while road traffic is held.
    if (Math.abs(p.z - roadZ) < 4.74 && (!railGreen(s) || Math.abs(p.x + 18) > 3.64)) return false
    if (p.x > mainX + 3.65 || p.x < (p.z > 122 ? -39.5 : -22.42) || p.z > 253) return false
    if (Math.abs(p.z - gateZ - 0.06) < 0.6 && p.x < -3.7 && (Math.abs(p.x + 18) > 3.05 || s.worksGate < 1))
      return false
    if (Math.abs(p.z - SHED - 10.63) < 0.36 && Math.abs(p.x) < 5 && (Math.abs(p.x) > 2.74 || s.shedDoors < 1))
      return false
    if (p.z < -95.4 || (p.z < -73.5 && Math.abs(p.x) > 3.02 && Math.abs(p.x) < 3.91)) return false
    if (p.z < -11.8 && p.x < -10.25) return false
    if ((p.z > 82 && p.z < 122 && p.x < -20.64) || (p.z > 80 && p.x > -14.36 && p.x < -6.67 && p.z < 162))
      return false
    if (p.z > 180 && (p.x < -38.7 || (p.x > -33.29 && p.x < -20.72))) return false
    if (p.z > 209 && p.z < 245 && p.x < -10.19 && p.x > -24) return false
    for (const pickup of [false, true])
      if (Math.abs(p.x - cabinetX) < 0.57 && Math.abs(p.z - cabinetZ(pickup)) < 0.47) return false
    return ![this.engine, this.wagon, this.tank, this.electric].some((m) => {
      if (!m || !m.visible) return false
      const x = p.x - m.position.x,
        z = p.z - m.position.z
      const cos = Math.cos(m.rotation.y),
        sin = Math.sin(m.rotation.y)
      return (
        Math.abs(x * cos - z * sin) < 2.04 + margin &&
        Math.abs(z * cos + x * sin) < margin + (m === this.electric ? 7.56 : m === this.engine ? 6.08 : 6.46)
      )
    })
  }
}
