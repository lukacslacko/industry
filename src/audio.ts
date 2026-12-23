import { Vector3, type Object3D } from 'three'
import { clamp } from './track'
import { sample, sampleRate, type Voice } from './samples'
import type { BufferStroke } from './buffers'

type Place = { x: number; y: number; z: number }
export type Ear = Place & { yaw: number; cab: number }
type Drive = {
  electricDrive?: boolean
  running: boolean
  starter: number
  v: number
  power: number
  pressure: number
  buffer?: BufferStroke | null
  air?: number
}
type Layer = { source: AudioBufferSourceNode; gain: GainNode; pan: StereoPannerNode; filter: BiquadFilterNode }
type Wheel = { axle: Object3D; last?: Place }
export type WorkSound = { kind: 'grain' | 'oil' | 'warehouse' | 'timber'; at: Place; speed?: number }

// Three's forward is -Z. Pan toward the listener's right, reducing stereo
// separation in the cab where most engine vibration comes through the floor.
export function acoustic(ear: Ear, at: Place) {
  const x = at.x - ear.x,
    z = at.z - ear.z
  const d = Math.hypot(x, at.y - ear.y, z)
  const right = (x * Math.cos(ear.yaw) - z * Math.sin(ear.yaw)) / Math.max(1, d)
  const back = Math.max(0, (x * Math.sin(ear.yaw) + z * Math.cos(ear.yaw)) / Math.max(1, d))
  return {
    level: ((1 - 0.39 * ear.cab) * (1 - 0.18 * back)) / Math.sqrt(1 + (d / 5) ** 2),
    pan: clamp(right * (1 - 0.64 * ear.cab), -0.96, 0.96),
    cutoff: ((13500 - 11900 * ear.cab) * (1 - 0.51 * back)) / (1 + d * 0.027),
  }
}
export function engineNote(s: Drive) {
  const load = clamp(s.power / 5, 0, 1)
  const crank = s.starter > 0
  const rate = crank
    ? 0.29 + 0.18 * (1 - s.starter / 1.7)
    : s.running
      ? 1 + 1.49 * load + Math.min(0.22, Math.abs(s.v) * 0.024)
      : 0.24
  return {
    rate,
    diesel: crank ? 0.15 : s.running ? 0.44 + 0.27 * load : 0,
    knock: s.running ? 0.26 + 0.22 * load : 0,
    fan: s.running ? 0.09 + 0.18 * load : 0,
    starter: crank ? 0.34 : 0,
  }
}
// A frog is shared by the two routes. Each axle centre passes about half
// a gauge away. Interpolate the swept segment even on a long render frame.
type Frog = Place & { vertical?: boolean }
export function passage(a: Place, b: Place, f: Frog) {
  const along = f.vertical ? 'x' : 'z',
    across = f.vertical ? 'z' : 'x'
  const dz = b[along] - a[along]
  if (!dz || Math.abs(dz) > 8) return
  const fraction = (f[along] - a[along]) / dz
  if (fraction <= 0 || fraction > 1 || Math.abs(a[across] + fraction * (b[across] - a[across]) - f[across]) > 1.02)
    return
  return fraction
}

