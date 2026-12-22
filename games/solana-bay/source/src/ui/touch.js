import * as THREE from 'three';

// ----------------------------------------------------------------------------
// On-screen buttons for phones and tablets. They press the same virtual keys a
// keyboard would, so every rule of the game stays in one place. The set shown
// follows what the player is doing: on foot, armed, driving or taking photos.
// ----------------------------------------------------------------------------

const S = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  fire: S('<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"/>'),
  aim: S('<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>'),
  jump: S('<path d="M5 14l7-7 7 7M5 19.5l7-7 7 7"/>'),
  run: S('<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>'),
  swap: S('<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>'),
  reload: S('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4h-4"/>'),
  gas: S('<path d="M12 20V5M5.5 11.5L12 5l6.5 6.5"/>'),
  brake: S('<path d="M12 4v15M5.5 12.5L12 19l6.5-6.5"/>'),
  drift: S('<path d="M6 21c0-6 3-7 6-9s6-4 6-9M4 14l2.5 2M8.5 9.5L11 12"/>'),
  nitro: S('<path d="M13 2.5L5.5 13.5H11l-1 8 8-11.5h-5.5z"/>'),
  exit: S('<path d="M14 4h5v16h-5M4 12h10M10.5 8.5L14 12l-3.5 3.5"/>'),
  view: S('<path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.3" r="3.2"/>'),
  pause: S('<path d="M9 6v12M15 6v12"/>'),
  map: S('<path d="M9 5L3.5 7v12L9 17l6 2 5.5-2V5L15 7zM9 5v12M15 7v12"/>'),
};
// id: [icon, label, how it works, value]
//   hold = keeps a game key down · tap = one action · toggle = stays on until pressed again
const BUTTONS = {
  pause: ['pause', 'Pause menu', 'call', 'pause'],
  map: ['map', 'Map and missions', 'tap', 'map'],
  fire: ['fire', 'Fire', 'fire'],
  jump: ['jump', 'Jump', 'hold', 'jump'],
  run: ['run', 'Run', 'toggle', 'run'],
  swap: ['swap', 'Change weapon', 'tap', 'wheelNext'],
  reload: ['reload', 'Reload', 'tap', 'reload'],
  gas: ['gas', 'Accelerate', 'hold', 'forward'],
  brake: ['brake', 'Brake and reverse', 'hold', 'back'],
  drift: ['drift', 'Handbrake', 'hold', 'handbrake'],
  nitro: ['nitro', 'Nitro', 'hold', 'run'],
  exit: ['exit', 'Get out', 'tap', 'drive'],
  view: ['view', 'Change view', 'tap', 'carCamera'],
  shutter: ['view', 'Take photo', 'tap', 'jump'],
  leave: ['exit', 'Close camera', 'tap', 'photo'],
};

