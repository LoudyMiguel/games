/* ==========================================================================
   ROBOTS: every fighter is a machine. They keep the 31 bones, the hit zones and the ragdoll of the original soldier;
   only the shape changes. Rigid armour plates over a dark metal frame, so joints stay visible.
   Colours: the paint is white in the vertices and takes the tone of the side (blue-white for allies, dark red for
   enemies); everything that glows uses the "tag" tile, lit in the colour of the side.
   A robot is described by its skin: robot: { head, chest, pad, back, rust } (see the list at the end).
   ========================================================================== */
const RC = { paint: new THREE.Color(0.86, 0.87, 0.89), pale: new THREE.Color(0.6, 0.61, 0.63), dark: new THREE.Color(0.075, 0.078, 0.085), frame: new THREE.Color(0.2, 0.205, 0.215), steel: new THREE.Color(0.56, 0.57, 0.6), rub: new THREE.Color(0.03, 0.03, 0.033), one: new THREE.Color(1, 1, 1), rust: new THREE.Color(0.27, 0.115, 0.05), bare: new THREE.Color(0.3, 0.26, 0.22) };
/* small shape helpers: limb frame, extruded plate, horn, curve */
function dFlat(g) { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; }
function dSeg(a, b, t, out, off = 0) {
  const y = new V3().subVectors(b, a).normalize(), z = out.clone().addScaledVector(y, -out.dot(y)).normalize(), x = new V3().crossVectors(y, z);
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(new V3().lerpVectors(a, b, t).addScaledVector(z, off));
}
function dExtrude(B, pts, depth, bevel, m, wt, col, tile, hole) {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  if (hole) sh.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))));
  const g = dFlat(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 1 }));
  g.translate(0, 0, -depth / 2);
  B.geo(g, m, wt, col, () => GEAR_TILE[tile]);
}
function dHorn(B, pts, r0, r1, wt, col, tile, seg = 8) {
  const n = pts.length, S = pts.map((c, i) => {
    const T = new V3().subVectors(pts[Math.min(i + 1, n - 1)], pts[Math.max(i - 1, 0)]).normalize(), up = Math.abs(T.y) > 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0);
    const X = new V3().crossVectors(up, T).normalize(), Y = new V3().crossVectors(T, X);
    return { c, X, Y, r: lerp(r0, r1, Math.pow(i / (n - 1), 0.8)), n: 2, v: i / (n - 1) };
  });
  skinLoft(B, S, seg, { wp: typeof wt === 'function' ? wt : () => wt, col: () => col, uv: () => GEAR_TILE[tile], cap1: r1 * 0.5 });
}
function dCurve(a, c, b, n) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push(new V3().copy(a).multiplyScalar((1 - t) * (1 - t)).addScaledVector(c, 2 * t * (1 - t)).addScaledVector(b, t * t)); } return o; }
/* closed shell along y: rings [y, half width, front, back, roundness, shift x, shift z]; front is +z of the local frame */
function rbLoft(B, m, rings, seg, w, col, tile, a0 = 0, a1 = TAU) {
  const uv = GEAR_TILE[tile], t = new V3(), full = a1 - a0 > 6.28, n = full ? seg : seg + 1, v0 = B.count, put = (x, y, z) => { t.set(x, y, z).applyMatrix4(m); return B.vert(t.x, t.y, t.z, uv[0], uv[1], typeof col === 'function' ? col(t) : col, typeof w === 'function' ? w(t) : w); };
  B.begin();
  for (const [y, rx, zf, zb, e = 2.6, sx = 0, sz = 0] of rings) for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / seg, c = Math.cos(a), s = Math.sin(a), p = 2 / e, z = Math.sign(c) * Math.pow(Math.abs(c), p); put(sx + Math.sign(s) * Math.pow(Math.abs(s), p) * rx, y, sz + z * (z > 0 ? zf : zb)); }
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < seg; i++) { const j = full ? (i + 1) % n : i + 1, a = v0 + r * n + i, b = v0 + r * n + j, c = a + n, d = b + n; B.tri(a, b, d); B.tri(a, d, c); }
  if (full) for (const [r, up] of [[0, 0], [rings.length - 1, 1]]) { const R = rings[r], c = put(R[5] || 0, R[0], R[6] || 0); for (let i = 0; i < n; i++) { const a = v0 + r * n + i, b = v0 + r * n + (i + 1) % n; if (up) B.tri(c, a, b); else B.tri(c, b, a); } }
  B.end();
}
/* sunken seams around a plate, at the given heights (only close up: they cost points) */
function rbSeams(rings, ys, hi, d = 0.0045, h = 0.005) {
  if (!hi) return rings; const out = rings.slice(), at = (y) => { for (let i = 0; i < rings.length - 1; i++) { const a = rings[i], b = rings[i + 1]; if (y >= a[0] && y <= b[0]) { const t = (y - a[0]) / (b[0] - a[0] || 1); return [y, 1, 2, 3, 4, 5, 6].map((k, j) => j === 0 ? y : lerp(a[k] ?? (k === 4 ? 2.6 : 0), b[k] ?? (k === 4 ? 2.6 : 0), t)); } } return null; };
  for (const y of ys) for (const [dy, k] of [[0, 0], [0.0008, d], [h, d], [h + 0.0008, 0]]) { const r = at(y + dy); if (r) { r[1] -= k; r[2] -= k; r[3] -= k; out.push(r); } }
  return out.sort((a, b) => a[0] - b[0]);
}
/* disc or tube across a joint: axis given by a unit vector */
function rbDisc(B, c, ax, r, h, w, col, tile, seg, r2 = r) {
  const g = new THREE.CylinderGeometry(r2, r, h, seg, 1), m = new THREE.Matrix4().compose(c, new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), ax), new V3(1, 1, 1)); B.geo(g, m, w, col, () => GEAR_TILE[tile]);
}
const rbRod = (B, a, b, r, w, col, tile, seg) => rbDisc(B, new V3().addVectors(a, b).multiplyScalar(0.5), new V3().subVectors(b, a).normalize(), r, a.distanceTo(b), w, col, tile, seg);
const rbRing = (B, m, r, t, w, col, tile, hi) => B.geo(new THREE.TorusGeometry(r, t, hi ? 8 : 4, hi ? 28 : 12), m, w, col, () => GEAR_TILE[tile]);

