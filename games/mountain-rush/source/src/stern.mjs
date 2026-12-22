import { PI, TAU, sin, cos, abs, mix, min, max, smooth, clamp, sqrt, pow } from './core.mjs'
import { steps, curve, blend, station, roundedRect } from './coach.mjs'
import { sides, base } from './bodywork.mjs'
import { frame, band, shield, edging } from './fascia.mjs'

export function lampPoint(t, s) {
  return [
    [s * 0.726, 0.789, 2.318],
    [s * 0.757, 0.747, 2.177],
    [s * 0.694, 0.785, 2.376],
  ][t]
}
export function pipePoint(t, s) {
  return [
    [s * 0.664, 0.283, 2.339],
    [s * 0.11, 0.497, 2.278],
    [s * 0.683, 0.282, 2.408],
  ][t]
}

function lights(c, t, F) {
  const stroke = (m, A, B, d = 0.024, n = 16) => band(c, m, (u, v) => F(u, v, d), A, B, n)
  if (t === 0) {
    const rail = [
      [0, 0.165],
      [0.28, 0.157],
      [0.573, 0.156],
      [0.812, 0.146],
      [0.959, 0.119],
    ]
    const turn = [
      [0.359, 0.746],
      [0.579, 0.752],
      [0.818, 0.661],
      [0.919, 0.414],
      [0.969, 0.17],
    ]
    stroke(
      'red',
      rail,
      rail.map(([x, v]) => [x, v + 0.233]),
      0.015,
      24
    )
    stroke(
      'tail',
      rail,
      rail.map(([x, v]) => [x, v + 0.091]),
      0.031,
      24
    )
    stroke(
      'red',
      turn.map(([x, v]) => [x - 0.013, v - 0.133]),
      turn.map(([x, v]) => [x + 0.02, v + 0.104]),
      0.015
    )
    stroke(
      'tail',
      turn,
      turn.map(([x, v]) => [x + 0.013, v + 0.075]),
      0.026
    )
    // Prismatic LED elements inside the dark red outer lens.
    for (let k = 0; k < 8; k++) {
      const x = 0.459 + k * 0.053,
        r = smooth(0.639, 0.86, x)
      const u = 0.634 - r * 0.103
      stroke(
        'ruby',
        [
          [x - 0.047, 0.321],
          [x - 0.013, u],
        ],
        [
          [x - 0.018, 0.321],
          [x + 0.027, u],
        ],
        0.024,
        2
      )
      stroke(
        'tail',
        [
          [x - 0.047, 0.331],
          [x - 0.014, u],
        ],
        [
          [x - 0.04, 0.331],
          [x - 0.004, u],
        ],
        0.029,
        2
      )
    }
    c.grid('silver', 11, 1, (u, v) => F(0.366 + 0.287 * u, 0.917 - 0.054 * u + 0.034 * v, 0.018))
  } else if (t === 1) {
    const path = [
      [0.154, 0.346],
      [0.281, 0.267],
      [0.479, 0.246],
      [0.714, 0.277],
      [0.977, 0.181],
    ]
    stroke(
      'red',
      path,
      path.map(([x, v]) => [x, v + 0.237]),
      0.016,
      21
    )
    stroke(
      'tail',
      path,
      path.map(([x, v]) => [x, v + 0.092]),
      0.031,
      21
    )
    for (let i = 0; i < 3; i++) {
      const x = 0.376 + i * 0.18
      const A = [
          [x, 0.343],
          [x + 0.098, 0.666],
          [x + 0.142, 0.79],
        ],
        B = [
          [x + 0.061, 0.338],
          [x + 0.093, 0.464],
          [x + 0.178, 0.768],
        ]
      stroke('ruby', A, B, 0.022, 9)
      stroke(
        'tail',
        A,
        A.map(([u, v]) => [u + 0.021, v]),
        0.033,
        9
      )
    }
    stroke(
      'tail',
      [
        [0.519, 0.799],
        [0.766, 0.731],
        [0.885, 0.412],
        [0.969, 0.229],
      ],
      [
        [0.534, 0.879],
        [0.794, 0.805],
        [0.912, 0.47],
        [0.979, 0.25],
      ],
      0.028
    )
    c.grid('silver', 8, 1, (u, v) => F(0.192 + 0.141 * u, 0.508 + 0.053 * v - 0.085 * u, 0.026))
  } else {
    for (let i = 0; i < 2; i++) {
      const x = 0.527 + i * 0.263,
        v = 0.464,
        rx = i ? 0.118 : 0.115,
        ry = i ? 0.456 : 0.433
      const ring = (p, z) => steps(36, (u) => F(x + rx * p * cos(TAU * u), v + ry * p * sin(TAU * u), z))
      const rings = [
        [1, 0],
        [0.996, 0.019],
        [0.946, 0.033],
        [0.875, 0.038],
        [0.746, 0.043],
        [0.676, 0.033],
        [0.601, 0.02],
        [0.508, 0.018],
        [0.462, 0.017],
        [0.274, 0.017],
        [0.221, 0.022],
        [0.03, 0.022],
      ].map((a) => ring(...a))
      for (const [k, m] of [
        'satin',
        'silver',
        'red',
        'tail',
        'ruby',
        'red',
        'black',
        'ruby',
        'satin',
        'silver',
        'ruby',
      ].entries())
        c.patch(m, [rings[k], rings[k + 1]])
      c.face('ruby', rings.at(-1))
      for (let j = 0; j < 15; j++)
        c.grid('tail', 2, 1, (u, r) => {
          const a = ((j + 0.65 * u) * TAU) / 15
          return F(x + rx * (0.435 - 0.102 * r) * cos(a), v + ry * (0.435 - 0.102 * r) * sin(a), 0.027)
        })
    }
  }
}
function bumper(c, h, s, { G, lower, edge }) {
  const t = h.t
  const rib = (m, a, b, w0, w1, d = 0.013) => {
    c.patch(
      m,
      steps(8, (v) => {
        let x = mix(a, b, v),
          w = mix(w0, w1, v) * (1 + 0.26 * pow(abs(v * 2 - 1), 5))
        return [
          [-1, -0.091],
          [-1, d - 0.019],
          [-0.889, d],
          [0.834, d],
          [1, d - 0.015],
          [1, -0.089],
        ].map(([q, k]) => G(x + w * q, v, k))
      })
    )
  }
  const y0 = (u) => lower(u) - 0.038
  let edgeHeight = (u) =>
    [
      0.401 + 0.018 * smooth(0.231, 0.5, u) + 0.017 * smooth(0.663, 0.933, u),
      0.508 - 0.137 * smooth(0.078, 0.41, u) + 0.089 * smooth(0.543, 0.951, u),
      0.423 + 0.033 * smooth(0.206, 0.791, u),
    ][t]
  const upper = (u) =>
    [
      0.498 + 0.053 * smooth(0.212, 0.361, u) - 0.094 * smooth(0.78, 0.972, u),
      0.486 - 0.082 * smooth(0.138, 0.514, u) + 0.059 * smooth(0.489, 0.955, u),
      0.597 - 0.034 * smooth(0.41, 0.825, u),
    ][t]
  if (t !== 1) {
    // Painted rear valance with an undercut edge above the diffuser.
    c.patch(
      'paint',
      steps(25, (u) => {
        const y = edgeHeight(u),
          a = upper(u)
        return [
          [a, -0.084],
          [a, 0.007],
          [a - 0.014, 0.027],
          [mix(a, y, 0.724), 0.034],
          [y, 0.014],
          [y - 0.014, -0.067],
        ].map(([y, k]) => edge(u, y, k))
      })
    )
    rib('paint', 0.915, 0.895, 0.028, 0.043)
    if (t === 2) {
      rib('paint', 0.805, 0.817, 0.046, 0.034)
      c.grid('satin', 10, 2, (u, v) => G(0.519 + 0.236 * u, 0.13 + 0.038 * v, 0.003))
    } else {
      rib('carbon', 0.845, 0.805, 0.016, 0.012, -0.018)
      for (let i = 0; i < 3; i++)
        c.grid('satin', 8, 2, (u, v) =>
          G(0.444 + 0.396 * u, 0.045 + 0.091 * i + 0.031 * v, -0.044 + 0.012 * v)
        )
    }
  } else {
    rib('paint', 0.908, 0.76, 0.076, 0.065)
    rib('carbon', 0.374, 0.517, 0.034, 0.052, -0.018)
    for (let j = 0; j < 4; j++)
      c.grid('satin', 7, 2, (u, v) => G(0.571 + 0.29 * u, 0.143 + 0.137 * j + 0.052 * v, -0.037 + 0.018 * v))
    c.patch(
      'paint',
      steps(24, (u) => {
        let x = 0.229 + 0.714 * u,
          y = edgeHeight(x),
          k = sin(PI * u)
        return [
          [y + 0.066 * k, -0.091],
          [y + 0.066 * k, -0.009],
          [y + 0.061 * k, 0.026],
          [y + 0.025 * k, 0.009],
          [y, -0.064],
        ].map(([y, d]) => edge(x, y, d))
      })
    )
  }
  const outer = (u, v) =>
    edge(u * 0.91, mix(0.132, edgeHeight(u * 0.91) + 0.005, v), -0.041 + 0.077 * sin(PI * v))
  c.grid('carbon', 21, 9, outer)
  if (t !== 1) {
    const [, Y, Z] = pipePoint(t, s),
      x = t === 0 ? 0.664 : 0.683
    const shroud = (w, hh, r, offset) =>
      roundedRect(x, Y, w, hh, r, (q, y) => [s * q, y, Z + offset - (q - x) * 0.272], 6)
    const shells = [
      shroud(0.461, 0.297, 0.086, -0.081),
      shroud(0.447, 0.257, 0.112, -0.008),
      shroud(0.425, 0.239, 0.11, 0.007),
      shroud(0.411, 0.225, 0.101, 0.009),
      shroud(0.403, 0.22, 0.097, -0.025),
    ]
    for (let [i, m] of ['carbon', 'carbon', 'satin', 'black'].entries()) c.join(m, [shells[i], shells[i + 1]])
    c.face('black', shells.at(-1))
  }
  c.grid('ruby', 9, 2, (u, v) =>
    edge(0.782 + 0.124 * u, t === 1 ? 0.23 + 0.04 * u + 0.019 * v : 0.424 + 0.019 * u + 0.015 * v, 0.042)
  )
  c.grid('red', 9, 1, (u, v) =>
    edge(0.778 + 0.131 * u, t === 1 ? 0.252 + 0.04 * u + 0.009 * v : 0.444 + 0.019 * u + 0.009 * v, 0.042)
  )
  // Lower venturi with tapered vertical strakes and a recessed rain lamp.
  const wid = t === 1 ? 0.684 : t === 2 ? 0.438 : 0.452
  const P = (u, y, z) => [s * u, y, h.b + z * 0.717 - 0.079 * u * u]
  c.patch(
    'carbon',
    steps(19, (u) => {
      const x = wid * u,
        H = t === 1 ? 0.337 : 0.319,
        K = H - 0.077 * smooth(0.812, 1, u)
      return [
        P(x, K, -0.029),
        P(x, K, 0.041),
        P(x, K - 0.03, 0.076),
        P(x, 0.132, 0.104),
        P(x, 0.102, 0.078),
        P(x, 0.117, -0.525),
      ]
    })
  )
  for (let i = 0; i < (t === 1 ? 4 : 3); i++) {
    const x = (wid * (i + 1)) / (t === 1 ? 4 : 3),
      k = i * 0.012
    let outline = [
      [0.093, -0.328],
      [0.077, 0.109 - k],
      [0.092, 0.159 - k],
      [0.204, 0.15 - k],
      [0.301, 0.102 - k],
      [0.343, 0.006],
      [0.261, -0.12],
    ]
    c.plate(
      'carbon',
      outline.map(([y, z]) => P(x, y, z)),
      [-s * 0.021, 0, 0],
      0
    )
    c.line(
      'satin',
      outline.slice(1, 5).map(([y, z]) => P(x - 0.011, y, z)),
      0.005
    )
  }
  if (t === 1 || t === 0) {
    c.cuboid('black', [0, 0.185, h.b + 0.077], [0.085, 0.04, 0.017], 0.009)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 4; k++) {
        c.face(
          'stop',
          roundedRect(
            0.011 * s + 0.019 * k * s,
            0.161 + 0.023 * j,
            0.013,
            0.013,
            0.003,
            (x, y) => [x, y, h.b + 0.097],
            2
          )
        )
      }
  }
}
function pipes(c, h, s) {
  const t = h.t,
    [cx, y, z] = pipePoint(t, s)
  for (let i = 0; i < (t === 0 ? 2 : 1); i++) {
    const x = cx + s * (t === 0 ? (i - 0.5) * 0.177 : 0)
    const w = t === 0 ? 0.084 : t === 1 ? 0.103 : 0.173,
      H = t === 2 ? 0.081 : w
    const ring = (r, d) => {
      const fn = (u, v) => [
        x + w * u * r,
        y + H * v * r,
        z - (t === 1 ? 0.069 : 0.271) * (abs(x + w * r * u) - abs(cx)) + 0.015 * v + d,
      ]
      if (t === 2) return roundedRect(0, 0, 2, 2, 0.489, (a, b) => fn(a + 0.172 * s * b, b), 5)
      return steps(25, (u) => fn(cos(TAU * u), sin(TAU * u))).slice(0, -1)
    }
    const runs = [
      [1.069, -0.117],
      [1.055, -0.01],
      [1.038, -0.008],
      [1.003, -0.007],
      [0.995, 0.037],
      [0.986, 0.049],
      [0.936, 0.053],
      [0.846, 0.053],
      [0.789, 0.047],
      [0.759, -0.004],
      [0.678, -0.113],
    ].map((a) => ring(...a))
    for (const [k, m] of [
      'black',
      'carbon',
      'black',
      'alloy',
      t === 2 ? 'silver' : 'titanium',
      'silver',
      'silver',
      'alloy',
      'soot',
      'void',
    ].entries()) {
      c.join(m, [runs[k], runs[k + 1]])
    }
    c.face('void', runs.at(-1))
    if (t !== 2) c.join('satin', [ring(0.78, 0.039), ring(0.77, 0.033)])
  }
}
function wing(c, h) {
  // Airfoil sections with a deep carbon underside, swan-neck mounts
  // and machined hardware. The upper surface bends at the endplates.
  const profile = (q, u, v) => {
    const sweep = 0.082 * q * q,
      tip = smooth(0.696, 1, abs(q))
    const z = 1.839 + 0.351 * u + sweep
    return [
      q * 1.063,
      1.211 +
        0.053 * (u - 0.5) +
        0.049 * tip -
        0.014 * sin(PI * u) +
        0.038 * (v - 0.5) * (0.28 + 0.72 * sqrt(sin(PI * u))),
      z,
    ]
  }
  const n = 24
  c.grid('carbon', n, 10, (q, u) => profile(2 * q - 1, u, 1))
  c.grid('carbon', n, 10, (q, u) => profile(2 * q - 1, u, 0))
  for (let k of [0, 1]) c.grid('satin', n, 1, (q, v) => profile(2 * q - 1, k, v))
  c.grid('carbon', n, 1, (q, v) => {
    let p = profile(2 * q - 1, 1, 1)
    p[1] += 0.021 * v
    return p
  })
  for (let s of sides) {
    const end = [
      [1.197, 1.871],
      [1.283, 1.897],
      [1.371, 2.258],
      [1.352, 2.343],
      [1.213, 2.334],
      [1.143, 2.236],
      [1.137, 2.029],
    ]
    c.plate(
      'carbon',
      end.map(([y, z]) => [s * 1.053, y, z]),
      [s * 0.021, 0, 0],
      0
    )
    c.plate(
      'paint',
      [
        [1.233, 1.878],
        [1.278, 1.903],
        [1.368, 2.262],
        [1.354, 2.342],
        [1.322, 2.331],
      ].map(([y, z]) => [s * 1.076, y, z]),
      [s * 0.003, 0, 0],
      0
    )
    for (let i = 0; i < 3; i++) {
      const z = 2.104 + 0.063 * i
      c.face(
        'silver',
        [
          [1.176, z],
          [1.271, z + 0.061],
          [1.275, z + 0.098],
          [1.18, z + 0.034],
        ].map(([y, z]) => [s * 1.078, y, z])
      )
    }
    const v = 0.481 * s
    let pillar = [
      [0.924, 1.736],
      [1.027, 1.736],
      [1.218, 1.953],
      [1.226, 2.082],
      [1.102, 2.012],
      [0.931, 1.979],
    ]
    c.plate(
      'carbon',
      pillar.map(([y, z]) => [v - 0.022, y, z]),
      [0.044, 0, 0],
      0
    )
    c.cuboid('satin', [v, 0.952, 1.85], [0.065, 0.029, 0.157], 0.018)
    c.cuboid('satin', [v, 1.189, 2.009], [0.049, 0.012, 0.116], 0.006, [-0.18, 0, 0])
    for (let [y, z] of [
      [1.18, 1.968],
      [1.18, 2.023],
      [1.007, 1.809],
      [1.007, 1.923],
    ]) {
      c.rod('silver', [v - 0.024, y, z], [v + 0.024, y, z], 0.009, 0.009, 6)
    }
  }
}
function spoiler(c, h) {
  const { t, b } = h
  const pt = (u, y, z) => {
    let p = h.deck(u * 0.919, b + z)
    p[1] += y * (1 - 0.561 * pow(abs(u), 6))
    return p
  }
  const profile =
    t === 1
      ? [
          [-0.011, -0.277],
          [0.032, -0.202],
          [0.039, -0.105],
          [0.073, -0.025],
          [0.067, 0.02],
          [0.039, 0.02],
          [0.024, -0.111],
          [-0.011, -0.208],
        ]
      : [
          [-0.008, -0.141],
          [0.034, -0.058],
          [0.067, -0.021],
          [0.071, 0.007],
          [0.045, 0.021],
          [-0.012, 0.015],
        ]
  c.patch(
    'carbon',
    steps(32, (u) => profile.map(([y, z]) => pt(u * 2 - 1, y, z)))
  )
  for (let s of sides)
    c.face(
      'carbon',
      profile.map(([y, z]) => pt(s, y, z))
    )
  if (t === 1)
    for (let s of sides) {
      c.grid('paint', 4, 6, (u, v) =>
        pt(s * (0.854 + 0.14 * u), (0.008 + 0.094 * sin(v * PI)) * (1 - u), mix(-0.29, -0.01, v))
      )
    }
}
function trim(c, h) {
  const { t, b } = h
  const ph = t === 1 ? 0.314 : t === 2 ? 0.512 : 0.5,
    pz = b + (t === 1 ? 0.111 : 0.062)
  const pw = t === 1 ? 0.365 : 0.434,
    H = 0.261 * pw
  c.cuboid('black', [0, ph, pz - 0.052], [pw * 0.541, H * 0.626, 0.056], 0.015)
  c.cuboid('alloy', [0, ph, pz + 0.002], [pw * 0.513, H * 0.548, 0.004], 0.003)
  c.grid('plate', 1, 1, (u, v) => [(u - 0.5) * pw, ph + (v - 0.5) * H, pz + 0.007, u, v])
  for (let s of sides)
    c.rod('alloy', [pw * 0.466 * s, ph, pz + 0.007], [pw * 0.466 * s, ph, pz + 0.011], 0.004, 0.004, 7)
  const y = [0.689, 0.804, 0.741][t],
    w = [0.351, 0.215, 0.327][t]
  c.grid('brand', 12, 1, (u, v) => {
    let x = (u - 0.5) * w
    return [...h.end(1, x, y + (v - 0.5) * w * 0.178, -0.017), u, v]
  })
  if (t === 2) shield(c, t, (x, y, d) => h.end(1, x, 0.836 + y, -0.015 + d), 0.042)
  if (t === 1) shield(c, t, (x, y, d) => h.end(1, x, 0.723 + y, -0.021 + d), 0.038)
  for (let s of sides) {
    let P = [
      [0.706, 1.463],
      [0.748, 1.731],
      [0.778, b - 0.265],
      [0.847, b - 0.098],
      [0.857, b - 0.012],
    ]
    edging(c, 'black', (x, z) => h.over(s * x, z, 0.0008), P, 0.0032, 5)
    if (t === 1)
      for (let i = 0; i < 6; i++) {
        let z = 1.575 + 0.081 * i
        c.grid('black', 12, 3, (u, v) => h.over(s * (0.094 + u * 0.557), z + 0.068 * v + 0.09 * u, 0.004))
        c.grid('satin', 12, 2, (u, v) =>
          h.over(s * (0.107 + u * 0.525), z + 0.053 * v + 0.09 * u, 0.007 + 0.016 * v)
        )
      }
  }
}
export function stern(c, h) {
  for (let s of sides) {
    const rear = frame(c, h, 1, s, [
      [0, 0.987, 'black'],
      [0.987, 1, 'paint'],
    ])
    lights(c, h.t, rear.F)
    bumper(c, h, s, rear)
    pipes(c, h, s)
  }
  trim(c, h)
  if (h.t === 0) wing(c, h)
  else spoiler(c, h)
}
