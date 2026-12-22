import { texture, cos, sin, PI, mix } from './core.mjs'
import { raceNumbers } from './finishes.mjs'

const cache = new Map()
const ivory = '#f5f6e9',
  ink = '#0b111b',
  gold = '#edbb67',
  acid = '#dfff36'
// One local metre is 400 design units. Mirror the swept panels on the
// opposite door but typeset the numbers, script and emblems independently.
function graphics(g, side, id, design, kit) {
  g.save()
  g.translate(1024, 512)
  g.scale(side, 1)
  g.translate(-1024, -512)
  const poly = (color, P) => {
    g.fillStyle = color
    g.beginPath()
    for (let [x, y] of P) g.lineTo(x, y)
    g.closePath()
    g.fill()
  }
  const line = (color, P, w) => {
    g.lineWidth = w
    g.strokeStyle = color
    g.beginPath()
    for (let [x, y] of P) g.lineTo(x, y)
    g.stroke()
  }
  const text = (label, font, x, y, color, stretch = 1) => {
    g.save()
    g.translate(x, y)
    g.scale(side * stretch, 1)
    g.fillStyle = color
    g.textAlign = 'center'
    g.font = font
    g.fillText(label, 0, 0)
    g.restore()
  }
  const emblem = (x, y, k, color) => {
    g.save()
    g.translate(x, y)
    g.scale(k, k)
    poly(color, [
      [-58, 19],
      [-27, -22],
      [-12, -22],
      [-39, 19],
    ])
    poly(color, [
      [-30, 19],
      [2, -24],
      [42, 19],
      [6, 19],
      [-5, 6],
      [14, 6],
      [2, -6],
      [-14, 19],
    ])
    g.restore()
  }
  const number = raceNumbers[id],
    name = ['S A Q R', 'B A R Q', 'N I M R'][design]
  const x0 = design === 1 ? 959 : design === 2 ? 1006 : 993
  const y0 = design === 1 ? 2 : design === 2 ? -17 : 0
  if (kit === 1) {
    // Works colours. A pinstripe unites both wheel arches with the
    // rocker and the three cuts in the upper rear quarter.
    poly(ink, [
      [28, 365],
      [264, 315],
      [505, 412],
      [773, 403],
      [1304, 358],
      [1524, 271],
      [1837, 259],
      [2048, 145],
      [2048, 508],
      [30, 508],
    ])
    poly('#192331', [
      [439, 462],
      [1204, 393],
      [1820, 203],
      [1546, 435],
    ])
    poly(ivory, [
      [312, 381],
      [778, 407],
      [1061, 391],
      [1307, 361],
      [1334, 362],
      [1059, 402],
      [792, 417],
    ])
    poly(acid, [
      [333, 369],
      [772, 401],
      [1071, 386],
      [937, 398],
      [693, 403],
    ])
    const r = design === 1 ? -28 : 0
    poly(ink, [
      [1069, 399],
      [1253, 320],
      [1556, 126 + r],
      [1724, 113 + r],
      [1394, 274],
      [1178, 404],
    ])
    poly(ink, [
      [1209, 389],
      [1728, 133 + r],
      [1831, 129 + r],
      [1542, 286],
      [1341, 361],
    ])
    poly(ink, [
      [1453, 333],
      [1830, 158 + r],
      [1991, 167 + r],
      [1741, 224],
      [1518, 367],
    ])
    poly(ivory, [
      [1189, 332],
      [1555, 115 + r],
      [1672, 108 + r],
      [1554, 121 + r],
    ])
    poly(acid, [
      [1444, 264],
      [1756, 138 + r],
      [1858, 138 + r],
      [1745, 146 + r],
    ])
    poly('#ffffff75', [
      [1533, 326],
      [1851, 183 + r],
      [1961, 175 + r],
      [1796, 215 + r],
    ])
    poly(ink, [
      [2048, 329],
      [1936, 246],
      [1791, 244],
      [1598, 373],
      [1618, 466],
      [2048, 461],
    ])
    for (let j = 0; j < 10; j++) {
      const x = 1144 + 12 * j
      line(
        '#dfff3699',
        [
          [x, 379 - j * 2],
          [x + 16, 361 - j * 2],
        ],
        3
      )
    }
    g.save()
    g.translate(x0, y0)
    const badge = [
      [-159, 391],
      [-102, 212],
      [133, 212],
      [89, 368],
      [-93, 391],
    ]
    poly(ink, badge)
    line(
      ivory,
      [
        [-151, 393],
        [-97, 219],
        [131, 219],
      ],
      3.5
    )
    poly(acid, [
      [-96, 211],
      [140, 211],
      [131, 237],
      [-105, 237],
    ])
    for (let i = 0; i < 3; i++)
      poly(ink, [
        [101 + i * 11, 216],
        [108 + i * 11, 216],
        [99 + i * 11, 233],
        [92 + i * 11, 233],
      ])
    text('F A Y F A   /   G T', 'italic 800 22px Barlow', -4, 232, ink)
    text(number, 'italic 800 177px Barlow', -13, 367, ivory, 1.13)
    g.restore()
    for (let j = 0; j < 3; j++) {
      const x = 186 + j * 22
      poly(ink, [
        [x - 54, 313],
        [x + 15, 249],
        [x + 32, 249],
        [x - 25, 313],
      ])
    }
    text(name, 'italic 800 29px Barlow', 1007, 441, ivory, 1.09)
    text('M O T O R S P O R T', '700 13px Barlow', 1154, 438, ivory)
    emblem(1887, 315, 0.715, ivory)
    line(
      ink,
      [
        [604, 211],
        [671, 220],
        [891, 226],
      ],
      4.5
    )
    poly(ink, [
      [138, 268],
      [172, 206],
      [332, 178],
      [381, 178],
      [193, 213],
    ])
    poly(ivory, [
      [181, 203],
      [298, 175],
      [473, 169],
      [302, 181],
    ])
  } else {
    // Peaks. Hand-drawn layers of relief with gold contour lines and
    // Arabic lettering under the lacquer.
    const pine = '#081e21'
    poly(pine, [
      [0, 387],
      [351, 312],
      [781, 366],
      [1002, 387],
      [1210, 340],
      [1541, 229],
      [2048, 281],
      [2048, 512],
      [0, 512],
    ])
    const ridge = [
      [36, 305],
      [201, 281],
      [272, 295],
      [414, 211],
      [646, 359],
      [777, 332],
      [917, 392],
      [1047, 371],
      [1286, 209],
      [1343, 248],
      [1576, 134],
      [1800, 266],
      [1869, 233],
      [2048, 265],
    ]
    poly(ivory, [...ridge, [2050, 411], [0, 397]])
    const cuts = ridge.map(([x, y], i) => [x - 11, y + 27 + 13 * cos(i * 2)])
    poly(pine, [...cuts, [2050, 428], [0, 428]])
    line(
      gold,
      ridge.map(([x, y]) => [x - 6, y - 7]),
      4.5
    )
    for (let i = 0; i < 17; i++) {
      const P = Array.from({ length: 131 }, (_, n) => {
        let x = n * 16
        const slope =
          82 * sin(x * 0.0043 - 2.43) +
          46 * sin(0.008 * x + 1) +
          23 * cos(0.005 * x - 2) +
          9 * cos(0.034 * x + 1.83) +
          6 * sin(0.073 * x + i * 0.203)
        return [x, 341 + i * 8.4 + slope * (1 - 0.034 * i) + i * 3 * sin(x * 0.009)]
      })
      line(i % 5 === 0 ? '#f4b858' : '#f9d58d8e', P, i % 5 === 0 ? 3.21 : 1.12)
    }
    let x = x0 + 4,
      y = 301 + y0
    for (let [r, c] of [
      [102, pine],
      [97, gold],
      [92, pine],
      [84, ivory],
    ]) {
      g.beginPath()
      g.arc(x, y, r, 0, 2 * PI)
      g.fillStyle = c
      g.fill()
    }
    text(number, 'italic 800 126px Barlow', x - 3, y + 44, pine)
    text('فيفاء', '700 47px Cairo', 1843, 352, ivory)
    text('F A Y F A', '700 19px Barlow', 1843, 378, gold)
    text(name, 'italic 800 29px Barlow', 981, 446, ivory, 1.22)
    emblem(204, 376, 0.633, ivory)
  }
  g.restore()
}
export function liveryMap(id, design, kit) {
  const key = id + 10 * design + 100 * kit
  if (!cache.has(key)) {
    const scale = id === 0 ? 1 : 0.5
    const map = texture(2048 * scale, 1024 * scale, (g) => {
      g.scale(scale, scale)
      graphics(g, 1, id, design, kit)
      g.translate(0, 512)
      graphics(g, -1, id, design, kit)
    })
    map.name = 'Livery ' + key
    cache.set(key, map)
  }
  return cache.get(key)
}
