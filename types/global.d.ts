/* Global ambient types for analytics / consent / ads runtime APIs. */
import type { GoogleConsentModeValues, TcfData } from "../lib/auto-ads-eligibility";

export {};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    /** Set by the inline consent script when stored consent already grants ads. */
    __fsAdsConsent?: boolean;
    /** Set by the consent-gated loader while the site refuses Analytics and GTM is absent. */
    __fsAnalyticsVeto?: boolean;
    /** AdSense queue. */
    adsbygoogle?: unknown[] & { pauseAdRequests?: 0 | 1 };
    googlefc?: {
      callbackQueue?: GoogleCallback[] | { push: (entry: GoogleCallback) => number };
      getGoogleConsentModeValues?: () => GoogleConsentModeValues;
      showRevocationMessage?: () => void;
    };
    __tcfapi?: {
      (command: "addEventListener", version: 0, callback: (data: TcfData | null, success: boolean) => void): void;
      (command: "removeEventListener", version: 2, callback: (success: boolean) => void, listenerId: number): void;
    };
  }
}

type GoogleCallback = { CONSENT_API_READY: () => void } | { CONSENT_MODE_DATA_READY: () => void } | (() => void);
