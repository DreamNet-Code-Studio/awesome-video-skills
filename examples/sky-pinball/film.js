const SKY = '#176bd8', SKY2 = '#3c8cf2', PALE = '#8cc4ff', SUN = '#ffc21c', RED = '#e5302a', CREAM = '#fff3da', INK = '#131b45';
const SPECTRUM = [RED, '#f58220', '#ffd93b', '#2ea65a', SKY2, '#7a3fc0'];
const { map, clamp, lerp, mix } = Stage, TAU = Math.PI * 2;
const v = Stage.video({ width: 1080, height: 1920, fps: 30, background: SKY });
const at = id => VOICE.at(id).start, word = (id, re) => VOICE.at(id).words.find(w => re.test(w.w)).start;

// ---------- drawing: flat inks, one outline weight, light from the top left ----------
const art = (s, fn) => { const c = s.$('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'); s.frame(t => { x.setTransform(1, 0, 0, 1, 0, 0); x.lineJoin = x.lineCap = 'round'; fn(x, t); }); };
const fill = (x, c) => { x.fillStyle = c; x.fillRect(0, 0, 1080, 1920); };
const disc = (x, cx, cy, r, c) => { if (r <= 0) return; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fillStyle = c; x.fill(); };
function ball(x, cx, cy, r, c, line = Math.min(12, r * .16)) {
  if (r < 1) return;
  disc(x, cx, cy, r + line, INK); disc(x, cx, cy, r, c);
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.clip();
  x.globalAlpha = .22; x.beginPath(); x.rect(cx - 2 * r, cy - 2 * r, 4 * r, 4 * r); x.arc(cx - r * .22, cy - r * .22, r * .98, 0, TAU, true); x.fillStyle = INK; x.fill();
  x.globalAlpha = 1; x.translate(cx - r * .42, cy - r * .46); x.rotate(-.75); x.beginPath(); x.ellipse(0, 0, r * .27, r * .14, 0, 0, TAU); x.fillStyle = CREAM; x.fill(); x.restore();
}
function text(x, s, cx, cy, px, c) { x.font = `900 ${px}px Archivo`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = c; x.fillText(s, cx, cy + px * .04); }
// An air molecule: two atoms, drawn as a pop bumper. k is how hard it was just hit (1 to 0).
function molecule(x, m, k = 0, lit = 0, label = '', size = 1) {
  if (size <= 0) return;
  const r = 74, d = 50, c = lit ? SUN : CREAM; x.save(); x.translate(m.x, m.y); x.scale(size * (1 + .22 * k), size * (1 + .22 * k)); x.rotate(m.a);
  for (const [g, col] of [[24, INK], [13, SUN], [0, INK], [-9, c]]) { x.beginPath(); x.arc(-d, 0, r + g, 0, TAU); x.arc(d, 0, r + g, 0, TAU); x.fillStyle = col; x.fill(); }
  for (const q of [-d, d]) if (!label) { x.save(); x.translate(q * 1.15, 0); x.rotate(-m.a); text(x, m.el, 0, 0, 62, INK); x.restore(); }
  x.rotate(-m.a); if (label) text(x, label, 0, 0, 158, INK); x.restore();
}
function flipper(x, side, up, y = 1690) { // side -1 left, 1 right; up 0..1
  x.save(); x.translate(540 + side * 400, y); x.scale(-side, 1); x.rotate(lerp(.42, -.5, up));
  for (const [g, c] of [[13, INK], [0, SUN]]) { x.beginPath(); x.arc(0, 0, 66 + g, Math.PI / 2, -Math.PI / 2); x.lineTo(270, -34 - g); x.arc(270, 0, 34 + g, -Math.PI / 2, Math.PI / 2); x.closePath(); x.fillStyle = c; x.fill(); }
  disc(x, 0, 0, 34, INK); disc(x, 0, 0, 21, CREAM); x.restore();
}
// A path is [[time, x, y], ...]. The ball leaves each hit fast and tires a little on the way.
const leg = p => .72 * p + .28 * (1 - (1 - p) ** 2);
function where(path, t) { let i = 0; while (i < path.length - 2 && t >= path[i + 1][0]) i++; const a = path[i], b = path[i + 1], p = leg(clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); return [lerp(a[1], b[1], p), lerp(a[2], b[2], p), i]; }
function trail(x, path, t, w, c) { if (t <= path[0][0]) return; const [px, py, i] = where(path, t); x.beginPath(); x.moveTo(path[0][1], path[0][2]); for (let k = 1; k <= i; k++) x.lineTo(path[k][1], path[k][2]); x.lineTo(px, py); x.strokeStyle = c; x.lineWidth = w; x.stroke(); }
const hit = (t, h, d = 7) => t < h ? 0 : Math.exp(-(t - h) * d);

