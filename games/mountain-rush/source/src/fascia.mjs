import { PI, TAU, sin, cos, abs, mix, min, max, smooth, clamp, sqrt, pow } from './core.mjs'
import { steps, curve, blend, station, roundedRect } from './coach.mjs'
import { sides, base } from './bodywork.mjs'

export function edging(c, mat, f, P, r = 0.003, detail = 3, closed = false) {
  c.line(
    mat,
    steps((P.length - 1) * detail, (u) => f(...curve(P, u))),
    r,
    5,
    1,
    closed
  )
}
// Lay a curved strip between two contours specified in panel coordinates.
export function band(c, mat, f, A, B, n = 12, k = 2) {
  c.grid(mat, n, k, (u, v) => f(...blend(curve(A, u), curve(B, u), v)))
}
export function applique(c, mat, f, pts, x0, y0, scale = 0.9) {
  const a = pts.map(([x, y]) => f(x, y)),
    b = pts.map(([x, y]) => f(mix(x0, x, scale), mix(y0, y, scale)))
  c.join(mat, [a, b])
}
export function vent(c, f, rows, mat = 'grille', w = 14, h = 5) {
  c.grid(mat, w, h, (u, v) => {
    const [x, y] = blend(curve(rows[0], u), curve(rows[1], u), v)
    const p = f(x, y)
    return [...p, p[0] * 5.64 + p[2] * 0.52, p[1] * 5.64]
  })
}
// Build one continuous return on the bumper, followed by the inset
// optics. Keep the lamp and its lens in a common coordinate system.
export function frame(c, h, dir, s, ranges) {
  const t = h.t,
    z = dir < 0 ? h.a : h.b
  const upper = (u) => h.deck(u * s, z)[1]
  const back = dir > 0
  const lower = (u) =>
    back
      ? [
          0.596 + 0.063 * smooth(0.44, 0.94, u),
          0.643 + 0.041 * smooth(0.28, 0.932, u),
          0.634 + 0.046 * smooth(0.58, 0.99, u),
        ][t]
      : [
          0.448 + 0.029 * smooth(0.49, 1, u),
          0.335 + 0.111 * smooth(0.374, 0.98, u),
          0.477 + 0.02 * smooth(0.42, 1, u),
        ][t]
  const y0 = (u) => upper(u) - (back ? [0.057, 0.075, 0.059] : [0.059, 0.042, 0.072])[t]
  const depth = (u, d) => d * smooth(1, 0.923, u)
  const F = (u, v, d = 0) => h.end(dir, u * s, mix(y0(u), lower(u), v), depth(u, d - 0.039))
  const edge = (u, y, d) => h.end(dir, u * s, y, depth(u, d))
  const stations = steps(24, (u) => u)
  c.patch(
    'paint',
    stations.map((u) => [
      h.deck(u * s, z),
      edge(u, mix(upper(u), y0(u), 0.408), 0.012),
      edge(u, mix(upper(u), y0(u), 0.809), 0.012),
      edge(u, y0(u), 0.003),
      F(u, 0),
    ])
  )
  c.patch(
    'paint',
    stations.map((u) => [
      F(u, 1),
      edge(u, lower(u) - 0.008, 0.006),
      edge(u, lower(u) - 0.029, 0.019),
      edge(u, lower(u) - 0.052, 0.007),
      edge(u, lower(u) - 0.058, -0.076),
    ])
  )
  for (let [a, b, m] of ranges) {
    const painted = m === 'paint',
      n = max(3, Math.ceil((b - a) * 27))
    c.grid(m, n, 4, (u, v) => F(mix(a, b, u), v, painted ? 0.046 + 0.005 * sin(v * PI) : 0))
    if (painted) for (let j of [a, b]) c.grid(m, 1, 4, (u, v) => F(j, v, 0.046 * u))
  }
  // Deep radiator and air curtains. The shield sits behind the painted
  // surround, which lets the lips cast a real shadow over the grille.
  c.grid('grille', 28, 6, (u, v) => {
    let p = edge(u, mix(base, lower(u) - 0.043, v), -0.088)
    return [...p, p[0] * 6, p[1] * 6]
  })
  const G = (u, v, d) => edge(u, mix(lower(u) - 0.05, base, v), d)
  c.patch(
    'carbon',
    stations.map((u) => [
      G(u, 0.921, -0.092),
      G(u, 0.966, 0.007),
      G(u, 1, 0.021),
      edge(u, 0.127, 0.013),
      edge(u, 0.138, -0.084),
    ])
  )
  const splitter = stations.map((u) => {
    const run = (y, d) => {
      const p = h.end(dir, s * u, y, d + 0.012 * smooth(0.47, 0.84, u))
      p[0] += s * (0.019 + 0.049 * smooth(0.68, 1, u)) * u
      return p
    }
    return [
      run(0.152, -0.118),
      run(0.146, 0.06),
      run(0.137, 0.075),
      run(0.114, 0.072),
      run(0.109, -0.051),
      run(0.125, -0.187),
    ]
  })
  for (let i = 1; i <= 9; i++) {
    const v = i / 9,
      p = h.side(s, z - dir * 0.414 * v, base),
      x = p[0] * s + (1 - v) * 0.068
    splitter.push(
      [
        [x - 0.139, 0.178],
        [x, 0.154],
        [x + 0.01, 0.141],
        [x + 0.006, 0.109],
        [x - 0.09, 0.104],
        [x - 0.151, 0.14],
      ].map(([w, y]) => [w * s, y, p[2]])
    )
  }
  c.patch('carbon', splitter)
  c.flat('carbon', splitter.at(-1))
  const bound = back ? (t === 1 ? 0.923 : 0.895) : 0.906
  c.patch(
    'paint',
    steps(7, (v) => {
      let a = mix(bound, 1, v)
      return [
        G(a, 0, -0.035),
        G(a, 0.034, 0.012),
        G(a, 0.151, 0.016),
        G(a, 0.425, 0.018),
        G(a, 0.736, 0.011),
        G(a, 0.932, 0.01),
        G(a, 1, 0),
      ]
    })
  )
  c.grid('black', 1, 7, (u, v) => G(bound, v, mix(-0.09, 0.009, u)))
  return { F, G, edge, upper, lower, y0 }
}
function jewel(c, F, x, v, w, ht) {
  const rings = [
    [0.985, 0.005],
    [1, 0.014],
    [0.847, 0.02],
    [0.733, 0.016],
    [0.663, 0.024],
    [0.06, 0.035],
  ]
  const sections = rings.map(([s, k]) =>
    roundedRect(x, v, w * s, ht * s, ht * 0.112 * s, (u, j) => F(u, j, k), 3)
  )
  for (let [i, m] of ['alloy', 'silver', 'satin', 'ice', 'head'].entries())
    c.join(m, [sections[i], sections[i + 1]])
  c.face('head', sections.at(-1))
}
function headlights(c, h, s, F) {
  const t = h.t
  if (t === 0) {
    const A = [
      [0.504, 0.204],
      [0.632, 0.191],
      [0.801, 0.212],
      [0.916, 0.251],
      [0.965, 0.201],
    ]
    band(
      c,
      'ice',
      (x, v) => F(x, v, 0.021),
      A,
      A.map(([x, v]) => [x, v + 0.293])
    )
    band(
      c,
      'head',
      (x, v) => F(x, v, 0.027),
      A,
      A.map(([x, v]) => [x, v + 0.126])
    )
    for (let j = 0; j < 4; j++) jewel(c, F, 0.58 + 0.09 * j, 0.659, 0.069, 0.316)
    c.line('amber', [F(0.948, 0.463, 0.023), F(0.977, 0.361, 0.023)], 0.0065)
    c.line(
      'silver',
      steps(14, (u) => F(0.531 + 0.389 * u, 0.883 - 0.09 * u, 0.011)),
      0.0037,
      4
    )
  } else if (t === 1) {
    let A = [
      [0.55, 0.774],
      [0.695, 0.609],
      [0.853, 0.336],
      [0.971, 0.134],
    ]
    band(
      c,
      'head',
      (x, v) => F(x, v, 0.03),
      A,
      A.map(([x, v]) => [x, v + 0.126])
    )
    band(
      c,
      'head',
      (x, v) => F(x, v, 0.028),
      [
        [0.73, 0.55],
        [0.878, 0.727],
        [0.922, 0.822],
      ],
      [
        [0.73, 0.657],
        [0.865, 0.83],
        [0.91, 0.923],
      ],
      9
    )
    for (let i = 0; i < 3; i++) jewel(c, F, 0.65 + 0.064 * i, 0.302 - 0.034 * i, 0.043, 0.185)
    c.line('amber', [F(0.927, 0.546, 0.02), F(0.956, 0.361, 0.02)], 0.006)
  } else {
    for (let i = 0; i < 2; i++) {
      const x = 0.587 + i * 0.209,
        v = 0.485
      const ring = (r, k) =>
        steps(24, (u) => F(x + 0.096 * r * cos(u * TAU), v + 0.418 * r * sin(u * TAU), k))
      const rs = [
        [1, 0.004],
        [0.991, 0.02],
        [0.904, 0.034],
        [0.787, 0.034],
        [0.713, 0.02],
        [0.476, 0.02],
        [0.356, 0.026],
        [0.049, 0.033],
      ].map((a) => ring(...a))
      for (let [j, k] of ['satin', 'silver', 'head', 'ice', 'black', 'alloy', 'head'].entries())
        c.patch(k, [rs[j], rs[j + 1]])
    }
    c.line('amber', [F(0.932, 0.257, 0.012), F(0.932, 0.843, 0.014)], 0.007)
  }
}
function intake(c, h, s, G) {
  const t = h.t
  // Upper and lower ends of each bar can have different rake angles.
  const rib = (m, a, b, w0, w1, front = 0.021, depth = -0.084) => {
    c.patch(
      m,
      steps(9, (v) => {
        const center = mix(a, b, v),
          w = mix(w0, w1, v) * (1 + 0.39 * pow(abs(v * 2 - 1), 7))
        return [
          [-1, depth],
          [-1, front - 0.017],
          [-0.812, front],
          [0.808, front],
          [1, front - 0.021],
          [1, depth],
        ].map(([x, d]) => G(center + x * w, v, d))
      })
    )
  }
  if (t === 0) {
    rib('paint', 0.541, 0.678, 0.052, 0.048)
    rib('carbon', 0.46, 0.61, 0.014, 0.018, -0.006)
    rib('paint', 0.917, 0.918, 0.037, 0.034)
    for (let j = 0; j < 6; j++) rib('satin', 0.034 + j * 0.073, 0.048 + 0.094 * j, 0.009, 0.009, -0.036)
    for (let j = 0; j < 3; j++) {
      const M = (x, v) => G(mix(0.614 + 0.114 * v, 0.936, x), v, 0.015 * sin(PI * x) - 0.015)
      c.grid('satin', 8, 2, (u, v) => M(u, 0.207 + 0.247 * j + 0.074 * v))
      c.grid('alloy', 8, 1, (u, v) => M(u, 0.207 + 0.247 * j + 0.013 * v))
    }
  } else if (t === 1) {
    rib('paint', 0.081, 0.317, 0.073, 0.067, 0.031)
    rib('paint', 0.892, 0.858, 0.061, 0.06)
    rib('carbon', 0.671, 0.409, 0.044, 0.053, -0.002)
    rib('carbon', 0.748, 0.609, 0.016, 0.017, 0.017)
    c.grid('paint', 13, 4, (u, v) => G(0.133 * u, v * 0.47, 0.026 - 0.031 * v))
    c.grid('ice', 8, 1, (u, v) => G(0.86 - 0.068 * u, 0.152 + 0.551 * u + 0.024 * v, 0.021))
  } else {
    rib('paint', 0.709, 0.616, 0.123, 0.075, 0.023)
    rib('paint', 0.902, 0.892, 0.058, 0.087)
    for (let j = 0; j < 3; j++) {
      c.grid('alloy', 11, 2, (u, v) =>
        G(0.586 * u, 0.232 + 0.265 * j + 0.039 * v, -0.018 + sin(PI * v) * 0.008)
      )
    }
    c.grid('head', 8, 1, (u, v) => G(0.746 + u * 0.119, 0.644 + 0.064 * v, 0.008))
  }
}
function canards(c, h, s) {
  const t = h.t
  for (let i = 0; i < (t === 2 ? 1 : 2); i++) {
    const z = h.a,
      y = 0.187 + 0.106 * i
    const P = [
      [0.727, 0.037, 0.021],
      [0.896, 0.008, 0.072],
      [0.986, 0.027, 0.173],
      [1.027, 0.077, 0.323],
      [1.012, 0.112, 0.498],
    ]
    const a = steps(15, (u) => {
      const [x, v, q] = curve(P, u),
        a = sin(PI * u)
      return [
        [-0.163, 0.006],
        [-0.014, 0.007],
        [0.011, 0.001],
        [0.008, -0.007],
        [-0.131, -0.007],
      ].map(([d, k]) => [s * (x + d - 0.02 * i), y + v + k, z + q + 0.033 * i])
    })
    c.patch('carbon', a)
    c.flat('carbon', a[0])
    c.flat('carbon', a.at(-1))
  }
}
export function nose(c, h) {
  const t = h.t
  for (let s of sides) {
    const range =
      t === 2
        ? [
            [0, 0.466, 'grille'],
            [0.466, 0.972, 'black'],
            [0.972, 1, 'paint'],
          ]
        : [
            [0, t === 0 ? 0.476 : 0.509, 'paint'],
            [t === 0 ? 0.476 : 0.509, 0.986, 'black'],
            [0.986, 1, 'paint'],
          ]
    const { F, G } = frame(c, h, -1, s, range)
    headlights(c, h, s, F)
    intake(c, h, s, G)
    canards(c, h, s)
    if (t === 2) {
      for (let k = 0; k < 3; k++)
        c.grid('alloy', 12, 1, (u, v) => F(0.491 * u, 0.177 + 0.29 * k + 0.057 * v, 0.01))
      c.line(
        'silver',
        steps(14, (u) => F(0.486 * u, 0.912, 0.021)),
        0.004
      )
    }
  }
  bonnet(c, h)
}
export function bonnet(c, h) {
  const t = h.t
  for (let s of sides) {
    const fn = (x, z, y = 0.004) => h.over(s * x, z, y)
    let seam =
      t === 0
        ? [
            [0.468, -2.379],
            [0.594, -2.108],
            [0.621, -1.654],
            [0.632, -1.132],
            [0.754, -0.824],
          ]
        : t === 1
          ? [
              [0.458, -2.402],
              [0.513, -2.114],
              [0.658, -1.693],
              [0.719, -1.371],
              [0.8, -1.049],
            ]
          : [
              [0.571, -2.426],
              [0.653, -2.218],
              [0.643, -1.571],
              [0.672, -1.053],
              [0.788, -0.631],
            ]
    edging(c, 'black', (x, z) => fn(x, z, 0.001), seam, 0.0029, 7)
    let A =
      t === 0
        ? [
            [0.264, -1.991],
            [0.344, -1.824],
            [0.433, -1.637],
            [0.499, -1.411],
          ]
        : t === 1
          ? [
              [0.181, -1.966],
              [0.222, -1.818],
              [0.308, -1.624],
              [0.406, -1.435],
            ]
          : [
              [0.312, -1.451],
              [0.313, -1.341],
              [0.328, -1.142],
              [0.338, -1.031],
            ]
    let B =
      t === 0
        ? [
            [0.244, -1.946],
            [0.267, -1.757],
            [0.296, -1.556],
            [0.315, -1.327],
          ]
        : t === 1
          ? [
              [0.17, -1.934],
              [0.167, -1.744],
              [0.186, -1.568],
              [0.21, -1.381],
            ]
          : [
              [0.471, -1.51],
              [0.48, -1.331],
              [0.491, -1.202],
              [0.502, -1.049],
            ]
    band(c, 'black', fn, A, B, 18, 8)
    edging(c, 'satin', fn, A, 0.005, 4)
    edging(c, 'satin', fn, B, 0.005, 4)
    let p = t === 0 ? 6 : t === 1 ? 3 : 5
    for (let i = 0; i < p; i++)
      c.grid('carbon', 7, 3, (u, v) => {
        let l = (i + 1 + 0.587 * v) / (p + 1.16)
        const [x, z] = blend(curve(A, l), curve(B, l), u)
        return fn(x, z, 0.007 + 0.019 * v * sin(PI * u))
      })
    if (t !== 2)
      for (let j = 0; j < (t === 0 ? 3 : 2); j++) {
        const z = -1.375 + 0.083 * j
        c.grid('black', 12, 3, (u, v) => fn(0.723 + 0.204 * u, z + 0.08 * u + 0.053 * v * sin(u * PI), 0.006))
        c.grid('carbon', 12, 3, (u, v) =>
          fn(0.731 + 0.201 * u, z + 0.08 * u + 0.032 * v * sin(u * PI), 0.008 + 0.021 * v * sin(PI * u))
        )
      }
  }
  // Enamel on polished metal, a different badge for each manufacturer.
  shield(c, h.t, (x, y, d) => h.over(x, h.a + 0.144 + y, 0.007 + d), 0.05)
}
export function shield(c, t, f, size) {
  let crest = [
    [
      [-1, 0.71],
      [0, 0.89],
      [1, 0.71],
      [0.81, 0.14],
      [0, -1],
      [-0.81, 0.14],
    ],
    [
      [-1, 0.568],
      [0, 1],
      [1, 0.568],
      [0, -1],
    ],
    [
      [-0.86, 0.76],
      [0.86, 0.76],
      [0.86, -0.325],
      [0, -1],
      [-0.86, -0.325],
    ],
  ][t]
  const ring = (p, k) => crest.map(([x, y]) => f(size * x * p, size * y * p, k))
  c.join('silver', [ring(1, 0), ring(0.842, 0.0021)])
  c.face('black', ring(0.842, 0.0017))
  for (let s of sides) {
    const glyph = [
      [
        [0, -0.67],
        [0, 0.294],
        [0.756, 0.491],
        [0.537, 0.161],
        [0.251, 0.107],
      ],
      [
        [0, -0.706],
        [0.17, 0.134],
        [0.516, 0.291],
        [0, 0.65],
      ],
      [
        [0, -0.558],
        [0, 0.522],
        [0.546, 0.522],
        [0.546, -0.243],
        [0.319, 0.304],
        [0.211, 0.236],
      ],
    ][t]
    c.face(
      t === 1 ? 'amber' : 'silver',
      glyph.map(([x, y]) => f(s * size * x, size * y, 0.0033))
    )
  }
}
