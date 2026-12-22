// All sound is made here in code: no files to download.
export class Sound {
  constructor() { this.vol = 0.8; this.musicVol = 0.5; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C();
    this.master = c.createGain(); this.master.gain.value = this.vol; const k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 5; this.master.connect(k).connect(c.destination);
    const n = c.sampleRate * 2, b = this.noise = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // the hall: a long concrete echo
    const len = c.sampleRate * 1.9, ir = c.createBuffer(2, len, c.sampleRate); for (let q = 0; q < 2; q++) { const a = ir.getChannelData(q); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len; lp += (Math.random() * 2 - 1 - lp) * (0.55 - t * 0.42); a[i] = lp * Math.pow(1 - t, 3.2); } }
    this.verb = c.createConvolver(); this.verb.buffer = ir; const w = c.createGain(); w.gain.value = 0.55; this.verb.connect(w).connect(this.master);
    this.mus = c.createGain(); this.mus.gain.value = this.musicVol * 0.5; this.mus.connect(this.master); this.next = c.currentTime + 0.1; this.beat = 0; this.heat = 0;
  }
  set(v, m) { this.vol = v; this.musicVol = m; if (this.c) { this.master.gain.value = v; this.mus.gain.value = m * 0.5; } }
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  n(t, d, f, q, peak, type = 'lowpass', to = null, wet = 0.4, pan = 0) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; F.type = type; F.frequency.setValueAtTime(f, t); if (to) F.frequency.exponentialRampToValueAtTime(to, t + d); F.Q.value = q; this.env(g, t, 0.002, peak, d); s.connect(F).connect(g); this.out(g, wet, pan); s.start(t, Math.random()); s.stop(t + d + 0.1); }
  o(t, d, f, to, peak, type = 'sine', wet = 0.2, pan = 0, dst = null) { const c = this.c, s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (to) s.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + d); this.env(g, t, 0.003, peak, d); s.connect(g); if (dst) g.connect(dst); else this.out(g, wet, pan); s.start(t); s.stop(t + d + 0.1); }
  out(g, wet, pan) { let e = g; if (pan && this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = pan; g.connect(p); e = p; } e.connect(this.master); if (wet) { const w = this.c.createGain(); w.gain.value = wet; e.connect(w).connect(this.verb); } }
  shot(k) { if (!this.c) return; const t = this.c.currentTime;
    if (k === 'cannon') { this.o(t, 0.5, 520, 50, 0.7, 'sawtooth', 0.7); this.o(t, 0.35, 1400, 160, 0.25, 'square', 0.5); this.n(t, 0.3, 2400, 1, 0.5, 'bandpass', 300, 0.6); return; }
    const [b, d, l] = { pistol: [150, 0.16, 0.75], rifle: [120, 0.12, 0.55], shotgun: [95, 0.3, 1.0] }[k]; this.n(t, 0.028, 7500, 0.7, l * 0.9, 'highpass', null, 0.3); this.n(t, d, 2600, 0.6, l, 'lowpass', 240, 0.75); this.o(t, d * 0.9, b * 1.6, b * 0.42, l * 0.8, 'triangle', 0.4); if (k === 'shotgun') { this.n(t + 0.3, 0.05, 2600, 3, 0.22, 'bandpass'); this.n(t + 0.42, 0.05, 1900, 3, 0.25, 'bandpass'); } }
  laser(dist, pan) { if (!this.c) return; const t = this.c.currentTime, g = 0.32 / (1 + dist * 0.09); this.o(t, 0.13, 1500 + Math.random() * 300, 240, g, 'sawtooth', 0.5, pan); this.n(t, 0.07, 3200, 2, g * 0.6, 'bandpass', 900, 0.4, pan); }
  ping(kill, head) { if (!this.c) return; const t = this.c.currentTime; this.o(t, 0.05, head ? 2500 : 1750, head ? 2300 : 1500, 0.16, 'square', 0); if (kill) { this.o(t + 0.05, 0.12, 1250, 620, 0.2, 'square', 0.1); } }
  clank(dist) { if (!this.c) return; const t = this.c.currentTime, g = 0.2 / (1 + dist * 0.15); if (g < 0.02) return; const f = 500 + Math.random() * 1300; this.o(t, 0.12, f, f * 0.92, g, 'triangle', 0.5); this.o(t, 0.07, f * 2.7, f * 2.6, g * 0.6, 'sine', 0.4); }
  explode(dist) { if (!this.c) return; const t = this.c.currentTime, g = 1.15 / (1 + dist * 0.05); this.n(t, 0.95, 1700, 0.5, g, 'lowpass', 55, 0.95); this.o(t, 0.6, 95, 26, g * 0.95, 'sine', 0.3); this.n(t, 0.1, 5000, 0.5, g * 0.6, 'highpass', null, 0.4); }
  hurt() { if (!this.c) return; const t = this.c.currentTime; this.n(t, 0.16, 900, 1, 0.5, 'lowpass', 180, 0); this.o(t, 0.18, 170, 70, 0.45, 'square', 0); }
  step(run) { if (!this.c) return; const t = this.c.currentTime; this.n(t, 0.07, 520 + Math.random() * 260, 1.2, run ? 0.13 : 0.08, 'lowpass', 150, 0.35); }
  reload(p) { if (!this.c) return; const t = this.c.currentTime; for (const [d, f] of p ? [[0, 3000]] : [[0.12, 2100], [0.55, 1500], [0.75, 2700]]) { this.n(t + d, 0.045, f, 5, 0.32, 'bandpass', null, 0.25); this.o(t + d, 0.03, f * 0.3, f * 0.2, 0.09, 'square', 0.1); } }
  dry() { if (this.c) this.n(this.c.currentTime, 0.03, 3300, 7, 0.24, 'bandpass', null, 0.1); }
  pick(n = 0) { if (!this.c) return; const t = this.c.currentTime; [523, 784, 1046].forEach((f, i) => this.o(t + i * 0.055, 0.14, f * (1 + n * 0.12), null, 0.13, 'triangle', 0.3)); }
  horn() { if (!this.c) return; const t = this.c.currentTime; for (const f of [98, 147, 196.5]) this.o(t, 1.3, f, f * 0.99, 0.2, 'sawtooth', 0.8); this.n(t, 1.1, 380, 1, 0.16, 'lowpass', 140, 0.8); }
  gate(pan) { if (!this.c) return; const t = this.c.currentTime; this.n(t, 0.9, 300, 4, 0.2, 'bandpass', 520, 0.8, pan); this.o(t, 0.9, 62, 74, 0.13, 'sawtooth', 0.7, pan); }
  dash() { if (this.c) this.n(this.c.currentTime, 0.24, 700, 1, 0.3, 'bandpass', 2600, 0.2); }
  // ---- music: a machine-room pulse that grows with the fight
  tick(heat) {
    if (!this.c || this.musicVol <= 0) return; this.heat += (heat - this.heat) * 0.02; const c = this.c, L = 60 / 112 / 4; if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.14) { const s = this.beat++, t = this.next, h = this.heat, bar = (s >> 4) % 8, root = [41.2, 41.2, 49, 36.7, 41.2, 41.2, 55, 49][bar]; this.next += L; const q = s & 15;
      if (h > 0.12 && q % 4 === 0) { this.o(t, 0.2, 130, 38, 0.85, 'sine', 0, 0, this.mus); } if (h > 0.4 && (q === 4 || q === 12)) this.mn(t, 0.16, 1900, 0.42, 'bandpass'); if (h > 0.25 && q % 2 === 0) this.mn(t, q % 4 === 2 ? 0.07 : 0.03, 8000, 0.13, 'highpass');
      const pat = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1][q]; if (pat && h > 0.08) this.bass(t, root * (q === 7 || q === 13 ? 2 : 1), L * 1.5, 0.26 + h * 0.16, 240 + h * 1500 * (0.5 + 0.5 * Math.sin(s * 0.05)));
      if (q === 0 && s % 32 === 0) for (const m of [2, 3, 4.757]) this.padn(t, root * m, L * 32, 0.05 + 0.03 * (1 - h)); if (h > 0.6 && q % 4 === 3) this.o(t, 0.1, root * [8, 9.514, 12, 14.27][(s >> 2) % 4], null, 0.09, 'square', 0, 0, this.mus); } }
  mn(t, d, f, p, type) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; F.type = type; F.frequency.value = f; this.env(g, t, 0.002, p, d); s.connect(F).connect(g).connect(this.mus); s.start(t, Math.random()); s.stop(t + d + 0.05); }
  bass(t, f, d, p, cut) { const c = this.c, s = c.createOscillator(), F = c.createBiquadFilter(), g = c.createGain(); s.type = 'sawtooth'; s.frequency.value = f; F.type = 'lowpass'; F.Q.value = 8; F.frequency.setValueAtTime(cut, t); F.frequency.exponentialRampToValueAtTime(90, t + d); this.env(g, t, 0.004, p, d); s.connect(F).connect(g).connect(this.mus); s.start(t); s.stop(t + d + 0.05); }
  padn(t, f, d, p) { const c = this.c, F = c.createBiquadFilter(), g = c.createGain(); F.type = 'lowpass'; F.frequency.value = 700; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(p, t + d * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + d * 1.1); for (const k of [-4, 5]) { const s = c.createOscillator(); s.type = 'sawtooth'; s.frequency.value = f; s.detune.value = k; s.connect(F); s.start(t); s.stop(t + d * 1.12); } F.connect(g).connect(this.mus); }
}
