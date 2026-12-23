/* ==========================================================================
   OFFLINE: this game is played alone against machines. There is no server, no account and no network code. The rules, the bots and the
   survival waves still ask "is this an online match?" in many places; these few names answer "no" for all of them.
   ========================================================================== */
const NET = { role: 'off', on: false, me: '', code: '', nick: '', hostId: '', team: 0, shots: 0, hitQ: 0, joined: false, flush: false, phase: 'lobby', cfg: { bots: 1, diff: 1, limit: 30, time: 10, map: 'givre', mode: 'tdm' }, remotes: new Map(), players: new Map(), sent: [] };
const MIG = { on: false }, CHAT = { open: false }, ESSAI = '', ESSAI_MECHA = '';
/* names of what is not a gun, in the list of takedowns */
const NET_WSPECIAL = { nade: _t('Grenade'), tknife: _t('Throwing knife'), air: _t('Airstrike'), knife: _t('Knife'), heli: _t('Helicopter'), drone: _t('Kamikaze drone'), mecha: _t('Mecha'), fall: _t('Fall'), zone: _t('Desert'), veh: _t('Vehicle'), boom: _t('Explosion'), mine: _t('Mine'), claymore: _t('Claymore'), turret: _t('Sentry'), dog: _t('Robot dog') };
function netIsLocal(e) { return e === PL.ent || !!e.netBot; }
function netWeaponName(key, ent) { return hasKey(NET_WSPECIAL, key) ? NET_WSPECIAL[key] : hasKey(WEAPONS, key) ? WEAPONS[key].name : ent && ent.weapon ? ent.weapon.name : ''; }
const netIdOf = () => '', netWeaponKey = () => '', netEntity = () => null, netLocal = () => null, netPredHealth = (e) => e.health;
const _off = () => {};
const netEvent = _off, netUpdate = _off, netSend = _off, netSendHit = _off, netPredictKill = _off, netAirstrike = _off, netUav = _off, netIem = _off, netSat = _off, netBroadcast = _off, netHeliCall = _off, netHeliDown = _off, netHeliFire = _off, netHeliHit = _off, netMatchEnded = _off, netLeaveMatch = _off;
