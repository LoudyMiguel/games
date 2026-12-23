/* ==========================================================================
   MENUS : menu principal, solo, multijoueur (salon), classes, options,
   chargement d'une partie, déploiement (choix de la classe) et menu pause.
   Les écrans sont des <section class="scr"> de #ui ; un seul est visible (UI.screen).
   Échap revient en arrière, les flèches déplacent le focus, Entrée valide.
   Le salon en ligne garde ses éléments et sa logique dans 09c-net.js (netRender).
   ========================================================================== */
const UI = { screen: 'main', stack: [], busy: false, flow: null, timer: 0, pm: 'home', lobbyBack: false };
/* Un changement de classe est appliqué tout de suite si le joueur vient d'apparaître (secondes) ; sinon à la réapparition */
const CLASS_GRACE = 5;
const DEPLOY_AUTO = 30; // en ligne, déploiement automatique au bout de ce délai (secondes)
const DIFF_HINT = [_t('Slow reactions and inaccurate shots, to find your feet.'), _t('A fair opponent that aims and reacts like an average player.'), _t('Sharp reactions and accurate shots. They jump, slide and flank like real players.')];
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const uiWait = (ms) => new Promise((r) => setTimeout(r, ms));
const cls = (i) => CLASSES[i] || CLASSES[0];

/* ---------- Écrans ---------- */
function uiOpen(name = 'main', stack = []) {
  UI.stack = stack.slice(); UI.busy = false; UI.flow = null; UI.timer = 0;
  $('matchload').classList.add('hidden'); $('ui').classList.remove('hidden');
  uiGo(name, false, true);
}
function uiHide() { $('ui').classList.add('hidden'); }
function uiGo(name, push = true, fresh = push) {
  // (une carte de survie déjà choisie, la galerie : on la garde ; sinon la ferme)
  if (name === 'survie') { if (!(MAP_DEFS[Settings.map] && MAP_DEFS[Settings.map].zombie)) Settings.map = 'ferme'; Settings.mode = 'zombie'; saveSettings(); name = 'solo'; }
  else if (name === 'play') { if (Settings.mode === 'zombie' || (MAP_DEFS[Settings.map] && MAP_DEFS[Settings.map].zombie)) { Settings.mode = 'tdm'; if (MAP_DEFS[Settings.map] && MAP_DEFS[Settings.map].zombie) Settings.map = MAPS[0].id; saveSettings(); } name = 'solo'; }
  if (UI.screen === 'arsenal' && name !== 'arsenal') arsLeave(); // modèles des classes construits d'avance, essais libérés
  if (push && UI.screen !== name) UI.stack.push(UI.screen);
  UI.screen = name; $('ui').dataset.screen = name; gpuLog('screen ' + name);
  for (const s of $$('.scr')) s.classList.toggle('on', s.id === 'scr-' + name);
  uiRefresh(name, fresh);
  const root = $('scr-' + name);
  // arrivée sur l'écran : un élément reçoit le focus pour le clavier et la manette ; pas au doigt, où il s'afficherait en surbrillance pour rien
  // (la première flèche ou le premier appui de manette le posent alors : padNav retrouve l'élément choisi ou le premier élément)
  if (TOUCH.on && !PAD.drive) { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); return; }
  if (LM.scr[name]) return; // liste de menu : elle pose elle-même le focus (la rangée où l'on était)
  const first = root.querySelector('.mbtn') || root.querySelector('[data-focus]') || root.querySelector('.deploy:not(:disabled)') || root.querySelector('button:not(.back):not(:disabled)');
  if (first) requestAnimationFrame(() => first.focus({ preventScroll: true }));
}
function uiBack() {
  if (UI.busy) return false;
  const L = LM.scr[UI.screen]; if (L && lmPop(L)) { sfxUi('back'); return true; } // un sous-menu d'abord
  if (UI.screen === 'deploy') { if (UI.flow && !UI.flow.online) { menuCancelFlow(); return true; } return false; }
  const prev = UI.stack.pop(); if (!prev) return false;
  uiGo(prev, false); sfxUi('back'); return true;
}
function uiRefresh(name, fresh) {
  if (name === 'main') menuMainRefresh();
  else if (name === 'solo') { if (fresh) lmReset(LM.scr.solo); else lmRender(LM.scr.solo, { focus: true, restore: true }); }
  else if (name === 'classes' || name === 'deploy') { if (name === 'classes') { CPV.view = -1; CPV.confirm = -1; classesHeader(); } PICKERS.forEach(renderPicker); if (name === 'deploy') renderDeploy(); }
  else if (name === 'options') syncOptions();
  else if (name === 'arsenal') renderArsenal();
  else if (name === 'skins') renderSkins(); // tenues (09u-tenues.js)
}
function menuMainRefresh() {
}

/* ---------- Composants ---------- */
/* Choix exclusif : items = [[valeur, libellé]] */
function seg(root, items, get, set) {
  root.innerHTML = '';
  for (const [v, label] of items) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.dataset.v = String(v); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(v === get()));
    b.addEventListener('click', () => { for (const x of root.children) x.setAttribute('aria-checked', String(x === b)); sfxUi('tab'); set(v); }); // set() peut reconstruire la rangée : on coche d'abord
    root.appendChild(b);
  }
}
/* Illustrations des cartes (choix de la carte, écran de chargement) : une vue du décor rendue par le jeu, publiée à
   côté de la page (dist/maps/, voir tools/dev/illustrations.js), visible avant tout chargement de la carte */
const MAP_ART = /*__MAP_ART__*/ {};
/* Illustration de la carte m dans l'image el (masquée si la carte n'en a pas) */
function setMapArt(el, m) {
  const src = m.ok && MAP_ART[m.id];
  el.classList.toggle('none', !src);
  if (src) { if (el.getAttribute('src') !== src) el.src = src; } else el.removeAttribute('src');
}

/* ---------- Sélecteur de classe (menu, déploiement, pause) ----------
   Quatre classes préconçues, puis cinq emplacements de classes personnalisées (06r-arsenal.js) : verrouillé (niveau du joueur
   insuffisant), libre (à créer) ou créé. Le menu Classes montre les neuf ; le déploiement et la pause, celles qu'on peut choisir. */
