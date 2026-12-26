# SKIMRE Official Website

Official product website, analog photography showcase, release download center, and Starlight documentation for **SKIMRE** — built with **Astro**, **TypeScript**, **Tailwind CSS**, and **Astro Starlight**, configured for **GitHub Pages**.

> Separate repository project. Does **not** modify the SKIMRE desktop application source (`kornrom`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Checks

```bash
npm run fetch:releases   # Refreshes src/data/releases.generated.json from public GitHub Releases
npm run check            # Astro + TypeScript diagnostics
npm run build:offline    # Static build using bundled snapshot
npm run preview          # Preview production build locally
npm run test:e2e         # Playwright E2E suite (desktop + mobile)
```

## External Integrations Configuration

All endpoints live in [`src/config/site.ts`](src/config/site.ts). Leaving an endpoint empty keeps validation working while **honestly notifying visitors that the provider is not yet connected** (zero fake submissions).

- **Newsletter (Brevo):** Set `integrations.brevoFormAction` to your Brevo-hosted form URL (with double opt-in enabled in Brevo).
- **Beta registration:** Set `integrations.betaFormEndpoint` to a secure server-side endpoint or hosted form provider.
- **Contact form:** Set `integrations.contactFormEndpoint`.
- **Analytics (optional):** Set `analyticsProvider` to `'plausible'` or `'umami'` plus `analyticsDomain` and `analyticsSrc`.
- **GitHub Releases:** Defaults to public `knutsandvik-dev/kornrom` at build time (no browser API tokens). Override with `PUBLIC_RELEASES_REPO`.

## GitHub Pages Deployment

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys automatically on pushes to `main` and refreshes public release metadata daily via cron.

1. Push this directory to a GitHub repository (e.g. `knutsandvik-dev/skimre-website`).
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. For a custom domain, set repository variables `SITE_URL` and `BASE_PATH=/`.
