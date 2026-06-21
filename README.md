# Cinematic Portfolio Hero

A fullscreen, sticky video hero built with Next.js (App Router), Three.js and
GSAP — designed around your talking‑head video as the centerpiece.

## What's inside

```
app/
  layout.js          Root layout, loads Fraunces + Inter via next/font
  page.js             Composes the hero + a placeholder next section
  globals.css         Design tokens (color, type, motion) as CSS variables
  page.module.css      Styles for the placeholder section below the hero
components/
  VideoIntro/
    VideoIntro.jsx          The hero: video layers, content, controls, GSAP
    VideoIntro.module.css    All hero styling
  CinematicLayer/
    CinematicLayer.jsx       Three.js bokeh / particle canvas (no React state)
public/videos/
  hero-talk.mp4        Your uploaded video, used for both video layers
```

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

> The first `npm run build` needs internet access once, to fetch the
> Fraunces and Inter font files via `next/font/google` (this happens at
> build time and is then cached/self-hosted by Next — no runtime calls to
> Google).

## How the hero is built

- **Two video layers, one source.** `videoAmbient` is blurred, scaled up
  and slowly "breathes" (CSS keyframes) to give the whole frame a soft glow.
  `videoSharp` sits on top with a radial-gradient **CSS mask**, so its own
  edges dissolve into that blurred glow instead of cutting off hard — this
  is the signature look tying "foreground video" and "ambient layer" into
  one shot rather than two flat layers.
- **Dark gradients + vignette** on top guarantee the name and copy stay
  legible regardless of what's happening in the footage.
- **CinematicLayer** is a transparent Three.js canvas of warm amber/white
  (plus a few cool blue) bokeh particles, additive-blended, drifting on
  sine waves, with slow mouse parallax on the camera. It mutates Three.js
  objects directly inside one `requestAnimationFrame` loop — no per-frame
  React state — and disposes geometry/material/texture/renderer on unmount.
  Particle count auto-reduces on small screens and under
  `prefers-reduced-motion`.
- **GSAP entrance timeline** runs once on mount: video fades/un-scales in,
  then eyebrow → name (two masked lines sliding up) → subtitle → controls →
  scroll cue, each slightly overlapped for a single continuous motion.
- **Scroll exit** uses `position: sticky` (so the hero pins naturally) plus
  a scrubbed `ScrollTrigger` that scales/dims/blurs the hero as the next
  section scrolls over it, then releases.
- **Controls**: play/pause and mute/unmute are real glass `<button>`s with
  `aria-label`/`aria-pressed`, driving the actual `<video>` elements
  (the ambient layer always stays muted to avoid doubled audio). The
  "Tap for sound" badge appears after the entrance animation and
  auto-hides after ~5s or as soon as the person interacts with audio.
- Everything respects `prefers-reduced-motion`: the GSAP timeline is
  skipped in favor of an instant `gsap.set`, and the particle field stops
  drifting.

## Customizing

- **Name / role / tagline** — edit the `CONTENT` object at the top of
  `components/VideoIntro/VideoIntro.jsx`.
- **Video** — replace `public/videos/hero-talk.mp4` (keep the filename, or
  update `CONTENT.videoSrc`). For best results, export a version with the
  subject roughly centered horizontally — `object-position` in
  `VideoIntro.module.css` (`.videoLayer`) controls the crop.
- **Palette / motion easing** — all in `app/globals.css` under `:root`.
- **Particle color/density** — `components/CinematicLayer/CinematicLayer.jsx`,
  the `COUNT` and `amber` / `white` / `blue` `THREE.Color` values near the
  top of the effect.
- **Next section** — `app/page.js` currently renders a short placeholder
  with `id="next-section"` (the scroll cue and ScrollTrigger both target
  it). Swap it for your real "selected work" section.

## Notes

- The video is added with `muted` by default on both layers, which is
  required for reliable autoplay across browsers; the foreground layer
  unmutes on the visitor's first click of the speaker button.
- If you serve a much longer or larger video, consider a poster image
  (`poster="/videos/hero-poster.jpg"` on the `<video>`) so the very first
  paint isn't blocked on the video file.