const PICKERS = [];
/* Emplacement (ni choisi, ni disponible) affiché en détail dans le menu : emplacement verrouillé ou libre ; confirm : suppression à confirmer */
const CPV = { view: -1, confirm: -1 };
const cname = (i) => esc(cls(i).name);
function mountClassPicker(root, mode) {
  root.className = 'cp'; root.innerHTML = '<div class="cp-list" role="listbox" aria-label="Classes"></div><div class="cp-detail" aria-live="polite"></div>';
  const P = { root, mode, list: root.firstChild, detail: root.lastChild };
  P.list.dataset.lm = '.cls'; // navigation en liste (09ea-liste.js, padListNav)
  P.list.addEventListener('click', (e) => { const b = e.target.closest('.cls'); if (b) { pickClass(+b.dataset.i); sfxUi('click'); } });
  if (mode === 'deploy') P.list.addEventListener('dblclick', (e) => { const b = e.target.closest('.cls'); if (b && classAvail(+b.dataset.i)) menuDeploy(); });
  P.detail.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const v = P.mode === 'menu' && CPV.view >= 0 ? CPV.view : Settings.loadout, act = b.dataset.act;
    if (act === 'edit') arsOpen(v);
    else if (act === 'create') { const i = classCreate(CLASSES[v].slot); if (i >= 0) { pickClass(i); arsOpen(i); } }
    else if (act === 'delete') { CPV.confirm = v; PICKERS.forEach(renderPicker); return; }
    else if (act === 'delete-yes') { classDelete(v); CPV.confirm = -1; CPV.view = -1; PICKERS.forEach(renderPicker); if (UI.screen === 'main') menuMainRefresh(); if (UI.screen === 'solo') renderSolo(); }
    else if (act === 'delete-no') { CPV.confirm = -1; PICKERS.forEach(renderPicker); return; }
    sfxUi('click');
  });
  PICKERS.push(P); renderPicker(P); return P;
}
function pickClass(i) {
  if (classAvail(i)) { Settings.loadout = i; saveSettings(); CPV.view = -1; } else CPV.view = i; // emplacement verrouillé ou libre : aperçu seul
  CPV.confirm = -1;
  PICKERS.forEach(renderPicker);
  if (UI.screen === 'main') menuMainRefresh();
  if (MATCH.state === 'paused') pmClassRefresh();
  if (UI.screen === 'solo') renderSolo();
  if (UI.screen === 'deploy') renderDeploy();
}
/* Sous-titre du menu Classes : niveau du joueur et prochain emplacement personnalisé */
function classesHeader() {
  const lvl = playerLevel(), next = CUSTOM_UNLOCK.find((v) => v > lvl), n = CUSTOM_UNLOCK.filter((v) => v <= lvl).length;
  $('clsSub').textContent = `${_tn(n, 'Level {1}: {0} custom class slot out of {2}', 'Level {1}: {0} custom class slots out of {2}', lvl, CUSTOM_MAX)}` + (next ? `${_t(', the next one at level {0}.', next)}` : _t(', all unlocked.'));
}
/* Aperçu en image d'une arme (vignette de 09o-vitrine.js, remplie dès qu'elle est prête) */
const thumbImg = (d) => `<img data-thumb="${d.key}"${VTHUMB.img[d.key] ? '' : ' data-pend'} alt="" src="${weaponThumbKey(d.key, d.id)}" decoding="async">`;
function renderPicker(P) {
  const sel = Settings.loadout, inMatch = MATCH.state === 'paused' || MATCH.state === 'playing', menu = P.mode === 'menu';
  const view = menu && CPV.view >= 0 ? CPV.view : sel, ids = menu ? CLASSES.map((c, i) => i) : classIds(), lvl = playerLevel();
  const act = document.activeElement, keep = act && act.dataset && act.dataset.i && P.list.contains(act) ? act.dataset.i : null;
  let html = '', group = '';
  const withGroups = menu || ids.some((i) => CLASSES[i].custom);
  for (const i of ids) {
    const c = CLASSES[i], g = c.custom ? _t('Custom') : _t('Preset');
    if (withGroups && g !== group) html += `<div class="cls-h">${g}</div>`;
    group = g;
    const sl = c.custom ? `aria-selected="${i === view}"` : `aria-selected="${i === view}"`;
    if (c.custom && !c.made) {
      const lock = lvl < CUSTOM_UNLOCK[c.slot];
      html += `<button type="button" class="cls ${lock ? 'lock' : 'free'}" role="option" data-i="${i}" ${sl}><span class="cn">${lock ? _t('Locked') : _t('+ Create a class')}</span><span class="cw">${lock ? _t('Level {0} required', CUSTOM_UNLOCK[c.slot]) : _t('Slot {0}', c.slot + 1)}</span></button>`;
      continue;
    }
    const W = classWeapons(i);
    // en partie : « En cours » sur la classe équipée, « Suivante » sur celle qui l'est à la prochaine réapparition ; au menu, « Choisie » sur la classe de départ
    const badge = inMatch && i === PL.classIdx ? _t('<span class="cb">Active</span>') : inMatch && i === sel ? `<span class="cb next">${_t('Next')}</span>` : menu && i === sel ? `<span class="cb next">${_t('Selected')}</span>` : '';
    html += `<button type="button" class="cls" role="option" data-i="${i}" ${sl}><span class="cn">${esc(c.name)}</span><span class="cw">${_t('{0} and {1}', W[0].name, W[1].name)}</span>${badge}</button>`;
  }
  P.list.innerHTML = html;
  if (keep) { const el = P.list.querySelector(`[data-i="${keep}"]`); if (el) el.focus({ preventScroll: true }); }
  P.detail.innerHTML = classDetailHtml(P, view);
}
function classDetailHtml(P, v) {
  const c = CLASSES[v], lvl = playerLevel();
  if (c.custom && !c.made) {
    const n = c.slot, need = CUSTOM_UNLOCK[n];
    if (lvl < need) {
      const prev = n ? CUSTOM_UNLOCK[n - 1] : 1, pct = clamp((lvl - 1) / (need - 1), 0, 1);
      return `<div class="cp-lock"><p class="wtype">${_t('Custom slot {0}', n + 1)}</p><b>${_t('Level {0} required', need)}</b><p class="cdesc">${_t('Level up by playing to unlock this slot. You will build your own class there (weapons, attachments, camos) and you will be able to rename it.')}</p><div class="bar"><i style="width:${(pct * 100).toFixed(0)}%"></i></div><p class="hint">${_t('Your level: {0}{1}', lvl, '')}</p></div>`;
    }
    return `<div class="cp-lock"><p class="wtype">${_t('Custom slot {0}', n + 1)}</p><b>${_t('Free slot')}</b><p class="cdesc">${_t('Build your class. Primary weapon, pistol, attachments placed on a 3D view of the weapon, camos. You will be able to rename it.')}</p>${P.mode === 'pause' ? '' : _t('<div class="cp-btns"><button type="button" class="btn cp-edit" data-act="create">Create this class</button></div>')}</div>`;
  }
  const [p, s] = classWeapons(v);
  // accessoires et camouflage d'une arme ; h : précédés du surtitre « Accessoires » (arme principale)
  const chips = (d, h) => `<div class="acs">${h ? `<span class="acs-h">${_t('Attachments')}</span>` : ''}${d.att.map((a) => `<span class="ac">${esc(attName(a, d))}</span>`).join('')}${d.camo ? `<span class="ac camo">${CAMOS[d.camo].name}</span>` : ''}${d.att.length || d.camo ? '' : `<span class="hint">${h ? _t('None') : _t('No attachment')}</span>`}</div>`;
  // actions, toujours à la même place (sous la description) : modifier et supprimer une classe personnalisée, sinon ce qui en tient lieu
  let foot = '';
  if (P.mode === 'pause') foot = _t('<p class="hint">Build your custom classes in the workshop, from the main menu (Classes) or at deployment.</p>');
  else if (c.custom) {
    foot = CPV.confirm === v
      ? `<div class="cp-btns"><span class="hint">${_t('Delete class {0}?', esc(c.name))}</span><button type="button" class="btn danger" data-act="delete-yes">${_t('Delete')}</button><button type="button" class="btn" data-act="delete-no">${_t('Keep')}</button></div>`
      : `<div class="cp-btns"><button type="button" class="btn cp-edit" data-act="edit">${_t('Edit class')}</button>${P.mode === 'menu' ? `<button type="button" class="btn danger" data-act="delete">${_t('Delete')}</button>` : ''}</div>`;
  } else foot = _t('<p class="hint">Preset class: it cannot be edited. Build your own in a custom slot (Classes).</p>');
  // deux blocs : l'arme (visuels, nom, description, actions toujours à cette place, accessoires) et ses chiffres (statistiques, équipement avec
  // le pistolet et ses accessoires) ; côte à côte quand le détail est large (menu Classes), l'un sous l'autre sinon
  return `<div class="cp-cols"><div class="cp-a">
    <div class="cp-img"><figure>${thumbImg(p)}<figcaption>${p.name}</figcaption></figure><figure class="sec">${thumbImg(s)}<figcaption>${s.name}</figcaption></figure></div>
    <p class="wtype">${p.type}</p>
    <h3 class="wname">${p.name}<span class="lvtag">${_t('level {0}', wLevel(p.id))}</span></h3>
    <p class="cdesc">${esc(c.desc)}</p>
    ${foot}
    ${chips(p, true)}
    </div><div class="cp-b">
    ${STAT_NAMES.map(([k, n]) => statBar(n, p.base.stats[k], p.stats[k])).join('')}
    <dl class="kit"><div><dt>${_t('Secondary')}</dt><dd>${s.name}<span class="lvtag">${_t('level {0}', wLevel(s.id))}</span>${chips(s)}</dd></div><div><dt>${_t('Equipment')}</dt><dd>${nadeCount(c.nade, c.nades)}</dd></div><div><dt>${_t('Magazine')}</dt><dd>${_t('{0} rounds', p.mag)}</dd></div><div><dt>${_t('Streaks')}</dt><dd>${classKs(v).map((id) => `${esc(KSDEF[id].short)} <span class="lvtag">${KSDEF[id].n}</span>`).join(' ')}</dd></div></dl>
    </div></div>`;
}

