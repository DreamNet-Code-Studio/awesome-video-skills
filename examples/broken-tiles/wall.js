// The tiled wall. draw(ctx, T) is a pure function of film time.
(function () {
const { M, W } = QR, S = 36, X0 = 180, Y0 = 144, n = 21, COLS = 54, ROWS = 31, K = 1.35;
const C = { w: '#eef2ee', k: '#17338f', y: '#f6c433', p: '#ef8f6b', hole: '#a8432a', c: '#17338f', grout: '#e0e6e3', cgrout: '#24429f', red: '#b8321a' };
const cl = Stage.clamp, E = Stage.ease, mp = Stage.map;
const cw = {}; W.forEach((b, i) => b.forEach(([r, c], j) => { cw[r * n + c] = [i, j]; }));
const vary = (() => { const r = Stage.random('glaze'); return Array.from({ length: COLS * ROWS }, () => r()); })();
const LOST = [0, 1, 2, 3, 4, 5, 6, 7], NINTH = 8;

function tile(g, x, y, s, kind, v, alpha) { // one glazed tile, lit from the top left
  const m = s * .035, w = s - 2 * m; g.globalAlpha = alpha === undefined ? 1 : alpha;
  if (kind === 'k') { g.fillStyle = '#122a7a'; g.fillRect(x - .3, y - .3, s + .6, s + .6); }
  g.fillStyle = C[kind]; g.fillRect(x + m, y + m, w, w);
  g.fillStyle = v > .5 ? `rgba(255,255,255,${(v - .5) * (kind === 'k' ? .07 : .3)})` : `rgba(20,40,70,${(.5 - v) * (kind === 'k' ? .2 : .03)})`; g.fillRect(x + m, y + m, w, w);
  const e = s * .07; g.fillStyle = kind === 'k' ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.6)'; g.fillRect(x + m, y + m, w, e); g.fillRect(x + m, y + m, e, w);
  g.fillStyle = kind === 'k' ? 'rgba(4,10,50,.25)' : 'rgba(30,50,80,.05)'; g.fillRect(x + m, y + s - m - e, w, e); g.fillRect(x + s - m - e, y + m, e, w);
  g.globalAlpha = 1;
}
function off(fn) { const c = document.createElement('canvas'); c.width = COLS * S * K; c.height = ROWS * S * K; const g = c.getContext('2d'); g.scale(K, K); fn(g); return c; }
const dark = (r, c) => r >= 0 && c >= 0 && r < n && c < n && M[r][c];
const white = off(g => {
  g.fillStyle = C.grout; g.fillRect(0, 0, COLS * S, ROWS * S);
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const r = j - 4, c = i - 5; if (cw[r * n + c] && r >= 0 && r < n && c >= 0 && c < n) continue;
    tile(g, i * S, j * S, S, dark(r, c) ? 'k' : 'w', vary[j * COLS + i]);
  }
  // Bare plaster behind the data tiles, with trowel strokes.
  g.save(); g.beginPath(); for (const k in cw) g.rect(X0 + (k % n) * S - .5, Y0 + Math.floor(k / n) * S - .5, S + 1, S + 1); g.clip();
  g.fillStyle = C.hole; g.fillRect(X0, Y0, n * S, n * S);
  const R = Stage.random('trowel'); for (let q = 0; q < 420; q++) { g.strokeStyle = R() > .5 ? 'rgba(255,190,160,.09)' : 'rgba(70,15,5,.16)'; g.lineWidth = 2 + R() * 7; const x = X0 + R() * 756, y = Y0 + R() * 756, a = R() * 6.3, d = 30 + R() * 60; g.beginPath(); g.arc(x, y, d, a, a + 1 + R()); g.stroke(); }
  g.restore();
});
const blue = off(g => { g.fillStyle = C.cgrout; g.fillRect(0, 0, COLS * S, ROWS * S); for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { g.fillStyle = C.c; g.fillRect(i * S + 1, j * S + 1, S - 2, S - 2); g.fillStyle = `rgba(255,255,255,${vary[j * COLS + i] * .035})`; g.fillRect(i * S + 1, j * S + 1, S - 2, S - 2); } });

