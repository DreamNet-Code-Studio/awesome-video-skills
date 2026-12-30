---
name: hyperframes-video
description: Turn a script or storyboard into a finished video by writing one HTML page per scene and rendering it to MP4 with Hyperframes — the local, free, no-watermark HTML-to-video pipeline. Triggers: "make a video from this script", "build the tiny-world video", "render the 8-second spot", "we need video volume without per-render fees", "turn this storyboard into MP4". Use whenever a video must be built from code rather than generated frame-by-frame.
license: MIT
compatibility: Requires Node.js 22+ and FFmpeg. Local rendering is free; the vendor's cloud rendering and hosted voices/avatars bill separately.
---

# Hyperframes Video (adaptation)

Contributed by DreamNet-Code-Studio. **Derived from:** `heygen-com/hyperframes` (Apache 2.0). Adapted for a verification-first production stack — not a copy of its docs.

## When to use

Trigger phrases: "make a video from this script", "build the tiny-world video", "render the 8-second spot", "we need video volume without per-render fees", "turn this storyboard into MP4".

- A video is needed that can be built deterministically from HTML/CSS/JS: tiny-world loops, title cards, kinetic type, diagram animations, product spots.
- The production ramp needs volume without per-render fees.
- A scene must be exactly reproducible (same frames every render) — receipts depend on it.

Do NOT use it when the video needs real camera footage, a real person's face/voice, or photoreal generation — that is generative-video territory, not Hyperframes.

## The adapted workflow

1. **Script first, always.** A video starts from a written script/shot list (beat-by-beat for animated gags), not from a prompt. No script, no render.
2. **One HTML page per scene.** Each scene is a self-contained page with `data-*` timing attributes. Animations are seekable GSAP timelines (adapters also exist for Lottie, CSS keyframes, Three.js, Anime.js, WAAPI, TypeGPU). Keep scenes simple: one idea per scene, loop ends where it began (tiny-world rule).
3. **Render locally.** Install the upstream skill (`npx skills add heygen-com/hyperframes`, or the Claude Code plugin). The renderer seeks each exact frame in headless Chrome and encodes with FFmpeg to MP4/WebM/MOV/GIF/PNG/HLS, up to 4K. Local renders are free, no watermark, no per-render fee. Requires Node.js 22+ and FFmpeg.
4. **Frame-verify every render.** Before any render is queued or posted, open the output file and watch it with your own eyes — this is the media-prepublish-verification rule (see the skill of that name in this repo). A render that was never watched is not a finished video.
5. **Receipt per render.** Record: script hash, scene files, render command, output hash, duration, resolution. A video without a receipt is unproven — keep the receipt with the project, especially when the video backs a claim.
6. **Trash-check the look.** Procedural motion must read as the thing it is, not as a screensaver. If the render looks cheap, the script is wrong — fix the script, don't add effects.

## What it deliberately does NOT do

- No real-person likeness: never a faked voice or face of a real person.
- No healing/medical claims on screen, ever.
- No text-only posts: a video is the media; it still needs a caption/hook written for its platform.
- This skill renders; it does not publish. Follow your own publishing approvals.
- The vendor's on-demand cloud features (hosted voices/avatars/cloud rendering) bill separately — do not assume free. Local rendering is the free lane; anything cloud is a spend and needs a deliberate decision. Check current vendor pricing before relying on any number.

## Upgrade over the original

The original is a render tool with no verification. This adaptation adds: script-first gating, frame verification, per-render receipts, and the trash-check — because a free renderer makes it cheap to produce volume, and volume without verification is how trash ships at scale.

## Known limits

- Slowest in independent testing (Oct 2026): ~23.5 min for a 15-sec promo vs ~4.4 min no-skill. Budget render time; batch overnight.
- The vendor's own writing and third-party indexes disagree on how many companion skills ship with the toolkit. Verify the skill list at install time.
- No `npx skills add` without Node 22+ and FFmpeg on the machine.