function robotGeometry(B, skin, hi) {
  const o = SKINS[skin].robot, R = soldierRest(), J = R.J, M = R.mats, sg = hi ? 20 : 8, sj = hi ? 18 : 8, K = o.k || 1, rnd = mulberry32(SKINS[skin].seed || 7), F = new V3(0, 0, -1), X = new V3(1, 0, 0);
  // worn machines: some plates are gone, the others rust in patches
  const have = (p) => !o.rust || rnd() > p, wear = o.rust ? (c) => { const s = rnd() * 9; return (p) => { const k = Math.sin(p.x * 61 + s) * Math.sin(p.y * 47 + s * 2) * Math.sin(p.z * 53 + s) + 0.25 * Math.sin(p.y * 190 + p.x * 130); return k > 0.12 ? RC.rust : k > -0.05 ? RC.bare : c; }; } : (c) => c;
  const paint = o.rust ? 'plate' : 'gloss', P = () => wear(RC.paint), box = (w, h, d, r, m, wt, c, t) => gBox(B, w, h, d, r, m, wt, c, t);
  const tw = (p) => torsoW(p);
  // ---- legs
  for (const sx of [-1, 1]) {
    const b = SIDE_B(sx), hip = J[b.jHi], kn = J[b.jKn], an = J[b.jFt], out = new V3(sx, 0, 0);
    rbDisc(B, hip.clone().add(new V3(sx * 0.038, 0, 0)), X, 0.058 * K, 0.05, b.hp, RC.frame, 'metD', sj); rbDisc(B, hip.clone().add(new V3(sx * 0.066, 0, 0)), X, 0.034, 0.012, b.hp, RC.steel, 'met', sj); if (hi) rbDisc(B, hip.clone().add(new V3(sx * 0.073, 0, 0)), X, 0.014, 0.006, b.hp, RC.one, 'tag', 10);
    rbRod(B, hip, kn, 0.036, b.th, RC.dark, 'metD', hi ? 12 : 6);
    if (have(0.25)) rbLoft(B, dSeg(hip, kn, 0, F), rbSeams([[0.05, 0.062, 0.07, 0.052, 3], [0.062, 0.072, 0.08, 0.06, 3], [0.17, 0.074, 0.082, 0.062, 3], [0.3, 0.06, 0.07, 0.054, 3], [0.352, 0.052, 0.062, 0.048, 3], [0.362, 0.043, 0.05, 0.04, 3]].map((r) => [r[0], r[1] * K, r[2] * K, r[3] * K, r[4], sx * 0.006]), [0.1, 0.296], hi), sg, b.th, P(), paint);
    if (hi) { box(0.012, 0.15, 0.01, 0.002, dSeg(hip, kn, 0.46, out, 0.079 * K), b.th, RC.dark, 'poly'); box(0.005, 0.12, 0.008, 0.001, dSeg(hip, kn, 0.46, out, 0.083 * K), b.th, RC.one, 'tag'); for (const s of [-1, 1]) rbRod(B, hip.clone().lerp(kn, 0.3).add(new V3(s * 0.022, 0, 0.058)), kn.clone().add(new V3(s * 0.022, 0.03, 0.044)), 0.0075, b.th, RC.steel, 'met', 8); }
    rbDisc(B, kn, X, 0.046 * K, 0.092, b.kn, RC.frame, 'metD', sj); for (const s of [-1, 1]) rbDisc(B, kn.clone().add(new V3(s * 0.048, 0, 0)), X, 0.03, 0.01, b.kn, RC.steel, 'met', hi ? 14 : 6);
    rbLoft(B, dSeg(kn, an, 0, F), [[-0.052, 0.026, 0.022, 0.004, 3, 0, 0.046], [-0.044, 0.038, 0.032, 0.006, 3, 0, 0.044], [0.012, 0.046, 0.036, 0.006, 3, 0, 0.044], [0.05, 0.036, 0.03, 0.006, 3, 0, 0.042], [0.056, 0.026, 0.02, 0.004, 3, 0, 0.042]], hi ? 14 : 6, [[b.sh, 0.7], [b.kn, 0.3]], P(), paint);
    rbRod(B, kn, an, 0.03, b.sh, RC.dark, 'metD', hi ? 12 : 6);
    if (have(0.25)) rbLoft(B, dSeg(kn, an, 0, F), rbSeams([[0.066, 0.042, 0.05, 0.05, 2.8], [0.076, 0.052, 0.06, 0.062, 2.8], [0.15, 0.06, 0.068, 0.076, 2.8], [0.25, 0.056, 0.064, 0.066, 2.8], [0.33, 0.062, 0.074, 0.066, 3], [0.375, 0.064, 0.078, 0.066, 3], [0.385, 0.054, 0.066, 0.056, 3]].map((r) => [r[0], r[1] * K, r[2] * K, r[3] * K, r[4]]), [0.105, 0.318], hi), sg, b.sh, P(), paint);
    if (hi) { box(0.03, 0.17, 0.012, 0.004, dSeg(kn, an, 0.52, F, 0.066 * K), b.sh, RC.pale, 'metD'); box(0.006, 0.13, 0.008, 0.001, dSeg(kn, an, 0.52, F, 0.073 * K), b.sh, RC.one, 'tag'); rbRod(B, kn.clone().add(new V3(0, -0.05, 0.05)), an.clone().add(new V3(0, 0.03, 0.045)), 0.009, b.sh, RC.steel, 'met', 8); }
    const fm = M[b.ft], ft = (x, y, z, rx = 0) => fm.clone().multiply(gMat(x, y, z, rx));
    rbDisc(B, an, X, 0.034, 0.088, [[b.sh, 0.4], [b.ft, 0.6]], RC.steel, 'met', sj);
    box(0.088, 0.052, 0.15, hi ? 0.016 : 0, ft(0, -0.03, -0.042, 0.16), b.ft, P(), paint); box(0.074, 0.05, 0.07, hi ? 0.014 : 0, ft(0, -0.034, 0.058), b.ft, RC.frame, 'metD'); box(0.1, 0.02, 0.19, hi ? 0.006 : 0, ft(0, -0.064, -0.018), b.ft, RC.rub, 'rub');
    for (const s of hi ? [-1, 1] : [0]) { box(hi ? 0.045 : 0.096, 0.036, 0.085, hi ? 0.012 : 0, ft(s * 0.025, -0.047, -0.152, 0.1), b.to, P(), paint); box(hi ? 0.047 : 0.1, 0.016, 0.092, hi ? 0.005 : 0, ft(s * 0.025, -0.066, -0.152), b.to, RC.rub, 'rub'); }
  }
  if (hi) for (const sx of [-1, 1]) { const b = SIDE_B(sx), hip = J[b.jHi], kn = J[b.jKn], an = J[b.jFt], q = (a, z, t, u, v) => dSeg(a, z, t, F).multiply(gMat(u, 0, v));
    for (const u of [-1, 1]) { rbRod(B, new V3(0, 0, 0).applyMatrix4(q(hip, kn, 0.4, u * 0.034, 0.077 * K)), new V3(0, 0, 0.004).applyMatrix4(q(hip, kn, 0.4, u * 0.034, 0.077 * K)), 0.0055, b.th, RC.steel, 'met', 8); rbRod(B, new V3(0, 0, 0).applyMatrix4(q(kn, an, 0.24, u * 0.036, 0.058 * K)), new V3(0, 0, 0.004).applyMatrix4(q(kn, an, 0.24, u * 0.036, 0.058 * K)), 0.0055, b.sh, RC.steel, 'met', 8); }
    box(0.052, 0.016, 0.006, 0.002, q(hip, kn, 0.3, 0, 0.0795 * K), b.th, RC.dark, 'poly'); box(0.05, 0.007, 0.006, 0.001, q(hip, kn, 0.345, 0, 0.0795 * K), b.th, RC.dark, 'poly'); box(0.03, 0.05, 0.012, 0.004, q(hip, kn, 0.6, 0, 0.07 * K), b.th, RC.pale, 'metD'); }
  // ---- hips, belly, chest
  const at = (x, y, z, a = 0, bb = 0, c = 0) => gMat(x, y, z, a, bb, c), body = (rings, w, c, t, s = sg) => rbLoft(B, at(0, 0, 0, 0, Math.PI), rings, s, w, c, t);
  body([[0.895, 0.05, 0.05, 0.05, 3], [0.905, 0.075, 0.068, 0.066, 3], [0.965, 0.12, 0.088, 0.09, 3], [1.01, 0.128, 0.092, 0.094, 3], [1.028, 0.112, 0.08, 0.082, 3]], SB.PEL, P(), paint);
  rbLoft(B, at(0, 0, 0, 0, Math.PI), [[0.878, 0.026, 0.02, 0.01, 3, 0, 0.066], [0.9, 0.04, 0.03, 0.01, 3, 0, 0.066], [0.985, 0.056, 0.034, 0.01, 3, 0, 0.07], [1.0, 0.046, 0.024, 0.01, 3, 0, 0.07]], hi ? 14 : 6, SB.PEL, RC.pale, 'metD');
  body([[1.02, 0.068, 0.058, 0.06, 2.2], [1.2, 0.078, 0.066, 0.068, 2.2]], tw, RC.dark, 'rub', hi ? 16 : 8);
  for (let i = 0; i < 4; i++) { const y = 1.045 + i * 0.037, r = 0.094 + i * 0.006; body([[y - 0.013, r - 0.012, r * 0.76, r * 0.78, 2.5], [y - 0.007, r, r * 0.86, r * 0.88, 2.5], [y + 0.007, r, r * 0.86, r * 0.88, 2.5], [y + 0.013, r - 0.012, r * 0.76, r * 0.78, 2.5]], tw, i % 2 ? RC.frame : RC.pale, 'metD', hi ? 18 : 8); }
  if (hi) for (const s of [-1, 1]) { rbRod(B, new V3(s * 0.108, 1.0, -0.03), new V3(s * 0.128, 1.13, -0.035), 0.0125, SB.SPI, RC.frame, 'metD', 10); rbRod(B, new V3(s * 0.12, 1.08, -0.033), new V3(s * 0.142, 1.215, -0.04), 0.0075, [[SB.SPI, 0.5], [SB.CHE, 0.5]], RC.steel, 'met', 8); }
  const cw = SB.CHE, c = o.chest || 0, wide = c === 2 ? 1.1 : c === 1 ? 0.94 : 1;
  body([[1.178, 0.092, 0.074, 0.076, 3], [1.19, 0.112, 0.092, 0.092, 3], [1.26, 0.148, 0.112, 0.108, 3], [1.35, 0.163, 0.12, 0.118, 3], [1.42, 0.146, 0.098, 0.108, 3], [1.455, 0.1, 0.072, 0.086, 3], [1.468, 0.076, 0.058, 0.07, 3]].map((r) => [r[0], r[1] * wide, r[2], r[3], r[4]]), cw, RC.frame, 'metD');
  // two breast plates, a belly plate and a lit core between them
  for (const s of [-1, 1]) if (have(0.2)) dExtrude(B, [[0.022, 0.055], [0.13 * wide, 0.07], [0.152 * wide, 0.03], [0.135 * wide, -0.05], [0.075, -0.072], [0.046, -0.036], [0.022, -0.026]].map(([x, y]) => [x * s, y]).slice()[s > 0 ? 'slice' : 'reverse'](), 0.026, hi ? 0.008 : 0, at(0, 1.362, -0.124, -0.1, 0, 0), cw, P(), paint);
  if (have(0.2)) dExtrude(B, [[-0.066, 0.045], [-0.04, 0.06], [0.04, 0.06], [0.066, 0.045], [0.05, -0.05], [-0.05, -0.05]].reverse(), 0.02, hi ? 0.006 : 0, at(0, 1.236, -0.112, 0.1), cw, P(), paint);
  rbDisc(B, new V3(0, 1.318, -0.13), F, 0.034, 0.03, cw, RC.dark, 'metD', hi ? 24 : 10); rbDisc(B, new V3(0, 1.318, -0.142), F, 0.022, 0.012, cw, RC.one, 'tag', hi ? 20 : 8); if (hi) rbRing(B, at(0, 1.318, -0.146), 0.03, 0.0045, cw, RC.steel, 'met', hi);
  if (hi) for (const s of [-1, 1]) { box(0.05, 0.007, 0.008, 0.001, at(s * 0.088 * wide, 1.385, -0.151, -0.1, 0, s * 0.1), cw, RC.one, 'tag'); for (let i = 0; i < 3; i++) box(0.03, 0.007, 0.02, 0.002, at(s * (0.142 * wide), 1.238 + i * 0.017, -0.05, 0, s * 1.2), cw, RC.dark, 'rub'); }
  // collar
  if (have(0.3)) rbLoft(B, at(0, 0, 0, 0, Math.PI), [[1.452, 0.1, 0.088, 0.098, 2.6], [1.462, 0.11, 0.096, 0.106, 2.6], [1.498, 0.096, 0.076, 0.1, 2.6], [1.502, 0.086, 0.066, 0.09, 2.6], [1.47, 0.076, 0.056, 0.078, 2.6]], sg, cw, P(), paint);
  // back: power pack
  const bk = o.back || 0, bz = 0.142;
  box(0.19 * wide, 0.2, 0.05, hi ? 0.016 : 0, at(0, 1.33, bz), cw, P(), paint); box(0.1, 0.24, 0.05, hi ? 0.014 : 0, at(0, 1.32, bz + 0.026), cw, RC.frame, 'metD');
  for (const s of [-1, 1]) { if (hi) for (let i = 0; i < 4; i++) box(0.045, 0.006, 0.006, 0.001, at(s * 0.068 * wide, 1.3 + i * 0.022, bz + 0.027), cw, i === 1 ? RC.one : RC.dark, i === 1 ? 'tag' : 'rub');
    if (bk === 0 || bk === 2) { rbDisc(B, new V3(s * 0.05, 1.19, bz + 0.03), new V3(0, 1, 0), 0.03, 0.05, cw, RC.steel, 'met', hi ? 16 : 7, 0.02); rbDisc(B, new V3(s * 0.05, 1.164, bz + 0.03), new V3(0, 1, 0), 0.021, 0.004, cw, RC.one, 'tag', hi ? 12 : 6); }
    if (bk === 2) rbLoft(B, at(s * 0.13, 1.47, bz, 0.2, 0, -s * 0.12), [[-0.06, 0.022, 0.026, 0.026, 3], [-0.05, 0.03, 0.034, 0.034, 3], [0.05, 0.03, 0.034, 0.034, 3], [0.06, 0.022, 0.026, 0.026, 3]], hi ? 12 : 6, cw, RC.frame, 'metD'); }
  if (bk === 1) { rbRod(B, new V3(0.07, 1.4, bz + 0.02), new V3(0.085, 1.78, bz + 0.05), 0.0045, cw, RC.steel, 'met', 6); rbDisc(B, new V3(0.0855, 1.785, bz + 0.0505), new V3(0, 1, 0), 0.008, 0.016, cw, RC.one, 'tag', 8); }
  // ---- neck and head
  const nk = J[J_CHE], hd = J[J_HEAD]; rbRod(B, nk.clone().add(new V3(0, -0.02, 0.004)), hd.clone().add(new V3(0, -0.05, 0.02)), 0.036, SB.NEC, RC.dark, 'rub', hi ? 14 : 7);
  if (hi) { for (let i = 0; i < 4; i++) rbRing(B, new THREE.Matrix4().compose(nk.clone().lerp(hd, 0.12 + i * 0.16).add(new V3(0, 0, 0.012)), new THREE.Quaternion().setFromAxisAngle(X, Math.PI / 2), new V3(1, 1, 1)), 0.037, 0.0055, SB.NEC, RC.frame, 'metD', hi); for (const s of [-1, 1]) rbRod(B, nk.clone().add(new V3(s * 0.05, 0.0, -0.01)), hd.clone().add(new V3(s * 0.04, -0.075, 0.005)), 0.006, [[SB.NEC, 0.6], [SB.HEA, 0.4]], RC.steel, 'met', 6); }
  robotHead(B, o, M[SB.HEA].clone().multiply(gMat(0, 0.004, 0, 0, Math.PI)), hi, P, paint, have);
  // ---- arms
  for (const sx of [-1, 1]) {
    const b = SIDE_B(sx), sh = J[b.jSh], el = J[b.jEl], ha = J[b.jHa], out = new V3(sx, 0.1, 0).normalize(), ua = new V3().subVectors(el, sh).normalize(), ax = new V3().crossVectors(ua, F).normalize(), aw = [[b.shh, 0.45], [b.ua, 0.55]];
    B.geo(new THREE.SphereGeometry(0.05, hi ? 16 : 7, hi ? 12 : 5), gMat(sh.x, sh.y, sh.z), aw, RC.frame, () => GEAR_TILE.metD); rbDisc(B, sh.clone().addScaledVector(X, -sx * 0.03), X, 0.036, 0.05, [[SB.CHE, 0.6], [b.shh, 0.4]], RC.steel, 'met', hi ? 14 : 6);
    const pad = o.pad || 0, pr = [0.082, 0.07, 0.102][pad];
    if (have(0.35)) {
      const up = new V3(sx * 0.75, 0.66, 0).normalize(), pm = new THREE.Matrix4().compose(sh.clone().add(new V3(sx * 0.018, 0.004, 0)), new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), up), new V3(1, 1, 1)), H = pr;
      rbLoft(B, pm, rbSeams([[-0.35 * H, 0.97 * H, 0.95 * H, 0.95 * H, 2.5], [-0.28 * H, 1.06 * H, 1.04 * H, 1.04 * H, 2.5], [0.12 * H, 1.03 * H, 1.0 * H, 1.0 * H, 2.4], [0.5 * H, 0.82 * H, 0.8 * H, 0.8 * H, 2.3], [0.74 * H, 0.5 * H, 0.5 * H, 0.5 * H, 2.2], [0.8 * H, 0.3 * H, 0.3 * H, 0.3 * H, 2]], [0.3 * H], hi, 0.004, 0.005), sg, aw, P(), paint);
      rbLoft(B, pm, [[-0.17 * H, 1.075 * H, 1.055 * H, 1.055 * H, 2.5], [-0.06 * H, 1.072 * H, 1.05 * H, 1.05 * H, 2.5]], sg, aw, RC.one, 'tag', 0, 6.2799);
      if (pad === 2) for (let i = 0; i < 3; i++) dHorn(B, dCurve(new V3(0, 0.6 * H, (i - 1) * 0.045).applyMatrix4(pm), new V3(sx * 0.02, 0.95 * H, (i - 1) * 0.05).applyMatrix4(pm), new V3(sx * 0.045, 1.2 * H, (i - 1) * 0.06).applyMatrix4(pm), 4), 0.013, 0.002, aw, RC.steel, 'met', hi ? 8 : 4);
    }
    rbRod(B, sh, el, 0.03, b.ua, RC.dark, 'metD', hi ? 12 : 6);
    if (have(0.25)) rbLoft(B, dSeg(sh, el, 0, F), rbSeams([[0.078, 0.036, 0.04, 0.036, 2.8], [0.086, 0.045, 0.049, 0.044, 2.8], [0.17, 0.047, 0.05, 0.047, 2.8], [0.226, 0.041, 0.044, 0.041, 2.8], [0.234, 0.033, 0.035, 0.033, 2.8]], [0.108, 0.2], hi, 0.0035, 0.004), hi ? 16 : 7, b.ua, P(), paint);
    rbDisc(B, el, ax, 0.037, 0.078, b.el, RC.frame, 'metD', sj); for (const s of [-1, 1]) rbDisc(B, el.clone().addScaledVector(ax, s * 0.04), ax, 0.023, 0.008, b.el, RC.steel, 'met', hi ? 12 : 6);
    const fw = (d) => [[b.fa, 1 - d], [b.tw, d]], fa = dSeg(el, ha, 0, out), inv = fa.clone().invert(), v = new V3(), wt = (p) => { v.copy(p).applyMatrix4(inv); return fw(smoothstep(0.05, 0.24, v.y)); };
    rbRod(B, el, ha, 0.024, wt, RC.dark, 'metD', hi ? 12 : 6);
    if (have(0.25)) rbLoft(B, fa, rbSeams([[0.044, 0.038, 0.038, 0.036, 2.8], [0.054, 0.047, 0.047, 0.044, 2.8], [0.12, 0.05, 0.052, 0.046, 2.8], [0.2, 0.043, 0.044, 0.04, 2.8], [0.222, 0.04, 0.041, 0.038, 2.8], [0.23, 0.033, 0.034, 0.032, 2.8]], [0.066, 0.202], hi, 0.0035, 0.004), hi ? 16 : 7, wt, P(), paint);
    if (hi) { box(0.018, 0.12, 0.01, 0.003, fa.clone().multiply(gMat(0, 0.13, 0.05)), wt, RC.dark, 'poly'); box(0.006, 0.1, 0.008, 0.001, fa.clone().multiply(gMat(0, 0.13, 0.055)), wt, RC.one, 'tag'); }
    rbLoft(B, fa, [[0.236, 0.029, 0.029, 0.027, 2.3], [0.242, 0.034, 0.034, 0.031, 2.3], [0.262, 0.033, 0.033, 0.03, 2.3], [0.268, 0.028, 0.028, 0.026, 2.3]], hi ? 14 : 7, [[b.tw, 0.5], [b.ha, 0.5]], RC.steel, 'met');
    const hm = M[b.ha], nm = new THREE.Matrix3().getNormalMatrix(hm), t = new V3(), mt = GEAR_TILE.metD, hc = new THREE.Color();
    for (const [pose, bone] of sx > 0 ? [['trigger', b.ha]] : [[SOLDIER_LPOSE, SB.HLS], [SOLDIER_LGRIP, SB.HLG]]) {
      const hb = handBaked(-sx, pose, hi ? 'lo' : 'xlo'), v0 = B.count; B.begin();
      for (let k = 0; k < hb.p.length / 3; k++) { t.fromArray(hb.p, k * 3).applyMatrix4(hm); hc.fromArray(hb.c, k * 3).multiply(RC.pale); B.vert(t.x, t.y, t.z, mt[0], mt[1], hc, bone); t.fromArray(hb.n, k * 3).applyMatrix3(nm).normalize(); B.n[(v0 + k) * 3] = t.x; B.n[(v0 + k) * 3 + 1] = t.y; B.n[(v0 + k) * 3 + 2] = t.z; }
      for (let k = 0; k < hb.idx.length; k++) B.idx.push(hb.idx[k] + v0);
    }
  }
}
/* heads (frame: y up, z to the front). 0 visor band, 1 one big eye, 2 two slanted eyes, 3 three lenses, 4 bare skull of a wreck */
function robotHead(B, o, m, hi, P, paint, have) {
  const H = SB.HEA, h = o.head || 0, sg = hi ? 24 : 9, L = (r, c, t, a0, a1, s = sg) => rbLoft(B, m, r, s, H, c, t, a0, a1), g = (x, y, z, rx = 0, ry = 0, rz = 0) => m.clone().multiply(gMat(x, y, z, rx, ry, rz)), D = (x, y, z, ax, r, d, c, t, s, r2) => { const p = new V3(x, y, z).applyMatrix4(m), a = ax.clone().transformDirection(m); rbDisc(B, p, a, r, d, H, c, t, s, r2); }, Z = new V3(0, 0, 1), X = new V3(1, 0, 0);
  L([[-0.118, 0.034, 0.046, 0.03, 2.6, 0, 0.016], [-0.108, 0.046, 0.068, 0.046, 2.6, 0, 0.014], [-0.06, 0.06, 0.086, 0.068, 2.8, 0, 0.006], [0.0, 0.066, 0.088, 0.084, 2.8], [0.06, 0.066, 0.082, 0.09, 2.6], [0.1, 0.05, 0.06, 0.072, 2.4], [0.116, 0.024, 0.03, 0.036, 2.2]], RC.frame, 'metD');
  const dome = () => L(rbSeams([[0.03, 0.079, 0.101, 0.103, 2.7], [0.037, 0.083, 0.105, 0.107, 2.7], [0.075, 0.08, 0.098, 0.105, 2.6], [0.112, 0.06, 0.07, 0.084, 2.4], [0.13, 0.034, 0.04, 0.05, 2.2], [0.135, 0.012, 0.014, 0.018, 2]], [0.052], hi, 0.003, 0.004), P(), paint), jaw = () => L([[-0.122, 0.03, 0.03, 0.008, 2.6, 0, 0.058], [-0.112, 0.044, 0.04, 0.012, 2.6, 0, 0.056], [-0.062, 0.058, 0.044, 0.02, 2.8, 0, 0.052], [-0.05, 0.05, 0.036, 0.018, 2.8, 0, 0.05]], P(), paint, 0, TAU, hi ? 16 : 7);
  if (h !== 4) { dome(); jaw(); if (have(0.3)) L([[-0.055, 0.07, 0.02, 0.086, 2.7], [-0.045, 0.077, 0.02, 0.095, 2.7], [0.022, 0.081, 0.02, 0.103, 2.7]], P(), paint, Math.PI * 0.42, Math.PI * 1.58); }
  const ring = (a, y0, y1, k, c, t, aa = 1.15) => L([[y0, 0.079 * k, 0.1 * k, 0.1 * k, 2.6], [y1, 0.081 * k, 0.102 * k, 0.102 * k, 2.6]], c, t, -aa, aa, hi ? 18 : 8);
  if (hi && h !== 4) { for (const s of [-1, 1]) { gBox(B, 0.006, 0.012, 0.13, 0.002, g(s * 0.0735, 0.082, -0.01, 0, s * -0.05), H, RC.dark, 'poly'); gBox(B, 0.012, 0.03, 0.006, 0.002, g(s * 0.02, -0.088, 0.0975, 0.16), H, RC.dark, 'poly'); } for (let i = 0; i < 4; i++) gBox(B, 0.07, 0.006, 0.006, 0.001, g(0, -0.03 + i * 0.013, -0.1, 0.03), H, RC.dark, 'poly'); }
  for (const s of [-1, 1]) { D(s * 0.078, 0.0, -0.004, X, 0.032, 0.024, RC.frame, 'metD', hi ? 18 : 8); D(s * 0.091, 0.0, -0.004, X, 0.02, 0.008, RC.steel, 'met', hi ? 14 : 6); }
  if (h === 0) { ring(0, -0.034, 0.03, 1.0, RC.dark, 'lens', 1.25); ring(0, -0.008, 0.008, 1.035, RC.one, 'tag', 1.0); if (hi) { gBox(B, 0.012, 0.06, 0.15, 0.004, g(0, 0.122, -0.01, 0.06), H, RC.pale, 'metD'); } }
  else if (h === 1) { ring(0, -0.04, 0.03, 0.97, RC.dark, 'poly', 1.3); D(0, -0.002, 0.098, Z, 0.034, 0.03, RC.steel, 'met', hi ? 28 : 10); D(0, -0.002, 0.108, Z, 0.027, 0.018, RC.dark, 'lens', hi ? 24 : 9); D(0, -0.002, 0.1175, Z, 0.017, 0.004, RC.one, 'tag', hi ? 22 : 8); for (const s of [-1, 1]) gBox(B, 0.01, 0.014, 0.09, 0.003, g(s * 0.05, 0.118, 0.0, 0.1), H, RC.pale, 'metD'); }
  else if (h === 2) { ring(0, -0.036, 0.03, 0.99, RC.dark, 'lens', 1.2); for (const s of [-1, 1]) { gBox(B, 0.044, 0.0125, 0.008, hi ? 0.003 : 0, g(s * 0.032, 0.002, 0.0985, 0, s * 0.42, s * 0.38), H, RC.one, 'tag'); dHorn(B, dCurve(new V3(s * 0.066, 0.055, 0.03).applyMatrix4(m), new V3(s * 0.098, 0.1, -0.02).applyMatrix4(m), new V3(s * 0.09, 0.17, -0.07).applyMatrix4(m), 5), 0.014, 0.002, H, RC.steel, 'met', hi ? 8 : 4); } }
  else if (h === 3) { ring(0, -0.04, 0.03, 0.98, RC.dark, 'poly', 1.25); for (const [x, y, r] of [[0.024, 0.006, 0.021], [-0.026, 0.014, 0.015], [-0.022, -0.022, 0.012]]) { D(x, y, 0.1, Z, r * 1.25, 0.034, RC.frame, 'met', hi ? 20 : 8); D(x, y, 0.1175, Z, r * 0.85, 0.004, RC.one, 'tag', hi ? 18 : 7); } D(0.062, 0.12, -0.03, new V3(0, 1, 0), 0.0045, 0.11, RC.steel, 'met', 6); }
  else { if (have(0.45)) dome(); if (have(0.5)) jaw(); for (const s of [-1, 1]) { D(s * 0.03, 0.004, 0.084, Z, 0.021, 0.02, RC.dark, 'metD', hi ? 18 : 8); D(s * 0.03, 0.004, 0.0945, Z, s > 0 ? 0.0135 : 0.009, 0.004, RC.one, 'tag', hi ? 16 : 7); } if (hi) for (let i = 0; i < 6; i++) gBox(B, 0.0075, 0.022, 0.006, 0.001, g(-0.03 + i * 0.012, -0.056, 0.085 - Math.abs(i - 2.5) * 0.004), H, RC.steel, 'met'); }
}
/* ---------- first person: the machine's own arms and hands ----------
   arm bones: 0 upper arm, 1 elbow, 2 forearm, 3 twist, 4 wrist, 5 hand. Every shell is rigid and follows one bone, so the forearm turns
   in sections, like a real mechanical wrist. Forearm frame: -z to the hand, +y on the back of the hand. */
