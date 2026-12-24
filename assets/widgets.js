/* Calc 3 and 4 Lab: interactive figures. Each widget mounts into <div class="w" data-w="name" data-o='{...}'>.
   The canvas helpers and the vector field widget come from the Eng Math 2 Lab; the rest are new for this site. */
(function(){
"use strict";
const R = {};
const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
const DPR = () => Math.min(devicePixelRatio || 1, 2);
function canvas(el, h){
  const c = document.createElement('canvas'); c.style.height = h + 'px'; el.appendChild(c);
  const ctx = c.getContext('2d');
  const fit = () => { const d = DPR(); c.width = Math.max(1, c.clientWidth * d); c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); return [c.clientWidth, h]; };
  return { c, ctx, fit };
}
function ctl(el, html){ const d = document.createElement('div'); d.className = 'wc'; d.innerHTML = html; el.appendChild(d); return d; }
function note(el, t){ const d = document.createElement('div'); d.className = 'wn'; d.textContent = t; el.appendChild(d); return d; }
function out(el){ const d = document.createElement('div'); d.className = 'wn wout'; el.appendChild(d); return d; }
function title(el, t){ if (!t) return; const d = document.createElement('div'); d.className = 'wt'; d.textContent = t; el.appendChild(d); }
function onResize(el, f){ let t; const h = () => { if (!document.body.contains(el)){ removeEventListener('resize', h); return; } clearTimeout(t); t = setTimeout(f, 120); }; addEventListener('resize', h); }
const rgb = c => { const m = (String(c).match(/[\d.]+/g) || [0, 0, 0]).map(Number); return [m[0], m[1], m[2]]; };
function colors(el){ const p = document.createElement('span'); el.appendChild(p); const g = v => { p.style.color = `var(${v})`; return getComputedStyle(p).color; }; const C = { ink: g('--ink'), mute: g('--muted'), co: g('--u'), warn: g('--danger'), zone: g('--card'), line: g('--line') }; p.remove(); return C; }
function arrow(g, x1, y1, x2, y2, c, w){ g.strokeStyle = c; g.fillStyle = c; g.lineWidth = w || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const a = Math.atan2(y2 - y1, x2 - x1), L = Math.max(6, Math.min(10, Math.hypot(x2 - x1, y2 - y1) * .45)); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - L * Math.cos(a - .45), y2 - L * Math.sin(a - .45)); g.lineTo(x2 - L * Math.cos(a + .45), y2 - L * Math.sin(a + .45)); g.closePath(); g.fill(); }
const sel = (list, v) => `<select aria-label="Choose">${list.map((o, i) => `<option value="${i}" ${i === (v || 0) ? 'selected' : ''}>${o.n}</option>`).join('')}</select>`;

