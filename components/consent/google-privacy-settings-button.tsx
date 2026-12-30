"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useT } from "@/components/i18n/locale-provider";
import { ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { canLoadAdSense } from "@/lib/adsense-policy";
import { AUTO_ADS_CMP_REOPENING, isAutoAdsArticle } from "@/lib/auto-ads-eligibility";

const ADSENSE_TAG = 'script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]';
const NATIVE_REVOCATION = [
  ".fc-privacy-footer a", ".fc-privacy-footer button", ".fc-privacy-link",
  "#fcConsentRevocation", 'a[href*="googlefc"][href*="showRevocationMessage"]',
].join(", ");

function getRevocationApi(inFooter: boolean) {
  if (inFooter) {
    if (!document.getElementById("adsbygoogle-js")?.matches(ADSENSE_TAG)) return;
    const nativeControlVisible = Array.from(document.querySelectorAll(NATIVE_REVOCATION)).some(
      (control) => control.getClientRects().length > 0 && getComputedStyle(control).visibility === "visible",
    );
    if (nativeControlVisible) return;
  } else if (document.querySelector(ADSENSE_TAG)) {
    return;
  }
  const cmp = window.googlefc;
  const queue = cmp?.callbackQueue;
  if (typeof queue?.push === "function" && typeof cmp?.showRevocationMessage === "function") {
    // Google's ready-state revocation example opens the dialog directly from
    // the click. The callback queue below still establishes CMP readiness.
    if (inFooter) return () => cmp.showRevocationMessage?.();
    return () => queue.push(() => cmp.showRevocationMessage?.());
  }
}

export function GooglePrivacySettingsButton({ onOpen, inFooter = false }: { onOpen?: () => void; inFooter?: boolean }) {
  const pathname = usePathname();
  const t = useT();
  const [availableOnPath, setAvailableOnPath] = useState<string | null>(null);

  useEffect(() => {
    if (inFooter !== ADSENSE_LOADER_ENABLED || !canLoadAdSense() || window !== window.top) return;
    const currentUrl = new URL(window.location.href);
    if (inFooter && (currentUrl.pathname !== pathname || !isAutoAdsArticle(currentUrl))) return;

    let active = true;
    let hasApplicableDecision = false;
    let listenerId: number | undefined;
    let tcfApi: Window["__tcfapi"];

    const updateAvailability = () => setAvailableOnPath(hasApplicableDecision && getRevocationApi(inFooter) ? pathname : null);
    const observer = new MutationObserver(updateAvailability);

    function removeListener() {
      if (listenerId !== undefined) tcfApi?.("removeEventListener", 2, () => {}, listenerId);
    }

    const onApiReady = {
      CONSENT_API_READY() {
        if (!active || tcfApi || typeof window.__tcfapi !== "function") return;
        tcfApi = window.__tcfapi;
        observer.observe(document.head, { childList: true });
        observer.observe(document.body, inFooter ? {
          childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class", "style", "href"],
        } : { childList: true });
        tcfApi("addEventListener", 0, (data, success) => {
          listenerId = data?.listenerId ?? listenerId;
          if (!active) {
            removeListener();
            return;
          }
          // A completed decision can be either consent or denial.
          hasApplicableDecision = success && data?.cmpStatus === "loaded" &&
            data.gdprApplies === true &&
            (data.eventStatus === "tcloaded" || data.eventStatus === "useractioncomplete");
          updateAvailability();
        });
      },
    };

    // Both the article's tag and an independently loaded CMP use this queue.
    const googlefc = (window.googlefc ??= {});
    const queue = (googlefc.callbackQueue ??= []);
    if (typeof queue.push !== "function") return;
    queue.push(onApiReady);

    return () => {
      active = false;
      observer.disconnect();
      if (Array.isArray(queue)) {
        const index = queue.indexOf(onApiReady);
        if (index >= 0) queue.splice(index, 1);
      }
      removeListener();
    };
  }, [inFooter, pathname]);

  if (availableOnPath !== pathname) return null;

  function openSettings() {
    if (inFooter && !isAutoAdsArticle(new URL(window.location.href))) return;
    const reopen = getRevocationApi(inFooter);
    if (!reopen) {
      setAvailableOnPath(null);
      return;
    }
    if (inFooter) window.dispatchEvent(new Event(AUTO_ADS_CMP_REOPENING));
    reopen();
    onOpen?.();
  }

  return (
    <button
      id={inFooter ? "fs-google-privacy-settings" : undefined}
      type="button"
      aria-haspopup="dialog"
      onClick={openSettings}
      className="mt-2 min-h-11 rounded-sm text-left text-sm font-medium text-brand underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {t("consent.googlePrivacySettings")}
    </button>
  );
}
