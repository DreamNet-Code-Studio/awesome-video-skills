---
name: media-prepublish-verification
description: Verify any image or video with your own eyes before it is shown, scheduled, or published — match it against the brief, the likeness reference, the motion requirement, and the rendered text. Use on every media file, no matter who built it.
license: MIT
---

# Media Pre-Publish Verification

Contributed by DreamNet-Code-Studio.

- Run this check on every image and video before it is shown, scheduled or published, no matter who built it or who described it.

- Treat a delegated agent's description of the content as a claim, never as proof of what is on screen.

## Open the file with your own eyes

- Open the exact file that will publish and play or page through the whole thing, not just the opening frame.

- Match what is on screen against the slot the file is supposed to fill, such as the product, the person, the location, or the finished item.

- Fail the file when anything on screen contradicts the plan, including the wrong people, the wrong faces, or a different video entirely.

- Never classify a file or a whole batch from its thumbnail or from one extracted frame.

- Thumbnails can be byte-identical across different videos, so one confirmed frame proves nothing about the other files in the batch.

- Log the verdict in one line per file, so the receipt shows what was actually seen.

## Ground a named likeness before you generate

- Treat a named person in the brief as a likeness requirement, not as a costume or mood description for the generator.

- Ground the reference first from a real photo or a verified source image the user supplied or approved, and keep that reference beside the output while you check it.

- Open the output yourself and compare the face against the reference before you show it. Fail a generic lookalike, a wrong face, or a figure who reads as a different person, and rebuild instead of presenting it as that person.

- Keep one brief to one concept. Never merge two separate briefs the user gave, such as a dance piece and a character battle piece, into one output unless the user asked for the cross.

- Say plainly when a generator refuses or cannot hold the likeness, and offer a described character or a different route instead of spending repeated generations on a face that keeps missing.

## Check identity and privacy

- Name every person visible in the file, and flag any private individual, family member, or minor, including costumes or partial faces you cannot rule out.

- Hold the file back from every destination when you cannot clear it as safe for a public audience.

- Move a failed file to a quarantine folder with the reason in the filename, such as quarantine-family-private, and note the failure next to the plan that produced it.

## Confirm the real photo survived generation

- When the brief says the piece is built on a real photo, confirm the original scene is still intact and recognizable in the output.

- Reject the output when the tool rebuilt the whole scene as a rendered image instead of animating the real photo.

- Confirm added figures are present from the first frame or enter through visible motion, and rebuild the piece when anything materializes mid clip.

- When the generator refuses a concept on safety grounds, pivot to a different concept instead of rewording the same prompt.

## Check real subject motion

- Open the video and watch the subject move, not only the camera.

- Fail the file when the only motion is a camera pan or zoom over a still image.

- Require real subject motion or action in the clip, such as a character walking, climbing, waving or acting on a prop.

- Measure the motion you saw, such as a frame to frame pixel change or a visible action beat, and log it in one line per file.

- Hold the whole batch when any file fails the motion check, and rebuild the failed files with real animation before you schedule them.

- Keep the failed pan only files with the reason in the plan, so the next build does not repeat the same shortcut.

## Check the rendered text and the grid read

- Read the text actually rendered in the frames, not the config or idea that was supposed to produce it.

- Fail the file when rendered text is a literal placeholder or a template default, such as ONE TWO THREE, TODO, TBD, or lorem.

- A validator that only flags parameters with no default is blind to defaults, so check the rendered words themselves.

- Look at the first frame at thumbnail size, as it will appear on the grid.

- Fail a flat text-card or flat gauge layout that reads as a blank white, brown, or dark screen with only a tiny icon, even when the file is correctly labeled and safe.

- Check legibility at the size the audience will actually see it, and again zoomed in. The named subject must read at a glance in the sent size, with clutter cached into background texture instead of competing with it, and the detail must hold up under zoom instead of dissolving into noise. A busy scene where the subject cannot be picked out fails, however rich it looks full screen.

- Show the user the final version of a commissioned image before it goes to any outside seat or surface when the user asked for it to send on. An image already out there before the user could say do it over cannot be recalled, so the approval look comes before the dispatch, not after.

## Verify every file, not a sample

- Open every file in the batch yourself in this session, and hold the whole batch until each file passes.

- Never verify only the hero files and queue the rest on the strength of the sample, because the bugs live in the files you did not check.

- Never mark a file or a batch verified from a bare flag or from one file pass.

- Record a looked pass for each file before marking it verified, and treat a verified flag with an empty checks record as unverified.

## Schedule only what you verified

- Schedule or publish only files you opened yourself in this session.

- Never let a subagent content label stand in for your own verification, because a published post cannot be pulled back: queue deletes clear queue records only, and there is no live delete for page posts, Threads, or X.

- Keep the failed label and the corrected plan together so the next build does not repeat the same mistake.

- Before any X top-level post, confirm a real image or video is attached, eye-checked and caption-matched, not a GIF-picker GIF and not a text card. Missing media stops the post.

## Alternatives for better results

- When the batch is large, work through every file in order and hold the whole batch until each file passes, instead of shipping the hero and queueing the rest unverified.

- When a subagent built the media, have it return the file path and its own viewing notes, then still open the file yourself.

- Pair this check with a platform-fitness pass so content safety and platform fitness are both covered before anything is scheduled.