/* contour map drawn pixel by pixel: shading plus a dark pixel wherever a level is crossed */
function contour(c, f, box, C, o = {}){
  const W = c.width, H = c.height, g = c.getContext('2d'); if (!W || !H) return null;
  const st = 2, nx = Math.ceil(W / st), ny = Math.ceil(H / st), sx = (box.x1 - box.x0) / W, sy = (box.y1 - box.y0) / H;
  const v = new Float64Array(nx * ny); let lo = Infinity, hi = -Infinity;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){ const z = f(box.x0 + (i * st + 1) * sx, box.y1 - (j * st + 1) * sy); v[j * nx + i] = isFinite(z) ? z : NaN; if (z < lo) lo = z; if (z > hi) hi = z; }
  if (o.lo !== undefined){ lo = o.lo; hi = o.hi; }
  const step = o.step || (hi - lo) / 14, im = g.createImageData(W, H), A = rgb(C.co), Z = rgb(C.zone), K = rgb(C.ink);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
    const z = v[j * nx + i], t = isNaN(z) ? 0 : Math.max(0, Math.min(1, (z - lo) / (hi - lo || 1))), a = .75 * (1 - t);
    let r = Z[0] * (1 - a) + A[0] * a, gg = Z[1] * (1 - a) + A[1] * a, b = Z[2] * (1 - a) + A[2] * a;
    const k = Math.floor(z / step), kr = i < nx - 1 ? Math.floor(v[j * nx + i + 1] / step) : k, kb = j < ny - 1 ? Math.floor(v[(j + 1) * nx + i] / step) : k;
    if ((k !== kr || k !== kb) && !(o.lo !== undefined && (z < o.lo || z > o.hi))){ r = r * .45 + K[0] * .55; gg = gg * .45 + K[1] * .55; b = b * .45 + K[2] * .55; }
    for (let q = 0; q < st; q++) for (let p = 0; p < st; p++){ const X = i * st + p, Y = j * st + q; if (X >= W || Y >= H) continue; const id = (Y * W + X) * 4; im.data[id] = r; im.data[id + 1] = gg; im.data[id + 2] = b; im.data[id + 3] = 255; }
  }
  g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(im, 0, 0); const d = DPR(); g.setTransform(d, 0, 0, d, 0, 0);
  const w = W / d, h = H / d;
  return { g, w, h, toPx: (X, Y) => [(X - box.x0) / (box.x1 - box.x0) * w, (box.y1 - Y) / (box.y1 - box.y0) * h] };
}
const boxFor = (w, h, R) => { const a = w / h; return a >= 1 ? { x0: -R * a, x1: R * a, y0: -R, y1: R } : { x0: -R, x1: R, y0: -R / a, y1: R / a }; };

/* ---------- gradient and directional derivative explorer (14.1, 14.6) ---------- */
const GF = [
  { n: 'x² + y² (a bowl)', f: (x, y) => x * x + y * y, g: (x, y) => [2 * x, 2 * y] },
  { n: 'x² − y² (a saddle)', f: (x, y) => x * x - y * y, g: (x, y) => [2 * x, -2 * y] },
  { n: 'x³ − 3x + y² (bowl beside a saddle)', f: (x, y) => x ** 3 - 3 * x + y * y, g: (x, y) => [3 * x * x - 3, 2 * y] },
  { n: 'sin x · cos y (egg crate)', f: (x, y) => Math.sin(x) * Math.cos(y), g: (x, y) => [Math.cos(x) * Math.cos(y), -Math.sin(x) * Math.sin(y)] },
  { n: '3x·e^(−x²−y²) (a hill and a hole)', f: (x, y) => 3 * x * Math.exp(-x * x - y * y), g: (x, y) => { const e = Math.exp(-x * x - y * y); return [3 * e * (1 - 2 * x * x), -6 * x * y * e]; } }];
