import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";

const origin = "https://fileshrinking.com";
const server = "http://127.0.0.1:3210";
const article = "/blog/compress-pdf-for-ircc";
const localized = "/pl/blog/how-to-choose-video-resolution-and-fps-for-smaller-files";
const enabled = process.env.ADS_TEST_AUTOS_ON === "1";
let browser;

before(async () => { if (enabled) browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

function adTagFixture() {
  const queue = window.adsbygoogle;
  const initialPause = queue.pauseAdRequests;
  const initialCommands = Array.from(queue);
  let pause = initialPause;
  Object.defineProperty(queue, "pauseAdRequests", {
    get: () => pause,
    set(value) {
      pause = value;
      if (value === 0) {
        fetch("https://pagead2.googlesyndication.com/pagead/ads", { credentials: "omit", mode: "no-cors" }).catch(() => {});
      }
    },
  });

  let state = localStorage.getItem("mock-cmp-denial") ? "denied" : window.mockCmpState;
  const listeners = new Set();
  const snapshot = () => ({
    cmpId: 300, cmpStatus: "loaded", gdprApplies: true, tcString: "mock-tc-string", purposeOneTreatment: false,
    eventStatus: state === "automatic" ? "useractioncomplete" : state === "open" ? "cmpuishown" : "tcloaded",
    purpose: { consents: { 1: state !== "denied", 3: true, 4: true }, legitimateInterests: { 2: true, 7: true, 9: true, 10: true } },
    vendor: { consents: { 755: state !== "denied" }, legitimateInterests: { 755: true } },
  });
  const emit = (next) => {
    state = next;
    for (const listener of listeners) listener({ ...snapshot(), listenerId: 1 }, true);
  };
  window.mockAds = { initialPause, initialCommands, emit };
  window.__tcfapi = (command, _version, callback) => {
    if (command === "addEventListener") {
      listeners.add(callback);
      callback({ ...snapshot(), listenerId: 1 }, true);
    }
    if (command === "removeEventListener") listeners.clear();
  };

  const pending = window.googlefc.callbackQueue;
  function showRevocationMessage() {
    window.mockAds.pauseAtRevocation = window.adsbygoogle.pauseAdRequests;
    for (const listener of listeners) listener({ ...snapshot(), cmpStatus: "loading", eventStatus: "tcloaded" }, true);
    emit("open");
    const reject = document.createElement("button");
    reject.textContent = "Do not consent";
    reject.onclick = () => {
      localStorage.setItem("mock-cmp-denial", "1");
      state = "denied";
      for (const listener of listeners) listener({ ...snapshot(), eventStatus: "useractioncomplete" }, true);
      reject.remove();
    };
    document.querySelector("footer").append(reject);
  }
  const process = (entry) => {
    if (typeof entry === "function") entry();
    else {
      entry.CONSENT_API_READY?.();
      entry.CONSENT_MODE_DATA_READY?.();
    }
  };
  window.googlefc = {
    callbackQueue: { push: process },
    showRevocationMessage,
    getGoogleConsentModeValues: () => ({
      adStoragePurposeConsentStatus: state === "denied" ? 2 : 1,
      adUserDataPurposeConsentStatus: state === "denied" ? 2 : 1,
      adPersonalizationPurposeConsentStatus: state === "denied" ? 2 : 1,
      analyticsStoragePurposeConsentStatus: state === "mapped" ? 1 : state === "unknown" ? 0 : 2,
    }),
  };
  for (const entry of pending) process(entry);
}

function analyticsFixture() {
  document.cookie = "_ga=fixture; Path=/; Secure";
  document.cookie = "_ga_TEST=fixture; Path=/; Domain=fileshrinking.com; Secure";
  const dataLayer = window.dataLayer;
  const push = dataLayer.push.bind(dataLayer);
  dataLayer.push = (...entries) => {
    for (const entry of entries) {
      if (["compress_start", "compress_complete"].includes(entry?.event)) {
        fetch("https://www.google-analytics.com/g/collect", { credentials: "omit", mode: "no-cors" }).catch(() => {});
      }
    }
    return push(...entries);
  };
  window.mockAnalyticsLoaded = true;
}

async function open(t, path, { siteAds = false, region = true, cmp = "returning", siteOrigin = origin, mockAnalytics = false } = {}) {
  const context = await browser.newContext({ serviceWorkers: "block" });
  t.after(async () => {
    await Promise.all(context.pages().map((page) => page.close()));
    await context.unrouteAll({ behavior: "wait" });
    await context.close();
  });
  const counts = { script: 0, requests: 0, analytics: 0, region: 0 };
  await context.addInitScript(({ siteAds, cmp }) => {
    window.mockDocument = Math.random();
    window.mockCmpState = cmp;
    if (siteAds && !localStorage.getItem("fs_consent_v1")) {
      localStorage.setItem("fs_consent_v1", JSON.stringify({ ads: true, analytics: false, v: 1, ts: Date.now() }));
    }
  }, { siteAds, cmp });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === siteOrigin) {
      if (url.pathname === "/api/auto-ads-region") {
        counts.region += 1;
        return route.fulfill({ status: region ? 204 : 404 });
      }
      const local = new URL(server);
      local.pathname = url.pathname;
      local.search = url.search;
      return route.fulfill({ response: await route.fetch({ url: local.href, maxRedirects: 0 }) });
    }
    if (url.origin === "https://pagead2.googlesyndication.com") {
      if (url.pathname === "/pagead/js/adsbygoogle.js") {
        counts.script += 1;
        return route.fulfill({ contentType: "application/javascript", body: `(${adTagFixture.toString()})();` });
      }
      if (url.pathname === "/pagead/ads") counts.requests += 1;
    }
    if (url.hostname.endsWith("googletagmanager.com") || url.hostname.endsWith("google-analytics.com")) counts.analytics += 1;
    if (mockAnalytics && url.origin === "https://www.googletagmanager.com" && url.pathname === "/gtm.js") {
      return route.fulfill({ contentType: "application/javascript", body: `(${analyticsFixture.toString()})();` });
    }
    return route.abort();
  });
  const page = await context.newPage();
  assert.equal((await page.goto(`${siteOrigin}${path}`))?.status(), 200);
  return { page, counts };
}