/* Secondes restantes pendant lesquelles un changement de classe est appliqué immédiatement */
function classGraceLeft() {
  const e = PL.ent; if (!e.alive || (MATCH.state !== 'paused' && MATCH.state !== 'playing')) return 0;
  if (cdOn()) return CLASS_GRACE + (CD.wait ? cdLen() : MATCH.cd); // décompte du départ : le délai part du départ (09y-decompte.js)
  return Math.max(0, CLASS_GRACE - (MATCH.time - (e.spawnAt || 0)));
}
/* Pause : état du choix de classe (message et bouton) */
function pmClassRefresh() {
  const sel = Settings.loadout, act = PL.classIdx, left = classGraceLeft(), ok = $('pmClassOk'), n = cls(sel).name;
  let msg;
  ok.textContent = _t('Equip now');
  if (sel === act) { msg = `${_t('Current class: {0}.', n)}`; ok.disabled = true; }
  else if (left > 0) { msg = `${_t('You just spawned. Class {0} can be equipped right away{1}.', n, MATCH.online ? ' ' + _t('({0} s left)', left.toFixed(1)) : '')}`; ok.disabled = false; }
  else { msg = `${_t('Class {0} will be equipped at your next respawn.', n)}`; ok.disabled = true; }
  ok.classList.toggle('hidden', ok.disabled);
  $('pmClassMsg').textContent = msg;
  $('pmClassHint').textContent = sel === act ? cls(act).name : _t('{0}, then {1}', cls(act).name, n);
}
function commitClass() {
  if (classGraceLeft() <= 0 || Settings.loadout === PL.classIdx) return;
  giveLoadout(); pmClassRefresh(); PICKERS.forEach(renderPicker);
  hudMsg(`${_t('Class {0} equipped', cls(PL.classIdx).name)}`, 'xp', 2.5);
}

/* Textes que le CSS affiche (shell.html : content: var(--t-...)) : la langue vient d'ici */
for (const [k, v] of [['sel', _t('Selected')], ['soon', _t('Soon')], ['slow', _t('slow motion')]]) document.documentElement.style.setProperty('--t-' + k, JSON.stringify(v));

/* ---------- Options ---------- */
const OPTS = [];
function toggleFullscreen() {
  const r = document.documentElement;
  if (!document.fullscreenElement && r.requestFullscreen) r.requestFullscreen().catch(() => {}); else if (document.exitFullscreen) document.exitFullscreen();
}
/* Changement de langue : la page se recharge (les textes se choisissent au chargement, voir src/00-i18n.js) ; hors partie seulement */
function langApply() {
  location.reload();
}
/* Mode graphique économique : lu au chargement, la page se recharge (comme la langue) ; hors partie seulement */
function gfxApply() {
  Settings.gfxSafeAuto = Settings.gfxSafe ? 'manual' : ''; saveSettings(); // choix du joueur : il reste d'un build à l'autre
  location.reload();
}
/* Qualité Minimale choisie ou quittée : ses ombres cuites et l'absence de pré-passe ne se changent qu'au lancement (ULTRA, 01-core.js). Depuis les menus,
   on propose de relancer ; en partie, le reste du profil s'applique tout de suite et les ombres suivront au prochain lancement. */