R.grad = (el, o) => {
  title(el, o.title || 'Gradient explorer: tap a point on the map');
  const { c, fit } = canvas(el, 300);
  const cc = ctl(el, sel(GF, o.f || 0) + (o.nodir ? '' : `<label>Direction u <input type="range" min="0" max="355" step="5" value="30" aria-label="Direction angle"> <output>30°</output></label>`));
  const s = cc.querySelector('select'), ang = cc.querySelector('input'), ao = cc.querySelector('output');
  note(el, 'Shading: bluer means lower, lighter means higher. Dark lines are level curves, equally spaced in value.');
  const res = out(el); let P = null;
  const draw = () => {
    const [w, h] = fit(); const C = colors(el), F = GF[+s.value], box = boxFor(w, h, 2.2), M = contour(c, F.f, box, C); if (!M) return;
    if (!P){ res.textContent = o.nodir ? 'Tap the map to see the gradient there. It always crosses the level curve at a right angle.' : 'Tap the map. Blue arrow: ∇f. Red arrow: your direction u.'; return; }
    const [px, py] = M.toPx(P[0], P[1]), [a, b] = F.g(P[0], P[1]), sc = w / (box.x1 - box.x0) * .35;
    arrow(M.g, px, py, px + a * sc, py - b * sc, C.co, 3);
    let D = 0;
    if (!o.nodir){ const th = +ang.value * Math.PI / 180, u = [Math.cos(th), Math.sin(th)]; arrow(M.g, px, py, px + u[0] * 50, py - u[1] * 50, C.warn, 2.5); D = a * u[0] + b * u[1]; }
    M.g.fillStyle = C.ink; M.g.beginPath(); M.g.arc(px, py, 4, 0, 7); M.g.fill();
    const n = Math.hypot(a, b);
    res.innerHTML = `At (${P[0].toFixed(2)}, ${P[1].toFixed(2)}): ∇f = ⟨${a.toFixed(2)}, ${b.toFixed(2)}⟩ and |∇f| = <b>${n.toFixed(2)}</b>, the steepest slope.` + (o.nodir ? '' : ` In direction u at ${ang.value}°: D<sub>u</sub>f = ∇f · u = <b>${D.toFixed(2)}</b>${Math.abs(D) < .05 * Math.max(n, .1) ? ' (you are walking along the level curve)' : D > 0 ? ' (uphill)' : ' (downhill)'}.`);
  };
  c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(), box = boxFor(r.width, r.height, 2.2); P = [box.x0 + (e.clientX - r.left) / r.width * (box.x1 - box.x0), box.y1 - (e.clientY - r.top) / r.height * (box.y1 - box.y0)]; draw(); });
  s.addEventListener('input', draw); if (ang) ang.addEventListener('input', () => { ao.textContent = ang.value + '°'; draw(); });
  onResize(el, draw); draw(); themeWatch(el, draw);
};

/* ---------- 2025 Calc 3 A1: the contour map ---------- */
R.map25 = (el) => {
  const { c, fit } = canvas(el, 300);
  note(el, 'Level curves of f, one every 0.5. Bluer = lower, lighter = higher. Points: P(0, 1), Q(1.5, −1), R(1, 0), S(1, 1), T(−1.6, 1.2).');
  const mf = (x, y) => x ** 3 - 3 * x + y * y;
  const draw = () => { const [w, h] = fit(), C = colors(el), s = Math.min(w / 4.6, h / 4.2), box = { x0: -w / 2 / s, x1: w / 2 / s, y0: -h / 2 / s, y1: h / 2 / s }, M = contour(c, mf, box, C, { step: .5, lo: -3, hi: 4.5 }); if (!M) return;
    [['P', 0, 1], ['Q', 1.5, -1], ['R', 1, 0], ['S', 1, 1], ['T', -1.6, 1.2]].forEach(([n, x, y]) => { const [px, py] = M.toPx(x, y); M.g.fillStyle = C.warn; M.g.beginPath(); M.g.arc(px, py, 5, 0, 7); M.g.fill(); M.g.fillStyle = C.ink; M.g.font = '600 14px ' + css(el, '--ui'); M.g.fillText(n, px + 7, py - 7); }); };
  onResize(el, draw); draw(); themeWatch(el, draw);
};

