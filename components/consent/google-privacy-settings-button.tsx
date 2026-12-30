"use client";

import { useEffect, useState } from "react";
import { useT } from "@/components/i18n/locale-provider";
import { ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { canLoadAdSense } from "@/lib/adsense-policy";

type GoogleCallback = { CONSENT_API_READY: () => void } | (() => void);
type TcfData = {
  listenerId?: number;
  gdprApplies?: boolean;
  cmpStatus?: string;
  eventStatus?: string;
};

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: GoogleCallback[] | { push: (entry: GoogleCallback) => number };
      showRevocationMessage?: () => void;
    };
    __tcfapi?: {
      (
        command: "addEventListener",
        version: 0,
        callback: (data: TcfData | null, success: boolean) => void,
      ): void;
      (
        command: "removeEventListener",
        version: 2,
        callback: (success: boolean) => void,
        listenerId: number,
      ): void;
    };
  }
}

function getRevocationApi() {
  // AdSense supplies its own footer link when its tag serves the message.
  if (document.querySelector(
    'script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
  )) {
    return undefined;
  }
  const { callbackQueue, showRevocationMessage } = window.googlefc ?? {};
  if (typeof callbackQueue?.push === "function" && typeof showRevocationMessage === "function") {
    return { callbackQueue, showRevocationMessage };
  }
}

export function GooglePrivacySettingsButton({ onOpen }: { onOpen: () => void }) {
  const t = useT();
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (ADSENSE_LOADER_ENABLED || !canLoadAdSense()) return;

    let active = true;
    let hasApplicableDecision = false;
    let listenerId: number | undefined;
    let tcfApi: Window["__tcfapi"];

    const updateAvailability = () => setAvailable(hasApplicableDecision && Boolean(getRevocationApi()));
    const observer = new MutationObserver(updateAvailability);

    function removeListener() {
      if (listenerId !== undefined) tcfApi?.("removeEventListener", 2, () => {}, listenerId);
    }

    const onApiReady = {
      CONSENT_API_READY() {
        if (!active || tcfApi || typeof window.__tcfapi !== "function") return;
        tcfApi = window.__tcfapi;
        observer.observe(document.head, { childList: true });
        observer.observe(document.body, { childList: true });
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

    // This is the documented in-memory queue for an independently loaded CMP.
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
  }, []);

  if (!available) return null;

  function openSettings() {
    const api = getRevocationApi();
    if (!api) {
      setAvailable(false);
      return;
    }
    api.callbackQueue.push(api.showRevocationMessage);
    onOpen();
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={openSettings}
      className="mt-2 min-h-11 rounded-sm text-left text-sm font-medium text-brand underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {t("consent.googlePrivacySettings")}
    </button>
  );
}
