# 783LABS — AI agent studio

Marketing site for 783LABS: AI agents for small and mid-size businesses (SEO, customer service, property management, operations).

## Run & Operate

- `pnpm --filter @workspace/website run dev` — run the website (port 19161)
- `pnpm --filter @workspace/website run build` — build the site into `artifacts/website/dist/public`
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: pure HTML/CSS/JS in one self-contained file, served and built by Vite
- API: Express 5 (scaffolded, not used by the website)

## Where things live

- `artifacts/website/index.html` — the entire website (source of truth; inline CSS and JS)
- `artifacts/website/public/media/` — product videos and their poster images, served at `/media/...`
  - `*-mobile.mp4` / `*-mobile-poster.jpg` are vertical (9:16) cuts shown on phones (≤600px wide); a small script in `index.html` swaps them in via each video's `data-mobile` / `data-mobile-poster` attributes
- `artifacts/website/public/favicon.svg` — favicon (lime dot on black)
- `artifacts/api-server/` — backend API server (scaffolded, unused)

## Page structure (version I)

- Fixed top nav: logo, Products, Free check-up
- Hero: headline, "Get your free SEO check-up" button, "Watch the overview" button that opens a video pop-up (`/media/783labs-overview.mp4`)
- Products: four cards (SEO AI, Customer AI, Property AI, Operations AI), each with a short clip
- Free SEO check-up form (`#checkup`): posts to a Google Apps Script web app (`SIGNUP_URL` in `index.html`), which adds a row to a Google Sheet and emails hello@783-labs.com. The script's code is in `google-apps-script/signup.gs` and lives in the Google Sheet (Extensions → Apps Script), not on Replit.
- Footer

## Architecture decisions

- The website is a single self-contained HTML file served directly by Vite — no React. Do not add a `<div id="root">` or React script tags.
- Media lives in Vite's `public/` folder and is referenced with root paths (`/media/...`) so it is copied as-is into the build.
- Fonts from Google Fonts: Bebas Neue, Space Grotesk, Space Mono.

## User preferences

- UI stays exactly as designed in the version I page.
- No backend on Replit — pure frontend static site. No signup API route; sign-ups go to the Google Sheet via Apps Script.
