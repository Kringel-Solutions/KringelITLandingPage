# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing landing page for Kringel IT Solutions, a founder-led IT consulting firm. The site copy is in **English** (`<html lang="en">`), while the project docs (`README.md`, `IMAGE_ASSETS.md`) are written in Spanish.

No framework, no bundler, no dependencies. **`dist/` is the hand-edited source, not build output.** Edit `dist/index.html`, `dist/styles.css` and `dist/main.js` directly. There is no build step.

## Commands

Requires Node.js 18+. There is nothing to `npm install`.

```bash
npm run dev     # serves dist/ at http://127.0.0.1:4173 (PORT env var overrides), no caching
npm run check   # runs verify.mjs, the only test suite
```

`server.mjs` and `verify.mjs` are for local development only and are not deployed.

## What `npm run check` enforces

`verify.mjs` asserts these on `dist/index.html`. Keep them true when editing:
- `<html lang="en">` and exactly one `<h1>`.
- Every `id` is unique, and every `href="#x"` points to an existing id.
- Every relative `src`/`href` resolves to a file in `dist/`.
- `main.js` parses as a classic script. It is checked with `vm.Script`, so do not use ES module syntax (`import`/`export`).
- `<canvas id="bg" width="96" height="60"` is present, there is no `<video>`, and Inter Tight is loaded from Google Fonts.
- `.openai/hosting.json` has `static.directory === "dist"` and a `project_id`.
- The page contains no `TODO`, `lorem ipsum` or `example.com`.

## Architecture

All behaviour is in `dist/main.js`, a single IIFE. Its pieces depend on fixed element IDs in `index.html` (`#bg`, `#nav`, `#h1`, `#stmt`, `#h2`, `#split`, `#row`, `#consulting-image`, `#mobile-menu`, `#booking-dialog`). Renaming any of these breaks the script.

- **Background glow:** a software-rendered 96×60 `<canvas>` (`draw()`), scaled up by CSS. Its shape follows keyframes in `keys`, driven by scroll progress `q = scrollY / innerHeight` and eased toward the target each frame. Rendering stops when the tab is hidden or once the navy `#split` panel has covered the viewport.
- **Text reveal:** `splitLetters()` wraps each character of `#h1`, `#stmt` and `#h2` in `.word`/`.char` spans and sets an `aria-label` on the parent. `paint()` then animates each character's opacity, blur and colour based on progress. Text inside `.hl` elements is marked `flagged` and ends on the highlight colour.
- **Reduced motion:** `setMotion()` toggles the `motion` class on `<html>`. When `prefers-reduced-motion` is set, it paints all text to its final state, removes transforms, shows the nav and draws one static frame. CSS has a fallback background for the canvas. Keep both paths working when changing animations.
- **Booking:** the `bookingPage` constant at the top of `main.js` is empty for now. When it holds an HTTPS URL, every `[data-booking]` link opens that URL in a new tab and `[data-calendar-status]` updates. While it is empty, those links open `#booking-dialog`, which shows the corporate email (info@kringelsolutions.com). Do not fake bookings or add forms that collect data.
- **Footer year:** set at runtime via `[data-year]`.

Icons are inline SVG `<symbol>`s in the hidden `.svg-library` block at the top of `index.html`, used through `<use href="#id">`. Their ids count toward the unique-id check.

`styles.css` is dense, one-rule-per-line CSS built on custom properties in `:root` (`--ink`, `--accent`, `--panel`, `--gut`, `--ease`, …).

## Content and deployment constraints (from README)

- The site is hosted on OpenAI Sites from `dist/`. Keep `project_id` in `.openai/hosting.json` unchanged when publishing. The canonical/OG URLs in `index.html` point at the `*.chatgpt.site` domain until a custom domain exists.
- No analytics, no tracking cookies, no forms.
- Do not invent content. The case study is deliberately left out until real material arrives. The logo symbol (`#mark`) is still a provisional design.
- Founder photos in `dist/assets/` are user-supplied originals and must stay unretouched; CSS crops them to circles. `it-consulting-session.png` is an AI-generated conceptual image. Record the origin of any new image, and the prompt if it was generated, in `IMAGE_ASSETS.md`.
- Positioning: the four consulting areas (strategy & roadmaps, process & automation, architecture, modernization & technical leadership) come first. Technologies are secondary evidence. "Backend Modernization Assessment" and "Fractional Architect" are engagement models, and development work is framed as support for executing an agreed plan.
