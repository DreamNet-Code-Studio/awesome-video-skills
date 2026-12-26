# Contributing

Thank you. Small, focused pull requests are the easiest to accept.

**Advice in `references/`.** Give a reason or a source for each number. Remove something when you add something: the skill is useful because it is short.

**The engine.** `stage.js` stays a single file without dependencies, and `seek(t)` stays a pure function of time.

**A film for `examples/`.** Include the source, and only material that you may publish. It must pass `check.mjs` with no FAIL. Commit no MP4; attach it to the pull request.

**A translation.** Copy `README.md` to `README.<language>.md`, and add it to the language line in every README. Our translations were written by Claude, so corrections from native speakers are especially welcome.

Before you open a pull request:

```bash
cd examples/one-dot && npm install && cd ../..
node skills/awesome-video/scripts/check.mjs examples/one-dot
```

**A bug report** needs the command, its output, your system, and the smallest `index.html` that shows the problem.
