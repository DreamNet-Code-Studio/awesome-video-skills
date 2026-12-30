---
name: audio-track-verification
description: Verify the actual music in a video before delivery or publishing so a named song or requested genre is present instead of a silent or wrong sounding substitute.
license: MIT
---

# Audio Track Verification

Contributed by DreamNet-Code-Studio.

## Separate a named track from a mood

- Treat a named song, a named artist recording, or a specific instrument or genre the user asked for as a requirement on the final audio, not as a mood description for a generator.

- Remember that generated video sound is synthesized from described mood and cannot promise a chosen track, so never present a generated soundtrack as the named song.

- Get a real audio file for a named track through a route the user is entitled to use, or tell the user plainly that the track cannot be attached and offer a substitute for approval.

- Attach the chosen audio to the finished video as its own step after the picture is approved, instead of hoping the video generator produces it.

## Verify the final file, not the prompt

- Probe the exact file that will be delivered or published and confirm it carries an audio stream with nonzero duration and audible level, not silence.

- Compare the final audio against the source track by duration and, when a source file exists, by a fingerprint or waveform match on the overlapping segment.

- When the requirement is a genre or instrument rather than a named track, listen to or analyze a sample of the final audio and name what is actually heard before calling it done.

- Log one line per file with the track or genre required, what the final audio actually contains, and how that was checked.

## Stop repeating a route that keeps missing

- Count a wrong genre result as a failed attempt, and change route after two misses instead of rewording the same prompt to the same generator again.

- Switch to a standalone music source, a supplied audio file, or a different generator, and say which route changed and why.

- Hold the post when the music is wrong or missing, and never publish the silent or original version as a substitute without the user approving that exact substitution.

- Report a removal or correction the user had to request as a failure of this check, and keep that note with the plan that produced the file.

## Alternatives for better results

- Pair this check with the visual prepublish check so picture and sound are each verified on the same final file before anything is scheduled.

- Ask the user to supply or approve the audio file when the named track is unavailable, rather than spending repeated generations on a mood approximation.
