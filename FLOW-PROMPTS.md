# Maslin — media production sheet

**All of this has been made.** Every slot below is filled and wired in, and the
hero video exists. Keep this sheet as the record of what each picture is meant
to be, and as the recipe if one ever needs regenerating.

---

## 1. The style bible

Paste this in front of **every** prompt. It is what keeps the whole site looking
like one brand instead of thirty unrelated pictures.

> Editorial fashion photography for a quiet luxury house. Bangladesh, on the
> Meghna river. Palette strictly limited to deep indigo-black, cool slate blue,
> undyed greyish-cream cotton, and warm brass lamplight. Low-key natural light,
> mostly window light or dawn light. Soft haze in the air. Shallow depth of
> field. Muted, desaturated, film-like grain. Calm and reverent, never cheerful.
> No text, no logos, no watermarks, no neon, no lens flare, no high saturation.

**Rules to keep**

- Faces are rare. Hands, cloth, looms and light do the work.
- Nobody smiles at the camera.
- Cloth is always the brightest thing in frame.
- If a shot looks like stock photography, throw it away.

---

## 2. The one video

| Save to | Ratio | Length |
| --- | --- | --- |
| `assets/video/hero.mp4` | 16:9 | 8–12 s, seamless loop |

> [style bible] A single length of near-transparent undyed muslin hanging in a
> dark room, lit from behind by one warm lamp. The cloth breathes very slowly in
> still air. Camera locked off, no movement, extreme shallow focus. The light
> passes through the weave so the fabric glows faintly at its centre. Almost
> black at the edges of frame. Slow, hypnotic, no cuts.

> **Note.** The table below names `.jpg` because that is what Flow hands back.
> The site now serves WebP. After downloading any picture, convert it and wire in
> the `.webp` name:
>
> ```bash
> ffmpeg -i in.jpg -c:v libwebp -quality 88 -compression_level 6 out.webp
> ```
>
> Keep the JPEG master in `assets/img/_originals/`.

Export the last frame as `assets/img/hero-poster.jpg` so the poster matches.

**Done.** The video was made on 2026-08-29 and lives at `assets/video/hero.mp4`.
Set the video model to **Veo 3.1 Quality** and attach `hero-poster` as the start
frame, so the still and the first frame match. Veo returns 8 s with an audio
track; strip the audio and build a ping-pong loop afterwards. The two ffmpeg
commands are in `handoff.md` under "The hero video".

**Also useful:** the hero still works as a plain still. If Flow video is slow,
skip the video and just make the poster. The page falls back to it on its own.

---

## 3. Images

Portrait shots: generate at 9:16 and crop to 4:5. Landscape: 16:9.

### The story pictures

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `assets/img/craft-hero.jpg` | 16:9 | [style bible] A weaver seated at a pit loom in a mud-plaster room before sunrise, seen from behind, one oil lamp at the loom. Most of the frame is darkness. |
| `assets/img/craft-01.jpg` | 4:5 | [style bible] Small cotton bolls on low bushes on a river floodplain at first light, mist over the water behind. The bolls are tight and undersized. |
| `assets/img/craft-02.jpg` | 4:5 | [style bible] A folded length of pale undyed muslin resting on a dark wooden table, one window light raking across the weave. |
| `assets/img/craft-03.jpg` | 16:9 | [style bible] Two hands holding a sheet of muslin up to a bright window. The window frame is clearly visible through the cloth. |
| `assets/img/river.jpg` | 16:9 | [style bible] The Meghna river before dawn, flat water, distant low bank, heavy mist, no boats, no people. Almost monochrome blue-black. |
| `assets/img/collection-hero.jpg` | 16:9 | [style bible] Long lengths of indigo-dipped cloth hanging on lines to dry at dusk, deep blue, seen in silhouette. |
| `assets/img/contact-hero.jpg` | 16:9 | [style bible] A quiet studio interior in daylight: pale plaster wall, a wooden table, a bolt of undyed cloth, one tall window. Bright, calm, mostly empty. |

### Inside the atelier (the horizontal run)

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `assets/img/atelier-01.jpg` | 7:5 | [style bible] A traditional pit loom photographed from the side, the weaver's legs below floor level in the pit. Dawn light through a doorway. |
| `assets/img/atelier-02.jpg` | 4:5 | [style bible] Close on two hands drawing an extremely fine cotton thread onto a bamboo takli spindle. The thread is almost invisible. |
| `assets/img/atelier-03.jpg` | 7:5 | [style bible] Hundreds of warp threads stretched along a village lane in the early morning, disappearing into the distance. |
| `assets/img/atelier-04.jpg` | 4:5 | [style bible] A sunken indigo dye vat, deep blue surface with a coppery bloom, a wet length of cloth being lifted out. |
| `assets/img/atelier-05.jpg` | 7:5 | [style bible] Long panels of white muslin laid flat on grass to bleach in dew and sun. Wide, quiet, early morning. |

