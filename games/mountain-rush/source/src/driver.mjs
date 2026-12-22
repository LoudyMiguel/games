import * as T from 'three'
import { V, PI, TAU, cos, sin, group, meshGeometry, obj } from './core.mjs'
import { path, collapse } from './auto.mjs'

// The wheel axis points towards the driver. Local hand coordinates are
// millimetres, measured from the side of a 358 mm steering wheel.
const mm = (x, y, z) => V(x * 0.001, y * 0.001, z * 0.001)
function finger(g, m, rings, steps = 14) {
  const vertices = [],
    index = [],
    uv = []
  const points = rings.map(([x, y, z]) => mm(x, y, z))
  let along = new T.CatmullRomCurve3(points)
  let n = (rings.length - 1) * 4
  const frames = along.computeFrenetFrames(n, false)
  for (let i = 0; i <= n; i++) {
    let x = i / n,
      base = along.getPointAt(x)
    let k = x * (rings.length - 1),
      u = Math.min(Math.floor(k), rings.length - 2)
    let r = rings[u][3] + (k - u) * (rings[u + 1][3] - rings[u][3])
    for (let j = 0; j < steps; j++) {
      let a = (j * TAU) / steps
      let p = base
        .clone()
        .addScaledVector(frames.normals[i], 0.001 * r * sin(a))
        .addScaledVector(frames.binormals[i], 0.001 * r * cos(a))
      vertices.push(p.x, p.y, p.z)
      uv.push(j / steps, x)
      let l = i * steps + j,
        h = i * steps + ((j + 1) % steps)
      if (i) index.push(l - steps, h - steps, l, h - steps, h, l)
    }
  }
  return obj(g, meshGeometry(vertices, index, null, uv), m)
}
// Soft cross-sections for the metacarpals, wrist and sleeve. The dorsal
// seams are separate so they catch a narrow highlight as the wheel turns.
function loft(g, m, rows, local = false) {
  const vertices = [],
    index = [],
    uv = [],
    n = 36
  for (let [k, [x, y, z, w, h, roll = 0]] of rows.entries()) {
    for (let j = 0; j < n; j++) {
      let t = (j * TAU) / n
      let u = Math.sign(sin(t)) * Math.abs(sin(t)) ** 0.79
      let v = Math.sign(cos(t)) * Math.abs(cos(t)) ** 0.79
      let a = w * u,
        b = h * v
      let px = (x + cos(roll) * a + sin(roll) * b) * 0.001
      let py = (y - sin(roll) * a + cos(roll) * b) * 0.001
      let pz = z * 0.001
      vertices.push(px, local ? pz : py, local ? py : pz)
      uv.push(j / n, k / (rows.length - 1))
      let i = k * n + j,
        i1 = k * n + ((j + 1) % n)
      if (k) index.push(i - n, i1 - n, i, i1 - n, i1, i)
    }
  }
  obj(g, meshGeometry(vertices, index, null, uv), m)
}
function glove(hub, side, m) {
  const { fabric, knit, hide, grip, signal, piping } = m
  const anchor = group(hub)
  anchor.rotation.z = 0.336 * side
  const g = group(anchor, side * 0.179, 0, 0)
  g.scale.x = side
  function seam(mat, pts, r) {
    path(
      g,
      mat,
      pts.map((v) => v.map((i) => i * 0.001)),
      r * 0.001,
      4
    )
  }
  // The palm rests against the back of the rim. The fingers gather around
  // the outside and return on the far side with the index finger uppermost.
  loft(g, fabric, [
    [24, 1, -7, 2, 28],
    [25, 1, 2, 7, 41, 0.06],
    [20, 2, 13, 14, 44, 0.09],
    [17, 3, 23, 20, 45, 0.07],
    [15, 2, 31, 25, 46, 0.06],
    [16, 1, 39, 27, 45, 0.02],
    [18, -2, 51, 27, 43, -0.05],
    [20, -8, 61, 24, 40, -0.1],
    [21, -15, 76, 21, 35, -0.13],
    [20, -19, 93, 21, 34, -0.12],
    [17, -20, 106, 17, 29, -0.11],
  ])
  for (let i = 0; i < 4; i++) {
    let y = [35, 12, -10, -31][i],
      r = [11.8, 12.1, 11.25, 10.6][i],
      ls = [1.02, 1, 0.95, 0.82][i]
    let d = -(y * y) / 360
    const pts = [
      [24 + d, y - 3, 29, r * 0.75],
      [30 + d, y, 14, r],
      [30 + d, y, 1, r],
      [24 + d, y, -18 * ls, r * 0.94],
      [9 + d, y - 1, -28 * ls, r * 0.9],
      [-11 + d, y + 1, -28 * ls, r * 0.83],
      [-21 + d, y + 3, -18 * ls, r * 0.78],
      [-22 + d, y + 6, -14 * ls, 0.21],
    ]
    finger(g, i === 0 ? fabric : knit, pts)
    let pp = [
      [34 + d, y - 4, 30],
      [41 + d, y - 2, 14],
      [41 + d, y, 1],
      [36 + d, y, -14],
      [30 + d, y, -22],
    ]
    seam(i === 0 || i === 3 ? signal : grip, pp, i === 0 ? 1.84 : 1.2)
    if (i < 3)
      seam(
        hide,
        [
          [31 + d, y - 10, 24],
          [36 + d, y - 10, 14],
          [36 + d, y - 11, 1],
          [31 + d, y - 11, -12],
        ],
        1.39
      )
  }
  // The thumb crosses the inner shoulder rather than passing through the rim.
  finger(g, knit, [
    [14, 5, 52, 15],
    [1, 18, 39, 18],
    [-13, 27, 31, 16.7],
    [-24, 37, 22, 15.4],
    [-31, 53, 11, 13.6],
    [-30, 65, 6, 11],
    [-29, 71, 8, 3],
  ])
  finger(g, hide, [
    [-28, 44, 22, 4.5],
    [-32, 54, 19, 7.8],
    [-32, 64, 14, 6.3],
    [-30, 68, 12, 0.5],
  ])
  seam(
    signal,
    [
      [7, 37, 45],
      [-7, 39, 40],
      [-18, 46, 34],
      [-24, 52, 27],
      [-26, 62, 20],
    ],
    1.4
  )
  seam(
    piping,
    [
      [1, 39, 32],
      [-13, 46, 27],
      [-18, 56, 25],
      [-20, 62, 16],
    ],
    0.89
  )
  // Reinforced knuckles and stitched piping on the wrist.
  for (let j = 0; j < 3; j++) {
    let t = j * 7.4
    seam(
      grip,
      [
        [31, 33 - t, 19],
        [37, 28 - t, 28],
        [40, 23 - t, 38],
        [42, 14 - t, 51],
      ],
      2.31
    )
  }
  seam(
    signal,
    [
      [20, 47, 17],
      [24, 47, 30],
      [27, 45, 41],
      [25, 40, 52],
      [26, 33, 62],
      [28, 22, 73],
    ],
    2.18
  )
  seam(
    piping,
    [
      [24, 39, 31],
      [29, 39, 41],
      [33, 34, 52],
      [36, 25, 62],
      [36, 13, 74],
    ],
    0.94
  )
  loft(g, hide, [
    [21, -13, 65, 23.1, 38.4, -0.15],
    [21, -13, 68, 26.4, 41.8, -0.17],
    [22, -17, 83, 25, 38, -0.17],
    [21, -19, 102, 26, 38, -0.13],
  ])
  loft(g, signal, [
    [21, -15, 72, 27, 41, -0.15],
    [21, -15, 75.5, 26.56, 41, -0.15],
  ])
  loft(g, knit, [
    [21, -18, 94, 27, 39, -0.16],
    [21, -19, 99, 28, 39, -0.14],
    [18, -20, 108, 22, 34, -0.09],
  ])
  collapse(g)
  return { g, side, grasp: mm(20, -17, 86), local: V(), arm: null }
}
export class Driver {
  constructor(g, hub, material) {
    this.hub = hub
    this.hands = [-1, 1].map((side) => {
      let h = glove(hub, side, material)
      let s = group(g)
      loft(
        s,
        material.fabric,
        [
          [0, 0, -31, 18, 23],
          [0, 0, 23, 24, 30],
          [0, 0, 48, 30, 34],
          [0, 0, 69, 34, 39],
          [0, 0, 87, 36, 42],
          [0, 0, 113, 35, 38],
          [0, 0, 156, 42, 44],
          [1, 0, 183, 42, 44],
          [1, 0, 201, 46, 51],
          [0, 0, 226, 46, 51],
          [0, 0, 361, 49, 55],
          [0, 0, 403, 48, 54],
          [0, 0, 442, 53, 55],
          [0, 0, 478, 55, 57],
          [0, 0, 550, 57, 58],
          [0, 0, 776, 58, 60],
          [0, 0, 1000, 59, 62],
        ],
        true
      )
      loft(
        s,
        material.knit,
        [
          [0, 0, 89, 38, 43],
          [0, 0, 185, 45, 47],
        ],
        true
      )
      loft(
        s,
        material.signal,
        [
          [0, 0, 142, 43, 45.3],
          [0, 0, 151, 44, 46],
        ],
        true
      )
      loft(
        s,
        material.piping,
        [
          [0, 0, 158, 44, 46.2],
          [0, 0, 165, 44, 46.6],
        ],
        true
      )
      collapse(s)
      h.arm = s
      return h
    })
    this.y = V(0, 1, 0)
    this.dir = V()
    this.pose()
  }
  pose() {
    const hub = this.hub
    for (let { arm, side, g, grasp, local } of this.hands) {
      local.copy(grasp)
      local.x *= side
      local.add(g.position).applyQuaternion(g.parent.quaternion)
      local.applyQuaternion(hub.quaternion).add(hub.position)
      let d = this.dir.set(hub.position.x + 0.264 * side, 0.594, 0.091).sub(local)
      arm.position.copy(local)
      arm.scale.set(1, d.length(), 1)
      arm.quaternion.setFromUnitVectors(this.y, d.normalize())
    }
  }
}