// ---------- 1. hook ----------
const T2 = at('white') - .22, T3 = at('red') - .3, T4 = at('eye') - .35, T5 = at('sunset') - .3, END = 22.4;
const pin = word('hook', /pinball/) + .06, clouds = [{ x: 210, y: 1230, r: 1 }, { x: 860, y: 1330, r: 1.12 }];
function cloud(x, c, k) { x.save(); x.translate(c.x, c.y); x.scale(c.r * (1 + .2 * k), c.r * (1 + .2 * k)); for (const [g, col] of [[13, INK], [0, k > .12 ? SUN : CREAM]]) { x.fillStyle = col; for (const [a, b, r] of [[-82, 22, 56], [0, -14, 84], [84, 20, 60]]) disc(x, a, b, r + g, col); x.beginPath(); x.roundRect(-140 - g, 10 - g, 286 + 2 * g, 70 + 2 * g, 40 + g); x.fill(); } x.restore(); }
// flipper, right cloud, left cloud, the word, then back to the middle and into the lens
const hookPath = [[-.1, 250, 1500], [.12, 330, 1570], [.42, 735, 1255], [.74, 372, 1190], [pin, 640, 1022], [1.62, 560, 1560], [1.72, 560, 1560]];
function hookArt(x, t) {
  fill(x, SKY);
  x.globalAlpha = .5; trail(x, hookPath.slice(1), t, 46, PALE); x.globalAlpha = 1;
  cloud(x, clouds[1], hit(t, .42)); cloud(x, clouds[0], hit(t, .74));
  const u = h => t < h ? map(t, h - .06, h, 0, 1, 'linear') : 1 - map(t, h + .14, h + .4, 0, 1, 'inOutQuad');
  flipper(x, -1, Math.max(u(.12), u(1.66))); flipper(x, 1, u(1.66));
}
const lens = t => map(t, 1.68, T2 + .22, 0, 1, 'inOutCubic');
v.scene('hook', { start: 0, dur: T2 + .3, intent: 'Stop the scroll with the one claim' }, s => {
  art(s, (x, t) => { hookArt(x, t); const p = lens(t), [a, b] = where(hookPath, t);
    disc(x, lerp(a, 540, p), lerp(b, 1080, p), 1500 * map(t, T2 - .3, T2 + .3, 0, 1, 'inCubic'), SUN);
    ball(x, lerp(a, 540, p), lerp(b, 1080, p), lerp(52, 440, p), CREAM); });
  s.tween('.hit', { rotate: [0, -5], y: [0, -26] }, { at: pin, dur: .07, ease: 'outQuad' }).tween('.hit', { rotate: [-5, 0], y: [-26, 0] }, { at: pin + .07, dur: .55, ease: 'spring(.45)' });
  s.set('.hit', { color: SUN }, pin);
  s.tween('h1', { y: [0, -1300] }, { at: T2 - .32, dur: .42, ease: 'inCubic' });
  s.sfx('thud', .12, { gain: .9 }).sfx('pop', .42, { note: 62, pan: .5 }).sfx('pop', .74, { note: 66, pan: -.5 }).sfx('pop', pin, { note: 69, gain: 1.4 }).sfx('thud', 1.66, { gain: .8 }).sfx('whoosh', T2 - .05, { dur: .6 });
});

