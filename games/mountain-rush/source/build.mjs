// Builds the game into the folder above: ../index.html, ../js/game.js, ../css/game.css.
// Pictures, sounds and terrain stay as separate files in ../assets. `node build.mjs debug` also exposes window.game.
import { readFileSync as read, writeFileSync as write, readdirSync, statSync } from 'node:fs'
import { relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const debug = process.argv.includes('debug')
const root = fileURLToPath(new URL('..', import.meta.url))
let total = 0
const files = {
  name: 'game-files',
  setup(b) {
    b.onLoad({ filter: /[\\/]assets[\\/].+\.(bin|wav|mp3|webp|jpg|png)$/ }, ({ path }) => {
      const bytes = statSync(path).size
      total += bytes
      const url = './' + relative(root, path).split(sep).join('/')
      return { contents: 'export default ' + JSON.stringify(url + '?b=' + bytes), loader: 'js' }
    })
  },
}
const out = await build({
  entryPoints: ['src/main.mjs'],
  write: false,
  bundle: true,
  format: 'iife',
  plugins: [files],
  define: { DEBUG: String(debug) },
  minify: !debug,
  target: 'es2021',
  legalComments: 'none',
  charset: 'utf8',
})
write('../js/game.js', '/* Mountain Rush, adapted from Fayfa Rush (MIT). Three.js (MIT). See CREDITS.md and licences/. */\n' + out.outputFiles[0].text)
const face = (name, file, weight, style = 'normal') =>
  `@font-face{font-family:${name};font-weight:${weight};font-style:${style};font-display:swap;src:url(../assets/fonts/${file}.woff2) format("woff2")}\n`
write(
  '../css/game.css',
  face('Outfit', 'outfit-latin-wght-normal', '100 900') +
    face('Cairo', 'cairo-arabic-wght-normal', '100 900') +
    face('Barlow', 'barlow-condensed-latin-800-italic', '800', 'italic') +
    face('Barlow', 'barlow-condensed-latin-700-normal', '700') +
    'body{margin:0;background:#082126}#world{width:100vw;height:100vh;display:block}\n' +
    read('src/ui.css', 'utf8')
)
write(
  '../index.html',
  `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<title>Mountain Rush</title>
<meta name="description" content="Race five rivals up a wet mountain road at sunset. Free 3D car racing in your browser, on phone or computer.">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover, user-scalable=no">
<meta name="theme-color" content="#081e22">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23082126'/%3E%3Cpath d='M4 24 13 9l5 8 3-5 7 12z' fill='%23dafa36'/%3E%3C/svg%3E">
<link rel="stylesheet" href="./css/game.css">
<script>window.gameBytes=${total}</script>
</head>
<body>
<div id="stage"><canvas id="world"></canvas>${read('src/ui.html', 'utf8')}</div>
<script src="./js/game.js"></script>
</body>
</html>
`
)
console.log((debug ? 'debug' : 'release') + ' build:', Math.round(out.outputFiles[0].text.length / 1024) + ' kB of script,', Math.round(total / 1024 / 1024) + ' MB of pictures and sounds')
