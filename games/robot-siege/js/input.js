// Keyboard, mouse, touch and gamepad all end up as the same few values.
export class Input {
  constructor(el, app) {
    this.el = el; this.app = app; this.k = new Set(); this.lx = this.ly = 0; this.mx = this.my = 0; this.fire = this.aim = false; this.touch = false; this.noLock = false; this.tapFire = false; this.on = {};
    const KEY = { Space: 'jump', ShiftLeft: 'dash', ShiftRight: 'dash', KeyR: 'reload', KeyQ: 'next', KeyE: 'next', Digit1: 'w0', Digit2: 'w1', Digit3: 'w2', Digit4: 'w3', Escape: 'pause', KeyP: 'pause', KeyM: 'mute' };
    addEventListener('keydown', (e) => { if (e.repeat) { if (/Enter/.test(e.code) || (app.state === 'play' && /Arrow|Space/.test(e.code))) e.preventDefault(); return; } if (app.state === 'cards') { const l = [...document.querySelectorAll('#picks button')], n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.code], i = l.indexOf(document.activeElement); if (n) { e.preventDefault(); l[(i + n + l.length) % l.length]?.focus(); } if (/^Digit[123]$/.test(e.code)) { l[+e.code[5] - 1]?.click(); return; } } this.k.add(e.code); if (app.state === 'play' && /Arrow|Space|Enter|Tab/.test(e.code)) e.preventDefault(); if (e.code === 'Enter' && app.state === 'play') this.fire = true; const a = KEY[e.code]; if (a) this.on[a]?.(e); });
    addEventListener('keyup', (e) => { this.k.delete(e.code); if (e.code === 'Enter') this.fire = false; });
    addEventListener('blur', () => { this.release(); });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockerror', () => { this.noLock = true; });
    document.addEventListener('pointerlockchange', () => { const on = document.pointerLockElement === el; if (!on) { this.fire = this.aim = false; if (this.wasLocked && app.state === 'play' && !this.touch) app.pause(); } this.wasLocked = on; });
    document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === el) { this.lx += e.movementX; this.ly += e.movementY; } else if (this.drag && this.noLock && app.state === 'play') { this.lx += e.movementX * 1.6; this.ly += e.movementY * 1.6; } });
    el.addEventListener('mousedown', (e) => { if (this.touch || app.state !== 'play') return; if (document.pointerLockElement !== el && !this.noLock) { this.lock(); return; } if (e.button === 0) this.fire = true; if (e.button === 2) this.aim = true; this.drag = true; });
    addEventListener('mouseup', (e) => { if (e.button === 0) this.fire = false; if (e.button === 2) this.aim = false; this.drag = false; });
    el.addEventListener('wheel', (e) => { if (app.state === 'play') { e.preventDefault(); this.on.next?.(e, e.deltaY > 0 ? 1 : -1); } }, { passive: false });
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.useTouch(); }, true);
    if (matchMedia('(pointer: coarse)').matches) this.useTouch();
  }
  lock() { if (this.touch || this.noLock) return; try { this.el.requestPointerLock()?.catch?.((e) => { if (e.name !== 'AbortError') this.noLock = true; }); } catch { this.noLock = true; } }
  unlock() { this.wasLocked = false; if (document.pointerLockElement) document.exitPointerLock(); this.release(); }
  release() { this.k.clear(); this.fire = this.aim = false; this.mx = this.my = 0; this.stick = null; const n = document.getElementById('knob'); if (n) n.style.transform = ''; document.querySelectorAll('#touch .down').forEach((b) => b.classList.remove('down')); }
  useTouch() {
    if (this.touch) return; this.touch = true; document.body.classList.add('touch'); const zone = document.getElementById('touch'), base = document.getElementById('stick'), knob = document.getElementById('knob'); const ptr = new Map();
    zone.addEventListener('pointerdown', (e) => {
      if (this.app.state !== 'play') return; e.preventDefault(); const b = e.target.closest('button'); try { zone.setPointerCapture(e.pointerId); } catch { /* already lifted */ }
      const p = { x: e.clientX, y: e.clientY, b: b?.dataset.b }; ptr.set(e.pointerId, p); b?.classList.add('down'); p.el = b;
      if (p.b === 'fire') this.fire = true; else if (p.b === 'aim') { this.aim = !this.aim; b.classList.toggle('on', this.aim); } else if (p.b) this.on[p.b]?.(e);
      else if (e.clientX < innerWidth * 0.45 && !this.stick) { this.stick = p; p.sx = e.clientX; p.sy = e.clientY; base.style.left = `${e.clientX}px`; base.style.top = `${e.clientY}px`; base.classList.add('on'); }
    });
    zone.addEventListener('pointermove', (e) => {
      const p = ptr.get(e.pointerId); if (!p) return;
      if (p === this.stick) { let x = (e.clientX - p.sx) / 46, y = (e.clientY - p.sy) / 46; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } this.mx = x; this.my = y; knob.style.transform = `translate(${x * 40}px,${y * 40}px)`; }
      else if (!p.b || p.b === 'fire') { const dx = e.clientX - p.x, dy = e.clientY - p.y, q = 1 + Math.min(1.1, Math.hypot(dx, dy) * 0.035); this.lx += dx * 2.1 * q; this.ly += dy * 1.7 * q; }
      p.x = e.clientX; p.y = e.clientY;
    });
    const up = (e) => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); p.el?.classList.remove('down'); if (p.b === 'fire') this.fire = false; if (p === this.stick) { this.stick = null; this.mx = this.my = 0; knob.style.transform = ''; base.classList.remove('on'); base.style.left = base.style.top = ''; } };
    zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up); zone.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  axes(dt) {
    const k = (c) => (this.k.has(c) ? 1 : 0); let x = k('KeyD') - k('KeyA') + this.mx, y = k('KeyW') - k('KeyS') - this.my;
    this.lx += (k('ArrowRight') - k('ArrowLeft')) * 900 * dt; this.ly += (k('ArrowDown') - k('ArrowUp')) * 520 * dt; let fire = this.fire, aim = this.aim;
    const g = navigator.getGamepads?.() || []; for (const p of g) { if (!p?.connected) continue; const z = (v) => (Math.abs(v) < 0.15 ? 0 : v); x += z(p.axes[0]); y -= z(p.axes[1]); this.lx += z(p.axes[2]) * Math.abs(p.axes[2]) * 1500 * dt; this.ly += z(p.axes[3]) * Math.abs(p.axes[3]) * 950 * dt; fire ||= p.buttons[7]?.pressed; aim ||= p.buttons[6]?.pressed; const pr = this.pp || []; [[0, 'jump'], [1, 'dash'], [2, 'reload'], [3, 'next'], [9, 'pause']].forEach(([i, a]) => { if (p.buttons[i]?.pressed && !pr[i]) this.on[a]?.(); }); this.pp = p.buttons.map((q) => q.pressed); break; }
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } const o = { x, y, lx: this.lx, ly: this.ly, fire, aim }; this.lx = this.ly = 0; return o;
  }
}