// ---------- 2. Newton's disc ----------
const COL = word('white', /every/) - .1;
function wheel(x, cx, cy, r, turn, white, spread) {
  for (let i = 0; i < 6; i++) { const a = turn + i * TAU / 6, m = a + TAU / 12, dx = Math.cos(m) * spread, dy = Math.sin(m) * spread;
    x.beginPath(); x.moveTo(cx + dx, cy + dy); x.arc(cx + dx, cy + dy, r, a, a + TAU / 6); x.closePath(); x.fillStyle = mix(SPECTRUM[i], CREAM, white); x.fill(); x.strokeStyle = mix(INK, CREAM, white); x.lineWidth = 12; x.stroke(); }
}
v.scene('white', { start: T2 + .3, dur: T3 - T2 - .3 + .35, intent: 'White light is a mix: the disc slows and shows it' }, s => {
  const t0 = s.start, drop = at('red') - .56 - t0;
  art(s, (x, t) => { fill(x, SUN); const T = t + t0, cy = 1080, r = 440 + 6 * Math.sin(t * 2);
    // the sun's rays, the skirt of the bumper
    const grow = map(t, .02, .5, 0, 1, 'outBack'), gone = map(t, drop - .1, drop + .15, 0, 1, 'inCubic');
    x.save(); x.translate(540, cy); x.rotate(t * .22); for (let i = 0; i < 18; i++) { x.rotate(TAU / 18); x.beginPath(); x.moveTo(-58, 0); x.lineTo(-58, -480); x.lineTo(0, -480 - 330 * grow); x.lineTo(58, -480); x.closePath(); x.fillStyle = i % 2 ? '#ff9d1c' : CREAM; x.globalAlpha = 1 - gone; if (grow > .02) x.fill(); } x.restore(); x.globalAlpha = 1;
    // speed falls smoothly to a crawl; the colours stay blended while it is fast
    const c = COL - t0, turn = t < c ? 26 * t : 26 * c + 26 * .3 * (1 - Math.exp(-(t - c) / .3)) + .25 * (t - c), white = 1 - map(t, c - .15, c + .5, 0, 1, 'inOutQuad');
    if (t < drop) { disc(x, 540, cy, r + 14, INK); wheel(x, 540, cy, r, turn, white, 0);
      if (white > .1) for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(540, cy, r - 70 - i * 95, turn + i, turn + i + 1.5); x.strokeStyle = mix(CREAM, '#f0d9a8', white); x.lineWidth = 16; x.stroke(); }
      disc(x, 540, cy, 62, INK); disc(x, 540, cy, 40, CREAM);
    } else { // the wedges curl up into balls and fall out of the frame
      const end = turnAt(drop); for (let i = 0; i < 6; i++) { const m = end + (i + .5) * TAU / 6, q = t - drop, k = map(q, 0, .2, 0, 1, 'outQuad'), X = 540 + Math.cos(m) * (270 + 60 * k), Y = cy + Math.sin(m) * (270 + 60 * k) + 5200 * Math.max(0, q - .08) ** 2; ball(x, X, Y, lerp(215, 130, k), SPECTRUM[i]); } }
    function turnAt(t) { return 26 * c + 26 * .3 * (1 - Math.exp(-(t - c) / .3)) + .25 * (t - c); }
  });
  s.sfx('chime', COL - t0 + .25, { note: 74, gain: .8 }).sfx('pop', drop, { note: 62 }).sfx('whoosh', drop + .35, { dur: .6 });
});