/* ---------- quadric surfaces (12.6) ---------- */
const ch = Math.cosh, sh = Math.sinh, cs = Math.cos, sn = Math.sin;
const Q = [
  { n: 'Ellipsoid', u: [0, Math.PI], v: [0, 2 * Math.PI], p: (u, v) => [1.3 * sn(u) * cs(v), .9 * sn(u) * sn(v), .8 * cs(u)], t: 'x²/a² + y²/b² + z²/c² = 1. Every trace is an ellipse.' },
  { n: 'Elliptic paraboloid', u: [0, 1.25], v: [0, 2 * Math.PI], p: (u, v) => [u * cs(v), .8 * u * sn(v), u * u - .8], t: 'z = x²/a² + y²/b². Traces z = k are ellipses; traces x = k and y = k are parabolas.' },
  { n: 'Hyperbolic paraboloid', u: [-1, 1], v: [-1, 1], p: (u, v) => [u, v, (u * u - v * v) * .9], t: 'z = x² − y², a saddle. Traces y = k are parabolas opening up, x = k open down, z = k are hyperbolas.', tr: 'y' },
  { n: 'Cone', u: [-1, 1], v: [0, 2 * Math.PI], p: (u, v) => [u * cs(v), u * sn(v), u], t: 'z² = x² + y². Traces z = k are circles; the plane x = 0 cuts it in the two lines z = ±y.' },
  { n: 'Hyperboloid of one sheet', u: [-1, 1], v: [0, 2 * Math.PI], p: (u, v) => [.7 * ch(u) * cs(v), .7 * ch(u) * sn(v), .8 * sh(u)], t: 'x² + y² − z² = 1. One minus sign: one connected tube. Traces z = k are circles.' },
  { n: 'Hyperboloid of two sheets', u: [0, 1.1], v: [0, 2 * Math.PI], two: 1, p: (u, v) => [.7 * sh(u) * cs(v), .7 * sh(u) * sn(v), .55 * ch(u)], t: '−x² − y² + z² = 1. Two minus signs: two bowls, and nothing at all for |z| < 1.' },
  { n: 'Cylinder x² + z² = 1', u: [-1.2, 1.2], v: [0, 2 * Math.PI], p: (u, v) => [.9 * cs(v), u, .9 * sn(v)], t: 'y is missing, so the circle x² + z² = 1 slides along the y-axis.' }];
R.quadric = (el, o) => {
  title(el, o.title || 'Quadric surfaces: drag to turn');
  const { c, ctx, fit } = canvas(el, 300); c.style.touchAction = 'none';
  const cc = ctl(el, sel(Q, o.s || 0) + '<button type="button" class="wbtn">Show traces z = k</button>');
  const s = cc.querySelector('select'), btn = cc.querySelector('button'), res = out(el);
  let yaw = .6, pit = .45, tr = false, drag = null;
  const draw = () => {
    const S = Q[+s.value], [w, h] = fit(), C = colors(el), g = ctx; g.clearRect(0, 0, w, h);
    const sc = Math.min(w, h) * .34, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const P = ([x, y, z]) => { const X = x * cy - y * sy, Y = x * sy + y * cy, Z = z * cp - Y * sp; return [w / 2 + X * sc, h / 2 - Z * sc]; };
    g.lineWidth = 1; g.strokeStyle = C.mute; g.fillStyle = C.mute; g.font = '13px ' + css(el, '--ui');
    [[1.4, 0, 0, 'x'], [0, 1.4, 0, 'y'], [0, 0, 1.2, 'z']].forEach(([a, b, cc2, l]) => { const o2 = P([0, 0, 0]), e = P([a, b, cc2]); g.setLineDash([4, 3]); g.beginPath(); g.moveTo(o2[0], o2[1]); g.lineTo(e[0], e[1]); g.stroke(); g.setLineDash([]); g.fillText(l, e[0] + 4, e[1]); });
    const N = 18, M = 36; (S.two ? [1, -1] : [1]).forEach(sg => {
      const pt = (u, v) => { const p = S.p(u, v); return P([p[0], p[1], p[2] * sg]); };
      for (let i = 0; i <= N; i++){ const u = S.u[0] + (S.u[1] - S.u[0]) * i / N, hl = tr && !S.tr && i % 3 === 0; g.strokeStyle = hl ? C.co : C.ink; g.globalAlpha = hl ? 1 : .42; g.lineWidth = hl ? 2 : 1; g.beginPath(); for (let j = 0; j <= M; j++){ const q = pt(u, S.v[0] + (S.v[1] - S.v[0]) * j / M); j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); }
      for (let j = 0; j <= M; j += 2){ const v = S.v[0] + (S.v[1] - S.v[0]) * j / M, hl = tr && S.tr && j % 6 === 0; g.strokeStyle = hl ? C.co : C.ink; g.globalAlpha = hl ? 1 : .28; g.lineWidth = hl ? 2 : 1; g.beginPath(); for (let i = 0; i <= N; i++){ const q = pt(S.u[0] + (S.u[1] - S.u[0]) * i / N, v); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); }
    });
    g.globalAlpha = 1; res.textContent = S.t;
  };
  c.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag[0]) * .01; pit = Math.max(-1.4, Math.min(1.4, pit + (e.clientY - drag[1]) * .01)); drag = [e.clientX, e.clientY]; draw(); });
  ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => drag = null));
  s.addEventListener('input', draw); btn.onclick = () => { tr = !tr; btn.textContent = tr ? 'Hide traces' : 'Show traces z = k'; draw(); };
  onResize(el, draw); draw(); themeWatch(el, draw);
};

