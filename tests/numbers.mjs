#!/usr/bin/env node
// The size and colour checks must catch what is wrong and stay quiet about what is right.
//   node tests/numbers.mjs        (needs FFmpeg and a Chromium browser, like the skill itself)
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const scripts = join(dirname(fileURLToPath(import.meta.url)), '../skills/awesome-video/scripts');
const { browser, open, playwright, serve } = await import(join(scripts, 'lib.mjs'));
const film = join(mkdtempSync(join(tmpdir(), 'numbers-')), 'film');
const made = spawnSync('node', [join(scripts, 'new.mjs'), film], { encoding: 'utf8' }); if (made.status) throw new Error(made.stderr);
let bad = 0; const expect = (name, ok, got) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : '\n     got: ' + got}`); };

const tokens = ':root { --color-field: #d9d9d9; --color-ink: #222222; --color-red: #c00000; --type-1: 32px; --type-2: 48px; --type-3: 84px; --type-4: 150px; --step: 8px; }';
const page = (scenes, script, css = tokens) => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="base.css"><style>${css}
section { background: var(--color-field); color: var(--color-ink); font-size: var(--type-2) } section > * { position: absolute }</style>
<div id="stage">${scenes.map((s, i) => `<section id="s${i}">${s}</section>`).join('')}</div><script src="stage.js"></script>
<script>const v = Stage.video({ width: 1920, height: 1080, fps: 30 }); ${scenes.map((_, i) => `v.scene('s${i}', { dur: 2 }, s => { ${(script || {})[i] || ''} });`).join('')} v.ready();</script>`;
const check = html => { writeFileSync(join(film, 'index.html'), html); mkdirSync(join(film, 'build'), { recursive: true }); const r = spawnSync('node', [join(scripts, 'check.mjs'), film, '--json'], { encoding: 'utf8' }); try { return JSON.parse(r.stdout).findings; } catch { throw new Error(r.stderr || r.stdout); } };
const text = (f, rule) => f.filter(x => x.rule === rule).map(x => x.msg).join(' | ');

// 1. Nothing here is a fault. Fields are painted by the scenes, so #stage keeps the engine's black.
const fine = [
  '<h1 style="left:200px;top:300px;font-size:var(--type-4)">Seven words</h1>',
  '<svg viewBox="0 0 1920 1080" style="inset:0;width:100%;height:100%"><text x="200" y="300" style="font-size:150px;fill:none;stroke:#222222;stroke-width:4">Outline</text><line x1="200" y1="900" x2="1700" y2="500" stroke="#222222" stroke-width="6"/><rect x="900" y="100" width="500" height="300" fill-opacity="0" stroke="#222222"/></svg>',
  '<svg viewBox="0 0 960 540" style="inset:0;width:100%;height:100%"><text x="100" y="250" font-size="42" fill="#222222">Drawn at 84</text></svg>',
  '<p style="left:200px;top:200px">Now <span data-allow="colour size" style="color:#7a1fa2;font-size:100px">violet</span></p><div data-allow="size colour" style="left:900px;top:500px;width:600px;height:400px;background:#ffffff"><p data-allow="contrast" style="font-size:61px;color:#0011ff">Brand</p><div data-allow="safe" style="width:300px;height:200px;background:#00aa44"></div></div>',
  '<p style="left:200px;top:200px;color:rgb(from var(--color-ink) r g b / .8)">A tint of the ink</p>',
];
const f1 = check(page(fine, { 0: "s.tween(Stage.split(s.$('h1'), 'chars'), { color: ['#d9d9d9', '#222222'] }, { at: .1, dur: 1, stagger: .04 });" }));
for (const rule of ['off-scale', 'off-palette', 'near-sizes', 'page-error']) expect(`a correct film has no ${rule} warning`, !text(f1, rule), text(f1, rule));

// 2. Real faults, under a thin veil written the way look.md recommends.
const f2 = check(page(['<p style="left:200px;top:200px;font-size:51px;color:#224466">Wrong</p><p style="left:200px;top:500px;font-size:20px">Too small to read</p><div style="left:1100px;top:300px;width:400px;height:300px;background:#ff8800"></div><div style="inset:0;background:rgb(from var(--color-ink) r g b / .1)"></div>']));
expect('a size off the list is reported', /51px/.test(text(f2, 'off-scale')), text(f2, 'off-scale'));
expect('colours off the list are reported by their exact value', /#224466/.test(text(f2, 'off-palette')) && /#ff8800/.test(text(f2, 'off-palette')), text(f2, 'off-palette'));
expect('text under a thin veil is still checked', /20px/.test(text(f2, 'small-text')), text(f2, 'small-text'));

// 3. The list may live in a layer; without a list, sizes that are nearly equal are reported.
const f3 = check(page(['<p style="left:200px;top:200px;font-size:61px">Layered</p>'], {}, `@layer t { ${tokens} }`));
expect('a list inside @layer is read', /61px/.test(text(f3, 'off-scale')), text(f3, 'off-scale'));
const f4 = check(page(['<p style="left:200px;top:200px;font-size:58px">One</p><p style="left:200px;top:500px;font-size:62px">Two</p>'], {}, ''));
expect('nearly equal sizes are reported', /58 and 62/.test(text(f4, 'near-sizes')), text(f4, 'near-sizes'));

// 4. The engine blends named colours and tints.
writeFileSync(join(film, 'index.html'), page(['<p>x</p>']));
const srv = await serve(film), b = await browser(playwright(film)), { page: p } = await open(b, srv.url);
const m = await p.evaluate(() => [
  Stage.mix('var(--color-field)', 'var(--color-red)', .5), Stage.mix('rgb(from var(--color-ink) r g b / 0)', 'rgb(from var(--color-ink) r g b / .6)', .5),
  Stage.mix('rgb(34, 34, 34)', '#c00000', .5), Stage.mix('0px 0px 0px rgba(0,0,0,0)', '0px 10px 21px rgba(0,0,0,.5)', .5), Stage.mix('inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)', .25),
]);
await b.close(); srv.close();
const want = ['rgba(205, 109, 109, 1)', 'rgba(34, 34, 34, 0.3)', 'rgba(113, 17, 17, 1)', '0px 5px 10.5px rgba(0, 0, 0, 0.25)', 'inset(0% 75% 0% 0%)'];
want.forEach((w, i) => expect('blend: ' + w, m[i] === w, m[i]));
console.log(bad ? `\n${bad} failed` : '\nAll passed'); process.exit(bad ? 1 : 0);