test("an ads-only site opt-in loads one paused tag and resumes only for a verified return", { skip: !enabled }, async (t) => {
  const { page, counts } = await open(t, article);
  await page.getByRole("button", { name: "Manage", exact: true }).click();
  assert.deepEqual(counts, { script: 0, requests: 0, analytics: 0, region: 0 });
  await page.getByRole("switch", { name: "Advertising" }).click();
  const attempted = page.waitForRequest("https://pagead2.googlesyndication.com/pagead/ads");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await attempted;
  assert.deepEqual(await page.evaluate(() => window.mockAds.initialCommands), [{
    google_ad_client: "ca-pub-2980943706375055", enable_page_level_ads: true,
  }]);
  assert.equal(await page.evaluate(() => window.mockAds.initialPause), 1);
  assert.equal(await page.locator("#adsbygoogle-js").count(), 1);
  assert.deepEqual(counts, { script: 1, requests: 1, analytics: 0, region: 1 });

  await page.locator("footer").getByRole("button", { name: "Google privacy and cookie settings", exact: true }).click();
  assert.equal(await page.evaluate(() => window.mockAds.pauseAtRevocation), 1);
  assert.equal(await page.evaluate(() => window.adsbygoogle.pauseAdRequests), 1);
  const reloaded = page.waitForEvent("domcontentloaded");
  await page.getByRole("button", { name: "Do not consent" }).click();
  await reloaded;
  await page.waitForFunction(() => window.mockAds?.initialPause === 1);
  assert.equal(await page.evaluate(() => window.adsbygoogle.pauseAdRequests), 1);
  assert.equal(counts.requests, 1);
  assert.equal(counts.analytics, 0);
});