/* ---------- partial sums (11.2 to 11.6) ---------- */
const SS = [
  { n: 'Σ (1/2)ⁿ, n ≥ 1 (geometric)', a: n => .5 ** n, L: 1, t: 'Geometric with r = 1/2: the partial sums climb to 1.' },
  { n: 'Σ 1/n (harmonic)', a: n => 1 / n, L: null, t: 'The terms go to 0, but the sums keep creeping up (like ln N). Diverges.' },
  { n: 'Σ 1/n²', a: n => 1 / (n * n), L: Math.PI ** 2 / 6, t: 'p = 2 > 1: converges, to π²/6 ≈ 1.645.' },
  { n: 'Σ (−1)ⁿ⁺¹/n (alternating harmonic)', a: n => (n % 2 ? 1 : -1) / n, L: Math.LN2, t: 'The sums swing in to ln 2 ≈ 0.693. The error is never more than the next term.' },
  { n: 'Σ 1/(n(n+1)) (telescoping)', a: n => 1 / (n * (n + 1)), L: 1, t: 's_N = 1 − 1/(N+1), so the sums tend to 1.' },
  { n: 'Σ (−1)ⁿ/(2n+1), n ≥ 0', a: n => ((n - 1) % 2 ? -1 : 1) / (2 * n - 1), L: Math.PI / 4, t: 'This is arctan 1 = π/4 ≈ 0.785. It converges, but slowly.' }];
R.psum = (el, o) => {
  title(el, o.title || 'Partial sums: watch a series settle or run away');
  const { ctx, fit } = canvas(el, 240);
  const cc = ctl(el, sel(SS, o.s || 0) + '<label>N <input type="range" min="1" max="60" value="20" aria-label="Number of terms"> <output>20</output></label>');
  const s = cc.querySelector('select'), nN = cc.querySelector('input'), no = cc.querySelector('output'), res = out(el);
  const draw = () => {
    const S = SS[+s.value], N = +nN.value, [w, h] = fit(), C = colors(el), g = ctx; g.clearRect(0, 0, w, h);
    let sum = 0; const v = []; for (let n = 1; n <= N; n++){ sum += S.a(n); v.push(sum); }
    let lo = Math.min(0, ...v), hi = Math.max(...v, S.L || 0); hi += (hi - lo) * .1;
    const X = i => 30 + i / N * (w - 44), Y = z => h - 24 - (z - lo) / (hi - lo) * (h - 40);
    g.strokeStyle = C.mute; g.lineWidth = 1; g.beginPath(); g.moveTo(30, Y(0)); g.lineTo(w - 10, Y(0)); g.stroke();
    g.font = '13px ' + css(el, '--ui');
    if (S.L !== null){ g.strokeStyle = C.warn; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(30, Y(S.L)); g.lineTo(w - 10, Y(S.L)); g.stroke(); g.setLineDash([]); g.fillStyle = C.warn; g.fillText('limit ' + S.L.toFixed(4), 34, Y(S.L) - 6); }
    g.fillStyle = C.co; v.forEach((z, i) => { g.beginPath(); g.arc(X(i + 1), Y(z), 3.2, 0, 7); g.fill(); });
    g.fillStyle = C.mute; g.fillText('N = ' + N, w - 70, h - 6);
    res.innerHTML = `s<sub>${N}</sub> = <b>${sum.toFixed(5)}</b>. ${S.t}`;
  };
  s.addEventListener('input', draw); nN.addEventListener('input', () => { no.textContent = nN.value; draw(); });
  onResize(el, draw); draw(); themeWatch(el, draw);
};

