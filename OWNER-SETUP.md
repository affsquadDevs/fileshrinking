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
- AdSense Privacy & messaging has a published European message for
  `fileshrinking.com` covering the EEA, UK, and Switzerland. The reviewed
  configuration listed no US state message. On the public pages tested, the
  ad loader was disabled and the site had no independent Google CMP bootstrap.
  The existing loader checks the site's first-party choice. If the AdSense tag
  is the only bootstrap, making it wait for its own CMP's consent prevents that
  CMP from presenting the first choice. The isolated paused-tag check below
  confirmed that Google can present the message before an ad request.
- The site’s **Consent settings** manages its self-hosted Consent Mode v2
  preferences. **Google privacy and cookie settings** appears there only when
  a separately loaded Google CMP reports a completed, applicable TCF decision
  and exposes its revocation method. That action does not write the site’s
  preferences. For tag-based AdSense delivery, use the footer revocation link
  that Google adds when it serves the European message.
  [Google’s revocation link](https://support.google.com/adsense/answer/10959060)
  · [Google’s API reference](https://developers.google.com/funding-choices/fc-api-docs?hl=en)
- Before enabling ad requests, verify a supported CMP bootstrap that can
  present the European message before any ad request. From an eligible region,
  use a fresh browser session with ad and analytics requests blocked before
  navigation. Confirm the genuine CMP and applicable TCF decision, test
  declining, and in a separate session grant consent and use the single
  settings entry to reopen the Google message and withdraw. Verify the TCF
  decision after reload and check that local site preferences do not overwrite
  it. Mocked API tests exercise the site's button and cannot verify delivery of
  the published message.
  [Google’s publisher CMP requirements](https://support.google.com/adsense/answer/13554116)
- Any regional rollout needs a verified location policy that blocks ad requests
  when the region or applicable consent is unknown. The website disables the
  browser's Geolocation API.

### Paused-tag CMP diagnostic

Run the opt-in check on macOS with a fresh Playwright browser:

```sh
pnpm exec playwright install chromium
node scripts/diagnose-paused-cmp.mjs --run
```

The check uses the public `/blog/compress-pdf-for-ircc` article and a separate
session with Google's `?fc=alwaysshow&fctype=gdpr` preview. It verifies macOS
network isolation before navigation and forwards only the article's static
assets, the official loader and module, and the reviewed CMP scripts. It sets
`pauseAdRequests = 1` before initializing the page-level tag. It checks for
Google's rejection or **Manage options** controls without granting consent or
resuming ads. It reports TCF status fields and request categories without
recording cookies, identifiers, or consent strings.
[Google's paused Auto ads example](https://support.google.com/adsense/answer/9042142?hl=en)
· [Google's debugging parameters](https://developers.google.com/funding-choices/fc-api-docs#testing_and_debugging_on_your_site)

Both sessions reported an applicable, loaded CMP and `cmpuishown` in the
isolated test. The ordinary session used the machine's unmodified network and
reported `gdprApplies = true`. Treat the forced preview as a separate check.
**Manage options** was visible, but clicking it did not confirm a preferences
screen, and the diagnostic found no direct reject action. A separate ordinary
run emitted `useractioncomplete` without a click. An event status alone cannot
establish affirmative consent.

The paused loader inserted page-level placeholders even with all ad delivery
blocked. A production integration still needs approved placements, a verified
rejection and withdrawal path, and a check of the actual consent required before
any request can resume.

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
in a separate terminal. Set `ADS_TEST_PRODUCTION_BUILD=1` for the
production-shaped build to include the mocked Google CMP tests. The suite
serves simulated website origins from the local server and intercepts external
requests before navigation.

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