export class TouchControls {
  constructor({ app, doAction, pause }) {
    this.app = app;
    this.doAction = doAction;
    this.firing = false;
    this.toggled = new Set();
    this.held = new Map(); // button id -> key code
    document.body.classList.add('touch');
    // capturing the mouse makes no sense for fingers and breaks the stick
    app.renderer.domElement.requestPointerLock = () => undefined;
    if (document.pointerLockElement) document.exitPointerLock();
    const box = this.el = document.createElement('div');
    box.id = 'touch-ui';
    box.innerHTML = Object.entries(BUTTONS).map(([id, [ic, label]]) => `<button type="button" class="tb tb-${id}" data-b="${id}" aria-label="${label}">${ICON[ic]}</button>`).join('');
    document.body.appendChild(box);
    for (const b of box.querySelectorAll('button')) {
      const id = b.dataset.b, [, , how, val] = BUTTONS[id];
      const key = how === 'hold' || how === 'toggle' ? app.input.bindings[val][0] : null;
      let last = null;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { b.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
        b.classList.add('down');
        last = { id: e.pointerId, x: e.clientX, y: e.clientY };
        if (how === 'hold') { this.held.set(id, key); app.input.keys.add(key); if (val === 'jump') doAction('jump', null); }
        else if (how === 'fire') this.firing = true;
        else if (how === 'toggle') { const on = !this.toggled.has(key); if (on) this.toggled.add(key); else { this.toggled.delete(key); app.input.keys.delete(key); } b.classList.toggle('on', on); }
        else if (how === 'tap') doAction(val, null);
        else pause(true);
      });
      // dragging on the fire button also turns the view, so one thumb can track and shoot
      b.addEventListener('pointermove', (e) => {
        if (how !== 'fire' || e.pointerId !== last?.id) return;
        app.input.look.x += (e.clientX - last.x) * 1.3; app.input.look.y += (e.clientY - last.y) * 1.3;
        app.input.lookPointer ??= e.pointerId;
        last.x = e.clientX; last.y = e.clientY;
      });
      const up = (e) => {
        if (e.pointerId !== last?.id) return;
        last = null;
        b.classList.remove('down');
        if (how === 'hold') { this.held.delete(id); app.input.keys.delete(key); }
        if (how === 'fire') { this.release(); if (app.input.lookPointer === e.pointerId) app.input.lookPointer = null; }
      };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    // prompts and dialogue answer to a tap
    document.querySelector('#prompt').addEventListener('pointerdown', (e) => { e.preventDefault(); const a = document.querySelector('#prompt').dataset.action; if (a) doAction(a, null); });
    document.querySelector('#dialogue').addEventListener('pointerdown', (e) => { e.preventDefault(); doAction('interact', null); });
    document.querySelector('#minimap-wrap').addEventListener('pointerdown', (e) => { e.preventDefault(); doAction('map', null); });
  }

  release() {
    this.firing = false;
    this.app.input.keys.delete('Mouse0');
    this.app.input.keys.delete('Mouse2');
  }

  // every frame: keep held keys alive and help the thumb find its target
  update(dt) {
    const A = this.app, K = A.input.keys, W = A.combat;
    const foot = A.mode === 'explore', car = A.mode === 'play';
    const cls = this.el.classList;
    cls.toggle('foot', foot && !A.game.dialogue);
    cls.toggle('armed', foot && W.armed && !A.game.dialogue);
    cls.toggle('car', car);
    cls.toggle('photo', A.mode === 'photo');
    if (A.input.blocked || (!foot && !car)) { if (this.firing) this.release(); return; }
    for (const k of this.held.values()) K.add(k);
    if (foot) for (const k of this.toggled) K.add(k);
    // steering must not brake: in a car the stick only counts up/down past half way
    if (car && Math.abs(A.input.touchMove.y) < 0.5) A.input.touchMove.y = 0;
    if (this.firing && foot) {
      if (!W.armed) { this.release(); return; }
      K.add('Mouse2');
      if (W.aimBlend > 0.55) K.add('Mouse0');
      this.assist(dt);
    }
  }

  // while firing, ease the view toward the robot nearest to the crosshair
  assist(dt) {
    const A = this.app, cam = A.camera, hc = A.heroCam;
    const f = this._f ??= new THREE.Vector3(), d = this._d ??= new THREE.Vector3();
    cam.getWorldDirection(f);
    let best = null, bestA = 0.42;
    for (const e of A.combat.enemies) {
      if (e.dead) continue;
      d.set(e.pos.x, e.pos.y + 1.15, e.pos.z).sub(cam.position);
      if (d.length() > 60) continue;
      d.normalize();
      const a = Math.acos(THREE.MathUtils.clamp(d.dot(f), -1, 1));
      if (a < bestA) { bestA = a; best = d.clone(); }
    }
    if (!best) return;
    const wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x));
    const dy = wrap(Math.atan2(-best.x, -best.z) - Math.atan2(-f.x, -f.z));
    const dp = Math.asin(f.y) - Math.asin(best.y); // camera pitch grows as the view drops
    const k = 1 - Math.exp(-dt * 7);
    if (hc.firstPerson && hc.fpYaw != null) { hc.fpYaw += dy * k; hc.fpPitch += dp * k; } else { hc.yaw += dy * k; hc.pitch = THREE.MathUtils.clamp(hc.pitch + dp * k, -0.55, 1.2); }
    hc.idle = 0;
  }
}