function qualityBootCheck() {
  if (ultraAtBoot(gfxSet('quality')) === ULTRA || MATCH.state !== 'menu') return;
  if (confirm(_t('Shadows change the next time the game starts. Restart now?'))) location.reload();
}
/* Verrou d'une rangée d'image (septième élément d'une rangée select ou check) : sous l'économie d'énergie, la valeur imposée (gfxSet), sinon null */
const ecoLock = (k) => () => (Settings.eco ? gfxSet(k) : null);
const OPT_TABS = [
  [_t('Game'), [
    ['head', _t('Touch screen')], // titre de groupe (mountOptions) : affiché seulement si l'une de ses rangées l'est
    ['select', 'touch', _t('Touch controls'), [['auto', _t('Automatic')], ['on', _t('On')], ['off', _t('Off')]], () => touchDetect()],
    ['select', 'tcRun', _t('Running by touch'), [['button', _t('Run button')], ['stick', _t('Joystick pushed past the circle')]], null, 'touch'],
    ['select', 'tcStick', _t('Joystick'), [['float', _t('Appears under the finger')], ['fixed', _t('Fixed on screen')]], null, 'touch'],
    ['check', 'tcAuto', _t('Auto-fire (when the crosshair is on an enemy, the aim button replaces the fire button)'), null, null, 'touch'],
    ['check', 'tcDblAds', _t('Double-tap aiming (no Aim button)'), null, null, 'touch'],
    ['check', 'tcQuick', _t('Fire on release (sniper rifles, press to aim and release to fire)'), null, null, 'touch'],
    ['check', 'tcVib', _t('Vibration (hit, takedown, damage taken)'), null, null, 'touch'],
    ['select', 'tcAlpha', _t('Button opacity'), [['1', '100 %'], ['0.75', '75 %'], ['0.5', '50 %']], () => touchAlpha(), 'touch'],
    ['button', _t('Touch controls layout'), () => touchEditOpen(), null, null, 'touch'],
    ['head', _t('Trackpad')], // la détection est dans 09qe-pavetactile.js ; les rangées « trackpad » n'apparaissent qu'avec le mode (body.trackpad)
    ['select', 'tpMode', _t('Trackpad controls (auto fire, double click to aim)'), [['auto', _t('Automatic')], ['on', _t('On')], ['off', _t('Off')]], () => trackpadSync(), 'desk'],
    ['check', 'tpAuto', _t('Auto fire (when the crosshair is on an enemy, clicking no longer fires)'), null, null, 'trackpad'],
    ['check', 'tpDblAds', _t('Aim with a double click or a two finger tap (another one lowers the weapon)'), null, null, 'trackpad'],
    ['range', 'tpSens', _t('Trackpad sensitivity'), 0.2, 3, 0.05, (v) => v.toFixed(2), null, 'trackpad'], // indépendante de la souris (Settings.sens) : voir 08-player.js
    ['head', _t('Aiming')],
    ['range', 'sens', _t('Sensitivity'), 0.2, 3, 0.05, (v) => v.toFixed(2)],
    ['range', 'adsMul', _t('Zoomed aim (speed relative to hip)'), 0.2, 1.5, 0.05, (v) => Math.round(v * 100) + PCT],
    ['range', 'fov', _t('Field of view'), 50, 80, 1, (v) => Math.round(v) + '°', () => { if (MATCH.state === 'menu') { camera.fov = Settings.fov; camera.updateProjectionMatrix(); } }],
    ['check', 'invertY', _t('Invert vertical axis')],
    ['check', 'adsToggle', _t('Toggle aim with the mouse (one right click aims, another lowers the weapon)'), () => trackpadSync(), null, 'desk'],
    ['select', 'aimAssist', _t('Aim assist (touch, controller, trackpad)'), [['normal', _t('Normal')], ['off', _t('Off')]], null, 'assist'],
    ['head', _t('Controller')],
    ['range', 'padSens', _t('Controller sensitivity'), 0.3, 2.5, 0.05, (v) => v.toFixed(2)],
    ['range', 'padAdsMul', _t('Zoomed aim (controller, speed relative to hip)'), 0.2, 1.5, 0.05, (v) => Math.round(v * 100) + PCT],
    ['range', 'padDead', _t('Stick dead zone'), 0.05, 0.4, 0.01, (v) => Math.round(v * 100) + PCT],
    ['select', 'padCurve', _t('Aim response (controller)'), [['reactive', _t('Responsive')], ['classic', _t('Progressive')], ['linear', _t('Linear')]]],
    ['select', 'padAccel', _t('Aim acceleration (controller, stick pushed all the way)'), [['off', _t('None')], ['normal', _t('Normal')], ['strong', _t('Strong')]]],
    ['select', 'padLay', _t('Controller layout'), [['default', _t('Default')], ['southpaw', _t('Southpaw (sticks swapped)')], ['bumper', _t('Bumper jumper (jump on LB)')]]],
    ['select', 'padRun', _t('Sprinting with a controller'), [['click', _t('Press the left stick (L3)')], ['auto', _t('Stick pushed all the way')]]],
    ['check', 'padVib', _t('Controller vibration')],
    ['head', _t('Interface')],
    ['check', 'allyMarks', _t('Ally markers (above their heads)')],
    ['check', 'nadeArc', _t('Grenade trajectory (while holding a grenade)')],
    ['select', 'hudScale', _t('In-game interface size'), [['0.85', '85' + PCT], ['1', '100' + PCT], ['1.15', '115' + PCT], ['1.3', '130' + PCT]], null, 'desk'], // --hud-k (updateHud) ; au doigt, le HUD suit la hauteur de l'écran
    ['check', 'fsGame', _t('Fullscreen in match (when a match starts, Esc resumes without a click)')],
  ]],
  [_t('Audio'), [
    ['range', 'volume', _t('Master volume'), 0, 1, 0.05, (v) => Math.round(v * 100) + PCT, () => setVolume(Settings.volume)],
    ['range', 'music', _t('Menu music'), 0, 1, 0.05, (v) => Math.round(v * 100) + PCT],
    ['check', 'voice', _t('Voice announcements (streaks, objectives)')],
  ]],
  [_t('Video'), [
    ['head', _t('Image')],
    // économie d'énergie : réglage maître, les rangées d'image dessous sont grisées et montrent ce que le jeu impose (ECO_GFX, CAP, 01-core.js)
    ['check', 'eco', _t('Power saving (30 frames per second, the game sets the picture for your device so the battery lasts longer)'), () => ecoApply()],
    ['select', 'quality', _t('Quality'), [['auto', _t('Automatic')], ['high', _t('High')], ['medium', _t('Medium')], ['low', _t('Low')], ['ultra', _t('Minimum')]], () => { qualityReset(); qualityBootCheck(); }, null, ecoLock('quality')],
    ['check', 'ao', _t('Ambient occlusion'), () => applyQuality(), null, null, ecoLock('ao')],
    ['check', 'rays', _t('Sun rays'), () => applyQuality(), null, null, ecoLock('rays')],
    ['check', 'grass', _t('3D grass on lawns'), null, null, null, ecoLock('grass')],
    ['check', 'dynres', _t('Dynamic resolution'), () => { if (!Settings.dynres) RQ.scale = 1; applyResolution(); }, null, null, ecoLock('dynres')],
    ['select', 'fpsMax', _t('Frame rate limit'), [['0', _t('No limit')], ['120', '120'], ['90', '90'], ['60', '60'], ['30', '30'], ['half', _t('Half refresh rate')]], null, null, () => (Settings.eco ? '30' : null)], // limite de cadence (CAP)
    ['head', _t('Display and troubleshooting')],
    ['check', 'perf', _t('Show performance'), () => { $('perf').classList.toggle('hidden', !Settings.perf); if (!Settings.perf) pfrStop(); else if (!PFR.on && ['playing', 'paused', 'finish', 'killcam'].includes(MATCH.state)) pfrStart(); }],
    ['button', _t('Performance report'), () => pfrShow()], // chaque image de la dernière partie jouée avec les performances affichées (09zo-perfs.js)
    ['check', 'gfxSafe', _t('Economy graphics mode (if the game gets interrupted or shows black, reloads the game)'), () => gfxApply(), null, 'menu'],
    ['button', _t('Graphics report'), () => gpuReport(), null, null, 'menu'],
    ['button', _t('Fullscreen'), toggleFullscreen],
  ]],
  [_t('Controls'), null],
];
const KEYS_HELP = [ // ce qui ne se change pas : les touches des actions sont dans l'éditeur (08a-binds.js)
  [_t('Mouse'), _t('Aim, left click to fire, right click to aim down sights')], [_t('Wheel'), _t('Switch weapon')], [_t('Esc'), _t('Pause menu: class, options, quit')],
];
const TRACKPAD_HELP = [ // pavé tactile (09qe-pavetactile.js) : la souris, sans molette ni clic qui tire
  [_t('Trackpad'), _t('Slide to look, double click or two finger tap to aim down sights. Fire starts on its own when the crosshair is on an enemy')], [_t('Esc'), _t('Pause menu: class, options, quit')],
];
const TOUCH_HELP = [
  [_t('Joystick (left)'), _t('Move. Pushed past the circle, it sprints (adjustable with the Run button)')], [_t('Drag (right)'), _t('Look around')],
  [_t('Fire buttons'), _t('Shoot. The finger can slide to look around')], [_t('Aim'), _t('One tap shoulders the weapon, another lowers it. A long press aims while your finger stays down')],
  [_t('Jump, crouch'), _t('Crouching while sprinting makes a slide')], [_t('Reload, switch weapon'), _t('Buttons on the right of the screen')],
  [_t('Grenade'), _t('Press to pull the pin, release to throw')], [_t('Knife'), _t('Tap to stab. Hold to take the knife out and run faster. Switching weapons puts it away')], [_t('Pick up'), _t('The pickup button appears near a weapon on the ground')],
  [_t('Streaks'), _t('Yellow buttons on the left, when they are ready')], [_t('Pause, scores, chat'), _t('Buttons at the top right')], [_t('Layout'), _t('Options, Game: move, resize or remove each button')],
];
/* Aide de la manette (Options, Commandes) : les noms de boutons deviennent les glyphes des invites (09x-invites.js) */
const PAD_HELP_BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, Menu: 9 };
function padHelpKey(k) {
  if (k === _t('Back')) return padGlyph(8);
  if (k === _t('D-pad')) return padGlyph(12);
  const parts = k.split(' / ');
  return parts.every((p) => p in PAD_HELP_BTN) ? parts.map((p) => padGlyph(PAD_HELP_BTN[p])).join(' ') : k;
}
/* Options : onglets (Jeu, Audio, Vidéo, Commandes), une rangée par réglage (choix segmentés, curseurs, interrupteurs). À la manette et au
   clavier, la rangée est l'unité : haut et bas passent d'une rangée à l'autre (trait jaune), gauche et droite règlent, A bascule ou passe au
   choix suivant, LB et RB changent d'onglet. La souris et le doigt touchent directement les choix. */
/* Rangée maniée en entier : adj(d) la règle d'un cran (gauche, droite), act() répond à A, Entrée ou un clic sur la rangée elle-même ; les
   commandes qu'elle contient ne prennent plus le focus (la souris et le doigt les touchent toujours) */
