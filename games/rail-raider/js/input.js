// Keyboard, mouse, touch and gamepad all end up as the same few values.
export class Input {
  constructor(el, app) {
    this.el = el; this.app = app; this.k = new Set(); this.fire = false; this.touch = false; this.on = {}; this.mouse = { x: 0, y: 0, t: -99 }; this.pull = 0; this.held = false;
    const KEY = { Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', ArrowDown: 'slide', KeyS: 'slide', ShiftLeft: 'slide', ShiftRight: 'slide', KeyE: 'next', KeyQ: 'prev', Digit1: 'w0', Digit2: 'w1', Digit3: 'w2', Digit4: 'w3', Digit5: 'w4', Escape: 'pause', KeyP: 'pause', KeyM: 'mute' };
    addEventListener('keydown', (e) => {
      const play = app.state === 'play'; if (play && /Arrow|Space|Enter|Tab/.test(e.code)) e.preventDefault(); if (e.repeat) { if (e.code === 'Enter') e.preventDefault(); return; }
      if (app.state === 'cards') { const l = [...document.querySelectorAll('#picks button')], n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.code], i = l.indexOf(document.activeElement); if (n) { e.preventDefault(); l[(i + n + l.length) % l.length]?.focus(); } if (/^Digit[123]$/.test(e.code)) l[+e.code[5] - 1]?.click(); return; }
      this.k.add(e.code); if (play && /Enter|KeyF/.test(e.code)) this.fire = true; const a = KEY[e.code]; if (a) this.on[a]?.(e);
    });
    addEventListener('keyup', (e) => { this.k.delete(e.code); if (/Enter|KeyF/.test(e.code)) this.fire = false; });
    addEventListener('blur', () => this.release()); el.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => { if (this.touch) return; this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.t = app.time; });
    el.addEventListener('mousedown', (e) => { if (this.touch || app.state !== 'play') return; this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.t = app.time; if (e.button === 0) this.mfire = true; if (e.button === 2) this.on.next?.(); }); addEventListener('mouseup', () => { this.mfire = false; });
    el.addEventListener('wheel', (e) => { if (app.state === 'play') { e.preventDefault(); this.on[e.deltaY > 0 ? 'next' : 'prev']?.(); } }, { passive: false });
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.useTouch(); }, true); if (matchMedia('(pointer: coarse)').matches) this.useTouch();
  }
  release() { this.k.clear(); this.fire = this.mfire = this.held = false; this.pull = 0; this.ptr?.clear(); document.querySelectorAll('#touch .down').forEach((b) => b.classList.remove('down')); }
  // One finger does it all: drag to steer, flick up to jump, flick down to slide, tap an enemy to aim at it.
  useTouch() {
    if (this.touch) return; this.touch = true; document.body.classList.add('touch'); const zone = document.getElementById('touch'), P = this.ptr = new Map();
    zone.addEventListener('pointerdown', (e) => { if (this.app.state !== 'play') return; e.preventDefault(); const b = e.target.closest('button'); try { zone.setPointerCapture(e.pointerId); } catch { /* already lifted */ } P.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, ay: e.clientY, at: e.timeStamp, t: e.timeStamp, b, far: 0 }); b?.classList.add('down'); if (b?.dataset.b === 'fire') this.held = true; else if (b) this.on[b.dataset.b]?.(e); });
    zone.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p || p.b) return; const dx = e.clientX - p.x; p.x = e.clientX; p.y = e.clientY; p.far = Math.max(p.far, Math.hypot(p.x - p.sx, p.y - p.sy)); const unit = Math.min(innerWidth, innerHeight, 460); this.pull += dx / (unit * 0.13);
      if (e.timeStamp - p.at > 170) { p.at = e.timeStamp; p.ay = p.y; p.fl = false; } const dy = p.y - p.ay; if (!p.fl && Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(p.x - p.sx) * 0.35) { p.fl = true; p.at = e.timeStamp; p.ay = p.y; this.on[dy < 0 ? 'jump' : 'slide']?.(); } });
    const up = (e) => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); p.b?.classList.remove('down'); if (p.b?.dataset.b === 'fire') this.held = false; if (!p.b && p.far < 14 && e.timeStamp - p.t < 320 && e.type === 'pointerup') this.on.tap?.(p.x, p.y); };
    zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up); zone.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  read() { // steer -1..1, pull = finger travel since the last look
    const k = (...c) => (c.some((q) => this.k.has(q)) ? 1 : 0); let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), fire = this.fire || this.mfire || this.held;
    for (const p of navigator.getGamepads?.() || []) { if (!p?.connected) continue; const v = p.axes[0]; if (Math.abs(v) > 0.18) x += v; x += (p.buttons[15]?.pressed ? 1 : 0) - (p.buttons[14]?.pressed ? 1 : 0); fire ||= p.buttons[7]?.pressed || p.buttons[2]?.pressed; const pr = this.pp || []; for (const [i, a] of [[0, 'jump'], [1, 'slide'], [3, 'next'], [5, 'next'], [4, 'prev'], [9, 'pause']]) if (p.buttons[i]?.pressed && !pr[i]) this.on[a]?.(); this.pp = p.buttons.map((q) => q.pressed); break; }
    const pull = this.pull; this.pull = 0; return { x: Math.max(-1, Math.min(1, x)), pull, fire };
  }
}
