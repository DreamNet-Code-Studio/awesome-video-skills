# Engine: the stage.js API

Contents: page, video, scenes, tweens, helpers, whole-film tools, voice, checker marks, commands, pitfalls.

## Page

```html
<div id="stage">
  <section id="hook"><h1>Words</h1></section>
  <section id="proof"><div class="cam">...</div></section>
</div>
<script src="stage.js"></script>
<script src="build/voice.js"></script>   <!-- only with narration -->
<script>
const v = Stage.video({ width: 1920, height: 1080, fps: 30, background: '#0e1036' });
v.scene('hook', { dur: 2.4, intent: 'Stop the scroll' }, s => { ... });
v.scene('proof', { dur: 5, overlap: .5, in: { type: 'push', dir: 'left' }, intent: '...' }, s => { ... });
v.ready();
</script>
```

Open the page through any local web server to preview it: space plays, arrow keys step one frame, and `?t=4.2` jumps.

## Scenes

`v.scene(id, options, build)`; scenes follow each other unless you set `start`.

| Option | Meaning |
|---|---|
| `dur` | Seconds. Required |
| `start` | Absolute start, for timing to a voice |
| `overlap` | Seconds shared with the scene before, needed for a transition |
| `in` | `'fade'` or `{type, dir, dur, ease}`. Types: `push cover wipe iris zoom fade`. `iris` takes `x`, `y` in percent |
| `z` | Stacking order; later scenes are on top by default |
| `intent` | One line on why this scene exists |

A `push` or `zoom` also moves the previous scene, so that scene must last through the overlap.

## Inside a scene

Every `at` is in seconds from the start of the scene. Calls chain.

| Call | Does |
|---|---|
| `s.tween(target, {prop: [from, to]}, {at, dur, ease, stagger, from})` | The main tool. `from: 'end'` or `'center'` changes the stagger order |
| `s.to(target, {prop: value}, t)` | Continues from the previous value |
| `s.from(target, {prop: value}, t)` | From this value to the resting one |
| `s.set(target, {prop: value}, at)` | Changes at once |
| `s.count(target, a, b, {at, dur, format})` | Number that runs |
| `s.type(target, {at, cps})` | Typewriter, with a still layout |
| `s.camera([{at, x, y, scale, rotate, ease, from}], target?)` | Moves `.cam` or `[data-depth]` layers |
| `s.morph(path, [d1, d2], {at, dur, turn})` | Shape to shape |
| `s.along(target, path, {at, dur, turn})` | Moves down an SVG path |
| `s.footage(img, name, {at, in, speed})` | Plays a prepared clip |
| `s.frame((t, p) => ...)` | Anything else. Runs on every frame |
| `s.sfx(kind, at, {gain, note, dur, pan})` | Leaves a mark for the sound |
| `s.$`, `s.$$` | Query inside the scene |

**Target:** a selector inside the scene, an element, or a list. **Values:** numbers, or strings of the same shape, such as `'62%'`, `'#ff6548'` or `'inset(0% 0% 0% 0%)'`. A value may be a function `(i, n, el) => ...`.

**Properties:** `x y z scale scaleX scaleY rotate rotateX rotateY skewX skewY opacity blur draw`, plus any CSS property in camelCase or `--variable`.

**Eases:** `linear hold inQuad outQuad inOutQuad inCubic outCubic inOutCubic inQuart outQuart inOutQuart inExpo outExpo inOutExpo inOutSine outBack spring(bounce) steps(n)`, or a function from 0..1 to 0..1.

**Text:** `Stage.split(el, 'words' | 'chars')` returns spans to stagger. Do not split joined scripts such as Arabic or Devanagari by character.

**Maths:** `Stage.map(t, 0, 1, 62, 125, 'outExpo')`, `Stage.lerp`, `Stage.clamp`, `Stage.mix(colourA, colourB, p)`, `Stage.random('seed')`.

## Whole-film tools

- `v.captions(VOICE)` adds captions with the spoken word marked. Style `.captions` in CSS.
- `v.grain(.14)` adds film grain. `v.grade({lift, gamma, gain, saturation}, selector?)` grades all or part.
- `v.sfx(kind, seconds, options)` marks a sound in film time.

## Timing to a voice

```js
const at = id => VOICE.at(id).start;
v.scene('hook', { start: 0, dur: at('page') - .3 }, ...);
v.scene('page', { start: at('page') - .3, dur: at('end') - at('page') }, s => {
  const word = VOICE.at('page').words.find(w => /photo/.test(w.w)).start - s.start;
  s.tween('.shutter', { opacity: [1, 0] }, { at: word, dur: .3 });
});
```

## Marks for the checker

- `data-decor`: texture or a picture of text, not for reading. The checker skips it.
- `data-allow="small safe overlap contrast read"`: this breaks a rule on purpose. List only the rules that you mean.

## Commands

| Command | Result |
|---|---|
| `render.mjs DIR --still 1.2,3.4` | PNG frames in `build/` |
| `render.mjs DIR --draft` | Half-size, fast |
| `render.mjs DIR --from 4 --to 8` | One section |
| `render.mjs DIR --blur 4` | Final, with motion blur |
| `render.mjs DIR --scale 2` | 4K from a 1080p page |
| `render.mjs DIR --timeline` | Scene times and cues only, for `sound.mjs` |
| `check.mjs DIR` | Faults and `build/sheet.png` |

## Pitfalls

- **Two tweens on one property:** the one that began last wins. `s.frame` runs after tweens, so writing `style.transform` there replaces a tween's `x`, `y` and `scale`. Put the two on nested elements.
- **A CSS `transform` on a tweened element is replaced.** Position with `left` and `top`, and leave `transform` to the timeline.
- **State in `s.frame`:** compute from `t` alone. `count++` will differ when the renderer splits the film between workers.
- **Clipped letters:** `inset(0% ...)` cuts descenders. Use `-10%` at the top and bottom.
- **Blur is slow** on large areas, and so are SVG filters. Prefer a picture that is already blurred.
- **Canvas and WebGL:** draw inside `s.frame`. For WebGL, set `preserveDrawingBuffer: true`.