// ---------- 3. the air ----------
const M = [[215, 790, .5, 'N'], [865, 850, -.6, 'N'], [225, 1110, -.4, 'O'], [850, 1190, .5, 'N'], [215, 1450, .3, 'N'], [840, 1540, -.35, 'O']].map(([x, y, a, el]) => ({ x, y, a, el }));
const B0 = word('blue', /bounces/), STEP = .27, hits = M.map((_, i) => B0 + i * STEP), R0 = at('red') - .1, GRAZE = R0 + 1.85;
const bluePath = [[B0 - .32, 800, 420]].concat(M.map((m, i) => [hits[i], m.x + (m.x < 540 ? 158 : -158), m.y])).concat([[hits[5] + .3, 330, 2050]]);
const redPath = [[R0, 520, -80], [GRAZE, 640, 1500], [GRAZE + .5, 560, 2100]];
const MULTI = VOICE.at('six').end - .15;
const swarm = Array.from({ length: 30 }, (_, i) => { const r = Stage.random('b' + i), t0 = MULTI + i * .02, p = [[t0, 60 + 960 * ((i * .618) % 1), -120]]; let side = i % 2, y = -50; for (let k = 1; k < 7; k++) { y += 260 + 170 * r(); p.push([t0 + k * .115, side ? 1080 - 170 * r() : 170 * r(), y]); side = 1 - side; } return { p, c: [SKY, SKY2, '#2a80ea'][i % 3] }; });
v.scene('air', { start: T3 + .05, dur: T4 - T3 - .05, in: { type: 'wipe', dir: 'up', dur: .3 }, overlap: .3, intent: 'Red rolls through, blue bounces six times, and the bounces paint the sky' }, s => {
  const t0 = s.start, out = T4 - .3;
  art(s, (x, t) => { const T = t + t0; fill(x, INK);
    const push = map(T, MULTI, out, 0, 1, 'inOutCubic');
    x.translate(540, 1100); x.scale(1 + .03 * (T - t0) / 7 + .06 * push, 1 + .03 * (T - t0) / 7 + .06 * push); x.translate(-540, -1100);
    trail(x, redPath, T, 60, RED); trail(x, bluePath, T, 60, SKY2);
    const fat = map(T, MULTI + .2, out - .1, 90, 380, 'inQuad'); for (const b of swarm) trail(x, b.p, T, fat, b.c);
    x.globalAlpha = map(T, out - .12, out, 0, 1, 'linear'); fill(x, SKY); x.globalAlpha = 1;
    M.forEach((m, i) => { const h = hits[i], buzz = T > MULTI ? .35 * Math.abs(Math.sin(T * 17 + i * 2)) * (1 - push) : 0, lit = T >= h || (i === 5 && T >= GRAZE && T < GRAZE + .9);
      const red = i === 5 && T >= GRAZE && T < h; molecule(x, { ...m, a: m.a + .06 * Math.sin(T * 1.7 + i) }, hit(T, h) + (i === 5 ? .5 * hit(T, GRAZE) : 0) + buzz, lit, T >= h ? String(i + 1) : red && T < GRAZE + .9 ? '1' : '', map(t, .1 + i * .04, .4 + i * .04, 0, 1, 'outBack') * (1 - map(T, out - .25 + i * .03, out + .05, 0, 1, 'inCubic'))); });
    if (T > R0 && T < redPath[2][0]) { const [a, b] = where(redPath, T); ball(x, a, b, 62, RED); }
    if (T > bluePath[0][0] && T < bluePath.at(-1)[0]) { const [a, b] = where(bluePath, T); ball(x, a, b, 62, SKY2); }
    for (const b of swarm) if (T > b.p[0][0] && T < b.p.at(-1)[0]) { const [a, c] = where(b.p, T); ball(x, a, c, 56, SKY2); }
  });
  s.tween('.note', { clipPath: ['inset(-10% 100% -10% 0%)', 'inset(-10% 0% -10% 0%)'] }, { at: hits[1] - t0, dur: .3 }).tween('.note', { opacity: [1, 0] }, { at: MULTI + .15 - t0, dur: .15 });
  s.sfx('whoosh', R0 + .35 - t0, { dur: .9, gain: .7 }).sfx('tick', GRAZE - t0, { note: 62, gain: 1.2 });
  hits.forEach((h, i) => s.sfx('pop', h - t0, { note: [62, 66, 69, 74, 78, 81][i], pan: i % 2 ? .4 : -.4, gain: 1.2 }));
  s.sfx('riser', out - t0, { dur: 1.3 }); for (let i = 0; i < 12; i++) s.sfx('pop', MULTI + .1 + i * .1 - t0, { note: [62, 69, 74, 78, 66, 81][i % 6], gain: .5, pan: i % 2 ? .6 : -.6 });
});