/* ---------- Taylor polynomials (11.10, 11.11) ---------- */
const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const TF = [
  { n: 'sin x', f: Math.sin, c: k => k % 2 ? ((k - 1) / 2 % 2 ? -1 : 1) / fact(k) : 0, R: '∞', y: [-2.5, 2.5] },
  { n: 'cos x', f: Math.cos, c: k => k % 2 ? 0 : (k / 2 % 2 ? -1 : 1) / fact(k), R: '∞', y: [-2.5, 2.5] },
  { n: 'eˣ', f: Math.exp, c: k => 1 / fact(k), R: '∞', y: [-1, 8] },
  { n: 'ln(1 + x)', f: x => x > -1 ? Math.log(1 + x) : NaN, c: k => k ? (k % 2 ? 1 : -1) / k : 0, R: '1', y: [-3, 2] },
  { n: '1/(1 − x)', f: x => 1 / (1 - x), c: () => 1, R: '1', y: [-2, 6] },
  { n: 'arctan x', f: Math.atan, c: k => k % 2 ? ((k - 1) / 2 % 2 ? -1 : 1) / k : 0, R: '1', y: [-2.5, 2.5] }];
R.taylor = (el, o) => {
  title(el, o.title || 'Taylor polynomials closing in on a function');
  const { ctx, fit } = canvas(el, 240);
  const cc = ctl(el, sel(TF, o.f || 0) + '<label>degree <input type="range" min="0" max="15" value="3" aria-label="Degree"> <output>3</output></label>');
  const s = cc.querySelector('select'), dg = cc.querySelector('input'), dout = cc.querySelector('output'), res = out(el);
  const draw = () => {
    const F = TF[+s.value], n = +dg.value, [w, h] = fit(), C = colors(el), g = ctx; g.clearRect(0, 0, w, h);
    const x0 = -4, x1 = 4, [y0, y1] = F.y, X = x => (x - x0) / (x1 - x0) * w, Y = y => h - (y - y0) / (y1 - y0) * h;
    g.strokeStyle = C.mute; g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(w, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), h); g.stroke();
    const plot = (fn, col, lw, dash) => { g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); let on = false; for (let i = 0; i <= w; i += 2){ const x = x0 + i / w * (x1 - x0), y = fn(x); if (!isFinite(y) || y < y0 - 5 || y > y1 + 5){ on = false; continue; } const py = Y(Math.max(y0 - 1, Math.min(y1 + 1, y))); on ? g.lineTo(i, py) : g.moveTo(i, py); on = true; } g.stroke(); g.setLineDash([]); };
    plot(F.f, C.ink, 2.2); plot(x => { let sm = 0, p = 1; for (let k = 0; k <= n; k++){ sm += F.c(k) * p; p *= x; } return sm; }, C.co, 2.2, [7, 4]);
    const terms = []; for (let k = 0; k <= n && terms.length < 6; k++){ const cf = F.c(k); if (!cf) continue; const a = Math.abs(cf), m = Math.round(1 / a), xp = k ? 'x' + (k > 1 ? '<sup>' + k + '</sup>' : '') : ''; let body; if (Math.abs(a - 1) < 1e-12) body = xp || '1'; else if (Math.abs(1 / a - m) < 1e-9) body = (xp || '1') + '/' + m; else body = a.toPrecision(3) + xp; terms.push((terms.length ? (cf < 0 ? ' − ' : ' + ') : (cf < 0 ? '−' : '')) + body); }
    res.innerHTML = `Black: ${F.n}. Blue dashed: T<sub>${n}</sub>(x) = ${terms.join('') || '0'}${terms.length >= 6 ? ' …' : ''}. Radius of convergence ${F.R}${F.R === '1' ? ': past |x| = 1 the polynomials peel away however high the degree.' : ': raise the degree and the fit spreads out forever.'}`;
  };
  s.addEventListener('input', draw); dg.addEventListener('input', () => { dout.textContent = dg.value; draw(); });
  onResize(el, draw); draw(); themeWatch(el, draw);
};

