# Progress

**Project:** Maslin — concept website for an imaginary Bangladeshi luxury
clothing house. Portfolio piece for ThriveitBD.
**Workspace:** D:\ClaudeC\New3rd
**Repo:** https://github.com/ThriveITSolutions/maslin-concept-site (public)
**Last updated:** 2026-08-29

## Brief

Build a website with the layout, animation and quiet poshness of
shop.brunellocucinelli.com, for a high-end Bangladeshi clothing brand. Content
invented as needed. Images and video from Google Flow.

## Decisions locked

- **Brand:** MASLIN — a revival of Dhaka muslin, the cloth called *baft-hawa*,
  woven air. Real history, used straight.
- **Stack:** static HTML, CSS and vanilla JS. No build step, no framework.
- **Scope:** five pages.
- **Palette:** Bengal indigo and night, inverting to raw undyed cotton for the
  product sections. Deliberately not the cream-and-terracotta default, because
  muslin is about translucency and translucency needs a dark ground.
- **Type:** Italiana (display), Newsreader (reading), Jost (labels),
  Noto Serif Bengali (the Bengali grade names).
- **Signature element:** *The scale* — a warp and weft drawn live in canvas,
  climbing the seven historical muslin grades as you scroll.

## Done and verified in a real browser

- [x] `assets/css/main.css` — tokens, components, responsive, reduced motion.
- [x] `assets/js/main.js` — veil intro, optional Lenis, custom cursor, masthead
      states, menu panel, IntersectionObserver reveals, parallax, marquee,
      horizontal rail, accordion, control groups, demo forms, page transitions.
- [x] `assets/js/weave.js` — the canvas loom, verified at both ends of the scale.
- [x] Five pages: index, collection, product, craft, contact.
- [x] `tools/serve.js` and `.claude/launch.json` for local preview.
- [x] Signed in to Google in Playwright; Flow project created; the style bible
      saved there as a persistent Agent Instruction.
- [x] **All 35 images generated in Flow, downloaded and wired in.** Every page
      uses real photography. No broken images on any page.
- [x] SVG placeholders kept, parked in `assets/img/_placeholders/`.
- [x] **All 35 photographs converted to WebP at quality 88.** 25 MB became
      3.5 MB, an 86 percent cut, with no visible loss. All 56 references in the
      five pages rewritten. Verified in Playwright: every image decodes on every
      page. JPEG masters parked in `assets/img/_originals/`, git-ignored.
- [x] **Hero video.** `assets/video/hero.mp4`, 1280x720, 16 s, 1.7 MB, silent.
      Made in Flow with Veo 3.1 Quality, using `hero-poster` as the start frame
      so the still and the first frame are identical. Built as a ping-pong loop
      (forward then reversed) so it repeats with no visible cut. Verified
      playing, muted and looping in a real browser.
- [x] **Reduced motion pauses the hero video.** `main.js` gained a `hero()`
      step. Everything else on the page already honoured the setting; the video
      was new, so it needed the same treatment.
- [x] `FLOW-PROMPTS.md`, `README.md`, `CLAUDE.md`.
- [x] Git repo initialised and pushed to GitHub.
- [x] **Docs squared up.** `CLAUDE.md` written: run and verify steps, the hard
      rules that came out of real bugs, the ES5-in-an-IIFE house style, and the
      gaps that are deliberate. `README.md` had gone stale — it still claimed
      every image was an SVG placeholder and that the hero video did not exist.
      Corrected.

## Bugs found and fixed during verification

- Fixed masthead `backdrop-filter: blur()` blanked the whole page to near-black
  the moment the bar went sticky. Replaced with a solid background.
- `.lines` reveal mask sheared the tops off display headings. The mask now
  carries vertical padding with a compensating negative margin.
- `mix-blend-mode: difference` removed from the custom cursor as a precaution.
  Not the cause of the blanking, but the same class of risk.
- Hero scroll cue sat on top of the second call to action. Moved to mid-height
  on the right edge.
- Orphan grid rows: four tiles laid out as three plus one, and the three-up
  product row as two plus one. Column counts are now explicit.
- Three images landed in the wrong slots (product-02, 02b, 06). Regenerated.
  Cause was not waiting for Flow to go idle between generations.
- Long prose on the craft page left a gap beside a short image. Added
  `.split--hold`, which holds the picture while the writing runs past.
- Light placeholder SVGs had a distracting bright halo. Regenerated.
- The Jamdani Kurta card meta read `Indigo Indigo, twice dipped ... countnbsp;`
  on the index and collection pages. A bad edit had duplicated the string and
  broken two `&nbsp;` entities. Now reads `Indigo, twice dipped · 950 count`.

## Open

- [ ] Hero stills and video are soft full-bleed on a large screen. The poster is
      1376x768 and the video is 1280x720, and the CSS scales both by 1.12 on top
      of `object-fit: cover`. A 2K upscale exists in the Flow UI but only works
      by hand. The scene is dark and hazy, so it reads as mood rather than fault.
- [ ] Optional: a real cart and checkout. Not asked for, not built.

## Known gaps, by choice not by accident

- Forms confirm in place and send nothing. There is no backend.
- Nav items Search and Account link to existing pages, not real features.
- Category and filter chips are visual only. They do not filter the grid.
- All six products link to the same product page.
