import assert from "node:assert/strict";
import { constants } from "node:fs";
import { access, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { request as httpsRequest } from "node:https";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

if (process.platform !== "darwin" || process.argv.slice(2).join(" ") !== "--run") {
  console.error("Run this live diagnostic on macOS with node scripts/diagnose-paused-cmp.mjs --run.");
  process.exit(2);
}

const origin = "https://fileshrinking.com";
const articlePath = "/blog/compress-pdf-for-ircc";
const publisher = "ca-pub-2980943706375055";
const loader = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`;
const adOrigin = "https://pagead2.googlesyndication.com";
const cmpOrigin = "https://fundingchoicesmessages.google.com";
const cmpPath = `/i/${publisher}`;
const cmpMessagePath = /^\/f\/[A-Za-z0-9_-]{80,1024}(?:=|%3[Dd]){0,2}$/;
const browserPath = resolve(process.env.FILESHRINKING_CMP_CHROMIUM || chromium.executablePath());
await access(browserPath, constants.X_OK);
await access("/usr/bin/sandbox-exec", constants.X_OK);
const tmp = await mkdtemp(join(tmpdir(), "fileshrinking-cmp-"));
const launcher = join(tmp, "no-network-chromium");
await writeFile(launcher, `#!/bin/sh\nexec /usr/bin/sandbox-exec -p '(version 1)(allow default)(deny network*)' "$FILESHRINKING_CMP_CHROMIUM" "$@"\n`, { mode: 0o700 });

let browser;

function upstream(url, headers) {
  // Forward a single reviewed GET over direct HTTPS. Redirects and cookies
  // are excluded from the response passed to Chromium.
  return new Promise((resolveResponse, reject) => {
    const req = httpsRequest(url, { method: "GET", headers, agent: false }, (res) => {
      const { statusCode, headers: responseHeaders } = res;
      if (statusCode !== 200 && statusCode !== 204) {
        res.resume();
        resolveResponse({ status: statusCode, headers: {}, body: Buffer.alloc(0) });
        return;
      }
      const chunks = [];
      let size = 0;
      res.on("data", (chunk) => {
        size += chunk.length;
        if (size > 4 * 1024 * 1024) req.destroy(new Error("Allowed resource exceeded size limit"));
        else chunks.push(chunk);
      });
      res.on("error", reject);
      res.on("end", () => {
        const headers = {};
        for (const name of ["content-type", "content-security-policy", "referrer-policy", "permissions-policy", "access-control-allow-origin", "cross-origin-resource-policy", "x-content-type-options", "x-frame-options"]) {
          if (typeof responseHeaders[name] === "string") headers[name] = responseHeaders[name];
        }
        resolveResponse({ status: statusCode, headers, body: Buffer.concat(chunks) });
      });
    });
    req.setTimeout(8000, () => req.destroy(new Error("Allowed resource timed out")));
    req.on("error", reject);
    req.end();
  });
}

async function assertNetworkSandbox() {
  let browserConnections = 0;
  const canary = createServer((_req, res) => {
    browserConnections += 1;
    res.end("loopback canary");
  });
  await new Promise((done) => canary.listen(0, "127.0.0.1", done));
  const url = `http://127.0.0.1:${canary.address().port}/`;
  const context = await browser.newContext({ serviceWorkers: "block" });
  try {
    await context.route("**/*", (route) => route.request().url() === url ? route.continue() : route.abort());
    const page = await context.newPage();
    assert.equal(await (await fetch(url)).text(), "loopback canary");
    browserConnections = 0;
    await assert.rejects(page.goto(url, { timeout: 5000 }), /ERR_NETWORK_ACCESS_DENIED|ERR_CONNECTION_FAILED|ERR_ACCESS_DENIED/);
    assert.equal(browserConnections, 0);
  } finally {
    await context.close();
    await new Promise((done) => canary.close(done));
  }
}

function allow(url, request, documentUrl, cmpBootstrapped, messageRequests) {
  if (request.method() !== "GET" || url.username || url.password || url.hash) return undefined;
  const type = request.resourceType();
  if (url.href === documentUrl && type === "document" && request.isNavigationRequest() && request.frame().parentFrame() === null) return "article";
  if (url.origin === origin && /^\/_next\/static\/[\w./-]+\.(?:js|css|woff2?)$/.test(url.pathname) &&
      [...url.searchParams.keys()].every((key) => key === "dpl") && ["script", "stylesheet", "font"].includes(type)) return "article static";
  if (url.href === loader && type === "script") return "paused AdSense loader";
  if (url.origin === adOrigin && type === "script" && !url.search &&
      /^\/pagead\/managed\/js\/adsense\/m\d+\/show_ads_impl(?:_[\w-]+)?\.js$/.test(url.pathname)) return "static AdSense module";
  if (url.origin === cmpOrigin && type === "script" && url.pathname === cmpPath) {
    // The AdSense module supplies this publisher bootstrap, strips the
    // article query from href, and forwards the documented debugging fields.
    const top = new URL(documentUrl);
    const expected = top.searchParams;
    expected.set("href", `${top.origin}${top.pathname}`);
    expected.set("ers", "2");
    if (url.searchParams.size === expected.size && [...expected.entries()].every(([key, value]) =>
      url.searchParams.getAll(key).length === 1 && url.searchParams.get(key) === value)) return "CMP bootstrap";
  }
  if (cmpBootstrapped && messageRequests < 2 &&
      url.origin === cmpOrigin && type === "script" && cmpMessagePath.test(url.pathname) &&
      url.searchParams.size === 1 && /^[A-Za-z0-9_.=-]{80,1024}$/.test(url.searchParams.get("fccs") ?? "")) return "CMP message";
  return undefined;
}

function blockedCategory(url) {
  if (["/pagead/ads", "/gampad/ads", "/pagead/adview", "/pagead/1p-user-list"].some((path) => url.pathname.startsWith(path))) return "ad delivery or measurement endpoint";
  if (url.origin === cmpOrigin) {
    if (url.pathname.startsWith("/el/")) return "CMP telemetry";
    if (url.pathname.startsWith("/f/")) return "unapproved CMP message resource";
    return "other CMP request";
  }
  if (/googlesyndication\.com$|doubleclick\.net$|googleadservices\.com$/.test(url.hostname)) return "other ad host request";
  if (url.origin === origin) return "other first-party request";
  if (/googletagmanager\.com$|google-analytics\.com$/.test(url.hostname)) return "analytics or GTM";
  return "other blocked request";
}

async function findControl(page, names, timeout) {
  const end = Date.now() + timeout;
  do {
    for (const frame of page.frames()) {
      for (const [name, pattern] of Object.entries(names)) {
        const control = frame.getByRole("button", { name: pattern })
          .or(frame.getByRole("link", { name: pattern })).filter({ visible: true }).first();
        if (await control.isVisible() && await control.isEnabled()) return { name, control };
      }
    }
    await delay(150);
  } while (Date.now() < end);
}

async function findPreferences(page, rejectName) {
  const end = Date.now() + 4000;
  do {
    const option = await findControl(page, {
      reject: rejectName,
      choices: /^(confirm|save)(?: my| your)? (?:choices|preferences|settings|selections?)$/i,
    }, 0);
    if (option) return option;
    for (const frame of page.frames()) {
      const dialog = frame.locator('[class*="fc-preference"]')
        .getByRole("button").filter({ visible: true }).first();
      const heading = frame.getByRole("heading", { name: /^manage your (?:data|privacy|preferences)$/i });
      if (await dialog.isVisible() || await heading.first().isVisible()) return { name: "choices" };
    }
  } while (Date.now() < end);
}

async function run(mode, search) {
  const target = `${origin}${articlePath}${search}`;
  const context = await browser.newContext({ locale: "en-US", serviceWorkers: "block", acceptDownloads: false });
  const fetched = {};
  const blocked = {};
  const csp = new Set();
  let choiceStarted = false;
  let messageRequests = 0;
  const record = (obj, key) => { obj[key] = (obj[key] ?? 0) + 1; };
  try {
    await context.routeWebSocket("**/*", (socket) => socket.close());
    await context.route("**/*", async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      const kind = choiceStarted ? undefined : allow(url, req, target, Boolean(fetched["CMP bootstrap 200"]), messageRequests);
      if (!kind) {
        record(blocked, blockedCategory(url));
        return route.abort();
      }
      if (kind === "CMP message") messageRequests += 1;

      const browserHeaders = await req.allHeaders();
      const headers = {};
      for (const name of ["accept", "accept-language", "user-agent"]) {
        if (browserHeaders[name]) headers[name] = browserHeaders[name];
      }
      if ([`${origin}/`, target].includes(browserHeaders.referer)) headers.referer = browserHeaders.referer;
      if (browserHeaders.origin === origin) headers.origin = browserHeaders.origin;
      let response;
      try {
        response = await upstream(url, headers);
      } catch {
        record(fetched, `${kind} failed`);
        return route.abort();
      }
      record(fetched, `${kind} ${response.status}`);
      if (response.status !== 200 && response.status !== 204) return route.abort();
      if (req.resourceType() === "script" && response.status === 200 &&
          !/(java|ecma)script/i.test(response.headers["content-type"] || "")) return route.abort();
      return route.fulfill(response).catch(() => {
        record(blocked, "response discarded during navigation");
      });
    });

    const page = await context.newPage();
    page.on("console", (message) => {
      if (!message.text().includes("Content Security Policy")) return;
      if (message.text().includes("fundingchoicesmessages.google.com")) csp.add("CMP resource");
      if (message.text().includes("googlesyndication.com")) csp.add("AdSense resource");
    });
    assert.equal((await page.goto(target, { waitUntil: "domcontentloaded" }))?.status(), 200);
    assert.equal(page.url(), target);
    const injected = await page.evaluate(({ url, client }) => {
      if (window !== window.top || document.querySelector('script[src*="adsbygoogle.js"]')) return false;
      window.__cmpDiagnostic = { consentApiReady: false, events: [] };
      window.googlefc ??= {};
      window.googlefc.callbackQueue ??= [];
      window.googlefc.callbackQueue.push({ CONSENT_API_READY: () => {
        window.__cmpDiagnostic.consentApiReady = true;
        if (typeof window.__tcfapi !== "function") return;
        window.__tcfapi("addEventListener", 0, (data, success) => {
          const event = {
            success: success === true,
            cmpStatus: ["stub", "loading", "loaded", "error"].includes(data?.cmpStatus) ? data.cmpStatus : undefined,
            eventStatus: ["tcloaded", "cmpuishown", "useractioncomplete"].includes(data?.eventStatus) ? data.eventStatus : undefined,
            gdprApplies: typeof data?.gdprApplies === "boolean" ? data.gdprApplies : undefined,
          };
          const events = window.__cmpDiagnostic.events;
          if (JSON.stringify(event) !== JSON.stringify(events.at(-1))) events.push(event);
        });
      } });
      window.adsbygoogle ??= [];
      window.adsbygoogle.pauseAdRequests = 1;
      window.__cmpDiagnostic.pauseSetBeforeLoad = window.adsbygoogle.pauseAdRequests === 1;
      window.adsbygoogle.push({ google_ad_client: client, enable_page_level_ads: true });
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = url;
      document.head.append(script);
      return true;
    }, { url: loader, client: publisher });
    assert.equal(injected, true);

    const signal = () => page.evaluate(() => ({
      ...window.__cmpDiagnostic,
      tcfApiPresent: typeof window.__tcfapi === "function",
      revocationMethodPresent: typeof window.googlefc?.showRevocationMessage === "function",
      pauseReadableAfterLoad: window.adsbygoogle?.pauseAdRequests === 1,
      adPlaceholders: document.querySelectorAll("ins.adsbygoogle").length,
    }));
    await page.waitForFunction(() => window.__cmpDiagnostic?.events.some((event) => event.eventStatus === "cmpuishown"), undefined, { polling: 150, timeout: 12000 }).catch(() => {});
    const before = await signal();
    const rejectName = /^(do not consent|do not allow)$/i;
    const entry = await findControl(page, { reject: rejectName, manage: /^manage options$/i }, 5000);
    let preferences = "unavailable";
    let reject = entry?.name === "reject" ? entry.control : undefined;
    if (entry?.name === "manage") {
      await entry.control.click({ timeout: 5000 });
      const option = await findPreferences(page, rejectName);
      preferences = option?.name ?? "unconfirmed";
      if (option?.name === "reject") reject = option.control;
    }
    if (reject) {
      choiceStarted = true;
      await reject.click({ timeout: 5000 });
      await page.waitForFunction(() => window.__cmpDiagnostic?.events.at(-1)?.eventStatus === "useractioncomplete", undefined, { timeout: 3000 }).catch(() => {});
    }
    const privacy = await findControl(page, { privacy: /^privacy and cookie settings$/i }, 0);
    console.log(JSON.stringify({ mode, fetched, blocked, csp: [...csp], before, entry: entry?.name ?? "unavailable", preferences, rejected: Boolean(reject), privacyLinkVisible: Boolean(privacy), after: await signal() }, null, 2));
  } finally {
    await Promise.all(context.pages().map((page) => page.close()));
    await context.unrouteAll({ behavior: "ignoreErrors" });
    await context.close();
  }
}

try {
  browser = await chromium.launch({
    executablePath: launcher,
    args: ["--no-proxy-server", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
    env: { ...process.env, FILESHRINKING_CMP_CHROMIUM: browserPath },
  });
  await assertNetworkSandbox();
  console.log("Chromium direct socket canary denied by OS sandbox");
  await run("ordinary (local egress, region unforced)", "");
  await run("forced Google GDPR debug", "?fc=alwaysshow&fctype=gdpr");
} finally {
  await browser?.close();
  await rm(tmp, { recursive: true, force: true });
}
