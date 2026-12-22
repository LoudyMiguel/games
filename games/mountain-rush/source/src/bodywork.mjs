import { PI, abs, cos, sin, sqrt, mix, clamp, min, max, smooth, exp, pow } from './core.mjs'
import { steps, curve, station, blend, roundedRect } from './coach.mjs'

export const models = ['Saqr GT', 'Barq R', 'Nimr']
export const axleZ = [-1.428, 1.38]
export const sides = [-1, 1]
export const base = 0.158
const tables = [
  // Longitudinal stations in metres. Half track of the skin, deck centre,
  // fender crest and shoulder are specified independently.
  [
    [-2.402, 0.964, 0.586, 0.643, 0.584],
    [-2.338, 0.979, 0.632, 0.67, 0.633],
    [-2.08, 1.004, 0.674, 0.755, 0.709],
    [-1.76, 1.018, 0.708, 0.854, 0.773],
    [-1.47, 1.031, 0.74, 0.899, 0.827],
    [-1.26, 1.027, 0.766, 0.887, 0.812],
    [-1.01, 1.001, 0.798, 0.845, 0.765],
    [-0.75, 0.964, 0.822, 0.822, 0.737],
    [-0.13, 0.948, 0.847, 0.817, 0.742],
    [0.24, 0.961, 0.831, 0.842, 0.755],
    [0.67, 1.01, 0.833, 0.897, 0.81],
    [0.98, 1.062, 0.841, 0.96, 0.857],
    [1.36, 1.092, 0.88, 1.001, 0.883],
    [1.65, 1.084, 0.922, 0.991, 0.892],
    [1.95, 1.051, 0.958, 0.979, 0.885],
    [2.18, 1.012, 0.963, 0.974, 0.884],
    [2.303, 0.995, 0.985, 0.969, 0.867],
    [2.343, 0.985, 0.951, 0.927, 0.845],
  ],
  [
    [-2.415, 0.958, 0.452, 0.588, 0.523],
    [-2.317, 0.989, 0.492, 0.631, 0.575],
    [-2.09, 1.015, 0.583, 0.711, 0.65],
    [-1.73, 1.039, 0.665, 0.834, 0.782],
    [-1.461, 1.045, 0.701, 0.874, 0.81],
    [-1.27, 1.036, 0.739, 0.852, 0.802],
    [-1.01, 0.994, 0.759, 0.809, 0.745],
    [-0.63, 0.949, 0.762, 0.78, 0.718],
    [-0.05, 0.93, 0.757, 0.766, 0.71],
    [0.36, 0.958, 0.746, 0.79, 0.718],
    [0.67, 1.013, 0.746, 0.879, 0.779],
    [1.032, 1.089, 0.759, 0.974, 0.844],
    [1.27, 1.108, 0.796, 0.994, 0.856],
    [1.55, 1.107, 0.843, 0.973, 0.865],
    [1.87, 1.083, 0.89, 0.944, 0.859],
    [2.166, 1.04, 0.938, 0.932, 0.83],
    [2.246, 1.018, 0.922, 0.906, 0.811],
  ],
  [
    [-2.457, 0.958, 0.735, 0.756, 0.667],
    [-2.363, 0.981, 0.78, 0.808, 0.705],
    [-2.08, 1.005, 0.823, 0.835, 0.759],
    [-1.69, 1.025, 0.859, 0.897, 0.816],
    [-1.419, 1.029, 0.865, 0.913, 0.838],
    [-1.065, 1.003, 0.852, 0.872, 0.812],
    [-0.709, 0.977, 0.837, 0.852, 0.784],
    [-0.12, 0.96, 0.83, 0.84, 0.778],
    [0.54, 0.984, 0.851, 0.881, 0.789],
    [0.936, 1.06, 0.896, 0.958, 0.848],
    [1.336, 1.097, 0.935, 1.012, 0.903],
    [1.663, 1.079, 0.958, 1.007, 0.901],
    [1.961, 1.047, 0.939, 0.973, 0.886],
    [2.225, 1.006, 0.95, 0.955, 0.877],
    [2.361, 0.973, 1.005, 1.012, 0.896],
    [2.404, 0.96, 0.968, 0.974, 0.882],
  ],
]
export const dims = (z, model = 0) => station(tables[model], z)
const rise = (x, a, w) => exp(-((x - a) * (x - a)) / (w * w))