function robotArmGeometry(side, rest) {
  const B = new SkinBuilder(), C = new SkinBuilder(), LU = ARM_LU, LF = ARM_LF, T = new THREE.Matrix4().makeBasis(new V3(1, 0, 0), new V3(0, 0, -1), new V3(0, 1, 0)), up = rest[0].clone().multiply(T), fo = rest[2].clone().multiply(T), at = (m, x, y, z, a = 0, b = 0, c = 0) => m.clone().multiply(gMat(x, y, z, a, b, c)), v = (m, x, y, z) => new V3(x, y, z).applyMatrix4(m);
  GEAR_HI = true;
  const rod = (m, a, b, r, w, c, t, s = 14) => rbRod(B, v(m, ...a), v(m, ...b), r, w, c, t, s);
  // upper arm (at the edge of the screen)
  rod(up, [0, -0.06, 0], [0, LU, 0], 0.034, 0, RC.dark, 'metD'); rbLoft(B, up, [[-0.06, 0.05, 0.05, 0.05, 2.6], [0.05, 0.058, 0.056, 0.056, 2.8], [0.2, 0.055, 0.053, 0.053, 2.8], [0.262, 0.05, 0.048, 0.048, 2.8], [0.27, 0.04, 0.038, 0.038, 2.8]], 26, 0, RC.paint, 'gloss');
  // elbow
  const E = v(fo, 0, 0, 0), ax = new V3(1, 0, 0).transformDirection(rest[2]); rbDisc(B, E, ax, 0.041, 0.09, 1, RC.frame, 'metD', 28); for (const s of [-1, 1]) { rbDisc(B, E.clone().addScaledVector(ax, s * 0.046), ax, 0.028, 0.01, 1, RC.steel, 'met', 24); rbDisc(B, E.clone().addScaledVector(ax, s * 0.052), ax, 0.012, 0.004, 1, RC.one, 'tag', 16); }
  // forearm, first shell
  rod(fo, [0, 0, 0], [0, LF * 0.62, 0], 0.028, 2, RC.dark, 'metD', 16); rod(fo, [0, LF * 0.4, 0], [0, LF - 0.012, 0], 0.024, 3, RC.dark, 'metD', 16);
  rbLoft(B, fo, rbSeams([[0.04, 0.04, 0.036, 0.038, 2.8], [0.047, 0.047, 0.044, 0.045, 2.8], [0.09, 0.05, 0.047, 0.047, 2.8], [0.15, 0.046, 0.043, 0.043, 2.8], [0.156, 0.04, 0.037, 0.037, 2.8]], [0.058, 0.138], true, 0.0022, 0.0028), 36, 2, RC.paint, 'gloss');
  for (const s of [-1, 1]) { gBox(B, 0.0035, 0.085, 0.004, 0.001, at(fo, s * 0.0275, 0.1, 0.0425), 2, RC.dark, 'poly'); for (const y of [0.075, 0.125]) rbRod(B, v(fo, s * 0.036, y, 0.036), v(fo, s * 0.037, y, 0.041), 0.0035, 2, RC.steel, 'met', 10); }
  gBox(B, 0.034, 0.07, 0.012, 0.004, at(fo, 0, 0.099, 0.0445), 2, RC.dark, 'poly'); gBox(B, 0.0045, 0.054, 0.004, 0.001, at(fo, 0, 0.099, 0.051), 2, RC.one, 'tag'); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) gBox(B, 0.0075, 0.003, 0.003, 0.0005, at(fo, s * 0.0105, 0.081 + i * 0.012, 0.0508), 2, RC.steel, 'met');
  rbRing(B, at(fo, 0, 0.163, 0, Math.PI / 2), 0.034, 0.005, 2, RC.steel, 'met', true); rbRing(B, at(fo, 0, 0.1705, 0, Math.PI / 2), 0.032, 0.003, 3, RC.one, 'tag', true);
  // second shell, turns with the wrist
  rbLoft(B, fo, rbSeams([[0.177, 0.036, 0.033, 0.033, 2.7], [0.183, 0.0415, 0.0385, 0.038, 2.7], [0.225, 0.039, 0.0355, 0.0355, 2.7], [0.256, 0.0355, 0.0325, 0.032, 2.6], [0.262, 0.03, 0.027, 0.027, 2.6]], [0.246], true, 0.0018, 0.0024), 34, 3, RC.paint, 'gloss');
  gBox(B, 0.03, 0.05, 0.01, 0.003, at(fo, 0, 0.217, 0.0345, 0.05), 3, RC.frame, 'metD'); gBox(B, 0.02, 0.028, 0.004, 0.001, at(fo, 0, 0.212, 0.0395, 0.05), 3, RC.dark, 'lens'); for (let i = 0; i < 3; i++) gBox(B, 0.013 - i * 0.003, 0.002, 0.002, 0.0003, at(fo, -0.001 - i * 0.0015, 0.204 + i * 0.007, 0.0418, 0.05), 3, RC.one, 'tag');
  for (const s of [-1, 1]) { rod(fo, [s * 0.041, 0.186, -0.006], [s * 0.03, 0.3, -0.004], 0.0045, 3, RC.steel, 'met', 10); rod(fo, [s * 0.0425, 0.18, -0.006], [s * 0.037, 0.235, -0.005], 0.0068, 3, RC.frame, 'metD', 10); }
  // wrist
  rod(fo, [0, LF - 0.05, 0], [0, LF + 0.012, 0], 0.021, 4, RC.dark, 'rub', 18);
  const sl = B.build();
  const c = (d, r, t, k, col, tile) => C.geo(new THREE.TorusGeometry(r, t, 8, 30), at(fo, 0, d, 0, Math.PI / 2), k, col, () => GEAR_TILE[tile]);
  c(LF - 0.052, 0.0285, 0.0048, 4, RC.steel, 'met'); c(LF - 0.041, 0.026, 0.0042, 4, RC.frame, 'metD'); c(LF - 0.031, 0.0258, 0.0042, 4, RC.frame, 'metD'); c(LF - 0.02, 0.0265, 0.005, 5, RC.steel, 'met');
  const out = { sleeve: sl, cuff: C.build() }; out.sleeve.userData.shared = out.cuff.userData.shared = true; return out;
}
/* plates on the back of the hand and of every finger bone; the hand under them turns to dark metal */
function robotHandPlates(B, u, h, side) {
  GEAR_HI = true; const md = GEAR_TILE.metD;
  for (let i = 0; i < B.count; i++) { B.uv[i * 2] = md[0]; B.uv[i * 2 + 1] = md[1]; const q = B.c[i * 3] * 0.17; B.c[i * 3] = q; B.c[i * 3 + 1] = q * 1.02; B.c[i * 3 + 2] = q * 1.08; }
  const M0 = new THREE.Matrix4(), at = (m, x, y, z, a = 0, b = 0, c = 0) => m.clone().multiply(gMat(x, y, z, a, b, c));
  dExtrude(B, [[-0.03, -0.034], [0.03, -0.034], [0.036, 0.0], [0.028, 0.034], [-0.026, 0.034], [-0.035, 0.0]].reverse(), 0.007, 0.002, at(M0, 0, 0.0165, -0.0, Math.PI / 2 - 0.05), 0, RC.paint, 'gloss');
  gBox(B, 0.03, 0.005, 0.02, 0.0015, at(M0, 0, 0.0212, 0.008, 0.05), 0, RC.dark, 'poly'); rbDisc(B, new V3(0, 0.0245, 0.008), new V3(0, 1, 0), 0.0066, 0.003, 0, RC.one, 'tag', 20); for (const s of [-1, 1]) gBox(B, 0.003, 0.004, 0.034, 0.0008, at(M0, s * 0.022, 0.0206, -0.004, 0.05, s * 0.06), 0, RC.dark, 'poly');
  u.fingers.forEach((f, i) => { const F = FINGERS[i], N = [f.base, f.mid, f.tip]; N.forEach((n, j) => { const m = restMatrix(n, h), L = F.L[j], r = F.r * (1 - j * 0.09), w = 1 + i * 3 + j;
      gBox(B, r * 1.62, 0.0052, L * 0.7, 0.0017, at(m, 0, r * 0.86, -L * (j === 2 ? 0.42 : 0.52)), w, RC.paint, 'gloss'); if (j) rbDisc(B, new V3().setFromMatrixPosition(m), new V3(1, 0, 0).transformDirection(m), r * 0.72, r * 2.12, w, RC.steel, 'met', 16); else { gBox(B, r * 0.5, 0.002, L * 0.36, 0.0005, at(m, 0, r * 0.86 + 0.0032, -L * 0.52), w, RC.one, 'tag'); rbDisc(B, new V3(0, r * 0.35, 0.002).applyMatrix4(m), new V3(1, 0, 0).transformDirection(m), r * 0.85, r * 1.9, w, RC.steel, 'met', 16); } }); });
  [u.tm, u.tb, u.tt].forEach((n, j) => { const m = restMatrix(n, h), L = THUMB.L[j], r = [0.0125, 0.0108, 0.0098][j]; if (j) { gBox(B, r * 1.6, 0.0052, L * 0.66, 0.0017, at(m, 0, r * 0.9, -L * 0.48), 13 + j, RC.paint, 'gloss'); rbDisc(B, new V3().setFromMatrixPosition(m), new V3(1, 0, 0).transformDirection(m), r * 0.72, r * 2.1, 13 + j, RC.steel, 'met', 16); } });
}
/* ---------- the machines ---------- */
const SKIN_DEFI = ['nomad', 'tempest', 'verdant', 'raptor', 'void', 'gilet'], SKIN_UNIQUE = []; // frames to unlock with challenges (06s-defis.js)
const RB_TONE = { blue: [0.32, 0.45, 0.66], white: [0.6, 0.63, 0.67], sand: [0.6, 0.45, 0.26], green: [0.24, 0.37, 0.25], black: [0.13, 0.14, 0.17], gold: [0.78, 0.46, 0.1], violet: [0.32, 0.2, 0.6], orange: [0.78, 0.27, 0.05] }, RB_FOE = [0.33, 0.045, 0.035];
function robotSkin(id, name, role, robot, ally, foe = RB_FOE) {
  const old = SKINS[id] || {}, q = { name, role, seed: old.seed || 11, sym: 'L', camo: { style: 'poly', base: '#6d737c', soft: ['#767c86', '#646a73'], mid: ['#7f8690', '#5a6069'], n: [22, 18, 8], branch: ['#33373d'], hi: '#aab0b8' },
    gear: { vest: '#33363c', pouch: '#3c4148', helm: '#c8ccd2', glove: '#6a6f78', boot: '#3a3b3e', sole: '#1d1d1d', belt: '#40444b', poly: '#2a2c31', cup: '#3a3d44', knee: '#4a4f58', knit: '#3c3f45', mask: '#8a8b88', lens: '#0c0e10', patch: '#2a2c31', symc: '#c3c7cc' }, parts: { patch: false, tags: false }, robot, tone: [ally, foe], neon: 0 };
  if (SKIN_DEFI.includes(id)) q.defi = true; return (SKINS[id] = q);
}
robotSkin('assault', 'Vanguard', 'Front line, does it all', { head: 0, chest: 0, pad: 0, back: 0 }, RB_TONE.white);
robotSkin('smg', 'Striker', 'Close range, fast', { head: 2, chest: 1, pad: 1, back: 0, k: 0.94 }, RB_TONE.blue, [0.2, 0.05, 0.05]);
robotSkin('sniper', 'Longeye', 'Long range, precise', { head: 3, chest: 1, pad: 1, back: 1, k: 0.96 }, RB_TONE.green, [0.3, 0.1, 0.03]);
robotSkin('shotgun', 'Bulwark', 'Heavy armour, breaks lines', { head: 1, chest: 2, pad: 2, back: 2, k: 1.08 }, RB_TONE.sand, [0.42, 0.09, 0.03]);
robotSkin('nomad', 'Dune Runner', 'Built for the desert', { head: 3, chest: 0, pad: 0, back: 2 }, RB_TONE.gold);
robotSkin('tempest', 'Tempest', 'Storm frame', { head: 2, chest: 0, pad: 0, back: 1 }, [0.2, 0.3, 0.48]);
robotSkin('verdant', 'Verdant', 'Garden guard', { head: 1, chest: 1, pad: 0, back: 0 }, [0.2, 0.52, 0.24]);
robotSkin('raptor', 'Raptor', 'Hunter frame', { head: 2, chest: 2, pad: 2, back: 2 }, RB_TONE.orange);
robotSkin('void', 'Void', 'Night frame', { head: 0, chest: 1, pad: 1, back: 1 }, RB_TONE.black);
robotSkin('gilet', 'Royal', 'Parade frame', { head: 1, chest: 0, pad: 2, back: 0 }, RB_TONE.violet);
