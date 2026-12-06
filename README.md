# RiseMe Edu

Astro site for RiseMe Edu (`risemeedu.com`). Install dependencies with `npm ci` (or `pnpm install`) and run `npm run dev` for local development.

The Dockerfile builds the Astro site with the `@astrojs/node` standalone adapter (prerendered static pages + server-side `/api/on-gorusme` and `/api/form-challenge` endpoints) and serves it on port `80`.

See `.env.example` for optional SMTP / Resend / Cloudflare Turnstile environment variables.
