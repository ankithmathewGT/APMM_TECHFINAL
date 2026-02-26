# APMM 2026 — Audit Technology Presentation

## Project Overview

A static HTML/CSS/JS slide presentation for the APMM 2026 Audit Technology event. Covers year-end review and forward outlook for the audit technology platform, tools, and strategic roadmap.

## Structure

- `index.html` — Home/landing page with section overview cards
- `pages/` — Individual section pages (intro, tools-tech, new-launches, roadmap, frictionless, closing)
- `css/` — Modular stylesheets (tokens, base, layout, navigation, slides, components, animations, feature-specific)
- `js/` — Slide engine and feature modules (engine, bootstrap, animation-controller, substep-manager, event-bus, features/)
- `build-pages.js` — Build-time utility to extract slides from the monolith HTML into section subpages
- `Audit_Toolbox_HTML_v10_SOLID_1.html` — Source monolith HTML file used by the build script
- `assets/logos/` — Tool/app logo images (PNG) used in the tech stack grid and tool slides
- `assets/videos/` — Feature demo videos (MP4/MOV) for Audit Suite, Control Sight, and X-Ray
- `assets/dashboards/` — Interactive dashboard HTML embeds (P2P dashboard for CLEARR Insights)

## Tech Stack

- Pure static HTML/CSS/JS (no backend)
- Tailwind CSS via CDN
- Google Fonts (Inter, JetBrains Mono)
- Node.js `serve` package for local development server

## Workflow

- **Start application**: `npx serve . -l 5000 --no-clipboard` (port 5000, webview)

## Deployment

- Target: Static site
- Public directory: `.` (root)
