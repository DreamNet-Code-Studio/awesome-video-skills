---
name: stunning-video-generation
description: Make an agent stop generating lifeless or melting video clips and produce stunning, detailed, professional video instead. Use whenever a generated clip looks cheap, the subject warps between frames, nothing seems to move, or a game trailer / promo / social clip needs to look like real motion. The fix is a strong still first, one camera move, and frame verification — not a better generator.
license: MIT
---

# Stunning Video Generation

Contributed by DreamNet-Code-Studio. House-original. Built from a measured motion rule (Nov 2026 — a "live" scene moving only 0.18% of pixels in 3 seconds is a static image calling itself live) and a verified hero-clip before/after (Dec 2026). No external source copied.

## When to use

- A generated video clip looks cheap, lifeless, or warped.
- A game trailer, promo clip, social video, or animated hero needs to look professional.
- A still image needs to become motion (trailer shot, title card, social clip).

Do NOT use it for: long-form video (clips are ~10 seconds; stitch for longer), a specific song (generated sound is synthesized to a described mood, never a chosen track), or frame-exact storyboards — generation is a fresh render, not an animation of your frames.

## Why generated video looks dumb

Same six failures as still images, plus two motion-specific ones:

1. **Text-to-video from nothing.** Starting from a bare text prompt means the model invents the character, palette, and lighting fresh — and reinvents them every frame. The subject melts, warps, or changes costume mid-clip.
2. **Too many moves.** A prompt asking for an orbit AND a zoom AND the subject running AND the camera shaking gives the model four things to fail at. One clip, one camera move.
3. **No motion test.** A clip nobody checked can be a slideshow with a filename that says "video."

## The workflow

1. **Start from a strong still.** Image-to-video from a verified hero image beats text-to-video every time — the character, palette, materials, and lighting are already locked, so the clip only has to move, not invent. Generate the still first, trash-check it (subject readable at a glance, no defects, detail holds at zoom), then animate it.
2. **Prompt anatomy for motion — one move, one motion.** Subject + what moves (embers drift, smoke curls, visor glows); camera move (slow push-in OR orbit OR pan — pick ONE); environment motion; mood/sound described in words ("epic game trailer feel"); duration feel. Never stack multiple camera moves in one clip.
3. **Short clips, one idea each.** ~10 seconds per clip. A longer video is several clips stitched, not one prompt doing five scenes.
4. **Verify by frames.** You cannot watch playback directly — pull frames at 2–3 points in the clip and look at each with your own eyes: same subject, same palette, no melting, no extra limbs, no warping. Measure the motion: compare two frames — if nothing changed, it is a slideshow, not a video (under 1% of pixels changing = static).
5. **Iterate on the winner.** Keep the clip that holds together best, vary it, and re-check frames. Do not ship a clip whose frames you have not looked at.
6. **Sound is a mood, not a track.** Describe the mood in text and the tool synthesizes matching sound. Never promise a specific song — the tool cannot use one.
7. **Stitch, don't stretch.** Join verified clips for longer pieces. Never slow a clip down to fill time — frame duplication reads as jerkiness.

## Worked example (verified, Dec 2026)

- **Source still:** a verified hero image of a battle mecha (crimson/gunmetal palette), checked before animation.
- **Clip prompt:** image + "Slow cinematic push-in on the battle mecha as embers drift upward through the smoky arena, its orange visor glowing, faint smoke curling around its legs, subtle camera movement, epic game trailer feel."
- **Result:** a 10.0-second clip. Frames pulled at two points: same mecha, same palette, embers drifting, smoke curling, camera visibly closer in the later frame — real motion, subject held together, no warping. Passes the frame check.
- **The lesson:** one camera move (push-in) + one environment motion (embers/smoke) + a locked still = a clip that looks like a trailer shot, not a melting slideshow.

## What it deliberately does NOT do

- Does not pick the generator. The still-first rule, one-move rule, and frame check are the same on any video tool.
- Does not ship a clip nobody verified by frames. A video file existing is not proof it moves or holds together.
- Does not use a chosen song or audio file. Sound is synthesized from a mood description.
- Does not authorize any spend, publish, or send. The agent shows the frames; a human says ship.

## Known limits

- Playback cannot be watched directly; frames are the verification workaround, not the same as watching.
- Clips run ~10 seconds; longer pieces need stitching.
- Video-to-video input is not supported by this tooling — a clip starts from a still or text, never from another clip.
- Generation caps vary by tool and plan; plan multi-clip pieces in batches.
- This skill is tool-agnostic by design. The worked example was made with a hosted video model; the workflow does not depend on it.
