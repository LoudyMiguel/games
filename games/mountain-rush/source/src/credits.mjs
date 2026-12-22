// The source links and license remain available even in the single-file build.
export const motors = [
  {
    id: 754775,
    title: 'Sports Car Accelerating/Speeding Up Fast - Exhaust',
    author: 'EvanBoyerman',
    link: 'https://freesound.org/people/EvanBoyerman/sounds/754775/',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    label: 'Load and coast',
  },
  {
    id: 640609,
    title: 'VEHCar_loud car starting and driving away_TK_SASSMKH8020.wav',
    author: 'tim.kahn',
    link: 'https://freesound.org/people/tim.kahn/sounds/640609/',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    label: 'Ignition and idle',
  },
]
export function about(ar) {
  const link = (s, href) => '<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + s + '</a>'
  const by = link('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')
  const stock = link('Poly Haven', 'https://polyhaven.com/license')
  const sounds = link('Freesound', 'https://freesound.org/')
  let html = `<div class="credits">
  <p dir="auto">${ar ? 'هذه اللعبة نسخة معدّلة من' : 'Mountain Rush is an adapted version of'} ${link('Fayfa Rush', 'https://github.com/n201n/fayfa-rush')} (MIT)${ar ? '، أعدّها' : ', prepared by'} Loudy Miguel. ${ar ? 'صانع اللعبة الأصلية:' : 'Creator of the original game:'}</p>
  <a class="creatorLink" href="https://x.com/NawafAi_" target="_blank" rel="noopener noreferrer" dir="ltr" aria-label="${ar ? 'حساب الصانع على منصة X' : 'Creator on X'} @NawafAi_">
   <svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-7.6 8.7L23 22h-6.7l-5.2-6.8L5.2 22H2l7.6-8.7L1.3 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.1 3.9h-2L17.7 20Z"/></svg>
   <span>@NawafAi_</span>
   <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
  </a>
  <div class="creditModel"><span>${ar ? 'النموذج المستخدم' : 'Model used'}</span><bdi dir="ltr">GPT 6.3 Astra . Codex</bdi></div>
  <h3>${ar ? 'المصادر' : 'Sources'}</h3>
  <div dir="ltr">`
  for (let { title, author, link: url } of motors)
    html += '<p>' + link(title, url) + '<br><strong>' + author + '</strong> &nbsp; · &nbsp; ' + by + '</p>'
  html +=
    '<p dir="auto">' +
    (ar
      ? 'تم تقطيع تسجيلات المحرك وتعديل الترددات والسرعة ومزجها وفق حركة السيارة.'
      : 'The recordings were trimmed, filtered, resampled, looped and mixed in response to your driving.') +
    '</p>'
  html += '<p>' + stock + ' &nbsp; · &nbsp; ' + sounds + ' &nbsp; · &nbsp; CC0</p>'
  html +=
    '<p dir="auto">' +
    (ar
      ? 'بيانات الارتفاعات من هيئة المسح الجيولوجي الأمريكية'
      : 'SRTM data courtesy of the U.S. Geological Survey') +
    ' &nbsp; · &nbsp; ' +
    link('Mapzen Terrain Tiles', 'https://registry.opendata.aws/terrain-tiles/') +
    '</p>'
  html += '<p>Three.js &nbsp; · &nbsp; Barlow Condensed &nbsp; · &nbsp; Cairo &nbsp; · &nbsp; Outfit</p>'
  return html + '</div></div>'
}