export class Sound {
  private audio?: AudioContext
  private bus?: GainNode
  private loops = new Map<Voice, Layer>()
  private buffers = new Map<Voice, AudioBuffer>()
  private wheels: Wheel[] = []
  private faces: Object3D[] = []
  private lastBuffer?: BufferStroke | null
  private frogs: Frog[] = []
  private ear?: Ear
  private lastPressure?: number
  private lastTime = 0
  private silent = false
  private paused = false
  private engine = new Vector3()
  private continuous = new Set<Voice>()
  private onHidden = () => this.volume()
  constructor(
    scene: Object3D,
    private loco: Object3D,
  ) {
    scene.traverse((o) => {
      if (o.userData.axle) this.wheels.push({ axle: o })
      if (o.userData.bufferFace) this.faces.push(o)
      const f = o.userData.frog
      if (f) {
        const p = o.localToWorld(new Vector3(f.x, 0.06, f.z))
        this.frogs.push({ x: p.x, y: p.y, z: p.z, vertical: Math.abs(o.matrixWorld.elements[8]) > 0.5 })
      }
    })
  }
  reset() {
    this.lastPressure = undefined
    this.lastBuffer = undefined
    for (const w of this.wheels) w.last = undefined
  }
  get muted() {
    return this.silent
  }
  set muted(value: boolean) {
    this.silent = value
    if (!value) this.start()
    this.volume()
  }
  pause(value: boolean) {
    if (value === this.paused) return
    this.paused = value
    this.volume()
  }
  private volume() {
    if (!this.audio) return
    this.bus!.gain.setTargetAtTime(
      this.paused || this.silent || document.hidden ? 0 : 0.66,
      this.audio.currentTime,
      0.012,
    )
  }
  close() {
    document.removeEventListener('visibilitychange', this.onHidden)
    void this.audio?.close()
  }
  start() {
    if (this.muted || !window.AudioContext) return
    if (this.audio) {
      if (this.audio.state === 'suspended') void this.audio.resume()
      return
    }
    const ctx = (this.audio = new AudioContext())
    const bus = (this.bus = ctx.createGain())
    bus.gain.value = 0
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -11
    limiter.ratio.value = 5
    limiter.knee.value = 10
    bus.connect(limiter).connect(ctx.destination)
    document.addEventListener('visibilitychange', this.onHidden)
    this.volume()
  }
  private layer(name: Voice) {
    const ctx = this.audio!
    let buffer = this.buffers.get(name)
    if (!buffer) {
      const pcm = sample(name)
      buffer = ctx.createBuffer(1, pcm.length, sampleRate)
      buffer.getChannelData(0).set(pcm)
      this.buffers.set(name, buffer)
    }
    const source = ctx.createBufferSource(),
      gain = ctx.createGain(),
      pan = ctx.createStereoPanner(),
      filter = ctx.createBiquadFilter()
    source.buffer = buffer
    gain.gain.value = 0
    filter.type = 'lowpass'
    filter.Q.value = -3
    source.connect(filter).connect(pan).connect(gain).connect(this.bus!)
    return { source, gain, pan, filter }
  }
  private position(l: Layer, at: Place, volume: number, fade: number) {
    const ctx = this.audio!,
      mix = acoustic(this.ear!, at)
    l.gain.gain.setTargetAtTime(mix.level * volume, ctx.currentTime, fade)
    l.pan.pan.setTargetAtTime(mix.pan, ctx.currentTime, 0.029)
    l.filter.frequency.setTargetAtTime(mix.cutoff, ctx.currentTime, 0.04)
  }
  private loop(name: Voice, at: Place, volume: number, rate = 1, fade = 0.052, inertia = 0.11) {
    if (!volume) return
    this.continuous.add(name)
    let l = this.loops.get(name)
    if (!l) {
      l = this.layer(name)
      l.source.loop = true
      l.source.playbackRate.value = rate
      l.source.start()
      this.loops.set(name, l)
    }
    this.position(l, at, volume, fade)
    l.source.playbackRate.setTargetAtTime(rate, this.audio!.currentTime, inertia)
  }
  private strike(name: 'horn' | 'joint' | 'buffer', at: Place, volume: number, rate: number, delay = 0) {
    if (!this.audio || !this.ear || this.muted || this.paused || document.hidden) return
    const l = this.layer(name)
    this.position(l, at, volume, 0.001)
    l.source.playbackRate.value = rate
    l.source.onended = () => l.gain.disconnect()
    l.source.start(this.audio.currentTime + delay)
  }
  horn() {
    this.strike('horn', this.engine, 0.75, 1)
  }
  update(s: Drive, ear: Ear, work: WorkSound[] = []) {
    this.ear = ear
    const motor = this.engine.set(0, 1.94, -1.32).applyMatrix4(this.loco.matrixWorld)
    if (!this.audio) return
    this.pause(false)
    const now = this.audio.currentTime
    const dt = clamp(now - this.lastTime, 0.001, 0.16)
    this.lastTime = now
    // Both faces share one impact. Spatialise it at the actual joint,
    // even when a long cut is being pushed. Don't replay it on resume.
    if (s.buffer && this.lastBuffer === null) {
      const face = this.faces.find((part) => part.position.z && part.parent?.visible)
      if (face) {
        const at = new Vector3(0, 1.02, face.userData.bufferFace).applyMatrix4(face.matrixWorld)
        const level = Math.min(1, Math.sqrt(Math.abs(s.buffer.speed)) * 0.72)
        this.strike('buffer', at, level, 0.89 + 0.12 * level)
        this.lastBuffer = s.buffer
      }
    } else this.lastBuffer = s.buffer ?? null
    this.continuous.clear()
    const air = new Vector3(0, 1.14, 2.4).applyMatrix4(this.loco.matrixWorld)
    const { rate, diesel, knock, fan, starter } = engineNote(s)
    if (s.electricDrive)
      this.loop(
        'electric',
        motor,
        0.085 + 0.055 * s.power + 0.04 * Math.min(1, Math.abs(s.v)),
        0.84 + 0.16 * Math.abs(s.v),
        0.08,
        0.14,
      )
    else {
      this.loop('diesel', motor, diesel, rate, 0.11, 0.34)
      this.loop('knock', motor, knock, rate, 0.1, 0.34)
      this.loop('starter', motor, starter, rate * 2.7, 0.05)
    }
    this.loop('fan', motor, fan, 0.6 + 0.42 * rate, 0.2, 0.6)
    // Brake hiss follows actual cylinder movement, including a partial application.
    const delta = s.pressure - (this.lastPressure ?? s.pressure)
    this.lastPressure = s.pressure
    const flow = clamp(Math.abs(delta) / dt, 0.25, 1)
    if (delta > 0 || (s.running && (s.air ?? 1) < 1)) this.loop('fill', air, 0.23 + 0.19 * flow, 1, 0.028)
    if (delta < 0) this.loop('vent', air, 0.36 + 0.17 * flow, 1, 0.024)
    const speed = Math.abs(s.v)
    this.loop('roll', motor, Math.min(0.33, speed * 0.07), 0.52 + speed * 0.13)
    for (const w of work) this.loop(w.kind, w.at, w.kind === 'grain' ? 0.84 : 0.43, w.speed)
    for (const [name, l] of this.loops)
      if (!this.continuous.has(name)) {
        // Spin down after fuel cutoff. Keep quiet loops alive for seamless resumes.
        if (name === 'diesel' || name === 'knock') l.source.playbackRate.setTargetAtTime(0.26, now, 0.28)
        l.gain.gain.setTargetAtTime(0, now, name === 'diesel' ? 0.23 : name === 'knock' ? 0.14 : 0.042)
      }
    for (const wheel of this.wheels) {
      const o = wheel.axle
      let visible = true
      for (let obj: Object3D | null = o; obj; obj = obj.parent)
        if (!obj.visible) {
          visible = false
          break
        }
      if (!visible) {
        wheel.last = undefined
        continue
      }
      const a = wheel.last,
        b = (wheel.last = new Vector3().setFromMatrixPosition(o.matrixWorld))
      if (!a || Math.hypot(a.x - b.x, a.z - b.z) < 1e-6) continue
      for (const f of this.frogs) {
        const hit = passage(a, b, f)
        if (hit !== undefined) {
          const speed = Math.hypot(a.z - b.z, a.x - b.x) / dt
          this.strike('joint', f, 0.39 + Math.min(0.58, speed * 0.105), 0.95 + Math.random() * 0.1, hit * dt)
        }
      }
    }
  }
  // Radio acknowledgements and button feedback stay at the controls.
  tone(hz: number, duration = 0.085, volume = 0.2) {
    const ctx = this.audio
    if (!ctx || this.muted) return
    const voice = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime
    voice.type = 'triangle'
    voice.frequency.value = hz
    gain.gain.value = 0
    gain.gain.linearRampToValueAtTime(volume * 0.52, now + 0.012)
    gain.gain.setValueAtTime(volume * 0.42, now + duration * 0.63)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    voice.connect(gain).connect(this.bus!)
    voice.start()
    voice.stop(now + duration)
  }
}
