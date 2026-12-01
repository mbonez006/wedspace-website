# Wedspace Website

Responsive React + TypeScript website for the Wedspace wedding-planning app. The site is a static Vite build intended for Cloudflare Pages; there is no website server or API to deploy.

## Local development

Use Node 22 (pinned in `.nvmrc`):

```sh
nvm use
npm install
npm run dev
```

Useful checks:

```sh
npm run typecheck
npm run build
npm run preview
```

## Pages

- `/` — app introduction, store badges and guest invitation guidance
- `/guest-rsvp/` — account-free RSVP and dietary requirements for guests with an invitation code
- `/wedspace-support/` — support FAQ and contact details
- `/wedspace-privacy-policy/` — Wedspace Privacy Policy
- `/wedspace-delete-account/` — account and associated wedding-data deletion instructions

The information-page paths retain the Wedspace URL slugs used by the existing pages. Keep the privacy policy and account-deletion content current with the app and its data practices before publishing changes.

## Deploy with Cloudflare Pages

1. Push this repository to GitHub (or another Git provider supported by Pages).
2. In the Cloudflare dashboard, open **Workers & Pages → Create application → Pages → Connect to Git** and select this repository and the production branch.
3. Set the build configuration:
   - **Framework preset:** Vite
   - **Root directory:** `/` (repository root)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** `NODE_VERSION` = `22` and `VITE_API_BASE_URL` = the API base URL from the backend CDK `ApiBaseUrl` output
4. Save and deploy. Cloudflare will provide a `*.pages.dev` address. Open the home page and each information-page URL to confirm the release.
5. Add the production domain in **Workers & Pages → your Pages project → Custom domains → Set up a custom domain**. Choose the domain you purchased for Wedspace. If its DNS zone is not already managed by Cloudflare, first add the domain to Cloudflare and update its nameservers at the registrar. Cloudflare can then create the Pages DNS record and issue HTTPS automatically. A custom domain registration is separate from the free Pages hosting plan.

Pushes to the configured production branch trigger a new deployment. The built site is an SPA, and Cloudflare Pages serves the root document for these client-side paths because the build does not include a top-level `404.html`.

`VITE_API_BASE_URL` is embedded in the public website build and must contain only the API endpoint URL, never credentials or other secrets. Set it for both production and preview deployments when testing web RSVPs.

## Store links and branding

The landing page uses the app's official logo, app icon, Apple and Google Play badges, and product artwork. The App Store button retains the current Wedspace search URL; the Google Play button uses the app's existing direct listing. Replace the App Store search URL with a direct product URL if one becomes available.