function optNav(row, adj, act) {
  row.tabIndex = 0; row.classList.add('onav');
  if (adj) { row._adj = adj; row._adjK = true; }
  for (const c of row.querySelectorAll('button, input')) c.tabIndex = -1;
  if (act) row.addEventListener('click', (e) => { if (e.target === row || (e.target.parentNode === row && e.target.tagName === 'SPAN')) act(); });
  row.addEventListener('keydown', (e) => { if (e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); } });
}
function mountOptions(root) {
  root.innerHTML = '<div class="tabs" role="tablist"></div><div class="orows"></div>';
  const tabs = root.firstChild, body = root.lastChild, O = { root, syncs: [] };
  body.dataset.lm = '.onav';
  // une seule surbrillance : la souris pose le focus sur la rangée survolée (pas pendant la navigation à la manette ou au clavier)
  body.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || document.body.classList.contains('padnav') || document.body.classList.contains('kbnav')) return;
    const row = e.target.closest && e.target.closest('.onav'), a = document.activeElement;
    if (!row || row.contains(a) || (a && a.tagName === 'INPUT' && a.type === 'text')) return;
    row.focus({ preventScroll: true });
  });
  let cur = 0;
  const show = (t) => {
    cur = t; O.syncs = []; body.innerHTML = '';
    [...tabs.children].forEach((b, i) => b.setAttribute('aria-selected', String(i === t)));
    const rows = OPT_TABS[t][1];
    if (!rows) {
      if (!TOUCH.on) { const hb = document.createElement('h4'); hb.className = 'keys-h'; hb.textContent = _t('Keyboard keys'); body.appendChild(hb); bindEditor(body); } // touches du clavier modifiables (08a-binds.js)
      const hk = document.createElement('h4'); hk.className = 'keys-h'; hk.textContent = TOUCH.on ? _t('Touch screen') : _t('Mouse and fixed keys'); body.appendChild(hk);
      const dl = document.createElement('dl'); dl.className = 'keys'; dl.innerHTML = (TOUCH.on ? TOUCH_HELP : trackpadOn() ? TRACKPAD_HELP : KEYS_HELP).map(([k, d]) => `<dt>${k}</dt><dd>${d}</dd>`).join(''); body.appendChild(dl);
      if (!PAD.seen && !PAD.drive) return; // la manette n'apparaît qu'une fois qu'une manette s'est manifestée (09qc-manette.js)
      const h = document.createElement('h4'); h.className = 'keys-h'; h.textContent = _t('Controller (Xbox, PlayStation, 8BitDo...)'); body.appendChild(h);
      const dp = document.createElement('dl'); dp.className = 'keys'; dp.innerHTML = PAD_HELP.map(([k, d]) => `<dt>${padHelpKey(k)}</dt><dd>${d}</dd>`).join(''); body.appendChild(dp); return;
    }
    let head = null; // titre du groupe en attente : posé avant la première rangée affichée du groupe
    for (const r of rows) {
      if (r[0] === 'head') { head = r[1]; continue; }
      const cls = r[0] === 'range' ? r[8] : r[5]; // la classe de visibilité : après la rampe et son rappel pour une réglette, en sixième pour le reste
      if (cls === 'menu' && root.id !== 'optMenu') continue; // réglage hors partie : absent du menu pause
      if (PAD_KEYS.has(r[1]) && !PAD.seen) continue; // réglages de la manette : une fois qu'une manette s'est manifestée
      if (cls === 'touch' && !TOUCH.on) continue; // réglage des commandes tactiles : seulement avec les commandes tactiles
      if (cls === 'desk' && TOUCH.on) continue; // réglage du HUD de l'ordinateur et de la manette : inutile au doigt
      if (head) { const h = document.createElement('h4'); h.className = 'og'; h.textContent = head; body.appendChild(h); head = null; }
      const kind = r[0], row = document.createElement(kind === 'button' || kind === 'select' ? 'div' : 'label'); row.className = 'orow';
      if (cls === 'trackpad' || (cls === 'assist' && !TOUCH.on && !PAD.seen)) row.dataset.tp = '1'; // au pavé tactile seulement (shell.html) ; l'assistance à la visée : au doigt, à la manette ou au pavé, jamais à la souris
      if (kind === 'button') {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = r[1]; b.addEventListener('click', r[2]);
        row.append(document.createElement('span'), b); body.appendChild(row); optNav(row, null, () => b.click()); continue;
      }
      const [, key, label] = r, name = document.createElement('span'), part = /^(.*?) \((.*)\)$/.exec(label); // « Libellé (précision) » : la précision en petit dessous
      name.textContent = part ? part[1] : label; if (part) name.appendChild(Object.assign(document.createElement('small'), { className: 'oh', textContent: part[2] })); row.appendChild(name);
      if (kind === 'range') {
        const [, , , min, max, step, fmt, cb] = r;
        const inp = document.createElement('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step;
        const out = document.createElement('output');
        const fill = () => inp.style.setProperty('--p', ((Settings[key] - min) / (max - min)) * 100 + '%'); // part remplie de la piste (shell.html, .orow input[type=range])
        const sync = () => { inp.value = Settings[key]; out.textContent = fmt(Settings[key]); fill(); };
        inp.addEventListener('input', () => { Settings[key] = parseFloat(inp.value); out.textContent = fmt(Settings[key]); fill(); saveSettings(); if (cb) cb(); syncOptions(); sfxUi('tick'); });
        row.append(inp, out); O.syncs.push(sync); sync();
        const dec = Math.max(0, (String(step).split('.')[1] || '').length);
        optNav(row, (d) => { // un cran (quatre en tenant la direction)
          const v = clamp(parseFloat((parseFloat(inp.value) + d * step * (lmStep.fast ? 4 : 1)).toFixed(dec)), min, max);
          if (v !== parseFloat(inp.value)) { inp.value = String(v); inp.dispatchEvent(new Event('input', { bubbles: true })); }
          return true;
        });
      } else if (kind === 'check') {
        const cb = r[3];
        const inp = document.createElement('input'); inp.type = 'checkbox'; inp.setAttribute('role', 'switch'); // dessiné en interrupteur (shell.html)
        const lock = r[6] || (() => null); // verrou : comme pour un choix segmenté, plus bas
        const sync = () => { const f = lock(); inp.checked = f === null ? !!Settings[key] : !!f; inp.disabled = f !== null; row.setAttribute('aria-disabled', String(f !== null)); };
        inp.addEventListener('change', () => { Settings[key] = inp.checked; saveSettings(); if (cb) cb(); syncOptions(); sfxUi('click'); });
        row.appendChild(inp); O.syncs.push(sync); sync();
        optNav(row, (d) => { if (lock() !== null) return true; const on = d > 0; if (inp.checked !== on) { inp.checked = on; inp.dispatchEvent(new Event('change', { bubbles: true })); } return true; }); // A : le clic sur l'étiquette bascule
      } else if (kind === 'select') { // choix segmenté, comme les paramètres de la partie
        // r[6] : verrou, rend la valeur imposée par un autre réglage (null : libre) ; la rangée la montre, grisée, sans rien changer au choix gardé
        const cb = r[4], lock = r[6] || (() => null), box = document.createElement('div'); box.className = 'seg'; box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label);
        seg(box, r[3], () => String(Settings[key]), (v) => { Settings[key] = v; saveSettings(); if (cb) cb(); syncOptions(); }); // le son du geste est celui du choix segmenté (sfxUi('tab'))
        const sync = () => {
          const f = lock(), v = f === null ? String(Settings[key]) : f;
          for (const b of box.children) { b.setAttribute('aria-checked', String(b.dataset.v === v)); b.disabled = f !== null; }
          row.setAttribute('aria-disabled', String(f !== null));
        };
        row.appendChild(box); O.syncs.push(sync); sync();
        const at = () => [...box.children].findIndex((b) => b.getAttribute('aria-checked') === 'true');
        optNav(row, (d) => { if (lock() !== null) return true; const n = box.children.length, i = at(), j = clamp(i + d, 0, n - 1); if (j !== i && box.children[j]) box.children[j].click(); return true; },
          () => { if (lock() !== null) return; const n = box.children.length; box.children[(at() + 1) % n].click(); });
      }
      body.appendChild(row);
    }
  };
  OPT_TABS.forEach(([name], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = name;
    b.addEventListener('click', () => { show(i); sfxUi('tab'); }); tabs.appendChild(b);
  });
  O.rebuild = () => show(cur);
  show(0); OPTS.push(O); return O;
}
/* Met à jour les autres instances (menu et pause) après un changement */
function syncOptions() { for (const O of OPTS) for (const f of O.syncs) f(); }
function syncSettings() { syncOptions(); }

/* ---------- Solo ---------- */
/* Paramètres d'une partie, communs au Solo et au salon (sous-menu « Paramètres de partie ») : mode et son explication, joueurs, bots et leur
   niveau, limite, durée, et en ligne la visibilité du salon. Tous les choix sont visibles ; gauche et droite passent au voisin, un clic choisit.
   o = { map, mode, diff, bots (en ligne : 0 ou 1), limit, time, online, edit, pubOk, pub, set(clé, valeur) } ; edit faux : lecture seule (invité d'un salon). */
