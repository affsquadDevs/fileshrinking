"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT, ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { canLoadAdSense } from "@/lib/adsense-policy";
import {
  agreesWithAutoAdsConsentMode,
  AUTO_ADS_CMP_ANALYTICS_GRANTED,
  AUTO_ADS_CMP_REOPENING,
  AUTO_ADS_REGION_ENDPOINT,
  hasReturningAutoAdsConsent,
  isAutoAdsArticle,
} from "@/lib/auto-ads-eligibility";
import { CONSENT_STORAGE_KEY, CONSENT_UPDATED_EVENT, readConsent } from "@/lib/consent";

const SCRIPT_ID = "adsbygoogle-js";
const ADSENSE_SCRIPT = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

type DocumentNavigation = Event & {
  destination: { url: string; sameDocument: boolean };
};

function pageKey(url: URL) {
  return `${url.origin}${url.pathname}${url.search}`;
}

function hasAnalyticsTag() {
  return Boolean(document.querySelector('script[src^="https://www.googletagmanager.com/"], script[src^="https://www.google-analytics.com/"]'));
}

function analyticsVetoActive() {
  return window.__fsAnalyticsVeto === true && !hasAnalyticsTag();
}

export function AdSenseLoader() {
  const pathname = usePathname();

  useEffect(() => {
    if (!ADSENSE_LOADER_ENABLED || !canLoadAdSense() || window !== window.top) return;
    const article = new URL(window.location.href);
    if (article.pathname !== pathname || !isAutoAdsArticle(article) || !document.querySelector("main article")) return;

    // Older browsers stay off. Catch same-document navigation before the next
    // page can inherit the Auto ads runtime from this document.
    const navigation = (window as Window & { navigation?: EventTarget }).navigation;
    if (!navigation) return;
    const documentUrl = URL.parse(performance.getEntriesByType("navigation")[0]?.name ?? "");
    if (!documentUrl) return;
    const documentKey = pageKey(documentUrl);

    const controller = new AbortController();
    let active = true;
    let checking = false;
    let initialized = false;
    let tagLoaded = false;
    let resumed = false;
    let leaving = false;
    let reopeningCmp = false;
    let sawNewDecision = false;
    let tcfGrant = false;
    let consentModeReady = false;
    let unsubscribe: (() => void) | undefined;

    const currentPage = () => pageKey(new URL(window.location.href)) === pageKey(article);

    function pause() {
      if (initialized && window.adsbygoogle) window.adsbygoogle.pauseAdRequests = 1;
    }

    function resetDocument() {
      if (leaving) return;
      leaving = true;
      pause();
      window.location.reload();
    }

    function navigate(event: Event) {
      if (!initialized) return;
      const { destination } = event as DocumentNavigation;
      if (pageKey(new URL(destination.url)) === pageKey(article) && destination.sameDocument) return;
      pause();
      leaving = true;
      if (!destination.sameDocument) return;
      if (event.cancelable) {
        event.preventDefault();
        window.location.assign(destination.url);
      } else {
        // A non-cancelable history traversal has already begun by popstate.
        window.addEventListener("popstate", () => window.location.reload(), { once: true });
      }
    }

    function consentModeValues() {
      try {
        return window.googlefc?.getGoogleConsentModeValues?.();
      } catch {
        return undefined;
      }
    }

    function resumeIfAllowed() {
      const choice = readConsent();
      const queue = window.adsbygoogle;
      if (!active || leaving || resumed || sawNewDecision || !currentPage() || !tagLoaded ||
          !choice?.ads || !tcfGrant || !consentModeReady || !queue) return;
      if (!agreesWithAutoAdsConsentMode(consentModeValues(), choice.analytics, analyticsVetoActive())) return;

      resumed = true;
      queue.pauseAdRequests = 0;
    }

    function queueCmpChecks() {
      const cmp = (window.googlefc ??= {});
      const callbacks = (cmp.callbackQueue ??= []);
      callbacks.push({ CONSENT_API_READY() {
        const api = window.__tcfapi;
        if (!active || !api) return;
        api("addEventListener", 0, (data, success) => {
          const id = data?.listenerId;
          if (id !== undefined) unsubscribe = () => api("removeEventListener", 2, () => {}, id);
          if (!active) {
            unsubscribe?.();
            return;
          }

          const status = data?.eventStatus;
          // A fresh completion may be automatic, including for limited ads.
          // Keep this document paused and only check stored consent on return.
          if (status === "cmpuishown" || status === "useractioncomplete") sawNewDecision = true;
          tcfGrant = success && hasReturningAutoAdsConsent(data);
          if (resumed && (!tcfGrant || sawNewDecision)) {
            pause();
            if (status === "useractioncomplete" || (!reopeningCmp && status !== "cmpuishown")) resetDocument();
            return;
          }
          resumeIfAllowed();
        });
      } });
      callbacks.push({ CONSENT_MODE_DATA_READY() {
        if (!active) return;
        consentModeReady = true;
        const choice = readConsent();
        const values = consentModeValues();
        if (resumed && !agreesWithAutoAdsConsentMode(values, choice?.analytics ?? false, analyticsVetoActive())) {
          pause();
          if (!sawNewDecision) resetDocument();
          return;
        }
        if (choice?.analytics && values?.analyticsStoragePurposeConsentStatus === 1) {
          window.dispatchEvent(new Event(AUTO_ADS_CMP_ANALYTICS_GRANTED));
        }
        resumeIfAllowed();
      } });
    }

    async function initializeIfEligible() {
      if (!active || leaving || checking || initialized || !currentPage() || !readConsent()?.ads) return;

      // Entering an article from a file tool requires a fresh document before
      // any third-party code can see the page.
      if (documentKey !== pageKey(article) || (!readConsent()?.analytics && hasAnalyticsTag())) {
        resetDocument();
        return;
      }

      checking = true;
      try {
        const region = await fetch(AUTO_ADS_REGION_ENDPOINT, {
          cache: "no-store",
          credentials: "omit",
          redirect: "error",
          referrerPolicy: "same-origin",
          signal: controller.signal,
        });
        const latest = readConsent();
        if (region.status !== 204 || !active || leaving || !currentPage() || !latest?.ads ||
            (!latest.analytics && hasAnalyticsTag()) || window.adsbygoogle ||
            document.querySelector(`script[src^="${ADSENSE_SCRIPT}"]`)) return;

        initialized = true;
        const queue: NonNullable<Window["adsbygoogle"]> = [];
        queue.pauseAdRequests = 1;
        window.adsbygoogle = queue;
        queueCmpChecks();
        queue.push({ google_ad_client: ADSENSE_CLIENT, enable_page_level_ads: true });

        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.async = true;
        script.crossOrigin = "anonymous";
        script.src = `${ADSENSE_SCRIPT}?client=${ADSENSE_CLIENT}`;
        script.addEventListener("load", () => {
          tagLoaded = true;
          resumeIfAllowed();
        }, { once: true });
        document.head.appendChild(script);
      } catch {
        pause();
      } finally {
        checking = false;
      }
    }

    function onChoice() {
      const choice = readConsent();
      if (initialized && (!choice?.ads || (!choice.analytics && hasAnalyticsTag()) ||
          (resumed && !agreesWithAutoAdsConsentMode(consentModeValues(), choice.analytics, analyticsVetoActive())))) {
        resetDocument();
        return;
      }
      void initializeIfEligible();
    }

    function onStorage(event: StorageEvent) {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) onChoice();
    }

    function onCmpReopening() {
      reopeningCmp = true;
      sawNewDecision = true;
      pause();
    }

    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted && initialized) resetDocument();
    }

    navigation.addEventListener("navigate", navigate);
    window.addEventListener(CONSENT_UPDATED_EVENT, onChoice);
    window.addEventListener(AUTO_ADS_CMP_REOPENING, onCmpReopening);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", onPageShow);
    void initializeIfEligible();

    return () => {
      active = false;
      controller.abort();
      unsubscribe?.();
      pause();
      navigation.removeEventListener("navigate", navigate);
      window.removeEventListener(CONSENT_UPDATED_EVENT, onChoice);
      window.removeEventListener(AUTO_ADS_CMP_REOPENING, onCmpReopening);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [pathname]);

  return null;
}
