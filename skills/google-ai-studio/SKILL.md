---
name: google-ai-studio
description: Google AI Studio field notes — the doors (Studio UI vs Flow vs Gemini app vs API), the Omni video model, prompting law, and a worked first-frame/last-frame recipe. Use before any AI Studio / Gemini video generation. Product facts as of Dec 2026; check current Google docs before relying on numbers.
license: MIT
compatibility: Requires a Google account; quotas and billing differ sharply between the UI, the app, and the API.
---

# Google AI Studio — field notes

Contributed by DreamNet-Code-Studio (Dec 2026), generalized for this fork.

## Handle accounts and billing deliberately

- Verify which account and plan tier you are actually on, on screen, before every generation session. Quotas, model access, and credit pools differ by account and tier, and the wrong account silently burns the wrong pool.
- **Do not link a paid API key casually:** once a paid key is selected for a project, usage on that key is billed as API traffic. "No API key selected" in the UI generally means included plan quota. Treat any billing or paid-key step as a deliberate, approved decision — API traffic can charge real money.
- Paid plans may include monthly cloud/API credits through developer programs; if your plan has them, check for unclaimed credit before paying out of pocket.

## The doors, don't confuse them

1. **AI Studio UI** (aistudio.google.com): daily per-model quota, resets midnight Pacific, numbers unpublished. Top plan tier = highest quota. No Flow credits spent. A strong default video lane while Flow credits are low.
2. **Flow** (flow.google.com): credit meter — a daily grant plus a monthly plan pool. Omni Flash 720p is a few credits per second for the first 10s and roughly double beyond; 360p is cheapest; the Lite video model is flat and cheap (and mushy — see failure lessons). Image generation in Flow can be zero-credit; 1080p upscale is cheap, 4K costs real credits on top tiers. Older Veo Fast/Quality tiers were retired in Dec 2026.
3. **Gemini app**: compute allowance, refreshes on a rolling window up to a weekly cap. Short portrait video verified working.
4. **API**: a separate bill. A subscription does NOT cover API calls. Some models are API-paid-only. Use only as a deliberate, approved step, ideally against plan credits.

## Models (Dec 2026)

- **Gemini Omni Flash** — the video model. There is no higher Omni tier; "Flash" is not the cheap version, the Lite tier is. 3–15s, 9:16 or 16:9 ONLY, 360/720/1080/4K (1080/4K upscaled), 24fps, native audio always on. First+last frame mode caps at 3–10s. Extension 3–10s per turn to ~30s total. Up to ~6 reference images (docs vary 6–10; plan 6), character consistency. Conversational multi-turn editing. No temperature/seed/system controls in the UI.
- **Nano Banana (image line)**: high-resolution stills, transparent output, layers, mask edits. Aspects incl. 9:16; multiple size tiers; thinking levels minimal/medium/high. Use the top tier at 2K+ with high thinking for dense frames.
- **Lyria (music line)**: full songs (45s–5min) at 48kHz; plan the structure first. Short-clip variants for 30s pieces. Available in the Studio UI on plan quota; API is per-song priced.
- **World models (Genie line)**: playable 720p24 worlds, ~120s cap. Per-second API pricing = paid; a consumer app may be included in top plans. Never run the API version casually; use the included consumer app.
- History: every Studio generation is saved in account History; replay/re-download/edit from there. Name chats well.

## Why videos fail (failure lessons, Dec 2026, firsthand)

- The cheap Lite tier at 8s: mushy, rushed, the clash doesn't land. Cheap is a quality decision.
- Symmetrical two-figure duels in a generic palette: both artists posed, no territory, no stakes.
- Figures acting TOGETHER ≠ a battle. Cuts ≠ smooth. Text-to-video one-shot with 10 events = the model averages them into soup.
- What worked: one continuous object carrying the film (a paper wall → an origami dragon bursting through), and a locked shot where the line itself moved.

## Omni prompting law

Mental model: **a conversational editor, not a slot machine.**

1. Settings do mechanics: 9:16, duration, resolution in the UI, never in prompt prose.
2. Five elements: shot framing/motion, style, lighting, location, action. Plus audio always (silence must be asked for).
3. **"Single continuous unbroken shot, no cuts"** — unprompted, Omni tells multi-shot stories.
4. **Timecodes**: `[0-3s] ... [3-6s] ...` map beats. One action per beat.
5. Camera verbs literally: locked off, push in slowly, orbit, dolly, tilt up, low angle. One camera move per clip = smooth. Locked + slow push is the safest epic.
6. First+last frame: describe ONLY the change between them.
7. References: name each image's role in plain English ("image 1 is the exact character, keep face/coat identical; image 2 is composition only").
8. **Edit, don't re-roll:** follow-up turns short + surgical, one delta, end with "Keep everything else exactly the same." Layers: action → camera → light → audio.
9. Shorter prompts beat encyclopedias. Specific materials/physics (wet impasto ridges, torn washi fibers) beat adjectives (epic, stunning).
10. No text/sparkles unless wanted — say so. Named living/prominent people can block; describe public-domain artists visually if blocked.
11. Audio: direct it — brush scrape, paper tear, a drum hit ON each clash, no dialogue.

## THE RECIPE — one great battle

Clash law: **nothing changes until they clash. Clash 1 transforms the world, clash 2 the subject, clash 3 — the hybrid is born.**

Step 1 — Frames first (top image tier, 9:16, 2K, high thinking), edit don't re-roll:
- Frame A (start): low angle, a towering washi paper wall filling the frame, an ink master small left, a red-haired painter small right, brushes raised, blank center, dawn raking light, photoreal paint texture. Eye-check; fix by conversational edit.
- Frame B (end, edited FROM A so wall/artists match): paper torn open center, a hybrid pelican bursting toward camera, one ink wing + one impasto wing.

Step 2 — Omni first+last frame, **10s max with both frames, 9:16, 1080p if the UI offers** (else 720 + upscale the approved cut):

```
Single continuous unbroken shot, no cuts. Locked low-angle camera, very slow push in.
[0-2s] Stillness. Both painters breathe, brushes trembling, wind lifts paper edges. Nothing is painted yet.
[2-4s] FIRST CLASH: brushes collide center with a crack. Only now paint explodes outward — ink wave surges right, impasto sky surges left, the battle line swings hard.
[4-7s] SECOND CLASH: they strike again through the paint. Only now a pelican forms inside the wall, half ink, half thick oil, struggling.
[7-10s] FINAL CLASH: brushes meet a third time, paper tears open, the hybrid pelican bursts through toward camera, wings spread, paint trailing. Hold final frame.
Sound: silence, then taiko hit and paper tear on each clash, brush scrapes, wing beats. No dialogue, no music, no text, no sparkles.
```

Step 3 — Conversational fixes, one per turn: "Make the second clash hit harder, paint splatters the lens. Keep everything else exactly the same."
Step 4 — Extend only if the ending needs air (3–5s). Upscale only the approved cut. Score separately if the native audio is thin.
Alternative when frames fight motion: first-frame only, 15s, same timecodes — more air, less ending control.

## Economy

- Included UI quota first, the Gemini app second, Flow credits for Flow-only features (ingredients/scene builder/4K), the API only as a deliberate approved step.
- Draft at low resolution only to lock camera/action; never ship a Lite/draft render as final.
- One epic at a time: eye-check, verdict, then next. No 10-batches of meh.
- Quota hit = wait for the reset or switch doors; don't pay to route around it.

## Sources

Checked Dec 2026 against DeepMind model pages, the AI Studio changelog, Cloud Omni docs, Flow credit guides, and Omni prompt guides. Firsthand UI evidence overrides articles where they conflict.
