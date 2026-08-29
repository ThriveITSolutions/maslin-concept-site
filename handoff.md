# Handoff Snapshot

**Time:** 2026-08-29
**Workspace:** D:\ClaudeC\New3rd (Windows 11, PowerShell plus Git Bash)
**Repo:** https://github.com/ThriveITSolutions/maslin-concept-site (public,
under the ThriveITSolutions account)

## What this is

A finished concept website for **Maslin**, an imaginary Bangladeshi luxury
clothing house that revives Dhaka muslin. Built for the ThriveitBD portfolio.
The reference for layout, animation and mood was shop.brunellocucinelli.com.

Five pages, one stylesheet, two scripts, 35 AI-generated photographs, a local
preview server and a Flow production sheet. It is complete and it runs.

## How to see it

```bash
node tools/serve.js
```

Then http://localhost:4321 — no install, no build step.

Opening it as a `file://` URL will not work in the Claude preview pane, because
the pane rewrites it to a `data:` URL and every relative asset path breaks. Use
the server.

## What is left

1. **Hero sharpness.** The poster is 1376x768 and the video is 1280x720, and
   the CSS scales both by 1.12 over `object-fit: cover`, so both are soft
   full-bleed on a large screen. Flow can upscale to 2K, but only by hand. The
   scene is dark and hazy, so it currently reads as mood, not fault.
2. Nothing else. The site is complete.

## Google Flow, the working pipeline

Playwright MCP is installed and **signed in to Google**. The Flow project is at
`https://labs.google/fx/tools/flow/project/7779949a-eec9-4200-b837-c415b105baed`

The style bible is saved inside Flow as an Agent Instruction named "Maslin house
style", so every prompt inherits the palette, mood and rules. Agent settings:
Nano Banana 2, 16:9 default. Flow returns **one** image per prompt, not two.

Flow offers **3:4** for portraits, not 4:5 as `FLOW-PROMPTS.md` says. Use 3:4;
the CSS crops it to 4:5 cleanly.

Generate by filling `div[contenteditable="true"]` and clicking
`button:has-text("arrow_forward")` **`.last()`**. An image takes about 35 s.

### Downloading, which is the fiddly part

Flow's own Download menu opens a size submenu (1K / 2K / 4K) and the download
event never fires from it through Playwright. What works, inside one
`browser_run_code_unsafe` call:

1. read the media id from `img[alt="Generated image"]`, whose src is
   `https://labs.google/fx/api/trpc/media.getMediaUrlRedirect?name=<id>`
2. `await page.request.get(url)` — server side, so no CORS, and it carries the
   session. An in-page `fetch` is blocked by CORS, and `require`, `fs` and
   dynamic `import` are all unavailable inside that tool.
3. base64 the buffer, pass it into `page.evaluate`, rebuild it as a Blob and
   click a synthetic `<a download>`
4. catch `page.waitForEvent('download')` and `download.saveAs(absolutePath)`

That yields the original resolution: 1376x768 for 16:9, 896x1200 for 3:4.

### Batching rules, learned the hard way

- **Wait for the grid to go idle between slots.** Poll the
  `img[alt="Generated image"]` srcs until the list stops changing for about 15
  seconds. Without it, a slow generation lands during the next slot's window and
  the wrong picture is saved under the wrong name. That happened three times.
- **Detect completion by diffing the set of src URLs, never by counting them.**
  The grid virtualises, so the count plateaus and a count check hangs forever.
- **Use `.last()` on the send button.** A "Show thinking" button also matches
  `has-text("arrow_forward")` and causes a strict-mode violation mid-batch.

## The hero video

`assets/video/hero.mp4` — 1280x720, 16 s, 1.7 MB, no audio track.

Made in Flow with **Veo 3.1 Quality** (not the default Omni 1.1 Flash; change it
under the `tune` Settings button, "Video generation default"). The poster was
uploaded as the **start frame**, so the video's first frame and
`hero-poster.webp` are the same picture. That matters: the poster shows while
the file loads and there is no jump when playback starts.

Veo returned 8 s with an AAC track. Two ffmpeg passes finished it:

