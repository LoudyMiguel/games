/** Short sounds made on the spot: signals, shots, blows and the voice of the machine. */
export class Cues {
  private ctx?: AudioContext
  private out?: GainNode
  private noise?: AudioBuffer
  muted = false
  private last: Record<string, number> = {}
  unlock() {
    if (!window.AudioContext) return
    try {
      if (!this.ctx) {
        const c = (this.ctx = new AudioContext())
        this.out = c.createGain()
        this.out.gain.value = 0.5
        const lim = c.createDynamicsCompressor()
        this.out.connect(lim).connect(c.destination)
        this.noise = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate)
        const d = this.noise.getChannelData(0)
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
      }
      if (this.ctx.state !== 'running') void this.ctx.resume()
    } catch {
      /* no sound device */
    }
  }
  pause(on: boolean) {
    if (!this.ctx) return
    if (on) void this.ctx.suspend()
    else void this.ctx.resume()
  }
  private tone(at: number, len: number, f0: number, f1: number, type: OscillatorType, gain: number, attack = 0.005) {
    const c = this.ctx!,
      o = c.createOscillator(),
      g = c.createGain(),
      t = c.currentTime + at
    o.type = type
    o.frequency.setValueAtTime(f0, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(12, f1), t + len)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0006, t + len)
    o.connect(g).connect(this.out!)
    o.start(t)
    o.stop(t + len + 0.02)
  }
  private hiss(at: number, len: number, f0: number, f1: number, q: number, gain: number, type: BiquadFilterType = 'bandpass') {
    const c = this.ctx!,
      s = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain(),
      t = c.currentTime + at
    s.buffer = this.noise!
    s.loop = true
    f.type = type
    f.Q.value = q
    f.frequency.setValueAtTime(f0, t)
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + len)
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0006, t + len)
    s.connect(f).connect(g).connect(this.out!)
    s.start(t, Math.random())
    s.stop(t + len + 0.02)
  }
  /** near: 0 (far away) to 1 */
  play(name: string, near = 1) {
    if (!this.ctx || !this.out || this.muted || this.ctx.state !== 'running') return
    const now = this.ctx.currentTime
    if (now - (this.last[name] ?? -9) < (name === 'ping' ? 0.05 : 0.07)) return
    this.last[name] = now
    const k = 0.25 + 0.75 * near
    const chime = (notes: number[], step: number, gain = 0.16) => notes.forEach((f, i) => { this.tone(i * step, 0.34, f, f * 0.995, 'triangle', gain); this.tone(i * step, 0.2, f * 2, f * 2, 'sine', gain * 0.4) })
    switch (name) {
      case 'fire': this.tone(0, 0.13, 1500, 240, 'sawtooth', 0.09); this.tone(0, 0.09, 900, 120, 'square', 0.05); this.hiss(0, 0.07, 5200, 2200, 1, 0.08); break
      case 'ping': this.tone(0, 0.12, 2100, 1500, 'triangle', 0.12 * k); this.hiss(0, 0.06, 4200, 2600, 3, 0.16 * k); break
      case 'light': chime([523, 659, 784, 1047], 0.075); break
      case 'winch': this.tone(0, 0.08, 330, 350, 'square', 0.035); break
      case 'saved': chime([587, 740, 880, 1175, 1480], 0.08); break
      case 'repair': chime([440, 554, 659], 0.07); break
      case 'tick': this.tone(0, 0.06, 1200, 1180, 'sine', 0.12); break
      case 'alarm': for (let i = 0; i < 3; i++) { this.tone(i * 0.32, 0.26, 460, 760, 'square', 0.055); this.tone(i * 0.32, 0.26, 463, 764, 'sawtooth', 0.04) } break
      case 'hurt': this.tone(0, 0.42, 130, 34, 'sine', 0.7); this.hiss(0, 0.3, 900, 160, 0.8, 0.5); this.tone(0, 0.18, 320, 90, 'sawtooth', 0.12); break
      case 'boom': this.tone(0, 0.8, 96, 24, 'sine', 0.75 * k); this.hiss(0, 0.9, 1400, 90, 0.6, 0.55 * k, 'lowpass'); break
      case 'pop': this.hiss(0, 0.25, 2600, 400, 1, 0.3 * k); this.tone(0, 0.2, 500, 90, 'triangle', 0.2 * k); break
      case 'slam': this.tone(0, 0.7, 84, 22, 'sine', 0.8 * k); this.hiss(0, 1, 700, 120, 0.5, 0.6 * k, 'lowpass'); break
      case 'wind': this.tone(0, 1.15, 90, 520, 'sawtooth', 0.09 * k, 0.3); this.tone(0, 1.15, 93, 532, 'square', 0.045 * k, 0.3); break
      case 'rise': this.hiss(0, 1.3, 260, 900, 0.7, 0.4 * k); this.tone(0, 1.2, 46, 88, 'sawtooth', 0.14 * k, 0.3); break
      case 'shark': this.tone(0, 0.5, 220, 680, 'sawtooth', 0.09 * k, 0.1); this.tone(0.1, 0.45, 700, 1500, 'square', 0.03 * k, 0.1); break
      case 'leap': this.hiss(0, 0.6, 1500, 500, 0.7, 0.35 * k); break
      case 'spit': this.tone(0, 0.45, 760, 110, 'sawtooth', 0.12 * k); this.hiss(0, 0.4, 1900, 500, 1.2, 0.2 * k); break
      case 'eye': this.tone(0, 0.7, 180, 1100, 'square', 0.05 * k, 0.1); this.hiss(0, 0.6, 600, 3200, 2, 0.12 * k); break
      case 'hurtboss': this.tone(0, 1.1, 210, 58, 'sawtooth', 0.22 * k); this.tone(0, 1.1, 317, 71, 'square', 0.08 * k); break
      case 'roar': for (const [f, d] of [[52, 0], [69, 0.04], [104, 0.02]]) { this.tone(d, 2.3, f * 1.5, f * 0.7, 'sawtooth', 0.2 * k, 0.35) } this.hiss(0, 2.2, 420, 150, 2, 0.5 * k); this.tone(0.2, 1.8, 880, 260, 'square', 0.035 * k, 0.4); break
      case 'boost': this.hiss(0, 0.8, 300, 1300, 0.8, 0.24); this.tone(0, 0.7, 60, 150, 'sawtooth', 0.1, 0.1); break
      case 'win': chime([523, 659, 784, 1047, 1319, 1568], 0.12, 0.18); this.tone(0.72, 1.4, 523, 523, 'triangle', 0.13); this.tone(0.72, 1.4, 784, 784, 'triangle', 0.1); break
      case 'lose': [392, 349, 311, 233].forEach((f, i) => this.tone(i * 0.24, 0.5, f, f * 0.98, 'triangle', 0.17)); break
      case 'horn': this.tone(0, 1.5, 138, 136, 'sawtooth', 0.13, 0.12); this.tone(0, 1.5, 104, 103, 'sawtooth', 0.13, 0.12); break
    }
  }
}