export class Shape {
  constructor(t) {
    this.t = t
    this.a = tables[t][0][0]
    this.b = tables[t].at(-1)[0]
    this.fascia = t === 1 ? 0.214 : t === 0 ? 0.194 : 0.155
    this.tail = t === 1 ? 0.224 : 0.157
    this.rows = steps(86, (u) => mix(this.a, this.b, u))
    for (let z of axleZ) {
      this.rows = this.rows.filter((x) => abs(z - x) > 0.459)
      this.rows.push(
        z - 0.452,
        z - 0.44,
        z - 0.425,
        ...steps(32, (u) => z - 0.415 * cos(u * PI)),
        z + 0.425,
        z + 0.44,
        z + 0.452
      )
    }
    for (let [z] of tables[t]) if (this.rows.every((v) => abs(v - z) > 0.006)) this.rows.push(z)
    this.rows.sort((a, b) => a - b)
  }
  d(z) {
    return dims(z, this.t)
  }
  // Return the physical station after sweeping the front and rear corners.
  warp(z, q, y) {
    const c = abs(q),
      curve = 0.23 * c * c + 0.77 * c ** 5
    return (
      z +
      (this.fascia * curve + 0.064 * smooth(0.46, 0.155, y)) * smooth(this.a + 0.478, this.a, z) -
      (this.tail * curve + 0.055 * smooth(0.615, 0.202, y)) * smooth(this.b - 0.44, this.b, z)
    )
  }
  deck(q, z, d = this.d(z)) {
    const [, w, h, crest, belt] = d,
      a = abs(q)
    const f = smooth(0.1, 0.82, a),
      cap = smooth(0.835, 1, a)
    let y = mix(mix(h, crest, f), belt, cap)
    const front = smooth(-0.47, -1.06, z) * smooth(this.a, this.a + 0.26, z)
    const rear = smooth(0.24, 1.12, z) * smooth(this.b, this.b - 0.38, z)
    if (this.t === 0) {
      const rib = 0.581 + 0.054 * (z + 1.5)
      y +=
        front *
        (0.016 * rise(a, rib, 0.056) - 0.029 * rise(a, rib - 0.102, 0.117) - 0.02 * rise(a, 0.678, 0.069))
      y -= 0.024 * rear * rise(a, 0.52, 0.11)
    } else if (this.t === 1) {
      const rib = 0.46 + 0.196 * (z + 1.62)
      y += front * (-0.066 * rise(a, rib, 0.18) + 0.014 * rise(a, rib + 0.161, 0.044))
      y -= 0.035 * rear * rise(a, 0.58, 0.185)
    } else {
      y +=
        front *
        (0.06 * (1 - smooth(0.26, 0.39, a)) + 0.012 * rise(a, 0.465, 0.059) - 0.024 * rise(a, 0.558, 0.14))
      y -= 0.02 * rear * rise(a, 0.48, 0.12)
    }
    return [w * q, y, this.warp(z, q, y)]
  }
  over(x, z, bias = 0) {
    const d = this.d(z),
      p = this.deck(x / d[1], z, d)
    p[1] += bias
    return p
  }
  arch(z) {
    const e = min(abs(z - axleZ[0]), abs(z - axleZ[1]))
    return e > 0.415 ? mix(0.37, base, smooth(0.415, 0.452, e)) : 0.37 + sqrt(max(0, 0.415 ** 2 - e * e))
  }
  // Side skin follows the running boards, the arch lips and the
  // changing shoulder. All shut lines and trim use the same mapping.
  side(s, z, y, bias = 0, d = this.d(z)) {
    const [, w, , , belt] = d,
      ty = clamp((belt - y) / (belt - base))
    const e = min(abs(z - axleZ[0]), abs(z - axleZ[1]))
    const gap = sqrt(e * e + max(0, y - 0.37) ** 2) - 0.415
    const ft = 1 - smooth(0.001, 0.139, gap)
    const k = smooth(-1.17, -0.738, z) * smooth(1.169, 0.62, z)
    const cut = this.t === 1 ? 0.061 + 0.095 * smooth(0.002, 0.406, z) : this.t === 0 ? 0.076 : 0.048
    const fold = [0.63, 0.5, 0.59][this.t] + 0.113 * z
    let x =
      w -
      0.032 * ty -
      0.048 * ty * ty +
      0.009 * rise(ty, 0.137, 0.09) * smooth(0, 0.06, ty) -
      k * (cut * rise(ty, fold, 0.26) + 0.027 * smooth(0.22, 0.86, ty)) +
      0.009 * rise(ty, 0.93, 0.055)
    x = mix(x, w + 0.018 * (1 - smooth(0.005, 0.041, gap)) - 0.022 * ty, ft)
    return [s * (x + bias), y, this.warp(z, 1, y)]
  }
  end(dir, q, y, lip = 0) {
    const z = dir < 0 ? this.a : this.b,
      d = this.d(z)
    const w = mix(d[1], abs(this.side(1, z, y, 0, d)[0]), smooth(0.63, 1, abs(q)))
    return [w * q, y, this.warp(z, q, y) + dir * lip]
  }
}

