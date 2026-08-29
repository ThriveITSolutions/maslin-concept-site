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
assets/js/main.js   Nav, reveals, parallax, marquee, rail, forms, page exits
assets/js/weave.js  The canvas loom
assets/img/*.svg    Placeholder fabric textures, generated
assets/video/       Empty. The hero video goes here.

FLOW-PROMPTS.md     What to generate in Google Flow and where each file goes
tools/serve.js      Static server for local preview
```

## What is still placeholder

Every image is a generated SVG fabric texture, and `assets/video/hero.mp4` does
not exist yet, so the hero falls back to its poster image. `FLOW-PROMPTS.md` has
the exact prompt for each slot and a one-line command to swap the extensions
once the real files are in.

## Notes

- **Smooth scroll** comes from Lenis, loaded from a CDN. If it fails to load the
  page uses native scrolling and everything else still works. Nothing depends
  on it.
- **The forms do not send anything.** They confirm in place. There is no
  backend, which is correct for a portfolio build.
- **The bag counter** is stored in the browser only.
- **Reduced motion** is respected throughout: the pinned sections unpin, the
  parallax stops, the cursor is removed and the layout holds.
- Fonts come from Google Fonts, so the first load needs internet.