### Category tiles

Same garment family in each, shot on a plain warm-grey ground.

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `assets/img/category-01.jpg` | 4:5 | [style bible] A loose undyed muslin shirt on a person, cropped from shoulder to hip, no face, arms relaxed, plain warm-grey background. |
| `assets/img/category-02.jpg` | 4:5 | [style bible] A long ash-grey kurta on a person seen from the side, no face, soft window light, plain warm-grey background. |
| `assets/img/category-03.jpg` | 4:5 | [style bible] A very fine muslin stole draped over a shoulder and falling out of frame, no face, plain warm-grey background. |
| `assets/img/category-04.jpg` | 4:5 | [style bible] A rolled bolt of undyed muslin standing on end against a plain warm-grey wall, one soft light from the left. |

### Products

Each product needs **two** files. The `b` file is the hover image, so it must be
the **same garment from a different angle or in motion** — not a different piece.

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `product-01.jpg` / `product-01b.jpg` | 4:5 | [style bible] A straight undyed muslin shirt, long in the body, on a person cropped at the neck. **a:** front, still. **b:** three-quarter turn, cloth moving. |
| `product-02.jpg` / `product-02b.jpg` | 4:5 | [style bible] A deep indigo overshirt, open, worn over undyed trousers. **a:** front, still. **b:** back view. |
| `product-03.jpg` / `product-03b.jpg` | 4:5 | [style bible] A long ash-grey kurta to mid-thigh. **a:** front. **b:** side, walking. |
| `product-04.jpg` / `product-04b.jpg` | 4:5 | [style bible] A wide undyed muslin stole. **a:** folded on a dark table. **b:** worn over one shoulder. |
| `product-05.jpg` / `product-05b.jpg` | 4:5 | [style bible] Wide slate-grey muslin trousers, soft drape. **a:** full length front. **b:** close on the fall of the hem. |
| `product-06.jpg` / `product-06b.jpg` | 4:5 | [style bible] An undyed muslin sari, extremely fine, almost transparent. **a:** draped on a stand. **b:** the cloth pulled through a ring to show its fineness. |

### Product detail page

All four are the **Shabnam Shirt**, the same garment throughout.

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `assets/img/pdp-01.jpg` | 4:5 | [style bible] The undyed muslin shirt worn, front, cropped at the neck, soft window light, plain pale ground. |
| `assets/img/pdp-02.jpg` | 4:5 | [style bible] Macro on the collar and placket of the same shirt: hand stitching, mother-of-pearl button, visible weave. |
| `assets/img/pdp-03.jpg` | 4:5 | [style bible] The cuff of the same shirt held up against a bright window so the light comes through the cloth. |
| `assets/img/pdp-04.jpg` | 4:5 | [style bible] The same shirt worn in profile, arms down, showing the drop shoulder and the length of the body. |

### Journal

| Save to | Ratio | Prompt |
| --- | --- | --- |
| `assets/img/journal-01.jpg` | 7:5 | [style bible] A field of low cotton bushes on river silt, one person crouched picking, seen from far off in flat morning light. |
| `assets/img/journal-02.jpg` | 7:5 | [style bible] A weaver's hands and the shuttle mid-throw, motion blur on the shuttle only, lamp light. |

---

## 4. Putting the files in

1. Save every file into `assets/img/` (and the video into `assets/video/`).
2. Use `.jpg` for photographs. Keep each one under about 400 KB.
3. Swap the extensions in the HTML. From the project folder:

```bash
sed -i 's/\.svg"/\.jpg"/g' index.html collection.html product.html craft.html contact.html
```

That leaves the favicon alone, because it is a data URL rather than a file.

4. Reload and check. Anything you have not generated yet will show as a broken
   image, so it is obvious what is still missing.

**The placeholders are still in the repo,** parked in `assets/img/_placeholders/`.
They are no longer used by any page. They stay as a record of the first pass and
as a stand-in if a slot ever needs emptying again.

---

## 5. Order to work in

Only relevant if you are rebuilding the set. The page falls apart top-down, so
the top matters most.

1. `hero-poster.jpg` — or the hero video
2. `craft-01.jpg` — the first thing under the signature section
3. `category-01` to `04` — the seasonal edit tiles
4. `atelier-01` to `05` — the horizontal run
5. `river.jpg` — the full-width quote plate
6. `product-01` to `03` plus their `b` files — the home page row
7. Everything else