// ---------- 4. the eye ----------
const E = { x: 540, y: 1110 }, HIT = word('eye', /hits/);
const rain = Array.from({ length: 54 }, (_, i) => { const a = i * 2.39996, t = HIT - .1 + i * .03; return { a, t, x: E.x + Math.cos(a) * 1250, y: E.y + Math.sin(a) * 1250 }; });
function eye(x, open, look, pupil, iris, back = 1) {
  const w = 610, h = 400 * open, lid = () => { x.beginPath(); x.moveTo(E.x - w, E.y + 30); x.quadraticCurveTo(E.x, E.y - 2 * h, E.x + w, E.y + 30); x.quadraticCurveTo(E.x, E.y + 1.7 * h, E.x - w, E.y + 30); x.closePath(); };
  if (back > 0) { x.globalAlpha = back; for (let i = 0; i < 7; i++) { const p = .2 + i * .1, X = E.x - w + 2 * w * p, Y = E.y + 30 - 4 * p * (1 - p) * (h + 15), d = (p - .5) * 1.5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.sin(d) * 150, Y - Math.cos(d) * 150 * lerp(-.7, 1, open)); x.strokeStyle = INK; x.lineWidth = 30; x.stroke(); }
    lid(); x.fillStyle = CREAM; x.fill(); x.strokeStyle = INK; x.lineWidth = 30; x.stroke(); x.globalAlpha = 1; }
  x.save(); if (!iris) { lid(); x.clip(); } const [a, b] = look; disc(x, E.x + a, E.y + b, 296, INK); disc(x, E.x + a, E.y + b, 280, SUN);
  x.save(); x.translate(E.x + a, E.y + b); for (let i = 0; i < 24; i++) { x.rotate(TAU / 24); x.beginPath(); x.moveTo(0, -pupil - 24); x.lineTo(0, -248); x.strokeStyle = '#ff9d1c'; x.lineWidth = 15; if (pupil > 40) x.stroke(); } x.restore();
  disc(x, E.x + a, E.y + b, pupil, INK); if (pupil > 40) disc(x, E.x + a - 60, E.y + b - 66, 34, CREAM);
  if (!iris) { lid(); x.strokeStyle = INK; x.lineWidth = 30; x.stroke(); } x.restore();
}
v.scene('eye', { start: T4, dur: T5 - T4, intent: 'Every direction you look, blue arrives' }, s => {
  art(s, (x, t) => { const T = t + s.start; fill(x, SKY);
    const open = map(t, .02, .5, 0, 1, 'outExpo'), look = [24 * Math.sin(t * 1.9), 14 * Math.cos(t * 2.6)], last = rain.filter(b => T >= b.t + .34).at(-1), k = last ? hit(T, last.t + .34, 14) : 0;
    const go = b => map(T, b.t, b.t + .34, 0, 1, 'inQuad');
    for (const b of rain) { const p = go(b), q = map(T, b.t + .12, b.t + .62, 0, 1, 'linear'); if (p <= 0 || q >= 1) continue; x.beginPath(); x.moveTo(lerp(b.x, E.x, q), lerp(b.y, E.y, q)); x.lineTo(lerp(b.x, E.x, p), lerp(b.y, E.y, p)); x.strokeStyle = PALE; x.lineWidth = 34; x.stroke(); }
    eye(x, open, look, 128 + 26 * k, false);
    for (const b of rain) { const p = go(b); if (p > 0 && p < 1) ball(x, lerp(b.x, E.x + look[0], p), lerp(b.y, E.y + look[1], p), lerp(96, 36, p), SKY2); }
  });
  s.sfx('pop', .06, { note: 57, gain: 1 }); rain.forEach((b, i) => i % 6 || s.sfx('pop', b.t + .34 - s.start, { note: [74, 78, 81, 86][(i / 6) % 4], gain: .55, pan: Math.cos(b.a) * .7 }));
});