function matchRows(o) {
  const MD = MODES[o.mode] || MODES.tdm, ffa = o.mode === 'ffa', diffs = DIFF.map((d, i) => [i, d.name]), set = (k) => (v) => o.set(k, v), dis = !o.edit;
  const teams = !o.online ? MD.teams : ffa ? (o.bots ? _t('Up to 8 players, filled with bots') : _t('Free for all, human players only'))
    : o.bots ? _t('6 vs 6, filled with bots') : _t('Two teams, human players only');
  const rows = [];
  if (dis) rows.push({ k: 'note', text: o.note || _t('Set by the host') });
  rows.push(
    { k: 'seg', full: true, wide: true, key: 'mode', label: _t('Mode'), items: MODE_IDS.filter((id) => modeMapOk(id, o.map)).map((id) => [id, MODES[id].btn]), get: () => o.mode, set: set('mode'), disabled: dis },
    { k: 'note', cls: 'hint', text: MD.hint },
    { k: 'info', label: _t('Players'), value: teams },
    { k: 'seg', full: true, wide: o.online, key: 'bots', label: o.mode === 'zombie' ? _t('Difficulty') : o.online ? _t('Bots') : _t('Bot difficulty'), items: o.online ? [['off', _t('None')], ...diffs] : diffs, get: () => (o.online && !o.bots ? 'off' : o.diff), set: set('bots'), disabled: dis });
  if (!o.online || o.bots) rows.push({ k: 'note', cls: 'hint', text: DIFF_HINT[o.diff] });
  rows.push(
    { k: 'seg', full: true, key: 'limit', label: MD.lim, items: MD.limits.map((v) => [v, v ? String(v) : _t('Endless')]), get: () => o.limit, set: set('limit'), disabled: dis });
  if (o.mode === 'zombie') { // survie (09ia-survie.js) : pas de durée ; en solo, des compagnons ; le filtre noir et blanc
    if (!o.online) rows.push({ k: 'seg', full: true, key: 'mates', label: _t('Companions'), items: [0, 1, 2, 3].map((v) => [v, String(v)]), get: () => Settings.survMates, set: set('mates'), disabled: dis });
    rows.push({ k: 'seg', full: true, key: 'noir', label: _t('Image'), items: [[0, _t('Colour')], [1, _t('Black and white')]], get: () => (Settings.survNoir ? 1 : 0), set: (v) => { Settings.survNoir = !!v; saveSettings(); } });
  } else rows.push({ k: 'seg', full: true, key: 'time', label: _t('Maximum duration'), items: [5, 10, 15].map((v) => [v, v + ' min']), get: () => o.time, set: set('time'), disabled: dis });
  if (o.pubOk) rows.push({ k: 'seg', full: true, key: 'pub', label: _t('Lobby'), items: [[0, _t('Private')], [1, _t('Public')]], get: () => (o.pub ? 1 : 0), set: set('pub'), disabled: dis }); // en ligne, avec le serveur de jeu : privé ou listé
  return rows;
}
/* Taille d'une carte : combat rapproché, moyenne à trois couloirs, grande et ouverte (README, « Règles de conception d'une carte ») */
const mapSize = (m) => (m.ok && MAP_DEFS[m.id] ? { close: _t('Small'), mid: _t('Medium'), open: _t('Large') }[MAP_DEFS[m.id].type] || '' : '');
/* Cartes à choisir (sous-menu Carte) : vignettes illustrées, la légende et la taille ; pick nul : affichage seul (invité d'un salon) */
function mapCards(selId, pick) {
  return MAPS.map((m) => ({
    k: 'card', key: m.id, label: m.name, tag: [m.tag, mapSize(m)].filter(Boolean).join(' · '), art: (m.ok && MAP_ART[m.id]) || '', on: m.id === selId, lock: !m.ok,
    badge: !m.ok ? _t('Soon') : m.id === selId ? _t('Selected') : '', disabled: !m.ok || !pick, pick: () => pick(m.id),
  }));
}
/* L'encart de la carte, sous le menu (comme les anciens Call of Duty) : son illustration, son nom, le mode, la limite et la durée de la partie.
   o : les paramètres de la partie (matchRows) */
function mapPreview(m, o) {
  const MD = MODES[o.mode] || MODES.tdm, art = m.ok && MAP_ART[m.id], mode = o.mode === 'ffa' ? MD.btn : MD.name;
  return (art ? `<img class="mapart" alt="" decoding="async" src="${art}">` : '<span class="mapart none"></span>')
    + `<div class="pv-t"><b>${esc(m.name)}</b><span class="pv-m">${esc(mode)}</span><span class="pv-i">${esc(o.limit + ' ' + MD.unit + ' · ' + o.time + ' min')}</span></div>`;
}
/* Le joueur, en tête de son équipe : son nom (celui du compte) et son niveau */
function lobbyMe(tags) {
  const n = '';
  return { k: 'player', key: 'me', label: n || _t('You'), lv: playerLevel(), tags: n ? [_t('you'), ...tags] : tags, me: true };
}
/* Scène du Solo : les deux équipes, vous et les bots, avec les noms qu'ils porteront (BOT_NAMES) ; chacun pour soi, les sept bots en jeu (modeRoster) */
function soloStage() {
  const ffa = Settings.mode === 'ffa', MD = MODES[Settings.mode] || MODES.tdm;
  const me = lobbyMe([]), bot = (n, i) => ({ k: 'player', key: 'b' + i, label: n, bot: true }); // (leur niveau est dans le résumé des paramètres)
  if (Settings.mode === 'zombie') return { head: `<b>${esc(_t('Survivors'))}</b><span>${esc(MD.teams)}</span>`, cols: [{ cls: 'ally', head: esc(_t('Survivors')), rows: [me, ...BOT_NAMES[0].slice(0, clamp(Settings.survMates | 0, 0, 3)).map(bot)] }] };
  if (ffa) {
    const all = [...BOT_NAMES[0], ...BOT_NAMES[1]], idx = all.map((n, i) => i), cut = all.length - FFA_BOTS;
    const off = new Set(idx.filter((i) => i % 3 === 1).concat(idx.slice().reverse()).filter((e, i, a) => a.indexOf(e) === i).slice(0, cut));
    return { head: `<b>${esc(_t('Players'))}</b><span>${esc(MD.teams)}</span>`, cols: [{ head: esc(_t('Free for all')), rows: [me, ...all.filter((n, i) => !off.has(i)).map(bot)] }] };
  }
  return { head: `<b>${esc(_t('Players'))}</b><span>${esc(MD.teams)}</span>`, cols: [
    { cls: 'ally', head: esc(TEAM_NAMES[0]), rows: [me, ...BOT_NAMES[0].map(bot)] },
    { cls: 'enemy', head: esc(TEAM_NAMES[1]), rows: BOT_NAMES[1].map((n, i) => bot(n, 10 + i)) },
  ] };
}
function soloSet(k, v) {
  if (k === 'mode') Settings.mode = v; else if (k === 'bots') Settings.difficulty = v; else if (k === 'limit') Settings[MODES[Settings.mode].key] = v; else if (k === 'mates') Settings.survMates = v; else Settings.minutes = v;
  saveSettings();
}
function soloCfg() { const MD = MODES[Settings.mode] || MODES.tdm; return { map: Settings.map, mode: Settings.mode, diff: Settings.difficulty, limit: Settings[MD.key], time: Settings.minutes, online: false, edit: true, set: soloSet }; }
const SOLO_PAGES = {
  solo: () => {
    const m = mapById(Settings.map);
    if (!MODES[Settings.mode] || !modeMapOk(Settings.mode, m.id)) Settings.mode = MAP_DEFS[m.id] && MAP_DEFS[m.id].zombie ? 'zombie' : 'tdm';
    const MD = MODES[Settings.mode];
    const rows = [ // la carte et les paramètres sont dans l'encart, sous le menu
      { k: 'link', key: 'map', label: _t('Map'), page: 'map' },
      { k: 'link', key: 'setup', label: _t('Match settings'), page: 'setup' },
      { k: 'link', key: 'class', label: _t('Edit class'), open: () => uiGo('classes') },
    ];
    return { title: Settings.mode === 'zombie' ? _t('Survival') : _t('Battle'), sub: MD.sub, rows, stage: soloStage, preview: mapPreview(m, soloCfg()) };
  },
  map: () => ({ head: _t('Map'), grid: true, rows: mapCards(Settings.map, (id) => { Settings.map = id; saveSettings(); sfxUi('click'); lmPop(LM.scr.solo); }) }),
  setup: () => ({ head: _t('Match settings'), rows: matchRows(soloCfg()) }),
};
function renderSolo() { lmRender(LM.scr.solo); }

