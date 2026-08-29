# CLAUDE.md

Guidance for Claude Code working in this repository.

## What this is

**Maslin** — a finished concept website for an imaginary Bangladeshi luxury
clothing house that revives Dhaka muslin. A portfolio piece for ThriveitBD. The
reference for layout, animation and mood was shop.brunellocucinelli.com.

Five static pages, one stylesheet, two scripts, 35 photographs and one hero
video. It is complete and it runs.

Other documents, so you know which to open:

| File | What it holds |
| --- | --- |
| `README.md` | The public read. Brand, design reasoning, file map. |
| `handoff.md` | Session snapshot. The Google Flow pipeline and every trap found the hard way. Read this before touching Flow or the media. |
| `progress.md` | The running log: decisions locked, work done, bugs fixed, what is still open. Update it when you finish something. |
| `FLOW-PROMPTS.md` | The exact prompt for every image slot and the video. |

## Run and verify

```bash
node tools/serve.js
```

Then http://localhost:4321. There is no build step and no `npm install`.
`tools/serve.js` is a dependency-free static server. `.claude/launch.json`
registers it as the `maslin` preview configuration.

**Do not open the pages as `file://` URLs.** The Claude preview pane rewrites
them to `data:` URLs and every relative asset path breaks.

**Verify layout with Playwright, not the preview pane.** The pane is about
623 px wide, so wider emulation renders scaled into a corner and is unreadable.
Playwright renders at real width. It has caught layout bugs the pane could not
show. Screenshots written with a relative filename land in the project root, not
`.playwright-mcp/`; delete them when you are done.

## Hard rules

These are all bugs that were found, diagnosed and fixed. Reintroducing one
costs an afternoon.

- **Never put `backdrop-filter` on the fixed masthead.** It blanks the entire
  page to near-black the moment the bar goes sticky. The DOM stays correct and
  only the paint is wrong, so it presents as a layout bug and is not one. The
  same warning applies to `mix-blend-mode` on any fixed full-page overlay.
- **Do not remove the `.lines .ln` vertical padding.** `.display` runs at
  `line-height: .92`, tighter than Italiana's ascenders, so a bare
  `overflow: hidden` shears the tops off headings. The padding carries a
  matching negative margin.
- **Do not revert grid column counts to `auto-fit`.** They are explicit on
  purpose; `auto-fit` left orphan rows at common widths.
- **Do not add a scroll library for pinning.** `.weave` and `.rail` are tall
  wrappers with a sticky child. Pinning is CSS `position: sticky`; JS only reads
  progress. ScrollTrigger pinning on top of this will fight it.
- **Never make anything depend on Lenis.** It loads from a CDN and the code
  checks for it. In a sandboxed preview it may not arrive, and the site must
  stay correct without it.
- **Honour `prefers-reduced-motion` in anything new that moves.** `main.js`
  reads it once into `STILL` and every animated feature checks it, including the
  hero video. A new moving thing must do the same.
- **A new light section needs a class the masthead knows.** The bar inverts by
  probing for `.band--raw`, `.band--chalk` and `.opener--light` underneath it.
  Without one, the nav stays pale on a pale background.
- **`.split__text` is sticky by default.** For long prose use
  `.split split--hold`, which holds the picture and lets the writing run past.

## Conventions

**No build step, no framework, no dependencies.** Plain HTML, CSS and vanilla
JS, served as files. Keep it that way.

**JavaScript is ES5 in an IIFE.** `(function () { "use strict"; ... })()`,
`var` not `let`, function declarations not arrows, double quotes, two-space
indent. Each feature is one named function, introduced by a numbered banner
comment, and called from `start()` at the bottom. Match this; do not modernise
it piecemeal.

**CSS lives entirely in `assets/css/main.css`.** Design tokens are custom
properties at the top of the file, grouped as colour, type, scale, rhythm and
motion. Use the tokens; do not hard-code a hex or a size that a token covers.

**Comments explain why, not what.** The existing comments carry reasoning and
warnings. Write in the same register.

**Prose style, in the pages and the docs.** Plain words, full sentences, no
marketing voice, no exclamation marks. Bengali grade names appear as content,
not decoration.

## Media

Photographs are **WebP at quality 88** in `assets/img/`. The JPEG masters sit in
`assets/img/_originals/`, git-ignored, so re-encoding at another quality needs
no trip back to Flow — but they exist only on the machine that made them, so
never delete that folder casually. The early SVG placeholders are in
`assets/img/_placeholders/` and are committed.

A picture new from Flow arrives as JPEG. Convert it before wiring it in:

```bash
ffmpeg -i in.jpg -c:v libwebp -quality 88 -compression_level 6 out.webp
```

The hero video is `assets/video/hero.mp4`, a silent ping-pong loop. If you ever
regenerate it, `handoff.md` has both ffmpeg passes; skipping the second one puts
a visible snap back into the loop.

**Google Flow costs real credits and has several non-obvious traps.** Read the
pipeline section of `handoff.md` before driving it. Flow asks before spending;
do not turn that confirmation off.

## Known gaps, by choice not by accident

Do not "fix" these without being asked. They are correct for a portfolio build.

- Forms confirm in place and send nothing. There is no backend.
- The bag counter lives in `localStorage` only.
- Nav items Search and Account link to existing pages, not real features.
- Category and filter chips are visual only. They do not filter the grid.
- All six products link to the same product page.
- Fonts come from Google Fonts, so a first load needs internet.
