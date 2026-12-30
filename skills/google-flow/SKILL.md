---
name: google-flow
description: Google Flow (Veo / Omni) field notes — models, modes, credit shapes, and the prompt discipline that keeps generated clips consistent. Use before any Flow generation. Product facts as of Dec 2026; check Google's current docs before relying on numbers.
license: MIT
compatibility: Requires a Google account with Flow access; credit costs and model lineups change often.
---

# Google Flow (Veo / Omni) — field notes

Contributed by DreamNet-Code-Studio. Studied Dec 2026. Model names, credit prices, and quotas below are as observed then — verify against current Google documentation before planning spend.

## Models (post Dec 5, 2026 retirement of Veo Fast/Quality + Omni 1.1)

- Veo 3.1 Lite: 4/6/8s, 720p, flat per-clip credit cost (cheaper on Ultra plans). Text/frames/ingredients (8s). No edit, no extend.
- Omni 1.2 / Omni Flash 1.2: 3–10s standard, up to 15s for subscribers. Per-second pricing by resolution (360p cheapest, 720p mid; 11–15s at double rate). Extend 3–10s (subscribers), video edit, custom voices — everything new is Omni-only.
- Upscale 1080p free for subscribers (≤10s); 4K at a flat credit cost, top plan only.
- Credits: a daily grant for everyone + a monthly pool on paid plans. No rollover.

## Modes

- Text-to-video; Frames (start / start+end bridge); Ingredients (up to 3 refs, identity lock, prompt describes use not look); Extend (continue last frame, Omni); Scenebuilder storyboard; camera adjustment post-gen; insert/remove objects.
- Image generation inside Flow for ingredient/frame stills.

## Prompt discipline (Google five-part)

[Cinematography] + [Subject] + [Action] + [Context] + [Style & Ambiance]. ~100–200 words, ONE camera verb, one lighting motif, one action arc per clip. Timed beats work. Native audio: specify the sound bed. 9:16 composes tall, subject centered.

- House bar: real subject motion, attention to detail, eye-check frames before calling done. A pretty first take can still fail — "looks great" is not the bar; concept + beats carry it.
- Chameleon color (correction, learned the hard way): natural pigment physics only — gradual ripples from the spine, patterns deepen/fade, blend over seconds tied to light/environment, real walking motion. No costume-swap changes, no neon.
- Tiny worlds (correction): miniature-in-macro, street-level camera, everything animated and readable large in frame. Static tiny figures = fail.
- Biomech gears must spin and look active/engaged — motion in the mechanism, not static armor.
- Crumble/rebuild: slower build-up but rapid-paced, no magical whimsy sparkles at the transition — pieces naturally go back together better.

## Production rules (folded in from Flow Academy study, Dec 2026)

### 1. Stills first, always

- No video credits until the shot exists as a still/board and passes eye-check + 64px thumbnail.
- Build story as chained stills: edit the previous still into the next where continuity matters; a fresh prompt = fresh drift.
- Fix composition, identity, geography, light in the still (cheap). Video's only job is movement.
- Frames locks the shot; Ingredients locks subject/style. Best: make the still WITH ingredients, then use the still as the start frame.

### 2. Style verbatim

- One style block + canonical subject sentence, pasted word-for-word into every still and clip. Paraphrase = redesign.
- Lock sheet per film: identity, geography/screen direction, light motif, palette, line/texture, lens/distance, reject-if.
- Change one variable per take; log what changed.

### 3. Ingredients have jobs

- Name each ingredient's job in the prompt: WHO (identity), WHERE (place), WHAT (prop/object), HOW IT LOOKS (style). Unnamed refs fight each other.
- Max useful refs, clean/legible; the prompt describes USE and action, not a re-description of the look (contradiction drifts).
- Real references for real places (example lock: the Jupiter lighthouse is solid red with a black lantern — no stripes).

### 4. One motion

- One action arc + one camera verb per clip. Subject motion is the star; camera alone = still (banned).
- Motion budget: subject + one of environment/light; everything moving = mush.
- Timed beats inside the clip; the end state = the next clip's start still.

### 5. Drawing, gentle

- Hand-drawn line stays visible; gentle motion preserves the drawing, violent motion erases it into CGI.
- People like real drawings come to life. Drawing first, animate FROM the drawing, keep pencil/ink texture, small true movements (breath, tide, wing settle) before spectacle.
- Reject-if: line melts, face morphs, texture becomes plastic.

### 6. Previz the journey

- Object-journey films: previz the whole path as boards/animatic first — origin, break, worlds seen, arrival. Each stop is a turn, not a postcard.
- The object is the continuity ingredient in every still; scale/light change, object identity doesn't.
- Cheap previz decides cuts before credits; the generator does matter/motion shots, code/drawing does exact/human shots.

### 7. Keep a living starter

- Keep a starter per film/series: approved stills, style block, ingredients, lock sheet, seeds/settings, failed takes + why. Feed it every session; never start from zero.
- The starter is shareable and versioned; a new film forks the starter, doesn't mutate the original.
- Taste + continuity compound like a sourdough culture.

### Gate before credits

Board eye-checked? Style verbatim? Ingredients jobbed? One motion? Reject-if written? Starter updated after? If any no, no generation.
