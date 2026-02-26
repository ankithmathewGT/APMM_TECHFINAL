# APMM 2026 — Audit Technology Presentation

## Project Overview

An interactive, cinematic presentation platform for the APMM 2026 Audit Technology Division event (27–28 Feb 2026). It functions as a digital year-end review and forward outlook, covering the current audit technology stack, recent AI-powered tool launches (GenMobius, ControlSight, X-Ray), strategic roadmaps, and workflow automation initiatives ("Frictionless").

The app goes beyond a basic slideshow — it includes animated transitions, a spotlight search palette, a simulated AI chat interface, a 3D card-stack UI, ambient particle effects, and embedded video demos.

## Structure

```
index.html                  — Hub / table-of-contents landing page
pages/                      — Section sub-pages
  intro.html                  – Opening / cover slides
  tools-tech.html             – Audit tool stack & tech grid
  new-launches.html           – Recent product launches
  roadmap.html                – Strategic delivery roadmap
  frictionless.html           – Workflow automation initiative
  closing.html                – Wrap-up slides
css/
  tokens.css                  – Design tokens (colors, easings, variables)
  base.css                    – Global resets and typography
  layout.css                  – Page layout scaffolding
  navigation.css              – Top bar, sidebar, bottom nav
  slides.css                  – Slide container and transitions
  components.css              – Reusable UI components
  animations.css              – Keyframe animations
  features/                   – Scoped styles per interactive feature
    techgrid.css, genmobius.css, tsa.css, slide-effects.css,
    carousel.css, context.css, ada-packs.css, atb-deck.css, im.css,
    spotlight.css
js/
  engine.js                   – Core slide navigation, keyboard controls, sidebar
  bootstrap.js                – Composition root / wiring layer
  animation-controller.js     – Orchestrates slide enter/exit animations
  substep-manager.js          – Multi-step interactions within a single slide
  event-bus.js                – Lightweight pub/sub for decoupled messaging
  features/                   – Per-feature interactive modules
    spotlight.js              – Command-palette search navigation
    genmobius.js              – AI chat simulation (streaming text)
    cover-wave.js             – Ambient wave animation
    carousel.js               – Image/content carousel
    ada-packs.js              – ADA packs interactive grid
    atb-deck.js               – 3D card-stack flip UI
    context-particles.js      – Ambient particle effects
assets/
  logos/                      – Tool and product logo PNGs
  videos/                     – Feature demo videos (MP4/MOV)
  dashboards/                 – Embedded dashboard HTML (e.g. P2P dashboard)
build-pages.js                – Build-time script to extract slides from a monolith HTML source
```

## Tech Stack

- Pure static HTML / CSS / JavaScript (no framework, no backend)
- Tailwind CSS via CDN (versioned at `3.4.17` on section pages; unversioned on `index.html`)
- Google Fonts: Inter (body), JetBrains Mono (code/UI accents)
- Node.js used only for the dev server and the build utility

## Build & Run

**Install dependencies** (first time only):
```
npm install
```

**Start the development server** (serves the site on port 5000):
```
npx serve . -l 5000 --no-clipboard
```

**Rebuild section pages from the monolith** (requires the source file `Audit_Toolbox_HTML_v10_SOLID_1.html` in the project root — not currently in the repo):
```
node build-pages.js
```

## Deployment

- Target: `static`
- Build command: *(none — pre-built)*
- Public directory: `.` (project root)
- No run command needed — Replit serves static files directly in production
