import type { Sim } from './sim'

// Generate the engine pulses and cab sounds locally, after an input gesture.
export class Sound {
  muted = false
  private audio?: AudioContext
  private bus?: GainNode
  private motor?: OscillatorNode
  private gain?: GainNode
  start() {
    if (this.muted || !window.AudioContext) return
    if (this.audio) {
      if (this.audio.state === 'suspended') void this.audio.resume()
      return
    }
    const ctx = (this.audio = new AudioContext())
    const out = (this.bus = ctx.createGain())
    out.gain.value = 0.3
    out.connect(ctx.destination)
    const gain = (this.gain = ctx.createGain())
    gain.gain.value = 0
    gain.connect(out)
    const engine = (this.motor = ctx.createOscillator())
    engine.setPeriodicWave(
      ctx.createPeriodicWave(
        new Float32Array(11),
        new Float32Array([0, 0.35, 0.81, 0.23, 0.21, 0.15, 0.23, 0, 0.08, 0, 0.04]),
      ),
    )
    engine.frequency.value = 31
    engine.connect(gain)
    engine.start()
    const pulse = ctx.createOscillator()
    const tremolo = ctx.createGain()
    pulse.frequency.value = 8.75
    tremolo.gain.value = 0.03
    pulse.connect(tremolo).connect(gain.gain)
    pulse.start()
  }
  update(s: Sim, paused: boolean) {
    const ctx = this.audio
    if (!ctx) return
    const now = ctx.currentTime
    this.bus!.gain.setTargetAtTime(paused || this.muted ? 0 : 0.3, now, 0.04)
    this.motor!.frequency.setTargetAtTime(31 + s.power * 5 + Math.abs(s.v), now, 0.31)
    this.gain!.gain.setTargetAtTime(0.09 + s.power * 0.014, now, 0.28)
  }
  tone(hz: number, duration = 0.085, volume = 0.2) {
    const ctx = this.audio
    if (!ctx || this.muted) return
    const voice = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime
    voice.type = 'triangle'
    voice.frequency.value = hz
    gain.gain.value = 0
    gain.gain.linearRampToValueAtTime(volume, now + 0.012)
    gain.gain.setValueAtTime(volume * 0.81, now + duration * 0.63)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    voice.connect(gain).connect(this.bus!)
    voice.start()
    voice.stop(now + duration)
  }
}
