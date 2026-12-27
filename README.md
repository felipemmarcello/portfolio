# Felipe Moraes — Personal Portfolio

Bilingual (**PT-BR** / **EN**) engineering portfolio built with **Astro** (static output), a **Rust (WASM)** edge API via `workers-rs`, and **Cloudflare Workers Static Assets** — engineered to run completely within the **Cloudflare Workers Free Plan** (\$0).

## Architecture

- **`crates/portfolio-core`**: Pure Rust domain crate (`serde`) responsible for GitHub payload normalization, strict `https://` URL sanitization, language percentage calculation, icon key mapping, and curated bilingual summaries. Unit-tested natively with `cargo test`.
- **`crates/portfolio-worker`**: Cloudflare Worker compiled to `wasm32-unknown-unknown` via `worker-build`. Exposes:
  - `GET /api/health` — minimal health endpoint.
  - `GET /api/github/projects` — fetches public repositories and per-repo language composition from the GitHub REST API within Free Plan subrequest/connection limits, with edge caching and verified static fallback.
  - `GET /api/contact` — serves direct contact channels on user interaction from **Cloudflare Secrets** (protected by Fetch Metadata same-origin checks, `Cache-Control: no-store`, and `X-Robots-Tag: noindex, nofollow`) so personal e-mail and phone numbers are never committed to Git or exposed in static HTML.
- **`web/`**: Bilingual Astro static site (`/` · `/projetos` · `/hardware` · `/trajetoria` · `/contato` and `/en` · `/en/projects` · `/en/hardware` · `/en/experience` · `/en/contact`) with self-hosted `IBM Plex Sans` & `IBM Plex Mono` fonts, self-hosted SVG language icons, strict CSP `_headers`, and native Cross-Document View Transitions.
- **`web/src/ui/` (`@ui`)**: Single source of truth for the site's design system and standard components — design tokens (`tokens.css`: colors, typography, tabular numbers, borders, radii, standardized button sizes, spacing, motion), `@layer`-ordered CSS, 15 typed Astro UI primitives exported from `web/src/ui/index.ts`, SSR/client class contracts (`@ui/contracts`), and normative documentation in `web/src/ui/STANDARDS.md`. All tabs and future additions must consume their styling and UI components from `@ui` (enforced via `AGENTS.md`).

## Local Development

### Prerequisites

- Rust + `wasm32-unknown-unknown` target + `worker-build` (`cargo install worker-build`)
- Node.js 20+ / npm

### Setup

1. Install dependencies:
   ```bash
   npm install
   npm --prefix web install
   ```
2. Copy `.dev.vars.example` to `.dev.vars` (ignored by Git) and fill in your local values:
   ```bash
   cp .dev.vars.example .dev.vars
   ```
3. Run tests, lint, and builds:
   ```bash
   npm run test:rust
   npm run lint:rust
   npm run check:web
   npm run build
   ```
4. Preview locally with Cloudflare's `workerd` runtime (Static Assets + Rust Worker):
   ```bash
   npm run dev
   ```

For Astro hot reload, run `npm run dev:web` from the root or `npm run dev` in
`web/`. Astro starts a local Wrangler process on the first request to `/api/`.
The initial Rust build may take a few seconds. Restart Astro after editing Rust
or `.dev.vars`. The same API is available in `npm --prefix web run preview`.

## Deploying to Cloudflare Workers (Free Plan — \$0)

1. Authenticate Wrangler with your Cloudflare account:
   ```bash
   npx wrangler login
   ```
2. Register your private contact channels as Cloudflare Secrets (never stored in Git):
   ```bash
   npx wrangler secret put CONTACT_EMAIL
   npx wrangler secret put CONTACT_WHATSAPP
   # Optional free read-only GitHub PAT to increase GitHub API rate limit from 60 to 5,000 req/h:
   # npx wrangler secret put GITHUB_TOKEN
   ```
3. Build and deploy:
   ```bash
   npm run deploy
   ```

## Security & Public Repository Hygiene

- No `account_id`, API tokens, personal e-mail addresses, or phone numbers are committed to this repository.
- Static responses ship strict security headers via `web/public/_headers` (CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, COOP, CORP, `Permissions-Policy`, HSTS).
- Dynamic client updates use DOM APIs (`createElement`, `textContent`, `createElementNS`) with zero `innerHTML`.
- Run `npm run audit:secrets` before committing to verify no sensitive patterns exist in tracked files.