// Where each block belongs on the curve. The order along x is arbitrary, so the wrong ones are spread out.
const slot = (() => { const bad = [2, 5, 8, 11, 14, 18, 21, 24], a = []; let g = 8; for (let i = 0; i < 26; i++) { const b = bad.indexOf(i); a[b >= 0 ? b : g++] = i; } return a; })();
const cx = i => 128 + i * 66.5, U = x => (x - 960) / 860;
// A polynomial of degree 8, so any 9 points on it fix it, as in the real code.
const poly = u => .95 * u ** 8 - 2.2 * u ** 6 - 1.35 * u ** 5 + 3.1 * u ** 4 + 2.1 * u ** 3 - 1.75 * u ** 2 - .95 * u + .12;
const cy = x => 610 - 370 * poly(U(x));
const wrongBy = [-190, 185, 170, -200, 180, -190, -215, 185];
const chipS = 23;

function make(T) { // T: all the film times, taken from the voice
  const hole = [X0 + 18 * S, Y0 + 15 * S];
  const camKeys = T.cam;
  function cam(t) {
    let a = camKeys[0]; for (let i = 1; i < camKeys.length; i++) { const b = camKeys[i], f = b.from; if (t < f) break; const p = E(b.ease || 'inOutCubic')(cl((t - f) / (b.at - f), 0, 1)); a = { x: Stage.lerp(a.x, b.x, p), y: Stage.lerp(a.y, b.y, p), z: Stage.lerp(a.z, b.z, p) }; }
    let sx = 0, sy = 0; for (const h of [T.hit1, T.hit2]) if (t >= h && t < h + .7) { const k = Math.exp(-(t - h) * 8); sx += Math.sin((t - h) * 74) * 15 * k; sy += Math.cos((t - h) * 61) * 19 * k; }
    return { x: a.x + sx, y: a.y + sy, z: a.z };
  }
  const R = Stage.random('shards'), bits = [];
  const burst = (h, ids) => ids.forEach(b => W[b].forEach(([r, c]) => { const x = X0 + (c + .5) * S, y = Y0 + (r + .5) * S, dx = x - hole[0], dy = y - hole[1]; for (let q = 0; q < 2; q++) bits.push({ h, x, y, q, k: M[r][c] ? 'k' : 'w', vx: dx * (3 + 3 * R()) + (R() - .5) * 420, vy: dy * 2.6 - 380 - R() * 620, w: (R() - .5) * 17, d: R() * .05, g: 1 + R() * .55 }); }));
  burst(T.hit1, LOST); burst(T.hit2, LOST.concat(NINTH));

  function ball(g, t, h, fx, fy, dir) {
    if (t < h - .62 || t > h + 1.1) return;
    let x, y, r; if (t < h) { const p = E('inQuad')(cl((t - h + .62) / .62, 0, 1)); x = Stage.lerp(fx, hole[0], p); y = Stage.lerp(fy, hole[1], p); r = Stage.lerp(620, 150, p); }
    else { const q = t - h; x = hole[0] + dir * q; y = hole[1] - 240 * q + 1900 * q * q; r = 150 + 170 * q; }
    const s = (r - 120) * .5, sg = g.createRadialGradient(x + s, y + s, r * .5, x + s, y + s, r * 1.15); sg.addColorStop(0, 'rgba(20,30,60,.45)'); sg.addColorStop(1, 'rgba(20,30,60,0)'); g.fillStyle = sg; g.fillRect(x + s - r * 1.2, y + s - r * 1.2, r * 2.4, r * 2.4);
    const b = g.createRadialGradient(x - r * .38, y - r * .42, r * .05, x, y, r); b.addColorStop(0, '#7f8aa8'); b.addColorStop(.25, '#46506f'); b.addColorStop(.7, '#202844'); b.addColorStop(1, '#10152b'); g.fillStyle = b; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    // Pits, so that it reads as cast iron.
    const P = Stage.random('pits'); for (let i = 0; i < 26; i++) { const a = P() * 6.3, d = Math.sqrt(P()) * r * .85, z = r * (.012 + P() * .03); g.fillStyle = 'rgba(8,10,28,.35)'; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, z, 0, 7); g.fill(); }
  }

  const flipT = (i, j) => Math.hypot(i * S + 18 - hole[0], j * S + 18 - hole[1]) / 1900;
  const gone = (b, t) => (LOST.includes(b) && ((t >= T.hit1 && t < T.home(b) + .55) || t >= T.hit2)) || (b === NINTH && t >= T.hit2 && t < T.ninthBack);

  function draw(g, t) {
    const v = cam(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = C.w; g.fillRect(0, 0, 1920, 1080);
    g.setTransform(v.z, 0, 0, v.z, 960 - v.x * v.z, 540 - v.y * v.z);
    // 1. The wall, or the cobalt field, or the flip between them
    const inA = cl(t - T.toBlue, 0, 9), inB = cl(t - T.toWhite, 0, 9), D = .4;
    if (t < T.toBlue || t > T.toWhite + 1.5) g.drawImage(white, 0, 0, COLS * S, ROWS * S);
    else if (t > T.toBlue + 1.5 && t < T.toWhite) g.drawImage(blue, 0, 0, COLS * S, ROWS * S);
    else for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const back = t >= T.toWhite, p = cl(((back ? inB : inA) - flipT(i, j)) / D, 0, 1), q = E('inOutSine')(p), img = (q < .5) === back ? blue : white, h = Math.max(.02, Math.abs(Math.cos(Math.PI * q)));
      if (p > 0 && p < 1) { g.fillStyle = '#0d1f5c'; g.fillRect(i * S, j * S, S, S); }
      g.drawImage(img, i * S * K, j * S * K, S * K, S * K, i * S, j * S + S * (1 - h) / 2, S, S * h);
    }
    // 2. Data tiles that are on the wall
    const still = b => !gone(b, t) && !(t >= T.lift && t < T.home(b) + .55);
    for (const k in cw) {
      const [b, j] = cw[k], r = Math.floor(k / n), c = k % n; if (!still(b)) continue;
      let kind = M[r][c] ? 'k' : 'w', sy = 1, s = 1, isNew = 0;
      if (b > 8 && !M[r][c]) { const a = t < T.unYellow ? cl((t - T.yellow(b - 9) - j * .012) / .3, 0, 1) : 1 - cl((t - T.unYellow - (b - 9) * .025) / .3, 0, 1); if (a > .5) kind = 'y'; sy = Math.max(.03, Math.abs(Math.cos(Math.PI * a))); }
      const land = b === NINTH && t >= T.ninthBack ? T.ninthBack : LOST.includes(b) && t >= T.lift ? T.home(b) + .55 : t >= T.lift ? T.home(b) + .55 : -9;
      isNew = t - land; if (isNew < .3) s = 1 + .16 * Math.exp(-isNew * 16) * Math.cos(isNew * 30);
      const x = X0 + c * S, y = Y0 + r * S; g.fillStyle = kind === 'k' ? '#122a7a' : C.grout; g.fillRect(x - .3, y - .3, S + .6, S + .6);
      if (sy < 1 || s !== 1) { g.save(); g.translate(x + 18, y + 18); g.scale(s, s * sy); tile(g, -18, -18, S, kind, vary[(r + 4) * COLS + c + 5]); g.restore(); } else tile(g, x, y, S, kind, vary[(r + 4) * COLS + c + 5]);
    }
    // 3. Depth at the edge of a hole
    if (t < T.lift || t >= T.landed) for (const k in cw) {
      const r = Math.floor(k / n), c = k % n; if (still(cw[k][0])) continue; const x = X0 + c * S, y = Y0 + r * S, up = cw[(r - 1) * n + c], le = c > 0 && cw[r * n + c - 1];
      const shade = (x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, 'rgba(50,10,5,.6)'); q.addColorStop(1, 'rgba(50,10,5,0)'); g.fillStyle = q; g.fillRect(x - .5, y - .5, S + 1, S + 1); };
      if (!up || still(up[0])) shade(x, y, x, y + 13); if (!le || still(le[0])) shade(x, y, x + 11, y);
    }
    // 4. Outlines of the nine message blocks
    if (t >= T.outline && t < T.lift) { const fade = 1 - cl((t - T.lift + .3) / .3, 0, 1); for (let b = 0; b < 9; b++) { const a = cl((t - T.outline - b * .11) / .22, 0, 1); if (!a) continue; const rs = W[b].map(p => p[0]), cs = W[b].map(p => p[1]), x = X0 + Math.min(...cs) * S, y = Y0 + Math.min(...rs) * S, z = 1 + .5 * (1 - E('outCubic')(a)); g.save(); g.globalAlpha = a * fade; g.translate(x + S, y + 2 * S); g.scale(z, z); g.strokeStyle = b === NINTH ? C.red : C.p; g.lineWidth = 5; g.strokeRect(-S + 5, -2 * S + 5, 2 * S - 10, 4 * S - 10); if (b !== NINTH) { g.lineWidth = 6; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(-15, -15); g.lineTo(15, 15); g.moveTo(15, -15); g.lineTo(-15, 15); g.stroke(); } g.restore(); } }
    // 5. The curve and its 26 blocks
    if (t >= T.lift && t < T.landed) {
      const dr = cl((t - T.curveOn) / 1.3, 0, 1) , un = cl((t - T.curveOff) / .5, 0, 1), a0 = E('inQuad')(un), a1 = E('inOutCubic')(dr);
      if (a1 > a0) { g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); const x0 = 70 + 1780 * a0, x1 = 70 + 1780 * a1; for (let x = x0; x <= x1; x += 6) x === x0 ? g.moveTo(x, cy(x)) : g.lineTo(x, cy(x)); g.stroke(); }
      const seq = slot.map((s, b) => [s, b]).sort((p, q) => LOST.includes(p[1]) - LOST.includes(q[1]));
      for (const [i, b] of seq) {
        const bad = LOST.includes(b), hm = T.home(b); if (t >= hm + .55) continue;
        const up = E('inOutCubic')(cl((t - T.lift - i * .018) / .95, 0, 1)), dn = E('inCubic')(cl((t - hm) / .55, 0, 1)), at = up * (1 - dn);
        const px = cx(i); let py = cy(px), w = 0, turned = 1;
        if (bad) { w = E('spring(.3)')(cl((t - T.wrong - b * .05) / .6, 0, 1)) * (1 - E('inOutCubic')(cl((t - T.fix(b)) / .4, 0, 1))); py += wrongBy[b] * w; turned = cl((t - T.fix(b) - .22) / .2, 0, 1); }
        if (bad && t < T.wrong + 2 && w < 1) { // its proper place on the curve, as an empty outline
          const ga = E('outCubic')(cl((t - T.lift - .8 - i * .018) / .3, 0, 1)); g.globalAlpha = ga; g.strokeStyle = C.p; g.lineWidth = 4; g.strokeRect(px - chipS, cy(px) - 2 * chipS, 2 * chipS, 4 * chipS); g.globalAlpha = 1; }
        if (bad && t < T.wrong) continue;
        if (bad && w > .02) { g.strokeStyle = C.p; g.lineWidth = 4; g.setLineDash([7, 9]); g.beginPath(); g.moveTo(px, cy(px)); g.lineTo(px, py); g.stroke(); g.setLineDash([]); g.strokeStyle = C.p; g.lineWidth = 4; g.fillStyle = C.c; g.beginPath(); g.arc(px, cy(px), 11, 0, 7); g.fill(); g.stroke(); }
        const wave = (t - T.rest - i * .05) / .35, pop = !bad ? 1 + (wave > 0 && wave < 1 && !dn ? .28 * Math.sin(Math.PI * wave) : 0) : 1 + .3 * Math.sin(Math.PI * cl((t - T.fix(b) - .3) / .3, 0, 1)), first = W[b][0], last = W[b][7], rise = first[0] > last[0];
        W[b].forEach(([r, c], j) => {
          const hx = X0 + c * S, hy = Y0 + r * S, q = Math.floor(j / 2), ox = px + (j % 2 ? -1 : 0) * chipS * pop, oy = py + ((rise ? 3 - q : q) - 2) * chipS * pop;
          const e = at, x = Stage.lerp(hx, ox, e), y = Stage.lerp(hy, oy, e) - Math.sin(Math.PI * e) * 60 * (dn ? 1 : .6), s = Stage.lerp(S, chipS * pop, e);
          const kind = bad && turned < (j + 1) / 9 ? 'p' : M[r][c] ? 'k' : b > 8 ? 'y' : 'w';
          tile(g, x, y, s, kind, .5); if (kind === 'k' && e > .5) { g.fillStyle = 'rgba(8,20,80,.55)'; g.fillRect(x + 1, y + 1, s - 2, s - 2); }
        });
        if (up > .5 && !dn) { g.globalAlpha = cl((up - .5) * 4, 0, 1); g.strokeStyle = bad && turned < 1 ? C.p : '#fff'; g.lineWidth = 3; g.strokeRect(px - chipS * pop - 1, py - 2 * chipS * pop - 1, 2 * chipS * pop + 2, 4 * chipS * pop + 2); g.globalAlpha = 1; }
      }
    }
    // 6. Shards and ball, in front of the wall
    for (const b of bits) { const q = t - b.h - b.d; if (t < b.h || q > 1.5) continue; const z = Math.max(0, q), x = b.x + b.vx * z, y = b.y + b.vy * z + 1500 * b.g * z * z, k = 1 + z * .5; g.save(); g.translate(x, y); g.rotate(b.w * z); g.scale(k, k); g.beginPath(); b.q ? (g.moveTo(-17, -17), g.lineTo(17, -17), g.lineTo(-17, 17)) : (g.moveTo(17, -17), g.lineTo(17, 17), g.lineTo(-17, 17)); g.closePath(); g.fillStyle = b.k === 'k' ? C.k : '#fbfdfb'; g.fill(); g.strokeStyle = b.k === 'k' ? '#0c1f63' : '#a9b8b8'; g.lineWidth = 2; g.stroke(); g.restore(); }
    ball(g, t, T.hit1, 1760, 330, 210); ball(g, t, T.hit2, 150, 1250, -330);
    // 7. The scanner: four corners and a line
    for (const sc of T.scans) { if (t < sc.on || t > sc.off) continue; const a = E('outExpo')(cl((t - sc.on) / .5, 0, 1)), z = cl((sc.off - t) / .2, 0, 1), m = 62 + 120 * (1 - a), x = X0 - m, y = Y0 - m, w = 756 + 2 * m, L = 130, done = t >= sc.on + sc.dur; g.globalAlpha = Math.min(1, a * 1.5) * z; g.strokeStyle = done && !sc.ok ? C.red : C.k; g.lineWidth = done ? 16 : 10; g.lineCap = 'butt'; g.lineJoin = 'miter'; for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const px = x + i * w, py = y + j * w, dx = i ? -1 : 1, dy = j ? -1 : 1; g.beginPath(); g.moveTo(px + dx * L, py); g.lineTo(px, py); g.lineTo(px, py + dy * L); g.stroke(); }
      const p = cl((t - sc.on - .2) / (sc.dur - .2), 0, 1); if (p > 0 && p < 1) { const yy = y + w * E('inOutSine')(p); const q = g.createLinearGradient(0, yy - 110, 0, yy); q.addColorStop(0, 'rgba(246,196,51,0)'); q.addColorStop(1, 'rgba(246,196,51,.6)'); g.fillStyle = q; g.fillRect(x, yy - 110, w, 110); g.fillStyle = C.y; g.fillRect(x, yy - 5, w, 10); } g.globalAlpha = 1; }
  }
  return draw;
}
window.WALL = { make, slot };
})();