/* ---------- exam timer (Exam practice) ---------- */
R.timer = (el, o) => {
  const key = 'calc34.timer.' + (o.k || 'x'), mins = o.min || 150;
  title(el, o.title || 'Exam timer');
  const box = document.createElement('div'); box.className = 'timerBox'; box.innerHTML = `<div class="timerClock" aria-live="polite">${mins}:00</div><div class="wc"><button type="button" class="wbtn" data-a="go">Start</button><button type="button" class="wbtn" data-a="pause">Pause</button><button type="button" class="wbtn" data-a="reset">Reset</button></div>`; el.appendChild(box);
  const res = out(el), clock = box.querySelector('.timerClock');
  let st = { left: mins * 60, end: 0 }; try { Object.assign(st, JSON.parse(localStorage.getItem(key) || '{}')); } catch(e){}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch(e){} };
  let tid = null;
  const left = () => st.end ? Math.max(0, Math.round((st.end - Date.now()) / 1000)) : st.left;
  const show = () => { const L = left(), m = Math.floor(L / 60), s = L % 60; clock.textContent = `${m}:${String(s).padStart(2, '0')}`; if (st.end && !L){ clearInterval(tid); tid = null; st = { left: 0, end: 0 }; save(); res.textContent = 'Time is up. Pens down, then mark it against the worked solutions.'; } };
  const run = () => { clearInterval(tid); tid = setInterval(() => { if (!document.body.contains(el)){ clearInterval(tid); return; } show(); }, 250); };
  box.querySelector('[data-a=go]').onclick = () => { if (st.end || !st.left) return; st.end = Date.now() + st.left * 1000; save(); run(); res.textContent = 'Running. The timer keeps going if you switch to a question, so open the questions with Continue.'; };
  box.querySelector('[data-a=pause]').onclick = () => { if (!st.end) return; st.left = left(); st.end = 0; save(); clearInterval(tid); tid = null; show(); res.textContent = 'Paused.'; };
  box.querySelector('[data-a=reset]').onclick = () => { st = { left: mins * 60, end: 0 }; save(); clearInterval(tid); tid = null; show(); res.textContent = o.note || 'Do the whole paper in one sitting on paper or the whiteboard, then mark it.'; };
  res.textContent = st.end ? 'Running.' : (o.note || 'Do the whole paper in one sitting on paper or the whiteboard, then mark it.');
  show(); if (st.end) run();
};

