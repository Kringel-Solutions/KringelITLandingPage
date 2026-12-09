# CLAUDE.md

Guidance for Claude Code when working with this repository. See `README.md` for the current product decisions and publication notes.

## Project and commands

Marketing landing page for Kringel IT Solutions. The site is bilingual: Spanish at `dist/index.html` and English at `dist/en.html`, with corresponding privacy pages. No framework, bundler, or runtime dependencies. Requires Node.js 18+; no install step is needed.

```bash
npm run build  # generate both languages and privacy pages from build.mjs
npm run check  # verify.mjs and verify-flow.mjs
npm run dev    # serve dist/ at http://127.0.0.1:4173; PORT overrides
```

## Source ownership

- Edit translated copy and HTML structure in `build.mjs`, which shares one template between both languages. Regenerate with `npm run build`; do not hand-edit generated HTML.
- Edit `dist/styles.css`, `dist/main.js`, and `dist/flow.js` directly. These are source files served without bundling. Both scripts are classic-script IIFEs, not ES modules.
- `dist/main.js` controls the mobile menu, email copying, language links that preserve the current section, and the optional calendar URL.
- `dist/flow.js` renders the original curved light field in a 96 × 60 canvas. It follows scroll progress, retains gentle idle motion, limits rasterization to 30 fps, pauses for hidden tabs and full-screen opaque case content, and respects reduced motion with a static CSS fallback. Keep text visible independently of animation. Privacy pages do not load the effect.
- The architecture diagram uses native `<details>` and a prominent mint `<summary>` with bilingual show/close labels. Keep keyboard operation and no-JavaScript behavior intact.
- Inter Tight is hosted locally in `dist/assets/`, with its license. `social-card.ps1` regenerates the 1200 × 630 social PNG on Windows.

## Checks

`verify.mjs` checks all four HTML pages: language, one H1, unique IDs, working anchors and local assets, accessibility references, canonical/hreflang metadata, public copy, corporate contact, legal entity, registry code and seat (city only, never the street address), the Organization JSON-LD, and markup that a CSP without `unsafe-inline` allows. It also checks the 404 page, `robots.txt`, `sitemap.xml`, `security.txt` (whose `Expires` must be more than 30 days away), the security headers in `vercel.json`, script syntax, the social PNG dimensions, and preserved hosting identity.

`verify-flow.mjs` exercises scroll and idle animation, frame limiting, visibility pause/resume, reduced-motion changes, and unavailable-canvas fallbacks. Use browser review for layout and disclosure changes.

## Content constraints

- Architecture/modernization and processes/automation have equal priority. Their deliverables stay visible. Technologies support the founders' experience rather than define the entire consultancy.
- Engagements cover platform assessment, process assessment, and ongoing guidance/implementation. Fees are agreed after discussing scope; do not invent prices.
- The agricultural client example is authorized for publication: architecture designed with an MVP currently used by the client. The diagram describes the design. Do not invent metrics, testimonials, client names, or a claim that every designed component is deployed.
- Preserve the original founder photos without retouching. Record new imagery provenance in `IMAGE_ASSETS.md`.
- The active contact is `info@kringelsolutions.com`. Founder LinkedIn links are professional profile references, not the primary inquiry channel.
- `bookingPage` in `dist/main.js` stays empty until a real HTTPS scheduling URL is supplied. The calendar option remains hidden while empty. Do not simulate bookings or message delivery.
- The only measurement is Vercel Web Analytics: cookieless, aggregate, loaded from `/_vercel/insights/script.js` on all four pages, and disclosed on both privacy pages. It records data only while Analytics is enabled in the Vercel project. No marketing analytics, tracking cookies, forms, or browser local storage are included. Update the privacy copy in `build.mjs` before changing any measurement.

## Deployment

Vercel serves `dist/` as a static site at `https://kringelsolutions.com`, with `www` redirecting to the apex. `vercel.json` sets no framework, runs `npm run build`, and serves `dist/`; without it Vercel runs `dist/main.js` as a Node function and every request fails. The domain's DNS is managed at Hostinger: keep its MX and SPF records, which carry the corporate email. Preserve `project_id` and `static.directory` in `.openai/hosting.json`; `verify.mjs` checks them. `server.mjs` and verification scripts are development tools and are not deployed. Canonical and social URLs use `origin` in `build.mjs`; if the domain changes, update it and regenerate.

`build.mjs` also generates `dist/404.html` (bilingual, absolute paths because Vercel serves it for any missing URL), `robots.txt`, `sitemap.xml`, and `.well-known/security.txt`. Renew the hard-coded `Expires` in `security.txt` yearly.

`vercel.json` sends `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and a strict CSP that is still `Content-Security-Policy-Report-Only`. Once production shows no violations, including for Vercel Analytics, rename it to `Content-Security-Policy`. Pages must keep no inline scripts (except the JSON-LD data block), inline styles, or inline event handlers. `npm run dev` sends the same headers. The DMARC policy (`p=none`), CAA, and DNSSEC are managed at Hostinger, not in this repository.