/* ---------- Lancement d'une partie : chargement, choix de la classe, déploiement ---------- */
/* F = { online, map, deploy } : deploy() démarre réellement la partie une fois la classe choisie */
function menuLaunch(F) {
  if (UI.busy) return;
  UI.busy = true; UI.flow = F;
  uiHide(); if (UI.screen === 'deploy') UI.screen = UI.stack.pop() || 'main';
  menuLoading(F).then((ok) => {
    if (!ok || UI.flow !== F) return;
    UI.busy = false;
    $('matchload').classList.add('hidden'); $('ui').classList.remove('hidden');
    $('depSub').textContent = `${mapById(F.map || Settings.map).name}`;
    $('depBack').classList.toggle('hidden', !!F.online);
    UI.timer = F.online ? DEPLOY_AUTO : 0;
    uiGo('deploy');
  });
}
/* Écran de chargement : vraie progression de la carte (09a-loading.js) ; en ligne, attente des autres joueurs */
async function menuLoading(F) {
  const m = mapById(F.map || Settings.map), bar = $('mlBar'), msg = $('mlMsg');
  $('mlName').textContent = m.name; $('mlDesc').textContent = m.desc; $('mlMode').textContent = (F.online ? MODES[NET.cfg.mode] || MODES.tdm : MODES[Settings.mode] || MODES.tdm).name;
  // illustration en fond, avec un lent travelling avant relancé à chaque chargement
  const art = $('mlMap'); setMapArt(art, m); art.style.animation = 'none'; void art.offsetWidth; art.style.animation = '';
  $('mlWait').classList.add('hidden'); $('mlBack').classList.add('hidden'); $('mlRep').classList.add('hidden'); $('mlSafe').classList.add('hidden');
  const show = (p, t, id) => { if (id === m.id && UI.flow === F) { bar.style.transform = `scaleX(${p})`; if (t) msg.textContent = t; } };
  bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)'; msg.textContent = _t('Loading the map');
  if (MAPL.id === m.id) show(MAPL.p, MAPL.msg, m.id); // carte déjà chargée, ou en cours (salon)
  void bar.offsetWidth; bar.style.transition = '';
  $('matchload').classList.remove('hidden');
  const t0 = performance.now();
  MAPL.subs.add(show);
  // la construction de la carte occupe le fil principal plusieurs secondes : on laisse d'abord peindre l'écran de chargement (sinon le clic « bloque » l'interface)
  if (MAPL.id !== m.id) await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  try { await mapEnsure(m.id); } catch (e) {
    if (UI.flow !== F) return false;
    msg.textContent = GPUX.culprits.length ? _t('Your device refused some of the game\'s rendering programs during loading. Restart the game. They will be replaced by simple versions (see the graphics report).') : GPUX.lost || gpuLostNow() ? _t('The device interrupted the 3D display during loading ({0}). Restart the game. Economy graphics mode is now on.', (e && e.message) || e)
      : _t('Loading the map failed ({0}). Reload the page or set quality to Low.', (e && e.message) || e);
    $('mlBack').classList.remove('hidden'); $('mlRep').classList.remove('hidden'); $('mlSafe').classList.toggle('hidden', GFX_SAFE || !!Settings.gfxSafe); $('mlBack').focus();
    return false;
  } finally { MAPL.subs.delete(show); }
  if (UI.flow !== F) return false;
  bar.style.transform = 'scaleX(1)'; msg.textContent = _t('Ready to deploy');
  // carte déjà prête (Rejouer, salon préchargé) : l'écran reste un instant, le temps de lire la carte
  const left = 900 - (performance.now() - t0); if (left > 0) await uiWait(left);
  return UI.flow === F;
}
/* Échec du chargement : retour au salon ou au menu */
function menuLoadBack() {
  if (!UI.flow) return;
  UI.flow = null; UI.busy = false;
  uiOpen('solo', ['main']);
}
function menuCancelFlow() {
  UI.flow = null; UI.busy = false; UI.timer = 0;
  uiGo(UI.stack.pop() || 'main', false); sfxUi('back');
}
function renderDeploy() {
  const c = cls(Settings.loadout);
  $('depGo').textContent = _t('Deploy');
  $('depTimer').innerHTML = UI.timer > 0 ? `${_t('Automatic deployment in')} <b>${Math.ceil(UI.timer)} s</b>` : `${_t('Class:')} <b>${esc(c.name)}</b>`;
}
function menuDeploy() {
  const F = UI.flow; if (!F || UI.screen !== 'deploy' || UI.busy) return;
  UI.flow = null; UI.timer = 0; uiHide(); sfxUi('go');
  enterGameFullscreen(); // dans le geste du joueur : le plein écran permet la reprise sans clic (voir 09-game.js)
  F.deploy();
}
setInterval(() => {
  if (MATCH.state === 'menu' && UI.screen === 'deploy' && UI.flow && UI.timer > 0) {
    UI.timer -= 0.25; if (UI.timer <= 0) menuDeploy(); else renderDeploy();
  }
  if (MATCH.state === 'paused' && UI.pm === 'class') pmClassRefresh();
  if (MATCH.state === 'paused' && UI.pm === 'home') pmSummaryTick();
}, 250);

/* ---------- Menu pause ---------- */
function pmView(name) {
  UI.pm = name;
  for (const v of ['home', 'class', 'options']) $('pm' + v[0].toUpperCase() + v.slice(1)).classList.toggle('on', v === name);
  if (name === 'class') { PICKERS.forEach(renderPicker); pmClassRefresh(); }
  if (name === 'home') pmSummary();
  if (name === 'options') syncOptions();
}
/* Accueil de la pause : la carte (son illustration), le mode et la limite, puis des tuiles : score des deux camps (mon camp d'abord, barres vers
   la limite), temps restant, mes éliminations et mes morts, ma classe ; la partie continue derrière, les chiffres suivent (pmSummaryTick) */
function pmSummary() {
  const m = mapById(MATCH.online ? NET.cfg.map : Settings.map), ffa = MATCH.mode === 'ffa', art = m.ok && MAP_ART[m.id];
  const lim = MATCH.mode === 'dom' ? _t('{0} · first to {1} points', modeDef().name, `<b>${MATCH.limit}</b>`) : _t('{0} · first to {1}', modeDef().name, `<b>${MATCH.limit}</b>`);
  const side = (k, name, you) => `<div class="ps-t ${k}"><span><span>${name}</span>${you ? ` <em>${_t('You')}</em>` : ''}</span><b data-ps="s${k}"></b><i class="ps-bar"><i data-ps="b${k}"></i></i></div>`;
  const mine = ffa ? 0 : PL.ent.team;
  $('pmSummary').innerHTML = `<div class="ps-map">${art ? `<img class="mapart" alt="" decoding="async" src="${art}">` : ''}<div class="ps-mt"><b>${esc(m.name)}</b><span>${lim}</span></div></div>
    <div class="ps-card ps-score"><p class="lbl">${_t('Score')}</p><div class="ps-teams">${ffa ? side('a', _t('You'), false) + side('b', _t('Top opponent'), false) : side('a', TEAM_NAMES[mine], true) + side('b', TEAM_NAMES[1 - mine], false)}</div>${ffa ? `<p class="ps-rank" data-ps="rank"></p>` : ''}</div>
    <div class="ps-card ps-time"><p class="lbl">${_t('Time left')}</p><b class="ps-big" data-ps="time"></b></div>
    <div class="ps-card ps-me"><p class="lbl">${_t('Your match')}</p><div class="ps-kd"><div><b data-ps="k"></b><span>${_t('Takedowns')}</span></div><div><b data-ps="d"></b><span>${_t('Losses')}</span></div><div><b data-ps="sc"></b><span>${_t('Score')}</span></div></div></div>
    <div class="ps-card ps-cls"><p class="lbl">${_t('Class')}</p><b data-ps="cls"></b><span data-ps="next"></span></div>`;
  PMSUM.el = {}; for (const e of $('pmSummary').querySelectorAll('[data-ps]')) PMSUM.el[e.dataset.ps] = e;
  pmSummaryTick();
  $('pmClassHint').textContent = Settings.loadout === PL.classIdx ? cls(PL.classIdx).name : _t('{0}, then {1}', cls(PL.classIdx).name, cls(Settings.loadout).name);
  $('pmSub').textContent = MATCH.online ? _t('The match continues during the pause') : _t('Match paused');
}
const PMSUM = { el: {} };
/* Chiffres de l'accueil de la pause (quatre fois par seconde : la partie continue) ; écrits seulement s'ils changent */
function pmSummaryTick() {
  const E = PMSUM.el; if (!E.time) return;
  const ffa = MATCH.mode === 'ffa', me = PL.ent, mine = ffa ? 0 : me.team, a = MATCH.score[mine], b = MATCH.score[1 - mine];
  hudText(E.sa, a); hudText(E.sb, b);
  hudStyle(E.ba, 'transform', `scaleX(${clamp(a / MATCH.limit, 0, 1)})`); hudStyle(E.bb, 'transform', `scaleX(${clamp(b / MATCH.limit, 0, 1)})`);
  if (E.rank) hudText(E.rank, _t('You are {0}', ordinal(ffaRank())));
  hudText(E.time, fmtTime(MATCH.timeLeft)); hudText(E.k, me.kills); hudText(E.d, me.deaths); hudText(E.sc, me.score);
  hudText(E.cls, cls(PL.classIdx).name); hudText(E.next, Settings.loadout !== PL.classIdx ? _t('Then {0} on your next respawn', cls(Settings.loadout).name) : '');
}
function pmOpen() { pmView('home'); if (!(TOUCH.on && !PAD.drive)) requestAnimationFrame(() => $('resumeBtn').focus({ preventScroll: true })); } // au doigt, pas de surbrillance d'arrivée
/* Échap dans la pause : revient à l'accueil de la pause, puis reprend la partie */
function pmEscape() { if (UI.pm !== 'home') { pmView('home'); sfxUi('back'); } else resumeGame(); }