test("the localized footer fallback appears only when the CMP is usable and its own control is absent", { skip: !enabled }, async (t) => {
  const { page } = await open(t, localized, { siteAds: true, cmp: "open" });
  const fallback = page.locator("footer").getByRole("button", { name: "Ustawienia prywatności i plików cookie Google", exact: true });
  await page.waitForFunction(() => window.mockAds?.initialPause === 1);
  assert.equal(await fallback.count(), 0);
  await page.evaluate(() => window.mockAds.emit("returning"));
  await fallback.waitFor();
  await page.evaluate(() => {
    const native = document.createElement("a");
    native.className = "fc-privacy-link";
    native.href = "#google-privacy-settings";
    native.textContent = "Ustawienia prywatności i plików cookie";
    document.body.append(native);
  });
  const native = page.locator(".fc-privacy-link");
  await fallback.waitFor({ state: "detached" });
  await native.evaluate((link) => { link.hidden = true; });
  await fallback.waitFor();
  await native.evaluate((link) => { link.hidden = false; });
  await fallback.waitFor({ state: "detached" });
  await native.evaluate((link) => link.remove());
  await fallback.waitFor();
  assert.equal(await fallback.count(), 1);
});

test("automatic events and unknown Analytics signals leave the tag paused", { skip: !enabled }, async (t) => {
  for (const cmp of ["automatic", "unknown"]) {
    const { page, counts } = await open(t, localized, { siteAds: true, cmp });
    await page.waitForFunction(() => window.mockAds?.initialPause === 1);
    assert.equal(await page.evaluate(() => window.adsbygoogle.pauseAdRequests), 1);
    if (cmp === "automatic") await page.evaluate(() => window.mockAds.emit("returning"));
    assert.equal(await page.evaluate(() => window.adsbygoogle.pauseAdRequests), 1);
    assert.equal(counts.requests, 0);
    assert.equal(counts.analytics, 0);
  }
});

test("the documented mapped grant can serve ads only with the site's Analytics veto enforced", { skip: !enabled }, async (t) => {
  const { page, counts } = await open(t, article, { siteAds: true, cmp: "mapped" });
  await page.waitForFunction(() => window.adsbygoogle?.pauseAdRequests === 0);
  assert.equal(await page.evaluate(() => window.googlefc.getGoogleConsentModeValues().analyticsStoragePurposeConsentStatus), 1);
  assert.equal(await page.evaluate(() => window.__fsAnalyticsVeto), true);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("fs_consent_v1")).analytics), false);
  assert.equal(counts.analytics, 0);
  assert.equal(counts.requests, 1);
});

test("an analytics-only choice stays ad-free and withdrawing site ads consent clears the tag", { skip: !enabled }, async (t) => {
  const { page, counts } = await open(t, article, { siteAds: true });
  await page.waitForFunction(() => window.adsbygoogle?.pauseAdRequests === 0);
  await page.getByRole("button", { name: "Consent settings", exact: true }).click();
  await page.getByRole("switch", { name: "Advertising" }).click();
  await page.getByRole("switch", { name: "Analytics" }).click();
  const reloaded = page.waitForEvent("domcontentloaded");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await reloaded;
  assert.equal(await page.locator("#adsbygoogle-js").count(), 0);
  assert.equal(counts.script, 1);
  assert.equal(counts.requests, 1);
  assert.deepEqual(await page.evaluate(() => {
    const stored = JSON.parse(localStorage.getItem("fs_consent_v1"));
    return { ads: stored.ads, analytics: stored.analytics };
  }), { ads: false, analytics: true });
});

test("a local analytics grant conflicting with the Google CMP pauses ads and leaves GTM off", { skip: !enabled }, async (t) => {
  const { page, counts } = await open(t, article, { siteAds: true });
  await page.waitForFunction(() => window.adsbygoogle?.pauseAdRequests === 0);
  await page.getByRole("button", { name: "Consent settings", exact: true }).click();
  await page.getByRole("switch", { name: "Analytics" }).click();
  const reloaded = page.waitForEvent("domcontentloaded");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await reloaded;
  await page.waitForFunction(() => window.mockAds?.initialPause === 1);
  assert.equal(await page.evaluate(() => window.adsbygoogle.pauseAdRequests), 1);
  assert.equal(counts.requests, 1);
  assert.equal(counts.analytics, 0);
});

