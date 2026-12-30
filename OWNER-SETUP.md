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
  an independently loaded Google CMP reports a completed, applicable TCF decision
  and exposes its revocation method. On an eligible Auto ads article, the same
  localized action appears in the footer when Google's own control is absent and
  the article's Google CMP is ready. It pauses Auto ads before opening Google's
  dialog. The site’s first-party choices are preserved.
  [Google’s revocation link](https://support.google.com/adsense/answer/10959060)
  · [Google’s API reference](https://developers.google.com/funding-choices/fc-api-docs?hl=en)
- Before enabling ad requests, verify the published message from an eligible
  region in an authorized test session with ad delivery and analytics blocked
  before navigation. In a fresh profile verify **Do not consent** persists
  an applicable denied TCF decision across reload. In another fresh profile
  verify **Manage options**, record the test participant's own advertising
  choice with Analytics denied, then use Google's settings entry to reopen
  and withdraw. Check explicit Google vendor and purpose grants, Consent Mode
  and the site's independent settings on each reload. Capture only status and
  grant booleans. Any provider-side decision recording needs separate test
  authorization. Mocked API tests cover site behavior and request gating.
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

The check uses the public `/blog/compress-pdf-for-ircc` article and fresh
sessions for Google's standard `gdpr` and limited `gdpr_limited` previews. It verifies macOS
network isolation before navigation and forwards only the article's static
assets, the official loader and module, and the reviewed CMP scripts. It sets
`pauseAdRequests = 1` before initializing the page-level tag. It checks for
Google's rejection or **Manage options** controls without granting consent or
resuming ads. It reports TCF status fields and request categories without
recording cookies, identifiers, or consent strings. Use `--probe-refusal`
instead of `--run` to try the direct refusal in a disposable profile with only
first-party static resources reachable after the click. Use `--probe-revocation`
to inspect the documented reopening callback after an automatic all-denied
limited decision. Neither probe submits a choice to Google.
[Google's paused Auto ads example](https://support.google.com/adsense/answer/9042142?hl=en)
· [Google's debugging parameters](https://developers.google.com/funding-choices/fc-api-docs#testing_and_debugging_on_your_site)

The ordinary session used the machine's unmodified network and reported an
applicable CMP with `cmpuishown`. The standard and limited previews were
separate diagnostic sessions. The documented limited preview emitted
`useractioncomplete` without interaction, with Purpose 1 and all observed
purpose and vendor consent bits denied.
[Google's limited message preview](https://support.google.com/adsense/answer/16878447?hl=en)

In an authorized follow-up using fresh signed-out profiles and the ordinary
published message, FileShrinking Advertising was enabled in the site's UI and
Analytics stayed off. Google's **Do not consent** stored an applicable denial
that survived reload, and **Manage options** opened Google's preferences in a
separate profile. The test permitted the article's encoded first-party
JavaScript chunk and kept ad delivery, analytics and telemetry blocked. A choice
limited to the advertising purposes and the Google Advertising Products vendor
persisted after reload. Google returned Analytics granted even though Analytics
was off in the site's preferences. No separate Analytics control was visible in
the Google purpose or vendor lists. The current account mapping uses TCF Purpose
1 for the upstream `analytics_storage` field. The enabled candidate was served
locally to a guarded browser using the public article origin and a fixture for
the site's region response. The ordinary Google CMP used the actual network
region. In that run the candidate footer opened Google's real revocation dialog,
and withdrawing persisted across reload. With Analytics off on the site, the
candidate attempted neither GTM nor GA4 and created no Analytics storage, even
when Google's upstream field was granted. The guarded browser intercepted a
real AdSense request only after a reload with an applicable advertising grant
and an active site Analytics veto. Withdrawing persisted on return without a
further ad request. The ordinary Google prompt and its preferences screen did
not show a FileShrinking privacy policy link in the guarded check.

## 4. AdSense Auto ads
- Run the release checks against the published three-button message and
  banner-only account settings before activating Auto ads. The sole loader's
  exact article allowlist is in
  `lib/auto-ads-eligibility.ts` and includes the English IRCC article and the
  video resolution article in its published locales. The site checks the
  production build, origin, and Vercel country without returning a country
  code to the browser. Queries, unavailable regions, and browsers without the
  required navigation support stay off.
- The loader starts paused after the site's advertising opt-in and resumes on
  a returning Google CMP decision with the required TCF grants and matching
  advertising Consent Mode. The site's Analytics veto treats Google's
  documented Purpose 1 mapping as an upstream value. The veto must be active
  with no Analytics tag present before the loader can resume on a mapped
  grant. Missing or unknown consent values keep ads paused. A fresh decision
  remains paused until a later full document load. On the rollout-enabled
  production build GTM waits for the site's
  separate Analytics opt-in. When advertising is also enabled on an eligible
  article, GTM waits for a Google CMP Analytics grant as well. Analytics opt-out
  clears the site's root GA cookies and retires a page that already loaded GTM.
  Leaving the article after tag initialization uses a full document navigation.
  To roll back, set `ADSENSE_LOADER_ENABLED = false` and redeploy through the
  normal release workflow.
- Confirm the account serves banners only. Verify site-level Auto optimize is
  off or all non-banner experiment types are blocked, and verify there is no
  active experiment that can serve another format. Confirm the exact article
  paths keep upload controls, download controls, file data, and empty and
  result screens outside the loader.
  [Google's Auto ads settings](https://support.google.com/adsense/answer/9305577)
  · [Google's experiment controls](https://support.google.com/adsense/answer/10948607)
- Keep `ADS_ENABLED = false` and `AD_SLOTS` empty for an Auto ads rollout.
- Publisher id (`ca-pub-2980943706375055`) and `public/ads.txt` are already wired.
- AdSense can load only from the production Vercel project’s `main` build on
  `https://fileshrinking.com`.
  `www.fileshrinking.com` redirects to the apex.

Run the policy checks with
`node --experimental-strip-types --test tests/adsense-policy.test.mjs tests/auto-ads-eligibility.test.mjs`.
To run the browser checks, use `pnpm exec playwright install chromium --only-shell`,
then run `pnpm build` locally with the production or preview metadata from
`tests/adsense-policy.test.mjs`. Start the build with
`pnpm start --hostname 127.0.0.1 --port 3210` and run `pnpm test:ads:browser`
in a separate terminal. Set `ADS_TEST_PRODUCTION_BUILD=1` for the
production-shaped build to include the applicable Google CMP tests. Also set
`ADS_TEST_AUTOS_ON=1` for the rollout-enabled production build. The suite
serves simulated website origins from the local server and intercepts external
requests before navigation.

To exercise the activation fixture, start an enabled local copy with the
same production-shaped build metadata and the loopback server above. Run
`ADS_TEST_AUTOS_ON=1 node --test tests/auto-ads-rollout.test.mjs`. The fixture
intercepts the AdSense script, region response, and simulated browser ad
request before network delivery.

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
