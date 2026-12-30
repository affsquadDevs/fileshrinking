import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

const localServer = "http://127.0.0.1:3210";
const production = "https://fileshrinking.com";
const article = "/blog/compress-pdf-for-ircc";
const gtmScript = "https://www.googletagmanager.com/gtm.js";
let browser;

before(async () => {
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
});

async function openPage(t, origin, path) {
  const context = await browser.newContext({ serviceWorkers: "block" });
  t.after(async () => {
    await Promise.all(context.pages().map((page) => page.close()));
    await context.unrouteAll({ behavior: "wait" });
    await context.close();
  });
  const externalRequests = [];

  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) {
      const local = new URL(localServer);
      local.pathname = url.pathname;
      local.search = url.search;
      return route.fulfill({
        response: await route.fetch({ url: local.href, maxRedirects: 0 }),
      });
    }

    externalRequests.push(`${url.origin}${url.pathname}`);
    if (request.resourceType() === "script") {
      return route.fulfill({ contentType: "application/javascript", body: "" });
    }
    return route.abort();
  });

  const page = await context.newPage();
  const response = await page.goto(`${origin}${path}`);
  assert.equal(response?.status(), 200);
  await page.getByRole("dialog", { name: "We value your privacy" }).waitFor();
  assert.ok(externalRequests.includes(gtmScript));
  return { page, externalRequests };
}

async function assertNoAds(page, externalRequests) {
  const adElements = page.locator(
    "#adsbygoogle-js, script[src*='adsbygoogle'], ins.adsbygoogle, [data-ad-slot]",
  );
  assert.equal(await adElements.count(), 0);
  assert.deepEqual(externalRequests.filter((url) => url !== gtmScript), []);
}

async function assertAdsConsent(page, signal) {
  const adsConsent = await page.evaluate(() => {
    const entries = window.dataLayer.map((entry) => Array.from(entry));
    const consent = entries.findLast(([type]) => type === "consent")[2];
    const redaction = entries.findLast(
      ([type, key]) => type === "set" && key === "ads_data_redaction",
    )[2];
    return {
      storage: consent.ad_storage,
      userData: consent.ad_user_data,
      personalization: consent.ad_personalization,
      redaction,
    };
  });
  assert.deepEqual(adsConsent, {
    storage: signal,
    userData: signal,
    personalization: signal,
    redaction: signal === "denied",
  });
}

test("the production article stays ad-free before consent, after denial and through withdrawal", async (t) => {
  const { page, externalRequests } = await openPage(t, production, article);
  const settings = page.getByRole("button", { name: "Consent settings" });
  const advertising = page.getByRole("switch", { name: "Advertising" });
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);

  await page.getByRole("button", { name: "Reject all" }).click();
  await page.reload();
  await settings.click();
  assert.equal(await advertising.getAttribute("aria-checked"), "false");
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);

  await advertising.click();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await assertAdsConsent(page, "granted");
  await assertNoAds(page, externalRequests);
  await page.reload();
  await settings.click();
  assert.equal(await advertising.getAttribute("aria-checked"), "true");
  await assertAdsConsent(page, "granted");
  await assertNoAds(page, externalRequests);

  await page.getByRole("button", { name: "Reject all" }).click();
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);
  await page.reload();
  await settings.click();
  assert.equal(await advertising.getAttribute("aria-checked"), "false");
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);
});

for (const [origin, path] of [
  [production, "/"],
  [production, "/pdf-compressor"],
  [production, "/privacy-policy"],
  ["https://fileshrinking-preview.vercel.app", article],
  ["https://www.fileshrinking.com", article],
  ["https://example.test", article],
  ["http://localhost:3210", article],
]) {
  test(`consent leaves ${origin}${path} ad-free`, async (t) => {
    const { page, externalRequests } = await openPage(t, origin, path);
    await page.getByRole("button", { name: "Accept all" }).click();
    await assertAdsConsent(page, "granted");
    await assertNoAds(page, externalRequests);
  });
}
