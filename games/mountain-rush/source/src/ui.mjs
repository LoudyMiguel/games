import { about } from './credits.mjs'
import { V, clamp, mix, abs, min, max, round, floor, PI, TAU, cos, sin, smooth } from './core.mjs'
import { START, END, DIST, route, progress, sectors, road, checkpoints, mapPoint } from './track.mjs'
import { models } from './bodywork.mjs'
import { paints } from './auto.mjs'
import { skies } from './light.mjs'
import { drivers, gear, rev, GRID, timeStr, raceDistance, speedKmh, levelNames } from './race.mjs'
export const $ = (s) => document.getElementById(s)
const art = {
  auto: '<path d="M4 18H2v-6l2-3 2-5h12l2 5 2 3v6h-2v2h-3v-2H7v2H4zM4 10h16M2 8h2m16 0h2M5 13l3 1m8 0 3-1M9 17h6"/>',
  rotate: '<path d="M5 9C2 10 1 11 1 13c0 3 5 5 11 5s11-2 11-5c0-2-2-4-6-5M7 5l-3 4 4 2m11 10 3-4-4-2"/>',
  library: '<path d="M5 3h14v3H5zM2 9h20v12H2z"/><path d="m10 12 5 3-5 3z" fill="currentColor"/>',
  record:
    '<circle cx="12" cy="12" r="9"/><rect x="8" y="8" width="8" height="8" fill="#ff5347" stroke="none"/>',
  wipe: '<path d="M2 6Q12 1 22 6L18 16Q12 13 6 16Z"/><path d="M12 20 5 7m-.6.8L9 15"/>',
  rear: '<path d="M6 5h12q2 0 3 3l1 6q0 2-3 2H5q-3 0-3-2l1-6q1-3 3-3Zm6 11v3m-4 0h8M6 11l3-3m0 5 4-4"/>',
  skid: '<path d="m5 10 1-6h12l1 6m-15 4V9h16v5zm3-2h1m8 0h1M7 16q-5 2-1 3t-1 3m12-6q-5 2-1 3t-1 3"/>',
  stop: '<rect x="5" y="6" width="14" height="12" rx="2"/><path d="M2 4v16M22 4v16m-12-9v2m4-2v2"/>',
  film: '<path d="M3 5h18v14H3z" /><path fill="currentColor" stroke-width="1" d="m10 9 5 3-5 3z"/>',
  save: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  mark: '<path fill="currentColor" stroke="none" d="M0 22 15.8 2l3.5 4.5L7.1 22zm10.3 0L26 2l16 20H22.5l-3-4h13l-6.4-8.25L16.7 22z"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  double: '<path stroke-width="3" d="m4 5 6 7-6 7M14 5l6 7-6 7"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',
  pad: '<path d="M7 5h10q3 0 4 5l1 5q1 7-4 3l-3-3H9l-3 3q-5 4-4-3l1-5q1-5 4-5Z"/><path d="M6 10.5h4M8 8.5v4M15 11.5h.1M18 9.5h.1"/>',
  full: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  flag: '<path d="M4 21V4c6-4 9 4 16 0v11c-7 4-10-4-16 0"/><path fill="currentColor" stroke="none" d="M4 4h5v5H4zm5 5h5v6H9zm5-4h6v5h-6Z"/>',
  tune: '<path d="M3 7h6m4 0h8M3 17h9m4 0h5"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14" cy="17" r="2.5"/>',
  moon: '<path d="M21 14.2A9.45 9.45 0 0 1 9.8 3 9.55 9.55 0 1 0 21 14.2Z"/><path d="M17.35 2.4v5.2m-2.6-2.6h5.2"/>',
  wet: '<path d="M6 15a4.3 4.3 0 0 1 0-8.6 6.46 6.46 0 0 1 12.2.8 4 4 0 0 1 0 7.8M10 13l-2 5m6-3-2 6m6-3-1 3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  x: '<path d="m5 5 14 14M19 5 5 19"/>',
  zap: '<path fill="currentColor" stroke="none" d="m13 0-11 14h8l-2 10 14-16h-9l4-8z"/>',
  cam: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  restart: '<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 .9 6"/>',
  home: '<path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/>',
  resume: '<path fill="currentColor" d="m6 4 14 8-14 8Z"/>',
}
export function icon(name) {
  const view = name === 'mark' ? '0 0 42 25' : '0 0 24 24'
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
    view +
    '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    art[name] +
    '</svg>'
  )
}
document.querySelectorAll('[data-i]').forEach((el) => (el.innerHTML = icon(el.dataset.i)))
const labels = {
  gameTitle: ['Mountain Rush', 'سباق الجبل'],
  ar: ['Language', 'اللغة'],
  loading: ['Building the mountain', 'جارٍ تجهيز الجبل'],
  location: ['FAYFA MOUNTAINS', 'جبال فيفاء'],
  speedUnit: ['KM/H', 'كم/س'],
  sec: ['s', 'ث'],
  rec: ['REC', 'تسجيل'],
  mb: ['MB', 'م.ب'],
  close: ['Close', 'إغلاق'],
  previous: ['Previous', 'السابق'],
  next: ['Next', 'التالي'],
  prevRace: ['Previous race', 'السباق السابق'],
  nextRace: ['Next race', 'السباق التالي'],
  seek: ['Seek', 'تحديد موضع العرض'],
  playPause: ['Play or pause replay', 'تشغيل العرض أو إيقافه مؤقتًا'],
  switchCam: ['Switch camera', 'تغيير الكاميرا'],
  focus: ['Depth of field', 'عمق المجال'],
  indirect: ['Indirect light', 'الإضاءة غير المباشرة'],
  resolution: ['Photo resolution', 'دقة الصورة'],
  darker: ['Lower exposure', 'خفض التعريض'],
  brighter: ['Raise exposure', 'زيادة التعريض'],
  restoring: ['Graphics reset · Restoring…', 'جارٍ استعادة الرسومات…'],
  noGraphics: [
    'The game could not start. Check your connection and reload, or open this page in a current Chrome, Safari, Edge or Firefox.',
    'تعذّر تشغيل الرسومات ثلاثية الأبعاد. افتح الملف في كروم أو إيدج بعد تفعيل تسريع الرسومات.',
  ],
  garage: ['Garage', 'المرآب'],
  kit: ['Livery', 'التصميم'],
  rims: ['Wheels', 'الجنوط'],
  bars: ['Stripes', 'الخطوط'],
  raceNow: ['Race', 'انطلق'],
  orbitTip: ['Drag to orbit   ·   Scroll to zoom', 'اسحب للتدوير   ·   مرّر للتقريب'],
  phoneOrbit: ['Drag to orbit   ·   Pinch to zoom', 'اسحب للتدوير   ·   قرّب بإصبعين'],
  rotate: ['Auto rotate', 'دوران تلقائي'],
  nextCar: ['Next car', 'السيارة التالية'],
  previousCar: ['Previous car', 'السيارة السابقة'],
  garageKey: ['Press V in the main menu to visit the garage.', 'اضغط V في القائمة الرئيسية لدخول المرآب.'],
  startRec: ['Record video', 'تسجيل فيديو'],
  stopRec: ['Stop recording', 'إيقاف التسجيل'],
  clips: ['Clips', 'المقاطع'],
  shareClip: ['Share', 'مشاركة'],
  saveClip: ['Save video', 'حفظ الفيديو'],
  clipTip: ['Save to keep this clip after closing the game.', 'احفظ المقطع للاحتفاظ به بعد إغلاق اللعبة.'],
  useSave: ['Couldn’t share. Use Save video.', 'تعذرت المشاركة. استخدم حفظ الفيديو.'],
  noRecord: ['Video recording is unavailable in this browser.', 'تسجيل الفيديو غير متاح في هذا المتصفح.'],
  noClip: ['No frames captured. Try a longer clip.', 'لم تُسجّل أي لقطة. جرّب تسجيل مقطع أطول.'],
  partialClip: [
    'Recording stopped early. You can save the captured part.',
    'توقف التسجيل مبكرًا. يمكنك حفظ الجزء المسجل.',
  ],
  recordTip: [
    'Tap the red circle to record. Tap again to review and save the video.',
    'اضغط على الدائرة الحمراء للتسجيل ثم اضغط عليها مجددًا لمشاهدة المقطع وحفظه.',
  ],
  filmKey: ['Press O to start or stop video recording.', 'اضغط O لبدء تسجيل الفيديو أو إيقافه.'],
  autoGas: ['Auto gas', 'تسارع تلقائي'],
  gasLabel: ['Gas', 'تسارع'],
  wipe: ['Wipers', 'المسّاحات'],
  thumbMode: ['Touch controls', 'التحكم باللمس'],
  drivingTip: [
    'Hold Gas to accelerate. Slide up to Boost, or across to Brake. Hold Drift while steering.',
    'اضغط مطولًا للتسارع. اسحب للأعلى للتعزيز أو لليسار للفرملة. اضغط على الانجراف أثناء التوجيه.',
  ],
  handsFree: [
    'Tap Auto gas to keep accelerating. Brake takes priority. Hold the mirror to look back.',
    'اضغط على تسارع تلقائي لمواصلة التسارع. الفرامل لها الأولوية. اضغط مطولًا على المرآة للنظر للخلف.',
  ],
  phoneView: [
    'Tap the camera to change view. In the driver’s seat, tap the wiper to clear the glass.',
    'اضغط على الكاميرا لتغيير المنظور. من مقعد السائق اضغط على المسّاحات لتنظيف الزجاج.',
  ],
  preview: ['Flyover', 'جولة جوية'],
  exit: ['Exit', 'خروج'],
  replay: ['Watch replay', 'إعادة العرض'],
  replayTitle: ['Race replay', 'إعادة السباق'],
  director: ['Director', 'تلقائي'],
  trackside: ['Trackside', 'جانب الطريق'],
  drone: ['Aerial', 'جوي'],
  front: ['Front', 'أمامي'],
  quarter: ['Rear', 'خلفي'],
  start: ['Start race', 'ابدأ السباق'],
  setup: ['Race setup', 'إعدادات السباق'],
  drive: ['Drive', 'قيادة'],
  drift: ['Drift', 'انجراف'],
  boost: ['Boost', 'تعزيز'],
  cam: ['Camera', 'الكاميرا'],
  brake: ['Brake', 'فرامل'],
  time: ['Race time', 'الوقت'],
  pause: ['Paused', 'توقف مؤقت'],
  guide: ['Controls', 'طريقة اللعب'],
  credits: ['Credits', 'الصانع والمصادر'],
  shortcut: [
    'Use 1–6 for direct camera selection. X or RB sweeps the wipers in the driver’s seat. H hides the display, V opens photo mode, M mutes sound and F switches full screen.',
    'الأرقام 1–6 لاختيار الكاميرا، وX أو RB لمسح الزجاج من مقعد السائق، وH لإخفاء واجهة السباق، وV للتصوير، وM لكتم الصوت، وF لملء الشاشة.',
  ],
  resume: ['Resume', 'متابعة'],
  restart: ['Restart race', 'إعادة السباق'],
  menu: ['Main menu', 'القائمة الرئيسية'],
  playAgain: ['Race again', 'سباق جديد'],
  photo: ['Photo mode', 'وضع التصوير'],
  pinchTip: ['Drag to orbit  ·  Pinch to zoom', 'اسحب للتدوير · باعد بين إصبعين للتقريب'],
  photoTip: [
    'Drag to orbit  ·  Scroll to zoom  ·  H hides controls',
    'اسحب للتدوير · مرّر للتقريب · H لإخفاء الأزرار',
  ],
  back: ['Back', 'رجوع'],
  capture: ['Save photo', 'حفظ الصورة'],
  motion: ['Motion blur', 'ضبابية الحركة'],
  stripe: ['Racing stripes', 'خطوط السباق'],
  weather: ['Conditions', 'الأجواء'],
  race: ['Event', 'السباق'],
  level: ['Difficulty', 'الصعوبة'],
  view: ['Camera', 'الكاميرا'],
  quality: ['Graphics', 'الرسومات'],
  volume: ['Volume', 'مستوى الصوت'],
  audio: ['Sound', 'الصوت'],
  on: ['On', 'تشغيل'],
  off: ['Off', 'إيقاف'],
  apply: ['Done', 'تم'],
  rank: ['Position', 'المركز'],
  progress: ['Progress', 'التقدم'],
  best: ['Best', 'الأفضل'],
  yourBest: ['Personal best', 'أفضل وقت لك'],
  split: ['Sector', 'القطاع'],
  turn: ['Bend', 'منعطف'],
  hard: ['Tight turn', 'منعطف حاد'],
  hairpin: ['Hairpin', 'منعطف دبوسي'],
  left: ['Left', 'يسار'],
  right: ['Right', 'يمين'],
  finish: ['Finish', 'النهاية'],
  go: ['GO!', 'انطلق'],
  hold: ['Hold W or ↑ to accelerate', 'اضغط مطولًا على W أو ↑ للانطلاق'],
  touchHold: ['Hold the right pedal to accelerate', 'اضغط مطولًا على الدواسة اليمنى للانطلاق'],
  tapSound: ['Click anywhere for engine sound', 'انقر في أي مكان لتشغيل صوت المحرك'],
  controllerHold: ['Hold RT to accelerate', 'اضغط مطولًا على RT للانطلاق'],
  charged: ['Boost ready', 'التعزيز جاهز'],
  high: ['Top speed', 'أعلى سرعة'],
  sliding: ['Drift distance', 'مسافة الانجراف'],
  clean: ['Wall hits', 'اصطدامات بالحواجز'],
  podium: ['Podium finish', 'على منصة التتويج'],
  victory: ['Victory', 'الفوز'],
  complete: ['Race complete', 'انتهى السباق'],
  newBest: ['New record', 'رقم قياسي جديد'],
  run: ['Time trial', 'سباق الزمن'],
  score: ['Finish position', 'الترتيب'],
  keyboard: ['Keyboard', 'لوحة المفاتيح'],
  gamepad: ['Controller', 'وحدة التحكم'],
  steer: ['Steer', 'توجيه'],
  gas: ['Accelerate', 'تسارع'],
  reset: ['Recover car', 'استعادة السيارة'],
  pauseAction: ['Pause', 'توقف مؤقت'],
  rear: ['Look back', 'انظر للخلف'],
  fullscreen: ['Fullscreen', 'ملء الشاشة'],
  mute: ['Toggle sound', 'كتم الصوت'],
  hint: [
    'Brake before hairpins. Hold drift while steering to slide. Draft behind rivals or drift to refill boost.',
    'خفّف السرعة قبل المنعطفات الحادة. اضغط زر الانجراف مع التوجيه. اشحن التعزيز بالانجراف أو القيادة خلف المنافسين.',
  ],
  ghostHint: [
    'Your best time trial saves a ghost for these conditions and difficulty on this device.',
    'يُحفظ أفضل أداء لك في سباق الزمن على هذا الجهاز لتتسابق مع شبحك في الأجواء ومستوى الصعوبة نفسيهما.',
  ],
  tourHint: [
    'Tour helps you turn and brakes for tight corners.',
    'يساعدك وضع الجولة في التوجيه والفرملة قبل المنعطفات.',
  ],
  sportHint: [
    'Sport gives light steering assistance. You control the brakes.',
    'مساعدة خفيفة في التوجيه، وأنت تتحكم في الفرامل.',
  ],
  expertHint: [
    'Expert has the fastest rivals and minimal steering assistance.',
    'منافسون أسرع مع أقل قدر من مساعدة التوجيه.',
  ],
  local: ['Record saved on this device', 'تم حفظ الرقم على هذا الجهاز'],
  unsaved: ['Local saving unavailable', 'الحفظ المحلي غير متاح'],
  recover: ['Back on track', 'عدت إلى المسار'],
  m: ['m', 'م'],
  km: ['km', 'كم'],
  six: ['6 cars', '٦ سيارات'],
  solo: ['Solo', 'فردي'],
}
const modes = [
  ['Summit sprint', 'سباق القمة'],
  ['Valley descent', 'نزول الوادي'],
  ['Uphill time trial', 'توقيت الصعود'],
  ['Downhill time trial', 'توقيت النزول'],
]
const choices = {
  model: [models, ['صقر GT', 'برق R', 'نمر']],
  kit: [
    ['Street', 'Works', 'Peaks'],
    ['أساسي', 'حلبة', 'القمم'],
  ],
  rims: [
    ['Blade', 'Turbine', 'Mesh'],
    ['شفرة', 'توربين', 'شبكي'],
  ],
  angles: [
    ['Orbit', 'Front', 'Side', 'Wheel', 'Rear', 'High'],
    ['دوران', 'أمام', 'جانب', 'عجلة', 'خلف', 'أعلى'],
  ],
  volume: [
    ['20%', '40%', '60%', '80%', '100%'],
    ['٢٠٪', '٤٠٪', '٦٠٪', '٨٠٪', '١٠٠٪'],
  ],
  level: [levelNames, ['جولة', 'رياضي', 'خبير']],
  weather: [
    skies.map((x) => x.name),
    ['وهج الغروب', 'صباح الجبل', 'بعد المطر', 'الشفق', 'منتصف الليل', 'مطر وشمس'],
  ],
  view: [
    ['Chase', 'Far chase', 'Bonnet', 'Bumper', 'Wheel cam', 'Driver’s seat'],
    ['مطاردة', 'مطاردة بعيدة', 'غطاء المحرك', 'مقدمة السيارة', 'كاميرا العجلة', 'مقعد السائق'],
  ],
  quality: [
    ['Auto', 'Performance', 'High', 'Ultra'],
    ['تلقائي', 'أداء', 'عالي', 'فائق'],
  ],
  colors: [
    paints.map((p) => p[0]),
    ['شمسي', 'لؤلؤي', 'يشمي', 'ليموني', 'كوبالت', 'قرمزي', 'بنفسجي', 'كربوني'],
  ],
  sector: [sectors, ['طريق الوادي', 'مدرجات البن', 'جسر السحاب', 'القرية العليا', 'طريق القمة']],
}
export const lkey = 'mountain-rush-1:'
export function storeGet(key, d = null) {
  try {
    return JSON.parse(localStorage.getItem(lkey + key)) ?? d
  } catch {
    return d
  }
}
export function storeSet(key, data) {
  try {
    localStorage.setItem(lkey + key, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
export const optCounts = {
  model: 3,
  kit: 3,
  rims: 3,
  mode: 4,
  weather: skies.length,
  level: 3,
  view: 6,
  quality: 4,
  paint: 8,
  volume: 5,
  audio: 2,
  ar: 2,
  stripe: 2,
  motion: 2,
}
export function settings() {
  let d = {
      model: 0,
      kit: 1,
      rims: 0,
      mode: 0,
      level: 1,
      weather: 0,
      view: 0,
      quality: 0,
      paint: 0,
      volume: 3,
      audio: 1,
      ar: 0,
      stripe: 0,
      motion: 1,
    },
    a = storeGet('settings', {})
  for (let k in d) if (Number.isInteger(a[k]) && a[k] >= 0 && a[k] < optCounts[k]) d[k] = a[k]
  // Earlier releases stored the English default on every settings change.
  d.languageChosen = a.languageChosen === true
  if (!d.languageChosen) d.ar = 0
  return d
}
const sqrtSpeed = (k) => 5 * round(Math.sqrt(17.36 / abs(k)) * 0.72)
const set = (id, t) => {
  let e = $(id)
  if (e.textContent !== String(t)) e.textContent = t
}
const button = (a, ic, text, primary = false) =>
  '<button data-a="' +
  a +
  '" class="' +
  (primary ? 'action' : 'menuButton') +
  '"><i>' +
  icon(ic) +
  '</i><span>' +
  text +
  '</span></button>'
export class UI {
  constructor(game) {
    this.game = game
    this.s = game.s
    this.ar = this.s.ar
    this.lang()
    this.select = -1
    this.pulse = 0
    this.noticeTime = 0
  }
  l(key) {
    return labels[key]?.[this.ar] || key
  }
  choice(k, i = this.s[k]) {
    if (k === 'ar') return i ? 'العربية' : 'English'
    if (k === 'mode') return modes[i][this.ar]
    if (k === 'audio' || k === 'stripe' || k === 'motion') return this.l(i ? 'on' : 'off')
    return choices[k][this.ar][i]
  }
  lang() {
    this.ar = this.s.ar
    document.documentElement.lang = this.ar ? 'ar' : 'en'
    document.documentElement.dir = this.ar ? 'rtl' : 'ltr'
    const name = this.l('gameTitle')
    document.title = name
    document.body.classList.toggle('ar', !!this.ar)
    set('lang', this.ar ? 'English' : 'العربية')
    $('lang').lang = this.ar ? 'en' : 'ar'
    if (this.game.state === 'loading') set('loading', this.l('loading'))
    const words = name.toUpperCase().split(' ')
    const logo = document.querySelector('#home h1')
    logo.setAttribute('aria-label', words.join(' '))
    logo.firstElementChild.textContent = words[0]
    logo.lastElementChild.firstChild.data = words[1]
    for (const el of document.querySelectorAll('#cardtop strong,.loader strong')) {
      el.firstChild.data = words[0] + ' '
      el.lastElementChild.textContent = words[1]
    }
    document.querySelectorAll('[data-l]').forEach((el) => (el.textContent = this.l(el.dataset.l)))
    const describe = (selector, key, shortcut = '') => {
      for (const el of document.querySelectorAll(selector)) {
        el.title = this.l(key) + (shortcut && !this.game.touch ? ' [' + shortcut + ']' : '')
        el.setAttribute('aria-label', this.l(key))
      }
    }
    for (const [action, label, shortcut] of [
      ['audio', 'mute', 'M'],
      ['full', 'fullscreen', 'F'],
      ['guide', 'guide', 'H'],
      ['preview', 'preview'],
      ['prev', 'prevRace'],
      ['carBack', 'previousCar'],
      ['carNext', 'nextCar'],
      ['bars', 'stripe'],
      ['rotate', 'rotate'],
      ['lens', 'switchCam', 'C'],
      ['wipe', 'wipe', 'X'],
      ['pause', 'pauseAction', 'P'],
      ['closeClip', 'close'],
      ['older', 'previous'],
      ['newer', 'next'],
      ['save', 'capture'],
      ['photo', 'photo', 'V'],
      ['toggle', 'playPause'],
    ])
      describe('[data-a="' + action + '"]', label, shortcut)
    describe('#raceSel button:last-child', 'nextRace')
    describe('#scrub', 'seek')
    describe('#cardtop button', 'close')
    describe('#compensate button:first-child', 'darker')
    describe('#compensate button:last-child', 'brighter')
    for (const [id, key, shortcut] of [
      ['mode', 'cam', 'C'],
      ['lens', 'focus', 'B'],
      ['sky', 'weather', 'T'],
      ['indirect', 'indirect', 'I'],
      ['resolution', 'resolution', 'K'],
    ]) {
      $('picture-' + id).title = this.l(key) + (this.game.touch ? '' : ' [' + shortcut + ']')
    }
    $('weather').title = this.l('weather') + (this.game.touch ? '' : ' [T]')
    for (let [key, k] of Object.entries({ KeyQ: 'rear', ShiftLeft: 'boost', KeyW: 'gasLabel' }))
      document.querySelector('#touch [data-key="' + key + '"]').setAttribute('aria-label', this.l(k))
    document
      .querySelector('#steerPad [data-key=KeyA]')
      .setAttribute('aria-label', this.ar ? 'انعطف يسارًا' : 'Steer left')
    document
      .querySelector('#steerPad [data-key=KeyD]')
      .setAttribute('aria-label', this.ar ? 'انعطف يمينًا' : 'Steer right')
    $('garageBtn').title = this.l('garage') + (this.game.touch ? '' : ' [V]')
    $('carTip').querySelector('span').textContent = this.l(this.game.touch ? 'phoneOrbit' : 'orbitTip')
    this.home()
    this.game.clips?.refresh()
  }
  home() {
    const s = this.s
    set('event', this.choice('mode'))
    set(
      'stats',
      this.ar
        ? this.l(s.mode < 2 ? 'six' : 'solo') + '  •  ' + this.choice('level') + '  •  ٦٫٧٨ كم'
        : '6.78 KM  •  ' + this.l(s.mode < 2 ? 'six' : 'solo') + '  •  ' + this.choice('level')
    )
    set('conditions', this.choice('weather'))
    document.querySelector('#weather i').innerHTML = icon(
      s.weather === 4 ? 'moon' : skies[s.weather].rain ? 'wet' : 'sun'
    )
    set('modelname', this.choice('model').toUpperCase())
    set('colorname', this.choice('colors', s.paint))
    $('swatches').innerHTML = paints
      .map(
        (p, i) =>
          '<button data-a="paint" data-n="' +
          i +
          '" title="' +
          this.choice('colors', i) +
          '" aria-label="' +
          this.choice('colors', i) +
          '" aria-pressed="' +
          (s.paint === i) +
          '" style="--paint:' +
          p[1] +
          '"></button>'
      )
      .join('')
    document.querySelector('[data-a=audio] i').innerHTML = icon(s.audio ? 'sound' : 'mute')
    if (this.game.garage) this.showroom()
  }
  showroom() {
    const r = this.game.garage,
      s = this.s
    if (!r) return
    set('modelTitle', this.choice('model').toUpperCase())
    const number = '0' + (s.model + 1) + ' / 03'
    set('carSeries', this.ar ? 'السيارة  \u2066' + number + '\u2069' : 'CAR  ' + number)
    set('garageColor', this.choice('colors', s.paint))
    set('garageWeather', this.choice('weather'))
    set('angleName', this.choice('angles', r.angle))
    set('kitCode', this.choice('kit'))
    set('rimType', this.choice('rims', (s.rims + s.model) % 3))
    $('garageSky').querySelector('i').innerHTML = $('weather').querySelector('i').innerHTML
    $('turntable').setAttribute('aria-pressed', String(r.spin))
    $('bars').setAttribute('aria-pressed', String(!!s.stripe))
    $('carTip').classList.toggle('gone', !r.reveal)
    if ($('palette').dataset.color !== s.paint + '-' + s.ar) {
      $('palette').innerHTML = $('swatches').innerHTML.replaceAll('data-n=', 'data-tone=')
      $('palette').dataset.color = s.paint + '-' + s.ar
    }
  }
  state() {
    let { state, panel } = this.game
    let home = state === 'menu'
    $('home').hidden = !home || !!panel
    $('garage').hidden = state !== 'garage'
    if (state === 'garage') this.showroom()
    $('shade').style.opacity = home || state === 'result' ? 1 : 0
    $('hud').hidden = !!panel || !['run', 'count'].includes(state)
    $('dialog').hidden = !panel
    $('photoHud').hidden = state !== 'photo'
    if (state === 'photo')
      document.querySelector('[data-l="photoTip"]').textContent = this.l(
        this.game.touch ? 'pinchTip' : 'photoTip'
      )
    $('cinema').hidden = state !== 'cinema'
    if (panel) this.dialog()
    this.game.clips?.refresh()
  }
  dialog(keep = false) {
    const g = this.game,
      s = this.s,
      k = g.panel,
      l = (x) => this.l(x),
      r = g.race
    let html = '',
      title = l(k)
    $('card').className = k === 'guide' ? 'guidance' : k
    let menu = (a, ic, label = a) => button(a, ic, l(label))
    let action = (a, ic, label = a) => button(a, ic, l(label), true)
    let hint = '<p>' + l(['tourHint', 'sportHint', 'expertHint'][s.level]) + '</p>'
    $('cardtop').querySelector('button').hidden = k === 'result'
    if (k === 'setup') {
      let options = ['view', 'quality', 'motion', 'volume', 'audio', 'ar']
      if (g.state === 'menu') options.unshift('mode', 'weather', 'level', 'stripe')
      html =
        options
          .map(
            (x) =>
              '<button class="opt" data-a="option" data-id="' +
              x +
              '"><span>' +
              l(x === 'mode' ? 'race' : x) +
              '</span><b><i class="backOpt">' +
              icon('right') +
              '</i>' +
              this.choice(x) +
              '<i>' +
              icon('right') +
              '</i></b></button>'
          )
          .join('') +
        (g.state === 'menu' ? hint : '') +
        action('back', 'right', 'apply')
    } else if (k === 'guide') {
      let rows = [
        ['gas', 'W  /  ↑', 'RT'],
        ['brake', 'S  /  ↓', 'LT'],
        ['steer', 'A D  /  ← →', this.ar ? 'العصا اليسرى' : 'Left stick'],
        ['drift', 'SPACE', 'A'],
        ['boost', 'SHIFT', 'X'],
        ['view', 'C', 'Y'],
        ['rear', 'Q', 'LB'],
        ['reset', 'R', 'B'],
        ['pauseAction', 'ESC  /  P', 'MENU'],
      ]
      if (g.touch)
        html =
          '<small class="caption">' +
          l('thumbMode') +
          '</small>' +
          ['drivingTip', 'handsFree', 'phoneView', 'recordTip', 'hint', 'ghostHint']
            .map((k) => '<p>' + l(k) + '</p>')
            .join('') +
          menu('credits', 'right') +
          action('back', 'left', 'back')
      else
        html =
          '<small class="caption">' +
          l('keyboard') +
          '  /  ' +
          l('gamepad') +
          '</small>' +
          rows
            .map(
              ([a, b, c]) =>
                '<div class="helpRow"><span>' +
                l(a) +
                '</span><b>' +
                b +
                ' &nbsp; · &nbsp; ' +
                c +
                '</b></div>'
            )
            .join('') +
          '<p>' +
          l('hint') +
          '</p><p>' +
          l('ghostHint') +
          '</p><p>' +
          l('shortcut') +
          ' ' +
          l('filmKey') +
          ' ' +
          l('garageKey') +
          '</p>' +
          menu('credits', 'right') +
          action('back', 'left', 'back')
    } else if (k === 'credits') {
      title = this.ar ? 'الصانع' : 'Creator'
      html = about(this.ar) + action('back', 'left', 'back')
    } else if (k === 'pause') {
      html =
        '<p>' +
        this.choice('mode') +
        ' &nbsp; / &nbsp; ' +
        timeStr(r.clock) +
        '</p>' +
        action('resume', 'resume') +
        (g.touch && g.state === 'run' ? menu('recover', 'restart', 'reset') : '') +
        menu('restart', 'restart') +
        (g.film?.last >= 2 ? menu('replay', 'film') : '') +
        menu('photo', 'cam') +
        menu('setup', 'tune') +
        menu('guide', 'pad') +
        menu('menu', 'home')
    } else if (k === 'result') {
      title = l(
        r.trial
          ? g.pb
            ? 'newBest'
            : 'complete'
          : r.rank === 1
            ? 'victory'
            : r.rank < 4
              ? 'podium'
              : 'complete'
      )
      let stats = [
        [r.trial ? 'yourBest' : 'score', r.trial ? timeStr(g.record?.time ?? r.you.done) : r.rank + ' / 6'],
        ['high', speedKmh(r.maxSpeed) + ' ' + l('speedUnit')],
        ['sliding', round(r.drifted) + ' ' + l('m')],
        ['clean', r.hits],
      ]
      html =
        '<b class="resultTime">' +
        timeStr(r.you.done) +
        '</b><small class="caption">' +
        (g.pb
          ? g.saved
            ? l('newBest') + ' · ' + l('local')
            : l('unsaved')
          : l('best') + ' ' + timeStr(g.record?.time)) +
        '</small><div class="table">' +
        stats.map(([name, n]) => '<div>' + l(name) + '<b>' + n + '</b></div>').join('') +
        '</div>' +
        action('restart', 'restart', 'playAgain') +
        menu('replay', 'film') +
        menu('photo', 'cam') +
        menu('menu', 'home')
    }
    if ((k === 'pause' || k === 'result') && g.clips) {
      const clipAction = g.clips.active
        ? menu('record', 'record', 'stopRec')
        : g.clips.clips.length
          ? menu('library', 'library', 'clips')
          : ''
      html = html.replace(menu('menu', 'home'), clipAction + menu('menu', 'home'))
    }
    set('dialogtitle', title)
    $('content').innerHTML = html
    if (!keep) {
      $('card').scrollTop = 0
      this.select = -1
    } else this.focus(0)
  }
  list() {
    const g = this.game
    return [
      ...document.querySelectorAll(
        g.panel
          ? '#content button'
          : g.state === 'menu'
            ? '#play,#garageBtn,#setupBtn,#raceLabel,#weather,#home nav button'
            : g.state === 'garage'
              ? '#garage button'
              : '#photoHud button'
      ),
    ].filter((el) => el.offsetWidth)
  }
  focus(d) {
    let opts = this.list()
    if (!opts.length) return
    if (!this.game.panel && this.game.state === 'menu') {
      const order = [
        'play',
        'garage',
        'setup',
        'next',
        'conditions',
        'record',
        'library',
        'preview',
        'lang',
        'audio',
        'guide',
        'full',
      ]
      opts.sort((a, b) => order.indexOf(a.dataset.a) - order.indexOf(b.dataset.a))
    }
    if (this.select < 0) this.select = 0
    else this.select = (this.select + opts.length + d) % opts.length
    let o = opts[this.select]
    o.focus({ preventScroll: true })
    if (this.game.panel) o.scrollIntoView({ block: 'nearest' })
  }
  movie() {
    let g = this.game,
      show = g.movie,
      l = (k) => this.l(k)
    set('movieTitle', l(show.preview ? 'preview' : 'replayTitle'))
    set(
      'filmLens',
      show.style < 5
        ? l(['director', 'quarter', 'drone', 'front', 'trackside'][show.style])
        : this.choice('view', [4, 5, 2, 0][show.style - 5])
    )
    const fmt = (t) => floor(t / 60) + ':' + String(floor(t) % 60).padStart(2, '0')
    set('filmTime', fmt(show.time) + ' / ' + fmt(show.duration))
    let progress = show.time / show.duration
    $('scrub').value = 1000 * progress
    $('scrub').style.setProperty('--progress', 100 * progress + '%')
    let toggle = show.playing ? 'pause' : 'resume'
    if ($('filmPlay').dataset.i !== toggle) {
      $('filmPlay').dataset.i = toggle
      $('filmPlay').innerHTML = icon(toggle)
    }
    $('cinema').classList.toggle(
      'dim',
      !!(show.hide || (show.playing && !g.clips?.active && performance.now() - g.movieActive > 3300))
    )
  }
  notice(t, ms = 1700) {
    set('notice', t)
    $('notice').hidden = false
    clearTimeout(this.noticeTime)
    this.noticeTime = setTimeout(() => ($('notice').hidden = true), ms)
  }
  ready(r) {
    $('trackLine').innerHTML =
      '<em></em>' +
      r.check.map((d) => '<span style="left:' + (100 * (d + GRID)) / raceDistance + '%"></span>').join('')
    this.meter = $('trackLine').querySelector('em')
    this.key = null
    this.pulse = 0
    this.select = -1
    $('pop').hidden = true
    $('flash').style.opacity = 0
    set('rankTitle', this.l(r.trial ? 'progress' : 'rank'))
    set('total', r.trial ? '%' : '/ 6')
    set('pb', this.game.record?.time ? this.l('best') + '  ' + timeStr(this.game.record.time) : '')
    set('ready', '')
    set('prompt', '')
    set('drift', '')
  }
  message(a, b, c = 'var(--acid)') {
    let p = $('pop')
    p.hidden = false
    p.querySelector('b').textContent = a
    p.querySelector('small').textContent = b
    p.style.color = c
    p.style.opacity = 1
    this.pulse = 1.91
  }
  turn(r, c) {
    let t = r.turns[r.turnIndex],
      d = t ? t.d - c.d : DIST - c.d,
      turn = !!t
    let mag = t ? abs(t.k) : 0,
      dir = t?.k > 0 ? 1 : -1
    let sev = mag > 0.022 ? 2 : mag > 0.012 ? 1 : 0
    let el = $('navigator')
    el.hidden = d > 228 || (!turn && d > 400)
    if (el.hidden) return
    if (this.key !== r.turnIndex) {
      this.key = r.turnIndex
      set(
        'turnName',
        turn
          ? this.l(['turn', 'hard', 'hairpin'][sev]) + ' · ' + this.l(dir > 0 ? 'right' : 'left')
          : this.l('finish')
      )
      let style = [
        'M7 27 L7 20 Q7 8 24 8 M17 2 L24 8 17 14',
        'M7 27 L7 12 Q7 7 12 7 H24 M17 1 L24 7 17 13',
        'M6 27 V12 C6 -1 24 -1 24 12 V23 M18 17 L24 24 30 17',
      ][sev]
      $('arrow').innerHTML = turn
        ? '<svg viewBox="-1 -1 34 34"><path transform="' +
          (dir < 0 ? 'translate(32 0) scale(-1 1)' : '') +
          '" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none" d="' +
          style +
          '"/></svg>'
        : icon('flag')
    }
    let warn = turn && c.v > r.ref(c.d + 6) * 1.085
    set(
      'turnSpeed',
      d < 7
        ? warn
          ? this.l('brake')
          : turn
            ? round(sqrtSpeed(t.k)) + ' ' + this.l('speedUnit').toLowerCase()
            : this.l('finish')
        : round(d / 5) * 5 + ' ' + this.l('m') + (warn ? '  ·  ' + this.l('brake') : '')
    )
    let color = warn ? '#ff7852' : sev === 2 ? '#ffbd45' : 'var(--acid)'
    el.style.setProperty('--accent', color)
    $('turnSpeed').style.color = warn ? color : 'white'
  }
  hud(dt) {
    let g = this.game,
      r = g.race,
      c = r.you
    $('hud').classList.toggle('seat', g.s.view === 5 && !g.input.look && g.state === 'run')
    let pct = clamp((c.d + GRID) / raceDistance)
    let section = this.choice('sector', r.dir === 1 ? r.splits.length : 4 - r.splits.length)
    set('place', r.trial ? floor(pct * 100) : r.rank)
    set('timer', timeStr(r.clock))
    set('speed', speedKmh(c.v))
    set('gear', c.gear)
    set('area', section)
    set(
      'left',
      DIST - c.d > 999
        ? ((DIST - max(0, c.d)) / 1000).toFixed(2) + ' ' + this.l('km')
        : max(0, round(DIST - c.d)) + ' ' + this.l('m')
    )
    this.meter.style.width = pct * 100 + '%'
    $('rev').firstChild.style.clipPath = 'inset(0 ' + (1 - rev(c.v, c.gear)) * 100 + '% 0 0)'
    $('bar').firstChild.style.width = c.charge * 100 + '%'
    $('nitro').classList.toggle('firing', c.boost)
    let t = g.state === 'count' ? Math.ceil(g.count) : r.clock < 0.74 ? this.l('go') : ''
    set('ready', t)
    set(
      'prompt',
      c.v < 0.4 && r.clock < 14 && (!g.input.gas || r.clock === 0)
        ? this.l(g.gamepad ? 'controllerHold' : g.touch ? 'touchHold' : 'hold')
        : ''
    )
    set(
      'drift',
      r.combo > 5
        ? this.l('drift') +
            (this.ar ? '  \u2066+' : '  +') +
            round(r.combo) +
            (this.ar ? '\u2069 ' : ' ') +
            this.l('m')
        : c.boost
          ? this.l('boost')
          : ''
    )
    $('flash').style.opacity = g.shake * 1.59
    if (this.pulse > 0) {
      this.pulse -= dt
      $('pop').style.opacity = clamp(this.pulse * 3.2)
      if (this.pulse <= 0) $('pop').hidden = true
    }
    this.turn(r, c)
    this.map(r)
  }
  map(r) {
    const cv = $('navmap'),
      ctx = cv.getContext('2d')
    ctx.clearRect(0, 0, 510, 450)
    let a = r.you,
      p = a.p,
      scale = 1.16
    let co = p.rx,
      si = p.rz
    let xy = (q) => [
      255 + scale * ((q.x - p.x) * co + (q.z - p.z) * si),
      298 + scale * ((q.z - p.z) * co - (q.x - p.x) * si),
    ]
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    let end = min(a.d + 481, DIST)
    const point = { x: 0, z: 0 }
    function vertex(d) {
      mapPoint(d, r.dir, point)
      const x = point.x - p.x,
        z = point.z - p.z
      ctx.lineTo(255 + scale * (x * co + z * si), 298 + scale * (z * co - x * si))
    }
    for (let d = a.d - 150; d <= end; d += 4) vertex(d)
    vertex(end)
    ctx.strokeStyle = '#03171cbd'
    ctx.lineWidth = 22
    ctx.stroke()
    ctx.strokeStyle = '#e8f8f8'
    ctx.lineWidth = 9
    ctx.stroke()
    ctx.beginPath()
    for (let d = a.d; d <= end; d += 4) vertex(d)
    ctx.strokeStyle = '#cbff1e'
    ctx.lineWidth = 8
    ctx.stroke()
    function dot(q, color, rad = 10) {
      let [x, y] = xy(q)
      ctx.beginPath()
      ctx.arc(x, y, rad, 0, TAU)
      ctx.fillStyle = color
      ctx.fill()
      ctx.strokeStyle = '#061a20'
      ctx.lineWidth = 3.5
      ctx.stroke()
    }
    if (DIST - a.d < 460) dot(route(DIST, 0, r.dir), 'white', 14)
    for (let c of r.cars) if (c !== a && abs(c.d - a.d) < 412) dot(c.p, '#ff8849')
    ctx.save()
    ctx.translate(255, 298)
    ctx.rotate(a.angle)
    ctx.beginPath()
    ctx.moveTo(0, -23)
    ctx.lineTo(17, 18)
    ctx.lineTo(0, 11)
    ctx.lineTo(-17, 18)
    ctx.closePath()
    ctx.fillStyle = '#54ffea'
    ctx.fill()
    ctx.strokeStyle = '#061c20'
    ctx.lineWidth = 4.5
    ctx.stroke()
    ctx.restore()
    if (!this.mapFade) {
      const fade = (this.mapFade = ctx.createRadialGradient(255, 225, 115, 255, 225, 224))
      fade.addColorStop(0, '#000')
      fade.addColorStop(1, '#0000')
    }
    ctx.fillStyle = this.mapFade
    ctx.globalCompositeOperation = 'destination-in'
    ctx.fillRect(0, 0, 510, 450)
    ctx.globalCompositeOperation = 'source-over'
  }
}
