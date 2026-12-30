/**
 * Consent state model + client helpers for Google Consent Mode v2.
 *
 * We expose two user-facing categories — `analytics` and `ads` — and map them
 * onto Google's granular consent signals. Defaults are DENIED (set
 * synchronously in the <head> by ConsentModeScript, ahead of GTM). This module
 * runs on the client only; guard all access with `typeof window`.
 *
 * This first-party choice supplies Consent Mode signals. See OWNER-SETUP.md
 * for the certified CMP and placement requirements before enabling Auto ads.
 */

export const CONSENT_STORAGE_KEY = "fs_consent_v1";
export const CONSENT_UPDATED_EVENT = "fileshrinking:consent-updated";
export const OPEN_CONSENT_EVENT = "fileshrinking:open-consent";
export const CONSENT_GATED_GTM_ID = "fs-consent-gated-gtm";

export interface ConsentChoice {
  /** analytics_storage */
  analytics: boolean;
  /** ad_storage + ad_user_data + ad_personalization */
  ads: boolean;
  /** epoch ms the choice was recorded */
  ts: number;
  /** schema/version of the consent record */
  v: 1;
}

export type ConsentSignal = "granted" | "denied";

/** Read the persisted choice, or null if the user has not chosen yet. */
export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.ads !== "boolean")
      return null;
    return {
      analytics: parsed.analytics,
      ads: parsed.ads,
      ts: typeof parsed.ts === "number" ? parsed.ts : 0,
      v: 1,
    };
  } catch {
    return null;
  }
}

/** True once the user has made any explicit choice. */
export function hasConsentDecision(): boolean {
  return readConsent() !== null;
}

function toSignal(granted: boolean): ConsentSignal {
  return granted ? "granted" : "denied";
}

/**
 * Persist a choice, update Consent Mode signals via gtag, and broadcast so
 * consent-gated components (AdSense loader, AdUnit) react immediately.
 */
export function applyConsent(choice: { analytics: boolean; ads: boolean }): void {
  if (typeof window === "undefined") return;

  const record: ConsentChoice = {
    analytics: choice.analytics,
    ads: choice.ads,
    ts: Date.now(),
    v: 1,
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    if (!choice.analytics) {
      try { window.localStorage.removeItem(CONSENT_STORAGE_KEY); } catch { /* The browser may block storage. */ }
    }
  }

  const updated = new CustomEvent<ConsentChoice>(CONSENT_UPDATED_EVENT, { detail: record });
  if (!choice.analytics && document.getElementById(CONSENT_GATED_GTM_ID)) {
    // The consent-gated loader retires this document. The next document applies
    // the saved denial before any Google tags can load.
    window.dispatchEvent(updated);
    return;
  }

  const gtag = window.gtag;
  if (typeof gtag === "function") {
    gtag("consent", "update", {
      ad_storage: toSignal(choice.ads),
      ad_user_data: toSignal(choice.ads),
      ad_personalization: toSignal(choice.ads),
      analytics_storage: toSignal(choice.analytics),
    });
    // When ads are granted we no longer need to redact ad click identifiers.
    gtag("set", "ads_data_redaction", !choice.ads);
  }

  window.dispatchEvent(updated);
}

/** Convenience presets used by the banner buttons. */
export const ACCEPT_ALL = { analytics: true, ads: true } as const;
export const REJECT_ALL = { analytics: false, ads: false } as const;
