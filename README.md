# Maslin

A concept website for an imaginary Bangladeshi luxury clothing house, built as a
portfolio piece for ThriveitBD. The brief was the layout, animation and quiet
poshness of shop.brunellocucinelli.com, applied to a Bangladeshi brand.

## Run it

```bash
node tools/serve.js
```

Then open http://localhost:4321

There is no build step and no npm install. `tools/serve.js` is a small static
file server with no dependencies. You can also drop the folder on any static
host as it is.

## The brand

**Maslin** revives Dhaka muslin: the cloth once called *baft-hawa*, woven air.
Real history, used straight, because it is better than anything invented:

- Woven from *phuti karpas*, a cotton that grew only on the Meghna floodplain.
- Thread counts to 1,800 per inch. Fine modern cotton is about 80.
- Whole saris passed through a finger ring.
- The trade was killed in the 1850s and the plant went extinct.
- The seed line was rebuilt from herbarium samples in the 2010s.

The seven historical grades run through the whole site as its structural spine:
Jhuna, Sarband, Nayansukh, Shabnam, Ab-e-rawan, Baft-hawa, Malmal Khas.

## Design decisions worth knowing

**Indigo, not cream.** The obvious luxury-fashion move is a warm cream page with
a serif and a terracotta accent. Muslin is defined by translucency, and
translucency only reads against dark, so the site is built on Bengal indigo and
inverts to raw cotton for the sections that show clothes.

**The signature is the loom.** The section called *The scale* draws a warp and
weft into canvas, live. Scrolling climbs the seven grades: thread count rises,
each thread thins, and more of the lamp behind the cloth comes through. That is
the actual physics of the fibre and the entire brand argument in one object.
See `assets/js/weave.js`.

**Type.** Italiana for display, because its hairlines look like fine thread.
Newsreader for reading. Jost for labels and data. Noto Serif Bengali for the
Bengali names, which appear throughout rather than as decoration.

**Numbering is earned.** The sixteen stages on the craft page are numbered
because the order is a real constraint, not because numbered lists look tidy.

## Files

```
index.html          Home
collection.html     Collection grid
product.html        Product detail, the Shabnam Shirt
craft.html          The revival, sixteen stages, seven grades
contact.html        Atelier, studio, contact form

assets/css/main.css Everything. Tokens at the top.
assets/js/main.js   Hero video, nav, reveals, parallax, marquee, rail, forms
assets/js/weave.js  The canvas loom
assets/img/*.webp   35 photographs, quality 88
assets/video/hero.mp4  The hero loop, silent

CLAUDE.md           Working rules for anyone editing the code
handoff.md          The Google Flow pipeline and every trap in it
progress.md         Running log of decisions, work done and what is open
FLOW-PROMPTS.md     What to generate in Google Flow and where each file goes
tools/serve.js      Static server for local preview
```

## The media is real

All 35 photographs and the hero video were generated in Google Flow against a
single style bible, then wired in. Nothing on the site is a placeholder.

The pictures are WebP at quality 88, 3.5 MB for the set. The JPEG masters are
parked in `assets/img/_originals/` and git-ignored, so they stay on the machine
that made them. The early SVG placeholders are kept in
`assets/img/_placeholders/` and are committed, as a record of the first pass.

The hero video is 16 seconds and silent. It is a ping-pong loop, the clip
forward then reversed, so it repeats with no visible cut. Its first frame is the
poster image, so nothing jumps when playback starts.

## Notes

- **Smooth scroll** comes from Lenis, loaded from a CDN. If it fails to load the
  page uses native scrolling and everything else still works. Nothing depends
  on it.
- **The forms do not send anything.** They confirm in place. There is no
  backend, which is correct for a portfolio build.
- **The bag counter** is stored in the browser only.
- **Reduced motion** is respected throughout: the pinned sections unpin, the
  parallax stops, the hero video pauses on its poster, the cursor is removed
  and the layout holds.
- Fonts come from Google Fonts, so the first load needs internet.
