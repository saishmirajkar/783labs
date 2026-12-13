# 783 Labs — AI Labs

A boutique AI lab marketing site for 783 Labs, featuring a dual-tab layout for the AI Labs and UGC Studio (Naked Foreal) brands.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: Pure HTML/CSS/JS (self-contained, served via Vite)
- API: Express 5 (scaffolded, not actively used by the website)

## Where things live

- `artifacts/website/index.html` — the entire website (1081 lines, source of truth; self-contained HTML with inline CSS and JS)
- `artifacts/api-server/` — backend API server (scaffolded)

## Architecture decisions

- The website is a self-contained HTML file served directly by Vite — no React, no build step for the frontend. All CSS and JS are inline.
- Two-tab SPA: "783 Labs" (AI Labs) and "Naked Foreal" (UGC Studio), toggled via `switchTab()` in the inline `<script>`. `<main id="mainContent">` hides/shows for the 783 tab; `<div id="nf-page">` shows/hides for the NF tab.
- Fonts loaded from Google Fonts CDN: Barlow Condensed, DM Sans, DM Mono (main site) + Plus Jakarta Sans (NF content).
- Nav: fixed top bar with hamburger + full-screen drawer on mobile. Ticker scrolling banner below nav. Tab bar below ticker. Nav links swap dynamically per active tab.
- NF tab is a fully **inline embedded section** (`<div id="nf-page">`) — no iframe, no base64 blob. The NF content's CSS is scoped with `#nf-page` prefix; its JS functions are renamed `nf*` (e.g. `nfOpenModal`, `nfCloseModal`) to avoid conflicts with the main site.
- `scrollNFTo(section)` scrolls within `#nf-page` div using `pg.querySelector('#' + section)`.

## Product

- **783 Labs tab**: Hero (We build agents that work), proof band (109% lift), Live Agent case study (Sneaker Impact), NF/Pinterest preview card, Try It Live (CSS chat mockup in phone frame), Head to Head comparison, Advantages, Process steps, Capability Matrix, Finale CTA, Footer.
- **Naked Foreal tab**: Inline embedded NF page — hero with pin stats, KPI strip, Head to Head comparison (vs ASOS/PacSun), Bar chart, Why We Win, Engine steps, Capability Table, Pitch close, Footer. Scroll targets: `#top-pin`, `#why-we-win`, `#the-engine`, `#capabilities`.

## User preferences

- UI and everything remains exactly the same as the provided HTML file.
- No backend needed — pure frontend static site.

## Gotchas

- `artifacts/website/index.html` is the entire site — it is NOT a standard React entry point. Do not add a `<div id="root">` or React script tags.
- NF CSS is fully scoped to `#nf-page` — all selectors are prefixed. Body/html/root selectors map to `#nf-page` itself.
- NF JS functions are renamed with `nf` prefix to avoid global conflicts: `nfOpenModal`, `nfCloseModal`, `nfCopyEmail`, `nfSubmitForm`, `nfToggleMenu`, `nfCloseMenu`.
- Do NOT add `window.onerror` or `window.addEventListener('unhandledrejection'...)` inside the NF script block — the main site already handles these.
