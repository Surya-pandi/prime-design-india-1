# Prime Design India — Next.js Site

A Next.js (App Router) rebuild of the Prime Design India website, ported
from the original static HTML/CSS/JS site. Same visual design, cleaner
implementation, plus an Apple-style **scroll-scrubbed video** in the
homepage showcase section.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    page.tsx                 Homepage (hero, marquee, about, services, showcase, CTA)
    about/page.tsx
    contact/page.tsx          Contact form (client-side simulated submit — see note below)
    customers/page.tsx
    services/<slug>/page.tsx  6 thin route files, all rendering ServiceDetailTemplate
    layout.tsx                Root layout: Preloader, CustomCursor, Navbar, Footer
    globals.css                All design tokens + component styles (ported 1:1 from style.css)
  components/
    Navbar.tsx                Sticky nav, services dropdown, mobile menu
    Footer.tsx
    CustomCursor.tsx          Custom ring cursor (desktop only, disabled on touch)
    Preloader.tsx             Splash screen on first load
    PageHero.tsx              Rotating-background banner used on inner pages
    ScrollScrubVideo.tsx      The scroll-scrubbed video component (see below)
    ServiceDetailTemplate.tsx Shared template for all 6 service pages
    AnimatedStat.tsx          Count-up number on scroll into view
    Reveal.tsx                Thin wrapper for the reveal-on-scroll CSS classes
  lib/
    services.ts               Homepage services grid data
    serviceDetails.ts          Full content for each of the 6 service detail pages
    useScrollReveal.ts         IntersectionObserver hook for .reveal-* elements
public/
  frames/hero/                80 extracted JPEG frames used by the scroll-scrub video
  videos/hero.mp4             Original video, used for the normal autoplay/loop spots
  images/                     Logo + page-hero slider images
```

## How the scroll-scrubbed video works

True "video scrubbing" tied to scroll position is unreliable across
browsers if you try to drive an actual `<video>` element's `currentTime`
on scroll (seeking is asynchronous and chunky, especially on mobile
Safari). The standard approach — used by Apple's product pages — is
instead:

1. **Extract the video to a frame sequence.** `hero.mp4` (10s, 24fps,
   1920x1080) was downsampled to **80 JPEG frames at 960px wide**
   (`ffmpeg -vf "select='not(mod(n\,3))',scale=960:-1"`), landing at
   ~3MB total — light enough to preload client-side.
2. **`ScrollScrubVideo`** preloads all 80 frames as `Image` objects,
   draws the current frame to a `<canvas>` with cover-fit math, and pins
   the canvas in a `position: sticky` wrapper that's taller than the
   viewport (220vh on mobile, 320vh on desktop).
3. On scroll, it computes progress (0 to 1) through that pinned wrapper
   and maps it directly to a frame index, redrawing the canvas — no
   video element, no seeking lag, frame-perfect and works identically on
   every browser.

If you want to swap in a different video, regenerate the frames with:

```bash
ffmpeg -i your-video.mp4 -vf "select='not(mod(n\,3))',scale=960:-1" \
  -vsync vfr -q:v 6 public/frames/hero/frame_%03d.jpg -y
```

...and update the `frameCount` / `framePathPrefix` props passed to
`<ScrollScrubVideo />` in `src/app/page.tsx`.

## Notes & follow-ups

- **Contact form**: the original site had no real backend either — both
  versions simulate a submission with a timeout. Wire up a real endpoint
  (a Next.js Route Handler, Formspree, Resend, etc.) in
  `src/app/contact/page.tsx`'s `handleSubmit` when you're ready to
  receive real enquiries.
- **Logo files**: `logo.png` / `logo-grey.png` are carried over as-is. If
  you don't have these on disk, `Navbar` / `Footer` fall back to a text
  wordmark automatically.
- **Fonts**: loaded the same way as the original (`Outfit` +
  `Space Grotesk` from Google Fonts via `@import` in `globals.css`). You
  can switch to `next/font` for better performance if desired.