```bash
ffmpeg -i raw.mp4 -an -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart clean.mp4
ffmpeg -i clean.mp4 -filter_complex "[0:v]split[a][b];[b]reverse,trim=start_frame=1:end_frame=191,setpts=PTS-STARTPTS[r];[a][r]concat=n=2:v=1[out]" -map "[out]" -an -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart hero.mp4
```

The second pass is the **ping-pong loop**: forward, then the same clip reversed
with the duplicate end frames trimmed. Veo's last frame is close to its first
but not identical, so a plain loop snapped every 8 s. Ping-pong removes the snap
completely and reads naturally, because the cloth is only breathing. If you
regenerate the video, do this pass again or the snap comes back.

Flow charges **100 credits** per video and asks before spending them. Approve is
a plain `div`, not a `button`, so click it by text, not by role.

`main.js` has a `hero()` step that pauses the video under
`prefers-reduced-motion: reduce`. Keep it. Everything else on the page already
honoured that setting.

## Images are WebP now

All 35 photographs are WebP at quality 88, converted with ffmpeg:

```bash
ffmpeg -i in.jpg -c:v libwebp -quality 88 -compression_level 6 out.webp
```

25 MB became 3.5 MB with no visible loss. The JPEG masters sit in
`assets/img/_originals/` and are git-ignored, so re-encoding at another quality
needs no trip back to Flow. If you add a picture from Flow, convert it the same
way before wiring it in.

## Gotchas in the site itself

- **The signature is `assets/js/weave.js`.** It reads scroll progress of the
  `.weave` section and paints a warp and weft into canvas, climbing the seven
  grades. Change the height of `.weave` in CSS and the pacing changes with it.
  It skips painting when off screen.
- **Pinning is CSS `position: sticky`, not a library.** `.weave` and `.rail` are
  tall wrappers with a sticky child; JS only reads progress. Do not add
  ScrollTrigger pinning on top of this.
- **Never put `backdrop-filter` on the fixed masthead.** It blanked the entire
  page to near-black the moment the bar went sticky. The DOM stayed correct and
  only the paint was wrong, so it looks like a layout bug and is not one. Same
  warning for `mix-blend-mode` on any fixed full-page overlay.
- **The `.lines` reveal mask needs headroom.** `.display` runs at
  `line-height: .92`, tighter than Italiana's ascenders, so a bare
  `overflow: hidden` shears the tops off headings. `.lines .ln` carries
  `padding-block: .16em` with a matching negative margin. Do not remove it.
- **Grid column counts are explicit, on purpose.** `auto-fit` left orphan rows
  at common widths. Do not revert those to `auto-fit`.
- **`.split__text` is sticky by default.** For long prose use
  `.split split--hold`, which holds the picture and lets the writing run past.
- **The masthead inverts** by probing for `.band--raw`, `.band--chalk` and
  `.opener--light` under the bar. A new light section needs one of those classes
  or the nav stays pale on a pale background.
- **Lenis is optional.** It loads from a CDN and the code checks for it. In a
  sandboxed preview it may not load and the site is fine without it. Never make
  anything depend on it.
- **Use Playwright, not the preview pane, to check layout.** The pane is about
  623 px wide, so wider emulation renders scaled into a corner and is unreadable.
  Playwright renders at real width and writes proper PNGs. It caught two layout
  bugs the pane could not show. Screenshots land in the project root, not
  `.playwright-mcp/`; delete them when done.

## Active files

- `index.html`, `collection.html`, `product.html`, `craft.html`, `contact.html`
- `assets/css/main.css` (tokens at the top)
- `assets/js/main.js`, `assets/js/weave.js`
- `assets/img/` — 35 WebP files at quality 88, plus `_placeholders/` holding the
  original SVGs (committed) and `_originals/` holding the JPEG masters
  (git-ignored, local only)
- `assets/video/hero.mp4` — the hero loop
- `CLAUDE.md` — the working rules for editing the code. Read it first.
- `FLOW-PROMPTS.md`, `README.md`, `progress.md`, `tools/serve.js`,
  `.claude/launch.json`