export function shell(c, h) {
  const { a, b, t, rows } = h
  // Keep the upper skin continuous across the bonnet. Extra samples close
  // to each edge resolve the sharp change of direction at the wheel arch.
  c.patch(
    'paint',
    rows.map((z) => {
      const d = h.d(z)
      return steps(48, (u) => h.deck(sin((u - 0.5) * PI), z, d))
    }),
    true
  )
  for (const s of sides) {
    c.patch(
      'paint',
      rows.map((z) => {
        const d = h.d(z),
          y = h.arch(z)
        return [
          0, 0.047, 0.089, 0.139, 0.196, 0.25, 0.298, 0.348, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8,
          0.85, 0.884, 0.926, 0.971, 1,
        ].map((v) => h.side(s, z, mix(y, d[4], v), 0, d))
      }),
      s < 0
    )
    // Folded hem, enclosed wheel wells, recessed inner skin and arch liner.
    c.patch(
      'black',
      rows.map((z) => {
        const y = h.arch(z),
          p = h.side(s, z, y)
        return [p, [p[0] - s * 0.036, y - 0.012, p[2]], [s * 0.581, y - 0.007, p[2]], [s * 0.581, base, p[2]]]
      })
    )
    for (let center of axleZ) {
      const lip = rows.filter((z) => abs(z - center) < 0.454)
      c.patch(
        t === 1 ? 'carbon' : 'paint',
        lip.map((z) => {
          const y = h.arch(z),
            sn = (z - center) / 0.415,
            cs = max(0, y - 0.37) / 0.415
          return [
            [0, -0.002],
            [0.005, 0.004],
            [0.017, 0.003],
            [0.024, -0.001],
          ].map(([r, k]) => h.side(s, z + r * sn, y + r * cs, k))
        })
      )
      const path = lip.map((z) => h.side(s, z, h.arch(z) - 0.006, -0.004))
      c.line('black', path, 0.009, 5)
    }
    door(c, h, s)
    mirror(c, h, s)
    sill(c, h, s)
  }
  c.cuboid('black', [0, 0.156, 0], [0.608, 0.036, 2.13])
  // Tapered edges, sealed behind front and rear bumpers.
  for (const end of [a, b]) {
    let d = end < 0 ? 1 : -1
    c.grid('carbon', 22, 3, (u, v) => {
      const z = end + d * v * 0.366,
        side = h.side(1, z, base)
      return [side[0] * (2 * u - 1), base - 0.004, h.warp(z, 2 * u - 1, base)]
    })
  }
}
function sill(c, h, s) {
  const { t } = h
  const rail = (u, layer) => {
    const z = mix(-0.974, 0.919, u)
    const rise = smooth(t === 1 ? 0.433 : 0.646, 1, u),
      tip = smooth(0.246, 0, u)
    const step = t === 1 ? 0.111 : t === 0 ? 0.057 : 0.023
    const w = 0.971 + u * 0.017 + tip * 0.025 + rise * 0.091
    let base = [
      [0.735, 0.158],
      [w - 0.076, 0.149],
      [w, 0.139],
      [w + 0.029, 0.118],
      [w + 0.027, 0.101],
      [w - 0.022, 0.093],
      [0.687, 0.099],
    ]
    let lip = [
      [0.724, 0.171 + rise * step],
      [w - 0.12, 0.181 + rise * step],
      [w - 0.028, 0.155 + rise * step * 0.76],
      [w - 0.01, 0.139],
      [0.79, 0.135],
    ]
    return (layer ? lip : base).map(([x, y]) => [s * x, y, z])
  }
  for (let k of [0, 1]) {
    const mat = k === 0 ? 'carbon' : t === 1 ? 'satin' : 'paint'
    const strips = steps(23, (u) => rail(u, k))
    c.patch(mat, strips)
    for (let end of [strips[0], strips.at(-1)]) c.flat(mat, end)
  }
  if (t === 1) {
    const flange = [
      [-0.068, 0.144],
      [0.293, 0.198],
      [0.691, 0.289],
      [0.866, 0.354],
      [0.901, 0.214],
      [0.878, 0.155],
      [0.642, 0.126],
    ]
    c.plate(
      'carbon',
      flange.map(([z, y]) => [s * (1.014 + 0.034 * z), y, z]),
      [-s * 0.052, 0, 0],
      0
    )
    c.line(
      'satin',
      flange.slice(0, 4).map(([z, y]) => [s * (1.014 + 0.034 * z), y, z]),
      0.006,
      5,
      4
    )
  }
}
function door(c, h, s) {
  const { t } = h
  let front = [-0.907, -0.926, -0.786][t],
    aft = [0.687, 0.51, 0.77][t]
  let line = [
    [front + 0.045, h.d(front)[4]],
    [front, 0.646],
    [front + 0.043, 0.39],
    [front + 0.126, 0.246],
    [-0.381, 0.226],
    [0.13, 0.233],
    [aft - 0.112, 0.284],
    [aft - 0.052, 0.433],
    [aft, 0.682],
    [aft - 0.015, h.d(aft)[4]],
  ]
  c.line(
    'black',
    steps(53, (u) => {
      let [z, y] = curve(line, u)
      return h.side(s, z, y, 0.001)
    }),
    0.00355,
    4
  )
  for (let z of [front + 0.045, aft - 0.015]) {
    c.line(
      'black',
      steps(7, (u) => h.deck(s * (1 - u * 0.189), z + 0.008 * u)),
      0.00345,
      4
    )
  }
  const handleZ = aft - 0.23,
    H = h.d(handleZ)[4] - 0.057
  const handle = (z, y, d) => h.side(s, z, y, d)
  for (const [m, w, b, bias] of [
    ['black', 0.184, 0.037, 0.003],
    ['satin', 0.149, 0.022, 0.008],
    ['silver', 0.122, 0.004, 0.011],
  ]) {
    const edges = roundedRect(
      handleZ,
      H + (m === 'silver' ? 0.008 : 0),
      w,
      b,
      b * 0.489,
      (z, y) => handle(z, y, bias),
      4
    )
    c.face(m, edges)
  }
  const intake = (P, offset) => {
    c.grid('black', 12, 12, (u, v) => {
      const [z, y] = blend(curve(P[0], u), curve(P[1], u), v)
      return h.side(s, z, y, offset + 0.006)
    })
  }
  if (t === 2) {
    let P = [
      [
        [-0.901, 0.714],
        [-0.632, 0.678],
        [-0.415, 0.635],
      ],
      [
        [-0.848, 0.517],
        [-0.602, 0.539],
        [-0.398, 0.62],
      ],
    ]
    intake(P, 0.004)
    for (let i = 0; i < 3; i++) {
      c.grid('silver', 2, 7, (u, v) => {
        const [z, y] = blend(
          curve(P[0], 0.08 + i * 0.238 + 0.04 * u),
          curve(P[1], 0.158 + i * 0.238 + 0.04 * u),
          v
        )
        return h.side(s, z, y, 0.014 + sin(PI * u) * 0.013)
      })
    }
  } else {
    let P =
      t === 1
        ? [
            [
              [0.239, 0.548],
              [0.515, 0.67],
              [0.832, 0.79],
              [0.992, 0.829],
            ],
            [
              [0.258, 0.495],
              [0.485, 0.326],
              [0.724, 0.248],
              [0.868, 0.334],
            ],
          ]
        : [
            [
              [0.52, 0.355],
              [0.66, 0.537],
              [0.823, 0.604],
              [0.927, 0.617],
            ],
            [
              [0.613, 0.291],
              [0.744, 0.239],
              [0.839, 0.237],
              [0.896, 0.252],
            ],
          ]
    intake(P, 0.005)
    c.grid('carbon', 10, 5, (u, v) => {
      const j = Math.round(v * 5),
        k = curve(P[0], u),
        [z, y] = blend(k, curve(P[1], u), [0.062, 0.025, 0, -0.027, -0.071, -0.116][j])
      return h.side(s, z, y, [0.004, 0.025, 0.039, 0.037, 0.015, -0.012][j] * sin(PI * u) + 0.005)
    })
    c.grid('paint', 10, 10, (u, v) => {
      const [z, y] = blend(curve(P[0], 0.77 + 0.23 * v), curve(P[1], 0.71 + 0.29 * v), u)
      const aft = h.side(s, z, y, 0.016)
      const lip = h.side(s, z - 0.014, y)
      const x = mix(abs(lip[0]) + 0.02 + 0.051 * sin(PI * u), abs(aft[0]) - 0.026 * v * v, v)
      return [x * s, y, lip[2] + 0.017 * v]
    })
    if (t === 0) {
      for (let k = 0; k < 3; k++)
        c.grid('carbon', 7, 2, (u, v) => {
          const [z, y] = blend(
            curve(P[0], 0.361 + 0.436 * u),
            curve(P[1], 0.333 + 0.436 * u),
            0.35 + 0.198 * k + 0.047 * v
          )
          return h.side(s, z, y, 0.027 + sin(PI * v) * 0.004)
        })
      // Air extractor behind the leading arch.
      const slot = [
        [
          [-0.992, 0.684],
          [-0.823, 0.674],
          [-0.666, 0.694],
        ],
        [
          [-0.944, 0.476],
          [-0.806, 0.499],
          [-0.663, 0.683],
        ],
      ]
      intake(slot, 0.005)
      for (let j = 0; j < 3; j++)
        c.grid('satin', 9, 2, (u, v) => {
          const [z, y] = blend(
            curve(slot[0], 0.046 + 0.818 * u),
            curve(slot[1], 0.041 + 0.818 * u),
            0.164 + 0.274 * j + 0.048 * v
          )
          return h.side(s, z, y, 0.025 - 0.009 * v)
        })
    }
  }
}
function mirror(c, h, s) {
  const t = h.t,
    z = [-0.648, -0.768, -0.482][t],
    y = [0.918, 0.856, 0.955][t]
  const stem = [
    [s * 0.826, y - 0.112, z + 0.098],
    [s * 0.896, y - 0.069, z + 0.043],
    [s * 0.984, y - 0.035, z + 0.018],
    [s * 1.025, y, z],
  ]
  c.line('satin', stem, (u) => mix(0.038, 0.021, sin(PI * u)), 7, 3)
  const pt = (a, r, b) => [
    s * (1.026 + 0.132 * r * cos(a)),
    y + 0.065 * r * sin(a) + 0.016 * r * cos(a),
    z + b + 0.064 * r * cos(a),
  ]
  const lens = (r, b) => steps(18, (u) => pt(u * 2 * PI, r, b))
  c.patch(
    t === 0 ? 'carbon' : 'paint',
    [
      [0.015, -0.107],
      [0.465, -0.099],
      [0.843, -0.06],
      [1, -0.014],
      [0.988, 0.023],
      [0.924, 0.041],
    ].map(([r, b]) => lens(r, b))
  )
  c.patch('black', [lens(0.924, 0.04), lens(0.866, 0.046), lens(0.793, 0.036), lens(0.004, 0.035)])
  c.patch('mirror', [lens(0.821, 0.041), lens(0.52, 0.044), lens(0.004, 0.047)])
  c.grid('silver', 9, 1, (u, v) => pt(mix(-1.14, -0.06, u), 1.006, 0.009 * v - 0.016))
}
