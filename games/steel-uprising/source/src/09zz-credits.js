/* sounds that ask for a credit (assets: sound-credits.json) */
const SND_CREDITS = /*__SND_CREDITS__*/ [];
{ const el = $('sndCred'); if (el) el.innerHTML = 'Sounds: ' + SND_CREDITS.map((c) => `<b>${c.nom}</b> by ${c.auteur} (${c.licence})`).join(', ') + '. All other recorded sounds are public domain (CC0).'; }
$('uprightGo').addEventListener('click', () => document.body.classList.add('upright'));
