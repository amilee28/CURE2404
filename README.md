# 萬物皆紙紮 · 五份委託 — Paper Everything

An interactive game about Hong Kong paper-offering craftsmanship (紙紮), its five fictional commissions, and the family memories behind each object.

## Play it

**Simplest:** open `index.html` in any modern browser. It is a single self-contained file — all images and the font are embedded, so no build step or server is required.

**With the submission inbox:** run the optional local server so the "投稿 / send your story" form saves submissions to `投稿箱/` instead of downloading a text file:

```bash
npm start          # or: node server.cjs
```

Then open **http://127.0.0.1:4311/**.

The game works identically either way; only the submission behaviour differs.

## What is in this repo

| Path | Purpose |
| --- | --- |
| `index.html` | The complete, playable V11 game (self-contained). This is the file to publish. |
| `server.cjs` | Optional Node server: serves the game and receives story submissions. |
| `assets/` | Original image assets (`shop.jpg`, `desk.jpg`, `shopfront.jpg`, `memory.jpg`), the font, and the license text. Already embedded in `index.html`; kept for rebuilding. |
| `source/` | Original V11 source: game modules, CSS, build scripts, and QA helpers. |
| `投稿箱/` | Where `server.cjs` writes submitted stories (ignored by git). |

## Rebuilding `index.html` from source

The build bundles the modules with esbuild and inlines the assets into `index.html`.

```bash
cd source
npm install esbuild three        # playwright-core only needed for the QA scripts
node build.mjs
```

`build.mjs` reads the images from the parent directory and writes `PaperEverything-V11.html` two levels up. See `source/build.mjs` for exact paths — if you run it from a different location, adjust the relative paths to match this repo's layout.

## Notes

- Keyboard: arrow keys / A D to move, space to place or confirm, E to pick up a tool. See the in-game help for each step.
- The five stories are fictional. Materials, structures and gestures are gamified and were not verified step-by-step by a practising master.
- Third-party fonts and libraries are licensed as described in `assets/license.txt`.
