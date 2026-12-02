"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  ADSENSE_CLIENT,
  AD_SLOTS,
  AD_FORMATS,
  isAdSlotEnabled,
  type AdSlotName,
} from "@/lib/ads-config";
import {
  CONSENT_UPDATED_EVENT,
  readConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { canLoadProductionTags } from "@/lib/production-tag-policy";

let sessionAdsConsent = false;

function getAdsConsent() {
  return canLoadProductionTags() && (readConsent()?.ads ?? sessionAdsConsent);
}

function subscribeToAdsConsent(notify: () => void) {
  if (!canLoadProductionTags()) return () => {};

  function onConsent(event: Event) {
    sessionAdsConsent = Boolean((event as CustomEvent<ConsentChoice>).detail?.ads);
    notify();
  }
  window.addEventListener(CONSENT_UPDATED_EVENT, onConsent);
  return () => window.removeEventListener(CONSENT_UPDATED_EVENT, onConsent);
}

/**
 * Policy-compliant, CLS-safe ad slot.
 *
 * - Reserves the placement height for enabled, configured ad slots.
 * - Renders the ad only after consent is granted.
 * - Never throws if AdSense is blocked or unavailable.
 *
 * Never place this inside or directly adjacent to interactive tool controls,
 * dropzones, or download buttons (AdSense accidental-click policy). Use it
 * between content sections, in the sidebar, or in the footer region only.
 */
export function AdUnit({
  name,
  className,
  responsive = true,
}: {
  name: AdSlotName;
  className?: string;
  responsive?: boolean;
}) {
  const fmt = AD_FORMATS[name];
  const slot = AD_SLOTS[name];
  const realAds = isAdSlotEnabled(name);

  const adsConsent = React.useSyncExternalStore(
    subscribeToAdsConsent,
    getAdsConsent,
    () => false,
  );
  const insRef = React.useRef<HTMLModElement | null>(null);
  const pushed = React.useRef<HTMLModElement | null>(null);

  React.useEffect(() => {
    const ad = insRef.current;
    if (!ad || pushed.current === ad) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = ad;
    } catch {
      /* AdSense is blocked or still loading. */
    }
  }, [realAds, adsConsent]);

  if (!realAds) return null;

  const reserve: React.CSSProperties = { minHeight: fmt.minHeight };

  // Live ads, but consent not yet granted: reserve space, render nothing.
  if (!adsConsent) {
    return (
      <div
        className={cn("mx-auto w-full max-w-3xl", className)}
        style={reserve}
        aria-hidden="true"
      />
    );
  }

  // Live ads + consent granted.
  return (
    <div
      className={cn("mx-auto w-full max-w-3xl", className)}
      role="complementary"
      aria-label={fmt.label}
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", ...reserve }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={responsive ? "auto" : undefined}
        data-full-width-responsive={responsive ? "true" : undefined}
      />
    </div>
  );
}