/* the canvases read colours from CSS, so redraw them when dark mode is switched */
function themeWatch(el, f){ const mo = new MutationObserver(() => { if (!document.body.contains(el)){ mo.disconnect(); return; } f(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); }

/* ---------- vector fields (16.1, 16.5), from the Eng Math 2 Lab ---------- */
const VF = {
  source: { name: 'F = x i + y j (source, div = 2)', f: (x, y) => [x, y] },
  rot: { name: 'F = −y i + x j (rotation, curl = 2k)', f: (x, y) => [-y, x] },
  shear: { name: 'F = y i (shear, curl = −k)', f: (x, y) => [y, 0] },
  saddle: { name: 'F = x i − y j (div 0, curl 0)', f: (x, y) => [x, -y] },
  sink: { name: 'F = −x i − y j (sink, div = −2)', f: (x, y) => [-x, -y] },
  grad: { name: 'F = y i + x j (the gradient of xy)', f: (x, y) => [y, x] },
  vortex: { name: 'F = (−y i + x j)/(x²+y²) (the field with a hole)', f: (x, y) => { const r = x * x + y * y; return r < 0.05 ? [NaN, NaN] : [-y / r, x / r]; } },
};
R.vfield = (el, o) => {
  title(el, o.title || 'Vector fields: spread versus swirl');
  const { c, ctx, fit } = canvas(el, 300);
  const cc = ctl(el, `<select aria-label="Field">${Object.entries(VF).filter(([k]) => !o.only || o.only.includes(k)).map(([k, v]) => `<option value="${k}" ${k === (o.f || 'source') ? 'selected' : ''}>${v.name}</option>`).join('')}</select>`);
  const sel = cc.querySelector('select');
  note(el, 'Tap or drag on the plot to drop a paddle wheel. It spins when the curl is nonzero there. Arrow length is scaled.');
  let probe = null, ang = 0, raf;
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H);
    const F = VF[sel.value].f, s = Math.min(W, H) / 6.2, cx = W / 2, cy = H / 2;
    ctx.strokeStyle = css(el, '--rule'); ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    const col = css(el, '--u'); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.4;
    let mx = 0; const pts = [];
    for (let px = 14; px < W; px += 26) for (let py = 14; py < H; py += 26){ const x = (px - cx) / s, y = (cy - py) / s, v = F(x, y); if (!isFinite(v[0])) continue; const m = Math.hypot(v[0], v[1]); mx = Math.max(mx, m); pts.push([px, py, v, m]); }
    pts.forEach(([px, py, v, m]) => { if (!m) return; const L = 9 + 9 * Math.min(1, m / (mx || 1)), ux = v[0] / m, uy = -v[1] / m; const ex = px + ux * L, ey = py + uy * L; ctx.globalAlpha = .35 + .65 * Math.min(1, m / (mx || 1)); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - ux * 5 - uy * 3, ey - uy * 5 + ux * 3); ctx.lineTo(ex - ux * 5 + uy * 3, ey - uy * 5 - ux * 3); ctx.fill(); });
    ctx.globalAlpha = 1;
    if (probe){
      const [px, py] = probe, x = (px - cx) / s, y = (cy - py) / s, h = 1e-3;
      const curl = ((F(x + h, y)[1] - F(x - h, y)[1]) - (F(x, y + h)[0] - F(x, y - h)[0])) / (2 * h);
      const div = ((F(x + h, y)[0] - F(x - h, y)[0]) + (F(x, y + h)[1] - F(x, y - h)[1])) / (2 * h);
      ang += 0.03 * (isFinite(curl) ? curl : 0);
      ctx.strokeStyle = css(el, '--ink'); ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++){ const a = ang + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 16 * Math.cos(a), py - 16 * Math.sin(a)); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.stroke();
      ctx.fillStyle = css(el, '--ink'); ctx.font = '12px ' + css(el, '--ui');
      const t = `at (${x.toFixed(1)}, ${y.toFixed(1)}): div ≈ ${div.toFixed(2)}, curl ≈ ${curl.toFixed(2)}`;
      ctx.fillText(t, 8, H - 8);
      raf = requestAnimationFrame(draw);
    }
  };
  const put = e => { const r = c.getBoundingClientRect(); probe = [e.clientX - r.left, e.clientY - r.top]; cancelAnimationFrame(raf); draw(); };
  c.addEventListener('pointerdown', e => { put(e); c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (e.buttons) put(e); });
  sel.addEventListener('input', () => { cancelAnimationFrame(raf); draw(); });
  onResize(el, draw); draw(); themeWatch(el, draw);
};


window.EMW = {
  mount(root){
    root.querySelectorAll('.w[data-w]:not([data-on])').forEach(el => {
      const f = R[el.dataset.w]; if (!f) return; el.dataset.on = 1;
      let o = {}; try { o = el.dataset.o ? JSON.parse(el.dataset.o) : {}; } catch(e){}
      try { f(el, o); } catch(e){ console.warn('widget', el.dataset.w, e); }
    });
  }
};
})();