// ---------- 5. sunset ----------
const HZ = 1290, AWAY = word('away', /bounces/), LEFT = at('left');
const far = Array.from({ length: 34 }, (_, i) => { const r = Stage.random('m' + i), a = Math.PI + .06 + (Math.PI - .12) * ((i * .618) % 1), d = 390 + 900 * ((i + .5) / 34); return { x: 540 + Math.cos(a) * d * .8, y: HZ + Math.sin(a) * d * 1.05, a: r() * 3, el: r() < .25 ? 'O' : 'N', z: .2 + .42 * d / 1290, d }; });
const flee = Array.from({ length: 22 }, (_, i) => { const m = far[(i * 7 + 3) % 34], t = at('sunset') + .75 + i * .085, r = Stage.random('f' + i), side = m.x < 540 ? -1 : 1; return { m, p: [[t, 540, HZ - 60], [t + .3, m.x, m.y + 40 * m.z], [t + .62, m.x + side * (300 + 500 * r()), m.y - 900 - 500 * r()]] }; });
v.scene('sunset', { start: T5, dur: END - T5, intent: 'The same rule makes the sunset; land the line' }, s => {
  const t0 = s.start, BANDS = ['#ffa51f', '#f8821f', '#f0591f', '#e93f25', RED], land = LEFT + .5;
  art(s, (x, t) => { const T = t + t0; fill(x, SKY);
    const down = map(t, .25, 1, 0, 1, 'inOutCubic'); let sy = lerp(E.y, HZ - 20, down) + 90 * map(T, LEFT - .3, LEFT + .4, 0, 1, 'inOutCubic'); const dusk = map(T, LEFT - .3, LEFT + .4, 0, 1, 'inOutCubic'), turn = map(T, at('sunset') + 1.0, AWAY + .75, 0, 1, 'inOutSine');
    for (let i = 4; i >= 0; i--) disc(x, 540, sy, (i === 4 ? 1750 : 420 + i * 175 + 9 * Math.sin(T * 2 - i)) * map(turn, (4 - i) * .07, .72 + (4 - i) * .07, 0, 1, 'linear') * (i < 4 ? 1 - .2 * dusk : 1), mix(BANDS[i], RED, i ? .6 * dusk : 0));
    far.forEach((m, i) => { const h = flee.find(f => f.m === m); molecule(x, m, h ? hit(T, h.p[1][0]) : 0, h && T >= h.p[1][0] && T < h.p[1][0] + .3, '', m.z * map(t, .35 + i * .012, .7 + i * .012, 0, 1, 'outBack') * (1 - map(T, LEFT - .35 + i * .006, LEFT - .1 + i * .006, 0, 1, 'inCubic'))); });
    const shut = map(t, 0, .22, 1, 0, 'inQuad'); if (shut > 0) eye(x, shut, [24 * Math.sin((T5 - T4) * 1.9), 14 * Math.cos((T5 - T4) * 2.6)], 128, false);
    const back = map(t, .1, .5, 1, 0, 'inOutQuad'), sx = 540 + 24 * Math.sin((T5 - T4) * 1.9) * back; sy += 14 * Math.cos((T5 - T4) * 2.6) * back;
    disc(x, sx, sy, 296, INK); disc(x, sx, sy, 280, SUN); disc(x, sx, sy, 128 * map(t, .15, .5, 1, 0, 'inQuad'), INK);
    for (const f of flee) if (T > f.p[0][0] && T < f.p[2][0]) { const g = { p: f.p }, [a, b] = where(g.p, T); x.globalAlpha = .9; trail(x, g.p, T, 26, SKY2); x.globalAlpha = 1; ball(x, a, b, 56, SKY2); }
    // the ground is the playfield; red has a straight lane to us
    const rise = map(t, .1, .75, 700, 0, 'outQuart'); x.save(); x.translate(0, rise); x.beginPath(); x.moveTo(-20, HZ + 40); x.quadraticCurveTo(540, HZ - 45, 1100, HZ + 40); x.lineTo(1100, 1940); x.lineTo(-20, 1940); x.closePath(); x.fillStyle = INK; x.fill();
    const lane = map(T, LEFT - .15, land, 0, 1, 'inCubic'), by = lerp(HZ + 5, 1580, lane), br = lerp(12, 205, lane);
    for (let i = lane > .5 ? 1 : 0; i < 5; i++) { const z = [.1, .2, .36, .6, .94][i], y = HZ + 20 + 500 * z, w = 34 + 230 * z, h = 14 + 80 * z, on = lane > 0 ? by > y - h : Math.floor(T * 5) % 5 === i && T > at('sunset'); x.beginPath(); x.moveTo(540 - w, y - h); x.lineTo(540, y); x.lineTo(540 + w, y - h); x.lineTo(540 + w, y - h * .35); x.lineTo(540, y + h * .65); x.lineTo(540 - w, y - h * .35); x.closePath(); x.fillStyle = on ? (lane > 0 ? RED : SUN) : '#2c3672'; x.fill(); }
    flipper(x, -1, 0, 1700); flipper(x, 1, 0, 1700);
    if (lane > 0) ball(x, 540, by - 26 * Math.abs(Math.sin((T - land) * 7)) * (T > land ? Math.exp(-(T - land) * 3) : 0), br, RED, 13);
    x.restore();
  });
  s.tween('h1 span', { x: [-1050, 0] }, { at: LEFT - .2 - t0, dur: .6, ease: 'outExpo', stagger: .26 });
  s.sfx('thud', .2, { gain: .6 }).sfx('whoosh', AWAY - t0, { dur: 1.1 }); flee.forEach((f, i) => i % 2 || s.sfx('pop', f.p[1][0] - t0, { note: [81, 78, 74, 69, 66, 62][(i / 2) % 6], gain: .5, pan: f.m.x < 540 ? -.6 : .6 }));
  s.sfx('thud', land - t0, { gain: 1.5 }).sfx('chime', land + .5 - t0, { note: 74 });
});

v.captions(VOICE.filter(l => l.id !== 'hook' && l.id !== 'left'), { max: 3 });
v.ready();
