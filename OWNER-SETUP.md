# FileShrinking — Owner setup checklist

The site is built, content-complete, and production-ready. Before applying for
AdSense and launching publicly, replace the items below with **real, truthful**
information. Everything here is intentionally generic or marked in code; nothing
fabricated is presented to users.

## 1. Identity & E-E-A-T (required for AdSense + trust)
- `lib/site-config.ts` → `SITE.publisher`, `SITE.authorName`, `SITE.contactEmail`,
  `SITE.social` (real Twitter/GitHub/etc. URLs for `Organization.sameAs`).
- `lib/blog/authors.ts` → articles use the FileShrinking team byline. Add named
  bylines when you have verified author names, bios, and publishing attribution.
- `app/about/page.tsx` → add real maintainer details if you want named bios.

## 2. Legal (required)
- `app/privacy-policy/page.tsx`, `app/terms-of-service/page.tsx`,
  `app/cookie-policy/page.tsx`, `app/disclaimer/page.tsx` — have a lawyer confirm
  the policies match your real legal entity, registered address, and governing
  jurisdiction. The copy currently uses neutral phrasing ("the FileShrinking
  team", "the laws applicable where the operator is established"); insert your
  registered entity and jurisdiction where your counsel advises.

## 3. Consent management platform
- The self-hosted banner (`components/consent/consent-banner.tsx`) supplies
  Consent Mode v2 signals. Serving ads in the EEA, UK, or Switzerland requires
  a Google-certified CMP integrated with IAB TCF. Verify its public integration
  and affirmative AdSense consent and withdrawal before enabling ad requests.
  [Google's publisher CMP requirements](https://support.google.com/adsense/answer/13554116)
- Any regional rollout needs a verified location policy that blocks ad requests
  when the region or applicable consent is unknown. The website disables the
  browser's Geolocation API.

## 4. AdSense Auto ads
- Keep `ADSENSE_LOADER_ENABLED = false` in `lib/ads-config.ts` until applicable
  consent can be verified and the owner approves specific public pages and ad
  placements. The current loader is mounted from the root layout. Before
  enabling it, restrict it to those approved pages and verify withdrawal and
  navigation away from them keep ad requests stopped.
- Confirm the Auto ads formats and exclusions protect upload and download
  controls, file data, and empty and result screens. In-page area exclusions
  apply to in-page formats only.
  [Google's Auto ads settings](https://support.google.com/adsense/answer/9305577)
- Keep `ADS_ENABLED = false` and `AD_SLOTS` empty for an Auto ads rollout.
- Publisher id (`ca-pub-2980943706375055`) and `public/ads.txt` are already wired.
- AdSense can load only from the production Vercel project’s `main` build on
  `https://fileshrinking.com`.
  `www.fileshrinking.com` redirects to the apex.

To check the disabled setup, run `pnpm exec playwright install chromium --only-shell`,
then run `pnpm build` locally with the production or preview metadata from
`tests/adsense-policy.test.mjs`. Start the build with
`pnpm start --hostname 127.0.0.1 --port 3210` and run `pnpm test:ads:browser`
in a separate terminal. The test serves simulated website origins from the
local server and intercepts external requests before navigation.

## 5. Already wired (no action needed)
- GTM container `GTM-MNLGFCTM`, Consent Mode v2 defaults (denied before GTM).
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, canonical URLs,
  JSON-LD (Organization, WebSite, WebApplication, BreadcrumbList, HowTo, FAQPage,
  BlogPosting).
- `/compress-pdf` → `/pdf-compressor` 301-style permanent redirect.
- Security headers + production CSP (tuned for GTM/AdSense/WASM).
- OG image + PWA icons in `/public` (replace with your own branding if desired).

## 6. Build & deploy notes
- **Use pnpm**, not npm (`pnpm install`, `pnpm add`).
- **Production build uses webpack**: `pnpm build` runs `next build --webpack`.
  Turbopack's production build currently deadlocks bundling the WASM workers —
  do not switch `build` back to plain `next build`. Dev (`pnpm dev`) uses
  Turbopack and is fine.
- `@ffmpeg/core` (single-threaded) is self-hosted under `public/ffmpeg/`. Do not
  switch to `core-mt` — it requires cross-origin isolation that breaks ads/GTM.
- Deploy target: Vercel (or any Node host running `next start`).