test("Analytics opt-out retires the document, clears site Analytics cookies and gates tool events", { skip: !enabled }, async (t) => {
  const { page, counts } = await open(t, "/pdf-compressor", { mockAnalytics: true });
  assert.equal(counts.analytics, 0);
  await page.getByRole("button", { name: "Manage", exact: true }).click();
  await page.getByRole("switch", { name: "Analytics" }).click();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await page.waitForFunction(() => window.mockAnalyticsLoaded);
  assert.match(await page.evaluate(() => document.cookie), /(?:^|; )_ga=/);
  assert.match(await page.evaluate(() => document.cookie), /(?:^|; )_ga_TEST=/);
  assert.equal(counts.analytics, 1);
  const doc = await PDFDocument.create();
  doc.addPage().drawText("Synthetic Analytics gate fixture");
  const pdf = Buffer.from(await doc.save());
  const upload = (name) => page.locator('input[type="file"]').setInputFiles({ name, mimeType: "application/pdf", buffer: pdf });
  const positive = page.waitForRequest("https://www.google-analytics.com/g/collect");
  await upload("allowed.pdf");
  await positive;
  await page.getByRole("button", { name: /^Download allowed/ }).waitFor();
  assert.deepEqual(await page.evaluate(() => window.dataLayer.filter((entry) => entry.event === "compress_complete").length), 1);

  const originalDocument = await page.evaluate(() => window.mockDocument);
  const previousAttempts = counts.analytics;
  await page.getByRole("button", { name: "Consent settings", exact: true }).click();
  await page.getByRole("switch", { name: "Analytics" }).click();
  const reloaded = page.waitForEvent("domcontentloaded");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await reloaded;
  assert.notEqual(await page.evaluate(() => window.mockDocument), originalDocument);
  assert.doesNotMatch(await page.evaluate(() => document.cookie), /(?:^|; )_ga(?:_TEST)?=/);
  assert.equal(await page.locator("#fs-consent-gated-gtm").count(), 0);
  assert.equal(await page.evaluate(() => [...window.dataLayer].some((entry) =>
    entry[0] === "consent" && entry[1] === "update" && entry[2]?.analytics_storage === "denied")), true);

  await upload("denied.pdf");
  await page.getByRole("button", { name: /^Download denied/ }).waitFor();
  assert.equal(await page.evaluate(() => window.dataLayer.some((entry) => /^compress_/.test(entry.event || ""))), false);
  assert.equal(counts.analytics, previousAttempts);
});

test("an unverified region stays off and a live article tag cannot survive navigation to a file tool", { skip: !enabled }, async (t) => {
  const denied = await open(t, article, { siteAds: true, region: false });
  await denied.page.waitForLoadState("networkidle");
  assert.deepEqual(denied.counts, { script: 0, requests: 0, analytics: 0, region: 1 });

  const { page, counts } = await open(t, article, { siteAds: true });
  await page.waitForFunction(() => window.adsbygoogle?.pauseAdRequests === 0);
  const documentId = await page.evaluate(() => window.mockDocument);
  await page.getByRole("main").getByRole("link", { name: "PDF compressor", exact: true }).first().click();
  await page.waitForURL(`${origin}/pdf-compressor`, { waitUntil: "domcontentloaded" });
  assert.notEqual(await page.evaluate(() => window.mockDocument), documentId);
  assert.equal(await page.evaluate(() => typeof window.adsbygoogle), "undefined");
  assert.equal(await page.locator("#adsbygoogle-js").count(), 0);
  assert.equal(await page.locator("#fs-google-privacy-settings").count(), 0);
  assert.equal(counts.requests, 1);
});

test("excluded pages and unrelated origins never initialize the tag with the rollout enabled", { skip: !enabled }, async (t) => {
  for (const [siteOrigin, path] of [
    [origin, "/pdf-compressor"],
    [origin, "/privacy-policy"],
    [origin, `${article}?fc=alwaysshow`],
    ["https://fileshrinking-preview.vercel.app", article],
    ["http://localhost:3210", article],
    ["https://example.test", localized],
  ]) {
    const { page, counts } = await open(t, path, { siteAds: true, siteOrigin });
    await page.waitForLoadState("networkidle");
    assert.equal(await page.evaluate(() => typeof window.adsbygoogle), "undefined");
    assert.equal(counts.region, 0);
    assert.equal(counts.script, 0);
    assert.equal(counts.requests, 0);
    await page.close();
  }
});
