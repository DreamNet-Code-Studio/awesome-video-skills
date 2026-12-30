---
name: drawing-first-video
description: Enforceable pipeline for pencil-to-life code-drawn videos — storyboard and lock sheet before code, alpha-safe rendering, named subject motion, cover-frame and independent review gates. Use for any drawing-first, storybook, origami, tiny-crew or code-animated short.
license: MIT
---

# Drawing-First Video

Contributed by DreamNet-Code-Studio. Proven in a four-film run, Dec 2026: 3 PASS / 1 FAIL under independent review. Read film-mastery first; this is the executable pipeline, not the craft library.

## Gate 0 — No code before the board

Write, in the run folder, before any render code:

1. Controlling idea, one sentence. What TURNS, and what stays unresolved (the dark window, the blank feather). No turn = no film.
2. Lock sheet: identity colors/shapes that may never drift (example: the lighthouse = solid red, black lantern, NO stripes), palette 60-30-10, subject % of frame, horizon, FG/MG/BG named, reject-if list.
3. Timed beats to 0.1s for the full runtime (15s = pencil / wash / escalation / turn / labor / payoff / hold-rhyme). Every beat names what moves: subject, environment, light. Camera locked is allowed ONLY when the drawing is the event and ≥2 other things move per 2s.
4. **Value thumbnail of the payoff frame at 64px greyscale, looked at, before coding.** Subject ≥15% of frame area and separated in VALUE from its ground. Founding failure: a biomech turtle — exquisite gears, dark turtle on dark teal, a blob at 64px grey, half the beach frame empty peach sky. Detail never rescues silhouette. If the thumbnail mushes, reframe the board; do not render hoping detail saves it.
5. Payoff size rule: the thing the film is about (seed, sprout, ink eye, dark window) must be readable at mobile size and held ≥1s. A payoff that only lands tiny in the final second fails.

## Gate 1 — Pencil-to-life grammar

- A real pencil/tool enters and draws in construction order (construction lines → silhouette → detail), tip ON the line being drawn. The drawing then earns color (wash floods, gouache fills), then earns motion, then acts. Keep pencil/ink line visible under the life — the hand still visible is the point.
- Series rhyme: same pencil, paper, board, tape across films; one prop may cross (an ink pot drawn on the board becomes real and usable — the best move of the reference run).
- No morph-pop: transformations keep their logic (folds cut the silhouette corner by corner; a kite unfolds neck-first). Stylised is fine, unexplained is not.
- Labor is shown, not skipped: climb rung by rung, crane swings with weight, neck dips to the pot. Sliding sprites fail. Anticipation → action → follow-through → settle; paper breathes, brass doesn't squash.
- Scale lock for figures: a keeper may not grow at the gallery; tiny crew are tiny by design only if their prop is huge. Limbs at small scale: simple tapered shapes, never oversized cones.
- One contact shadow per object. No effect without a shadow/consequence.

## Gate 2 — Rendering (the alpha bug)

**PIL `ImageDraw` on an RGBA image does NOT alpha-blend — a translucent fill punches alpha holes / replaces pixels.** This silently wrecks washes and glows. Enforceable fix: route any translucent line/ellipse/polygon/text through a small local overlay + `alpha_composite`, swallow fully-transparent calls, and draw at 2x supersample in your working coordinates, downscaled on export. Build this wrapper once and reuse it; never draw translucent shapes directly.

- Reference format: 720x1280, 24fps, 360 frames/15s, ink boil on twos/threes (seeded jitter — line lives, never random-flickers).
- Seeded jitter per element (e.g. seed*7919 + boil*131): same wobble family every frame, deterministic re-render.
- Grain + crf19 ≈ 30MB/15s; recompress crf23 if a platform balks. Foley before music: pencil scratch, crinkle, rungs, a silence hole at the turn; loudnorm ~-14 LUFS, verify with volumedetect (peaks at 0.0 are too hot — leave -1 dBTP).
- Text: code may carry exact text, but plate captions unreadable at mobile size are decoration, never load-bearing. The film must read mute and textless.

## Gate 3 — Motion, measured and named

- Pixel motion per 0.5s (grey, threshold 16) is corroboration only. Reference-run ranges: passing films 4.1–45.6% — and the FAILING film had the highest motion (52.3%). High pixel motion is not quality; rain, wash and parallax inflate it.
- Required evidence: dense strips (fps=2-3 tiles) across each load-bearing beat — climb, morph, stamp, swim, planting — looked at. A contact sheet alone misleads both ways: one film's stamp looked misregistered at 14.2s but the strip proved it descends to the box and rises; another's sprout was invisible at 14.2s and only in the last frames.

## Gate 4 — Cover frame

Every drawing-first film opens on pale paper — a blank cream screen at grid size. **Never post with frame 0 as cover.** Name the cover timestamp in the receipt (reference run: 12.5–14s beam; 10.8/14.5s fan; 7.5s mango over open chamber) and check THAT frame at 64px, color and grey.

## Gate 5 — Independent review, always

The author never grades. A fresh checker — one who did not make the film — gets ONLY: the asset, a one-sentence intent plus destination, and the lock sheet. Never the build story, the effort, prior praise, or the author's verdict. The checker looks at the contact sheet + 64px + 64px-grey + dense beat strips, and files PASS/FAIL with specific evidence: what moves, timestamps, the cheap thing named, the cover timestamp. FAIL goes back with defect+fix; the re-check is a new checker on the new file hash. "Mostly good" is banned; high pixel motion is not quality.

## Receipt

Storyboard path, lock sheet, motion numbers + what moves, cover timestamp, review verdict + file hash, honest limits (flat by design, stylised fold, file size). Pretty ≠ badass; say which one it is.

## Character pointer

Character in frame = the character-board skill in this repo applies first: LOCKED board, angles boarded (no unseen angle), construction numbers, animatic + color-script strip + timing/spacing charts before render, registration/foot-slide check, a stillness beat, a sound board.
