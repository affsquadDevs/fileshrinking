import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { PDFDocument } from "pdf-lib";
import { chromium } from "playwright";

const localServer = "http://127.0.0.1:3210";
const production = "https://fileshrinking.com";
const article = "/blog/compress-pdf-for-ircc";
const gtmScript = "https://www.googletagmanager.com/gtm.js";
const productionBuild = process.env.ADS_TEST_PRODUCTION_BUILD === "1";
const rolloutEnabled = process.env.ADS_TEST_AUTOS_ON === "1";
let browser;

before(async () => {
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
});

async function openPage(t, origin, path, {
  contextOptions,
  dialogName = "We value your privacy",
} = {}) {
  const context = await browser.newContext({ ...contextOptions, serviceWorkers: "block" });
  t.after(async () => {
    await Promise.all(context.pages().map((page) => page.close()));
    await context.unrouteAll({ behavior: "wait" });
    await context.close();
  });
  const externalRequests = [];
  const firstPartyWrites = [];

  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) {
      if (request.method() !== "GET" && request.method() !== "HEAD") {
        firstPartyWrites.push(request.method());
        return route.abort();
      }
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
  await page.getByRole("dialog", { name: dialogName }).waitFor();
  const consentGatesGtm = productionBuild && rolloutEnabled && origin === production;
  assert.equal(externalRequests.includes(gtmScript), !consentGatesGtm);
  return { page, externalRequests, firstPartyWrites };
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

async function installMockCmp(page) {
  await page.evaluate(() => {
    const pending = window.googlefc?.callbackQueue ?? [];
    const listeners = new Map();
    const state = {
      tcData: { cmpStatus: "loading" },
      cmpChoice: true,
      subscriptions: 0,
      queuedRevocations: 0,
      get activeListeners() { return listeners.size; },
      emit(data, success = true) {
        state.tcData = data;
        for (const [listenerId, listener] of listeners) listener({ ...data, listenerId }, success);
      },
    };
    window.testCmp = state;
    window.__tcfapi = (command, version, listener, id) => {
      if (command === "addEventListener" && version === 0) {
        const listenerId = ++state.subscriptions;
        listeners.set(listenerId, listener);
        listener({ ...state.tcData, listenerId }, true);
      }
      if (command === "removeEventListener" && version === 2) listener(listeners.delete(id));
    };

    window.googlefc = {
      callbackQueue: {
        push(entry) {
          if (typeof entry === "function") {
            state.queuedRevocations += 1;
            entry();
          } else {
            entry.CONSENT_API_READY();
          }
        },
      },
      showRevocationMessage() {
        state.cmpChoice = null;
        state.emit({ ...state.tcData, eventStatus: "cmpuishown" });
        const dialog = document.createElement("dialog");
        dialog.setAttribute("aria-label", "Mock Google privacy choices");
        for (const [label, choice] of [["Do not consent", false], ["Consent", true]]) {
          const button = document.createElement("button");
          button.textContent = label;
          button.onclick = () => {
            state.cmpChoice = choice;
            state.emit({ ...state.tcData, eventStatus: "useractioncomplete" });
            dialog.close();
            dialog.remove();
          };
          dialog.append(button);
        }
        document.body.append(dialog);
        dialog.showModal();
      },
    };
    for (const entry of pending) window.googlefc.callbackQueue.push(entry);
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
  assert.equal(await page.getByRole("button", { name: "Google privacy and cookie settings" }).count(), 0);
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

test("the production preferences offer one localized Google action for a ready, applicable CMP", {
  skip: !productionBuild || rolloutEnabled,
}, async (t) => {
  const { page, externalRequests } = await openPage(t, production, "/pl", {
    contextOptions: { viewport: { width: 360, height: 720 }, isMobile: true, hasTouch: true },
    dialogName: "Cenimy Twoją prywatność",
  });
  const siteSettings = page.getByRole("button", { name: "Ustawienia zgody" });
  const googleSettings = page.getByRole("button", { name: "Ustawienia prywatności i plików cookie Google" });
  const mockDialog = page.getByRole("dialog", { name: "Mock Google privacy choices" });
  await page.getByRole("button", { name: "Odrzuć wszystko" }).tap();
  const originalConsent = await page.evaluate(() => localStorage.getItem("fs_consent_v1"));
  assert.ok(originalConsent);
  await siteSettings.focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.getByRole("switch", { name: "Reklama" }).getAttribute("aria-checked"), "false");
  assert.equal(await googleSettings.count(), 0);

  await page.waitForFunction(() => window.googlefc?.callbackQueue?.length === 1);
  await installMockCmp(page);
  assert.equal(await page.evaluate(() => window.testCmp.subscriptions), 1);
  assert.equal(await googleSettings.count(), 0);
  const applicable = { cmpStatus: "loaded", eventStatus: "tcloaded", gdprApplies: true };
  await page.evaluate((data) => window.testCmp.emit({ ...data, gdprApplies: false }), applicable);
  assert.equal(await googleSettings.count(), 0);
  await page.evaluate((data) => window.testCmp.emit(data, false), applicable);
  assert.equal(await googleSettings.count(), 0);
  await page.evaluate((data) => window.testCmp.emit(data), applicable);
  await googleSettings.waitFor();

  // The actual tag, even if supplied elsewhere, takes precedence over our action.
  await page.evaluate(() => {
    const adsTag = document.createElement("script");
    adsTag.type = "text/plain";
    adsTag.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
    document.head.append(adsTag);
    const automaticLink = document.createElement("button");
    automaticLink.textContent = "Privacy and cookie settings";
    document.body.append(automaticLink);
  });
  await googleSettings.waitFor({ state: "detached" });
  const automaticLink = page.getByRole("button", { name: "Privacy and cookie settings", exact: true });
  await automaticLink.waitFor();
  assert.equal(await automaticLink.count(), 1);
  await automaticLink.evaluate((link) => link.remove());
  await page.locator('script[type="text/plain"][src*="adsbygoogle"]').evaluate((tag) => tag.remove());
  await googleSettings.waitFor();

  await googleSettings.tap();
  await mockDialog.waitFor();
  assert.equal(await page.evaluate(() => window.testCmp.cmpChoice), null);
  await mockDialog.getByRole("button", { name: "Do not consent" }).tap();
  assert.equal(await page.evaluate(() => window.testCmp.cmpChoice), false);
  assert.equal(await page.evaluate(() => window.testCmp.activeListeners), 0);
  await assertAdsConsent(page, "denied");

  for (const [name, path] of [
    ["Polityka prywatności", "/pl/privacy-policy"],
    ["Polityka plików cookie", "/pl/cookie-policy"],
  ]) {
    await page.locator("footer").getByRole("link", { name, exact: true }).tap();
    await page.waitForURL(`${production}${path}`);
  }
  await siteSettings.tap();
  await googleSettings.waitFor();
  assert.equal(await googleSettings.count(), 1);
  assert.equal(await page.evaluate(() => window.testCmp.activeListeners), 1);
  assert.equal(await page.evaluate(() => window.testCmp.subscriptions), 2);
  await googleSettings.focus();
  await page.keyboard.press("Space");
  await mockDialog.getByRole("button", { name: "Consent", exact: true }).tap();
  assert.deepEqual(await page.evaluate(() => ({
    localConsent: localStorage.getItem("fs_consent_v1"),
    googleConsent: window.testCmp.cmpChoice,
    queuedRevocations: window.testCmp.queuedRevocations,
  })), { localConsent: originalConsent, googleConsent: true, queuedRevocations: 2 });
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);
});

test("out-of-scope builds or origins leave the Google action hidden even with a CMP API", async (t) => {
  const origin = productionBuild ? "https://example.test" : production;
  const { page, externalRequests } = await openPage(t, origin, article);
  await installMockCmp(page);
  await page.evaluate(() => window.testCmp.emit({
    cmpStatus: "loaded", eventStatus: "tcloaded", gdprApplies: true,
  }));
  await page.getByRole("button", { name: "Manage" }).click();
  assert.equal(await page.getByRole("button", { name: "Google privacy and cookie settings" }).count(), 0);
  assert.equal(await page.evaluate(() => window.testCmp.subscriptions), 0);
  await assertAdsConsent(page, "denied");
  await assertNoAds(page, externalRequests);
});

test("an automatic limited TCF decision stays ad-free after the site's ads-only opt-in", {
  skip: !productionBuild || rolloutEnabled,
}, async (t) => {
  const { page, externalRequests, firstPartyWrites } = await openPage(t, production, article);
  const settings = page.getByRole("button", { name: "Consent settings" });
  await page.getByRole("button", { name: "Manage" }).click();
  await page.getByRole("switch", { name: "Advertising" }).click();
  assert.equal(await page.getByRole("switch", { name: "Analytics" }).getAttribute("aria-checked"), "false");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await assertAdsConsent(page, "granted");
  await settings.click();
  await page.waitForFunction(() => window.googlefc?.callbackQueue?.length === 1);

  await installMockCmp(page);
  await page.evaluate(() => window.testCmp.emit({
    cmpStatus: "loaded",
    gdprApplies: true,
    eventStatus: "useractioncomplete",
    tcString: "mock-limited-choice",
    purpose: { consents: { 1: false } },
    vendor: { consents: { 755: false } },
  }));
  await page.getByRole("button", { name: "Google privacy and cookie settings" }).waitFor();
  await assertAdsConsent(page, "granted");
  await assertNoAds(page, externalRequests);

  await page.getByRole("button", { name: "Save preferences" }).click();
  await page.getByRole("main").getByRole("link", { name: "PDF compressor", exact: true }).first().click();
  await page.waitForURL(`${production}/pdf-compressor`);
  await page.getByRole("heading", { level: 1, name: /pdf compressor/i }).waitFor();
  assert.equal(await page.evaluate(() => Boolean(window.testCmp)), true);
  await assertAdsConsent(page, "granted");
  await assertNoAds(page, externalRequests);

  const pdf = await PDFDocument.create();
  pdf.addPage().drawText("Synthetic test fixture");
  await page.locator('input[type="file"]').setInputFiles({
    name: "fixture.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from(await pdf.save()),
  });
  await page.getByRole("button", { name: /^Download fixture/ }).waitFor();
  await assertNoAds(page, externalRequests);
  assert.deepEqual(firstPartyWrites, []);

  await settings.click();
  await page.getByRole("button", { name: "Reject all" }).click();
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
