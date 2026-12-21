# Syed Jiavuddin — Portfolio

Personal portfolio served at **https://jiavuddin.com**.

- **Framework:** Next.js 16 (App Router) with React 19, exported as a static site (`output: 'export'`)
- **Hosting:** Cloudflare Workers Static Assets (no server code runs in production)
- **UI:** React Bootstrap, Motion (animations), Font Awesome, Redux Toolkit (theme state)
- **Contact form:** EmailJS from the browser

## Getting started

Requires Node.js 20.9 or later (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Static export to `./out` |
| `npm run lint` | ESLint (Next.js core-web-vitals rules) |
| `npm run preview` | Build, then serve `./out` locally with Wrangler — same routing, 404 handling and `_headers` as production |
| `npm run deploy` | Build and deploy to Cloudflare (normally done by Workers Builds on push to `main`) |

## Project structure

```
src/
  app/                 Routes, metadata, sitemap.xml, robots.txt, manifest
    projects/[projectId]/  One prerendered page per project
  components/          Client components (one folder per component + CSS)
  data/projects.js     Project content (single source of truth)
  hooks/               Shared hooks (useMediaQuery)
  styles/              Global styles
  utils/               Constants, Redux store, helpers
public/
  _headers             Security headers for Cloudflare
  assets/              Images, project demos, resume
  fonts/               Self-hosted fonts
```

## Deployment

Cloudflare **Workers Builds** deploys every push to `main`:

| Setting | Value |
|---|---|
| Worker name | `jiavuddin-portfolio` (must match `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

`wrangler.jsonc` serves `./out`, returns `404.html` (with a 404 status) for unknown URLs, and attaches the `jiavuddin.com` custom domain.

### Limits to keep in mind

- Cloudflare serves static files up to **25 MiB each**. Project demos are animated WebP (1280px, 12 fps), not GIF or MP4 — animated images play in every browser, while video on Workers static assets can fail in Safari (no range requests).
- CI fails the build if any file in `./out` exceeds the limit.

## Security

- Static export: no Node.js server, API routes or middleware are deployed.
- `public/_headers` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and a Content-Security-Policy (currently Report-Only).
- **Never put secret keys in this repo or in client code.** Everything under `src/` ships to the browser. The EmailJS IDs in `src/utils/constants/siteConstants.js` are public by design — restrict allowed origins in the EmailJS dashboard.
