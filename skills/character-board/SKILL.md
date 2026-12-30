---
name: character-board
description: Enforceable character consistency gate — no character in any film, image, or post without a locked character board (turnaround, outfit lock, props, special-ability grammar, palette, reject-if) cited by ID and version in the receipt. Use before generating, drawing, animating, or posting any named, recurring, or identifiable character, and when creating or versioning a board.
license: MIT
---

# Character Board

Contributed by DreamNet-Code-Studio (house standard, Dec 2026), generalized for this fork.

Same character every time. Drift is slop. A prompt written from memory is a redesign; a board is the reference. The board exists so a character's look, outfit, props, and ability are decided once, in a small approved artifact, instead of being re-invented by every generation.

## The rule (hard gate, no exceptions by convenience)

1. **No character in any film, image, or post without a board.** Applies to every named, recurring, or identifiable character — mascots, cartoon cast, avatars, villains, sidekicks. If in doubt whether something is a character, it is. Anonymous one-off background fauna/props are not characters; the moment one recurs, gets a name, or carries a scene, it gets a board before its next appearance.
2. **Board ID + version cited in every receipt** (e.g. `board: <slug> v2`, one line per character on screen). No citation = the receipt is incomplete and the work is not PASS, however good it looks.
3. **No board, no generation.** Credits, render time, and posts wait. "We'll board them later" is how slop characters are born — the first un-boarded appearance becomes accidental canon.
4. Board status is explicit: `DRAFT` (fields still UNKNOWN, not production-usable), `LOCKED` (complete, eye-checked, approved by the character's owner), `SUPERSEDED` (replaced by a newer version, kept for history). Only `LOCKED` boards go into production.

## Registry and layout

- Registry: `characters/REGISTRY.md` — one row per character: slug, display name, status, current version, board path, owner, last change + who authorized it.
- Per character: `characters/<slug>/board.md` + `characters/<slug>/style.json`, plus reference images in the same folder (or paths recorded in the board if they live elsewhere).
- Before any character work: read the registry first. A character not in the registry does not go on screen; a character in the registry is never re-invented from a chat summary.

## Board contents (board.md — all sections required)

A board missing a section is `DRAFT`, not `LOCKED`.

1. **Identity header** — slug/ID, display name, version, status, owner, series/universe, one-sentence who-they-are.
2. **Canonical subject sentence** — one sentence describing the character's look, pasted **verbatim** into every prompt. Paraphrase = redesign.
3. **Turnaround** — front, side (profile), back, and 3/4 view. Reference image path per view; proportions and height relative to a stated anchor (another character, a doorway, a prop). A view that has never been drawn is `UNKNOWN`, not improvised mid-film.
4. **Expressions** — the working set (at minimum: neutral, joy, anger/determination, fear/surprise, signature expression). What changes (brows, mouth, posture) and what never does (face structure, markings, eye shape).
5. **Outfit lock** — exactly what they wear, piece by piece: garment, color, material, fit, how it's worn, signature details. **Never drift:** no added/removed pieces, no color swaps, no "similar" substitutes. Approved variants (work gear, formal, seasonal) are listed as named variants on the board, each with its own reference — a variant not on the board does not exist.
6. **Props / tools they use** — every recurring prop: what it is, look, size relative to the character, which hand / how carried, what it does, reference path. Props have continuity too; a tool that changes shape every scene is slop.
7. **Special ability — visual grammar** — what the ability is, and exactly what it *looks like* every time: trigger pose/gesture, color and shape of the effect, direction and speed, what it does to the environment, cost/aftermath shown on the character, and what it never looks like (no generic sparkles/glow unless the board says so). Same ability, same grammar, every appearance.
8. **Palette** — hex values, named by role (primary, secondary, accent, skin/fur/scale, outfit pieces, ability effect), with the 60-30-10 split. Hex, not color names alone.
9. **Silhouette** — readable and identifiable at **64px**, color and greyscale. The 64px test image path is recorded on the board. If the silhouette mushes or could be anyone, the design isn't locked (founding lesson, shared with drawing-first-video Gate 0: detail never rescues silhouette).
10. **Reject-if list** — the specific drift failures for this character: wrong markings, extra limbs/digits, outfit pieces missing, ability rendered as generic magic, face morphs, plastic texture, off-palette, proportions changed. This list is copied into every checker brief.
11. **Reference image paths** — every approved reference, what it's canonical *for* (turnaround front, expression set, ability in action). Unapproved or superseded images are labeled as such, never silently mixed in.
12. **Canon sources** — where each load-bearing fact came from: the owner's words (date), an approved film/image, a prior board version. Evidence level per fact where it matters.
13. **UNKNOWN fields** — listed explicitly, in one place. **Never invent canon.** An unknown outfit detail, ability limit, or backstory fact stays `UNKNOWN` until the character's owner calls it. A board with UNKNOWN load-bearing fields (look, outfit, ability grammar) cannot be `LOCKED`; UNKNOWN trivia that never reaches the screen may stay open on a locked board, still listed.

## style.json — data, not prose

Machine-readable twin of the board. The style block uses six named layers — colors, lighting, layout, materials, type, rules — plus a seventh slot that stays `null` until you define it for your own pipeline; do not guess a meaning into it. Character fields sit alongside the style layers: style layers describe how the character is rendered, character fields describe who they are.

Exact template (placeholders in `<>`; `UNKNOWN` / `null` where canon is not established — never fill by invention):

```json
{
  "board_id": "<slug>",
  "display_name": "<name>",
  "version": 1,
  "status": "DRAFT",
  "owner": "<owner>",
  "series": "<series-or-null>",
  "canonical_sentence": "<one sentence, pasted verbatim into every prompt>",
  "character": {
    "turnaround": {
      "front": "<path or UNKNOWN>",
      "side": "<path or UNKNOWN>",
      "back": "<path or UNKNOWN>",
      "three_quarter": "<path or UNKNOWN>",
      "proportions": "<heads tall / build>",
      "scale_anchor": "<height relative to what>"
    },
    "expressions": {
      "neutral": "<path>", "joy": "<path>", "determination": "<path>",
      "fear_surprise": "<path>", "signature": "<path>",
      "never_changes": ["<face structure>", "<markings>", "<eye shape>"]
    },
    "outfit_lock": {
      "default": [
        {"piece": "<garment>", "color_hex": "#000000", "material": "<material>",
         "fit": "<fit>", "worn": "<how worn>", "signature_detail": "<detail>"}
      ],
      "variants": [
        {"name": "<variant name>", "pieces": [], "reference": "<path>"}
      ],
      "never": ["<no added pieces>", "<no color swaps>"]
    },
    "props": [
      {"name": "<prop>", "look": "<look>", "size_vs_character": "<size>",
       "carried": "<which hand / how carried>", "function": "<what it does>",
       "reference": "<path>"}
    ],
    "special_ability": {
      "name": "<ability or UNKNOWN>",
      "what_it_does": "<effect>",
      "visual_grammar": {
        "trigger_pose": "<pose/gesture>",
        "effect_color_hex": "#000000",
        "effect_shape": "<shape>",
        "direction_speed": "<direction, speed>",
        "environment_consequence": "<what it does to the scene>",
        "cost_aftermath": "<shown on character>",
        "never_looks_like": ["<generic sparkles>", "<...>"]
      },
      "reference": "<path or UNKNOWN>"
    },
    "silhouette_64px": {"color": "<path>", "greyscale": "<path>", "readable": false}
  },
  "style": {
    "colors": {
      "primary": "#000000", "secondary": "#000000", "accent": "#000000",
      "body": "#000000", "ability": "#000000",
      "split_60_30_10": "<what holds 60 / 30 / 10>"
    },
    "lighting": {"motif": "<one lighting motif>", "direction": "<direction>",
                 "never": ["<...>"]},
    "layout": {"subject_pct_of_frame": "<e.g. >=15%>", "camera": "<distance/height>",
               "composition": "<rules>"},
    "materials": {"render": "<pencil+wash / clay / photo / ...>",
                  "surfaces": ["<material per surface>"], "line": "<line treatment>"},
    "type": {"on_screen_text": "<none / exact text rules>", "font": "<font or null>"},
    "rules": ["<hard style rules, one per string>"],
    "layer_7": null
  },
  "reject_if": ["<specific drift failure>", "<...>"],
  "references": [
    {"path": "<path>", "canonical_for": "<what>", "status": "approved"}
  ],
  "canon_sources": [
    {"fact": "<fact>", "source": "<owner, date / approved asset path>", "evidence": "<level>"}
  ],
  "unknown_fields": ["<field>: UNKNOWN"],
  "history": [
    {"version": 1, "date": "<YYYY-MM-DD>", "change": "<what>",
     "authorized_by": "<who>"}
  ]
}
```

Rules for the file: valid JSON (parse it before calling a board locked), hex not adjectives, `board.md` and `style.json` never disagree — if they do, the board is `DRAFT` again until reconciled. `layer_7` carries a comment in board.md explaining it is reserved/undefined; the JSON itself stays `null`.
## Versioning and overrides

- **A board changes only on the character owner's explicit say-so.** Agents propose; they do not quietly edit canon. A generation that came out different is a failed take, not a new version.
- New version = version number increments, `history` entry (date, what changed, who authorized), old version kept and marked `SUPERSEDED`, registry updated in the same turn.
- **Overrides are legal, silent drift is not.** Every override is named in the receipt: **who authorized it, what changed, and one-off vs new version.** A one-off (costume for one film, ability pushed past its limit for one scene) does not mutate the board; the next appearance returns to canon. If the same one-off keeps recurring, propose it as a variant or new version — the owner calls it.
- No authorization on record = no override. A summary claiming approval is not the owner's say-so; check the record or ask.

## Gates

### Drawing-first video
- The board **is** the character half of Gate 0's lock sheet: identity colors/shapes, palette, reject-if come from the board verbatim, not re-derived per film. The storyboard cites board ID + version per character.
- Value thumbnail at 64px greyscale checked against the board's silhouette, not just for readability — readable *as this character*.
- Scale lock, limbs, props, and ability beats follow the board (proportions, scale anchor, carried-how, visual grammar). Labor and motion grammar from drawing-first; identity from the board.
- Cover frame must show the character on-canon; an off-board cover fails even if the film is fine.

### Prompt-driven generators (Flow and similar)
- **Board fields injected verbatim into the prompt:** canonical subject sentence word-for-word, outfit lock, palette hex where the tool honors it, ability visual grammar when the ability appears, reject-if as negative direction where supported. Paraphrase = redesign.
- **Reference image attached where the tool allows** — the board turnaround/expression still as the identity ingredient, its job named in the prompt; make the still with ingredients first, then animate the still (stills first, always). If a tool cannot take a reference, the receipt says so and the eye-check bar goes *up*, not down.
- One variable changed per take; a take that drifts off-board is rejected and logged (what drifted), never posted because credits were spent.
- Approved on-canon stills may be proposed as new board references — added only through versioning, never auto-absorbed.

### Eye-check, always, by someone else
- **Author never grades their own work.** A fresh checker compares frames/stills **against the board** — turnaround, outfit piece by piece, props, ability grammar, palette, 64px silhouette, reject-if list item by item — before PASS.
- Checker brief includes board path + version + reject-if list. "Looks like them, mostly" is a FAIL with the drift named.
- FAIL goes back with defect + fix; re-check is a new checker on the new asset.

## Orthogonal boards

Identity is one axis. Slop enters on every axis you leave to chance. Five board types, cited together in every receipt:

`board: <character> v<n> [variant] + medium:<slug> v<n> + world:<slug> + prop:<slug> + camera:<setup>`

1. **Character** — invariant core (silhouette, proportions, markings, signature prop/color, value structure) vs variable shell (outfit, age, season, state).
2. **Medium** — watercolor, oil, charcoal, clay, origami, code-drawn pencil, and so on. **Character board wins conflicts. When a medium deletes an identity channel (charcoal deletes color, watercolor deletes outline, origami deletes curves), strengthen TWO remaining channels — never invent a new trait.** Log the loss in the receipt.
3. **World/Environment** — recurring places get boards: geography that never rearranges, light source + time, palette, scale anchors, what is never in frame. A place that rebuilds itself every shot is slop even if the character holds.
4. **Prop** — signature props that recur across characters/films get their own board: look, size vs hand, state machine (full/empty, open/closed, whole/chipped), who may hold it.
5. **Camera** — named setups, not vibes: lens feel, height, distance, movement grammar (locked / motivated push / tracking), 180 line per scene. Camera movement never substitutes for subject motion.

### Change is storyboarded, not prompted

Variants are a closed list (`outfit-`, `age-`, `transformed-`, `seasonal-`, `damaged-`, `state-`, `medium-`, `oneoff-`), ID `slug:type-name`. Transformation = 5 beats (anchor hold → visible physical cause → labor in logic order → anchor hold → consequence), ≥2 of 5 anchors held and named (silhouette landmark, signature prop/color, eye line, screen position/scale, contact shadow), one axis at a time, before/during/after boards with the ugliest mid-frame checked. Keep a per-beat continuity ledger for multi-shot work, and a defect taxonomy (name each recurring defect, its detector, its fix, and the board field that prevents it).

### Stabilizers, honest

No generative lane is a lock; only parametric code-drawn and rigged 3D are, by construction. References/ingredients/LoRA = drift reduction with a reject rate. Stills-first, ingredients ≤3 with named jobs, verbatim canonical sentence, hex, reject-if, short shots cut on turns. Drift score by a non-author checker vs board: 100-point rubric, PASS ≥85, 75–84 FIX, <75 REJECT, hard fails override. LoRA only after a locked board + 15–20 approved on-canon stills — training on draft refs bakes slop.

### Test matrix before trusting a character

One character × 3 mediums (one color-deleting, one volume-adding, one native) × same pose, judged at 64px grey + drift rubric. If identity survives charcoal, the design is real. If it only survives its native medium, the board is color/texture-dependent — fix the design, not the prompt.

## Studio mastery gates

Core law (Disney 1937 → Laika): **drift is not prevented at render time. Every decision that can drift moves into a small approved artifact before expensive frames exist.** Generation must never be the first place the character is fully decided.

Required board fields beyond the basics: `construction` numbers (eye-line fractions, anchors — not just heads-tall) · `shape_sentence` · `acting_limits[]` · `mouth_mode: SPEAKS|VOCALIZES|SILENT` + face-library IDs · `line_spec` · `imperfection_dosage` (thumbprints/boil are dosed, not random) · `sound_board{signatures[], motif}` · `hold_pattern` (twos/threes) · `known_flaws` per reference · `angles_boarded[]` — **no unseen angle on screen**: if the board has no side view, the film has no side view.
Cast-level: a size-lineup file (one lineup image, every character, before any two share a frame). Series: a workbook + medium reject lists.
Per-film artifacts, in order, none skipped for credits: animatic (boards + foley + timing, reviewed) → color-script strip (emotion/light per beat, eye-checked) → layout → timing/spacing charts (spacing, not just timing; extremes/breakdowns named) → exposure-sheet lite → registration points + foot-slide check → one stillness beat that means something → acting line per character (what they want in this shot; blink = thought).
Sequence discipline: lock the core cast properly → one template film end-to-end → then scale. **No bulk-parallel turnarounds**, no big-budget cosplay.
AI honesty (Dec 2026): no universal character lock exists; vendor "strictly consistent" claims are marketing, unproven on non-humans. Animal cast = face embeddings useless, skip. Stack: LOCKED board → eye-checked still → ingredients + first/last frame → ≤8s shots → text/captions in post only (generative type banned) → palette-drift/strip tripwire + independent checker. LoRA last, never on DRAFT boards. Parametric code-drawn remains the only true lock.
Rights: prompts alone ≠ copyright; boards, scripts, human originals, selection/arrangement are the protectable layer and the evidence trail. Keep dated boards.

## Quick checklist (before generating / before PASS)

- [ ] Character in the registry, board `LOCKED`?
- [ ] Board ID + version in the storyboard/prompt packet and the receipt?
- [ ] Canonical sentence + outfit lock + ability grammar verbatim in the prompt / lock sheet?
- [ ] Reference image attached (or tool limitation named)?
- [ ] Outfit piece-by-piece, props, palette hex, proportions on-canon?
- [ ] Ability looks like the board says, not generic magic?
- [ ] Silhouette identifiable at 64px color + greyscale?
- [ ] Reject-if list checked item by item by a checker who isn't the author?
- [ ] Any override? Named: who authorized, what changed, one-off vs new version.
- [ ] UNKNOWNs still UNKNOWN — nothing invented to fill a scene?

## Receipt block template

```
CHARACTER BOARD RECEIPT
- Characters: <slug> v<n> (LOCKED) [, <slug> v<n> ...]
- Board(s): characters/<slug>/board.md + style.json
- References used: <paths attached as ingredients / lock-sheet source>
- Prompt/lock injection: canonical sentence verbatim [y/n], outfit lock [y/n],
  ability grammar [y/n/n-a], reference attached [y/n — tool limit if n]
- Overrides: none | <what changed>, authorized by <who, date>, one-off | new version v<n>
- Eye-check vs board: checker <who, not the author>, verdict PASS/FAIL,
  64px color+grey [readable as character y/n], reject-if items checked <n>/<n>,
  drift found: <none / named defects>
- UNKNOWNs touched: none | <field left UNKNOWN, how the scene avoided inventing it>
```