/* ---------- Clavier, souris, sons ---------- */
addEventListener('keyup', (e) => {
  if (e.code === 'Escape' && LOCK.escArmed && MATCH.state === 'paused') { LOCK.escArmed = false; e.preventDefault(); pmEscape(); }
});
addEventListener('keydown', (e) => {
  const st = MATCH.state;
  // sans capture de la souris, Échap ne déclenche pas la pause de lui-même
  // plein écran avec verrou du clavier : Échap arrive à la page, qui rend elle-même la capture (reprise sans clic)
  if (st === 'playing' && e.code === 'Escape' && LOCK.kbLock && document.pointerLockElement && !e.repeat) { e.preventDefault(); pauseGame(); LOCK.scriptExit = true; document.exitPointerLock(); return; }
  // (pas sur une répétition de touche, ni juste après une reprise : le même appui ne doit pas rouvrir la pause)
  if (st === 'playing' && e.code === 'Escape' && (LOCK.fallback || LOCK.quiet || $('lockPrompt').classList.contains('show'))) { if (!e.repeat && performance.now() - LOCK.resumeT > 600) pauseGame(); return; }
  if (e.code === 'Escape' && e.repeat && (st === 'paused' || st === 'playing')) return;
  if (st !== 'menu' && st !== 'paused') return;
  const a = document.activeElement, typing = a && (a.tagName === 'SELECT' || (a.tagName === 'INPUT' && a.type !== 'checkbox' && a.type !== 'range'));
  if (e.code === 'Escape' && !$('matchload').classList.contains('hidden') && !$('mlBack').classList.contains('hidden')) { e.preventDefault(); $('mlBack').click(); return; } // échec du chargement : Échap (et B) reviennent au menu
  if (e.code === 'Escape') {
    // la reprise se fait au relâchement : demander la capture de la souris pendant l'appui laisse le navigateur la défaire aussitôt (Échap)
    if (st === 'paused') { e.preventDefault(); LOCK.escArmed = true; return; }
    if (UI.screen === 'arsenal' && arsEscape()) { e.preventDefault(); return; } // la liste d'accessoires se ferme d'abord
    if (UI.screen === 'deploy') { e.preventDefault(); return; } // choix de la classe au lancement : Échap n'annule pas la partie (le bouton Annuler le fait)
    if (!UI.busy && uiBack()) e.preventDefault();
    return;
  }
  if (st === 'menu' && UI.screen === 'deploy' && !UI.busy) {
    // Entrée sans élément focalisé déploie ; sur un bouton (« Annuler », une classe), c'est ce bouton qui agit
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(a && a.matches && a.matches('button, input'))) { e.preventDefault(); menuDeploy(); return; }
    const n = parseInt(e.key, 10), ids = classIds(); if (n >= 1 && n <= ids.length) { pickClass(ids[n - 1]); sfxUi('click'); return; }
  }
  if (typing) return;
  // flèches : la même navigation que la manette (09qc-manette.js : portée, voisin le plus proche dans la direction, mémoire de l'écran) ;
  // naviguer ne change jamais un réglage, sauf un curseur, que gauche et droite règlent (le navigateur s'en charge)
  const dir = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] }[e.code];
  if (!dir || e.defaultPrevented) return;
  if (dir[0] && a && a.type === 'range') return;
  const scope = padScope(); if (!scope) return;
  e.preventDefault(); document.body.classList.add('kbnav');
  padNav(scope, dir[0], dir[1]);
});
// la souris qui bouge ou un toucher rendent le survol (body.kbnav l'éteint pendant la navigation au clavier)
addEventListener('pointermove', (e) => { if (e.isTrusted && (e.movementX || e.movementY)) document.body.classList.remove('kbnav'); }, true);
addEventListener('pointerdown', () => document.body.classList.remove('kbnav'), true);
// sons : le contexte audio ne peut démarrer que sur un geste de l'utilisateur
/* Le contexte audio se crée ou se relance au premier geste ; Safari sur iPhone ne le débloque qu'à la fin du toucher (touchend, clic), d'où les écouteurs en plus
   et la relance tant qu'il n'est pas en marche */
const uiAudio = () => { if ((!AU.ctx || AU.ctx.state !== 'running') && (MATCH.state === 'menu' || MATCH.state === 'paused')) initAudio(); };
for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, uiAudio, true);
/* Un son au clic seulement, jamais au survol (demande du propriétaire). Tout ce qui se clique dans les menus sonne : boutons, icônes (classement,
   notifications), onglets, cartes, lignes du classement ; quand le bouton joue son propre son (retour, onglet, validation), sfxUi ne garde que le plus
   important des sons d'un même geste. La manette garde son petit cran au déplacement du focus (09qc-manette.js). */
const UI_CLICK = 'button, [role="button"], a[href], [data-go], [data-open], .mbtn, .cls, .lcard, .btn, .back, .link, .ars-card, .hp-opt';
document.addEventListener('click', (e) => {
  const h = e.target.closest && e.target.closest(UI_CLICK); if (h && !h.disabled && (MATCH.state === 'menu' || MATCH.state === 'paused')) sfxUi('click');
});

/* Fond des menus : visible tant qu'on est dans les menus (la boucle de jeu l'appelle à chaque image) */
let menuBgOn = false;
function menuBgShow(on) { if (on !== menuBgOn) { menuBgOn = on; $('menuBg').style.display = on ? 'block' : 'none'; document.body.classList.toggle('mbg', on); if (on) mbgShown(); } } // fond animé : 09w-fond.js

/* ---------- Initialisation ---------- */
function menuInit() {
  // navigation par data-go / data-back
  for (const b of $$('[data-go]')) b.addEventListener('click', () => uiGo(b.dataset.go));
  for (const b of $$('.back[data-back]')) b.addEventListener('click', () => uiBack());
  $('depBack').addEventListener('click', () => { if (UI.flow && !UI.flow.online) menuCancelFlow(); });
  $('depGo').addEventListener('click', menuDeploy);
  $('mlBack').addEventListener('click', menuLoadBack);
  $('mlRep').addEventListener('click', gpuReport);
  $('mlSafe').addEventListener('click', () => { Settings.gfxSafe = true; Settings.gfxSafeAuto = BUILD; saveSettings(); location.reload(); });
  lmMount($('scr-solo'), { pages: SOLO_PAGES, home: 'solo', col: $('soloList'), stage: $('soloStage'), panel: $('soloPanel'), preview: $('soloPrev'), preview2: $('soloPrev2'), title: $('scr-solo').querySelector('h2'), sub: $('soloSub'), screen: 'solo' });
  $('soloGo').addEventListener('click', () => menuLaunch({ online: false, map: Settings.map, deploy: () => startMatch() }));
  $('fsBtn').addEventListener('click', toggleFullscreen);
  mountClassPicker($('cpMenu'), 'menu'); mountClassPicker($('cpDeploy'), 'deploy'); mountClassPicker($('cpPause'), 'pause');
  mountOptions($('optMenu')); mountOptions($('optPause'));
  arsInit(); skinScreenInit(); skinRefresh();
  // pause
  $('resumeBtn').addEventListener('click', resumeGame);
  $('quitBtn').addEventListener('click', () => toMenu());
  for (const b of $$('[data-pm]')) b.addEventListener('click', () => pmView(b.dataset.pm));
  $('pmClassOk').addEventListener('click', commitClass);
  // fin de partie
  $('againBtn').addEventListener('click', () => {
    if (MATCH.online) { toMenu(); return; }
    toMenu('solo'); menuLaunch({ online: false, map: Settings.map, deploy: () => startMatch() });
  });
  $('menuBtn').addEventListener('click', () => toMenu());
  $('perf').classList.toggle('hidden', !Settings.perf);
  musicInit();
  mbgInit(); // fond animé des menus (09w-fond.js)
}
