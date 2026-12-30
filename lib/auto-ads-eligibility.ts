export const AUTO_ADS_REGION_ENDPOINT = "/api/auto-ads-region";
export const AUTO_ADS_CMP_ANALYTICS_GRANTED = "fileshrinking:google-cmp-analytics-granted";
export const AUTO_ADS_CMP_REOPENING = "fileshrinking:google-cmp-reopening";

const VIDEO_ARTICLE = "/blog/how-to-choose-video-resolution-and-fps-for-smaller-files";
export const AUTO_ADS_ARTICLES = [
  "/blog/compress-pdf-for-ircc",
  VIDEO_ARTICLE,
  `/de${VIDEO_ARTICLE}`,
  `/es${VIDEO_ARTICLE}`,
  `/fr${VIDEO_ARTICLE}`,
  `/it${VIDEO_ARTICLE}`,
  `/pl${VIDEO_ARTICLE}`,
  `/pt${VIDEO_ARTICLE}`,
  `/uk${VIDEO_ARTICLE}`,
] as const;

const EDITORIAL_PATHS: ReadonlySet<string> = new Set(AUTO_ADS_ARTICLES);

const GOOGLE_CMP_COUNTRIES = new Set([
  "AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR",
  "GB", "GR", "HR", "HU", "IE", "IS", "IT", "LI", "LT", "LU", "LV", "MT",
  "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK",
]);

export function isAutoAdsArticle(url: URL): boolean {
  return url.search === "" && EDITORIAL_PATHS.has(url.pathname);
}

export function isAutoAdsRegion(country: string | null): boolean {
  return country !== null && GOOGLE_CMP_COUNTRIES.has(country);
}

export type TcfData = {
  listenerId?: number;
  cmpId?: number;
  gdprApplies?: boolean;
  cmpStatus?: string;
  eventStatus?: string;
  tcString?: string;
  purposeOneTreatment?: boolean;
  purpose?: { consents?: Record<number, boolean>; legitimateInterests?: Record<number, boolean> };
  vendor?: { consents?: Record<number, boolean>; legitimateInterests?: Record<number, boolean> };
  publisher?: { restrictions?: Record<number, Record<number, number>> };
};

export type GoogleConsentModeValues = {
  adStoragePurposeConsentStatus?: number;
  adUserDataPurposeConsentStatus?: number;
  adPersonalizationPurposeConsentStatus?: number;
  analyticsStoragePurposeConsentStatus?: number;
};

const GOOGLE_ADS_VENDOR = 755;
const GOOGLE_CMP = 300;
const REQUIRE_CONSENT = 1;
const REQUIRE_LEGITIMATE_INTEREST = 2;
const GRANTED = 1;
const DENIED = 2;

/** Only a returning, complete Google decision can start ads on this document. */
export function hasReturningAutoAdsConsent(data: TcfData | null): boolean {
  if (
    data?.cmpId !== GOOGLE_CMP || data.cmpStatus !== "loaded" ||
    data.eventStatus !== "tcloaded" || data.gdprApplies !== true ||
    typeof data.tcString !== "string" || data.tcString.trim() === "" ||
    data.purposeOneTreatment !== false || data.vendor?.consents?.[GOOGLE_ADS_VENDOR] !== true
  ) return false;

  const restriction = (purpose: number) => data.publisher?.restrictions?.[purpose]?.[GOOGLE_ADS_VENDOR];
  const advertisingGranted = [1, 3, 4].every((purpose) => {
    const basis = restriction(purpose);
    return (basis === undefined || basis === REQUIRE_CONSENT) && data.purpose?.consents?.[purpose] === true;
  });
  const otherPurposesAllowed = [2, 7, 9, 10].every((purpose) => {
    const basis = restriction(purpose);
    if (basis === REQUIRE_CONSENT) return data.purpose?.consents?.[purpose] === true;
    return (basis === undefined || basis === REQUIRE_LEGITIMATE_INTEREST) &&
      data.purpose?.legitimateInterests?.[purpose] === true &&
      data.vendor?.legitimateInterests?.[GOOGLE_ADS_VENDOR] === true;
  });
  return advertisingGranted && otherPurposesAllowed;
}

export function agreesWithAutoAdsConsentMode(
  values: GoogleConsentModeValues | undefined,
  analytics: boolean,
  analyticsVetoActive = false,
): boolean {
  const analyticsStatus = values?.analyticsStoragePurposeConsentStatus;
  // The account maps Purpose 1 to Google Analytics storage. A mapped grant
  // cannot enable site Analytics when the tag loader enforces the site's veto.
  const analyticsAllowed = analyticsStatus === (analytics ? GRANTED : DENIED) ||
    (!analytics && analyticsVetoActive && analyticsStatus === GRANTED);
  return values?.adStoragePurposeConsentStatus === GRANTED &&
    values.adUserDataPurposeConsentStatus === GRANTED &&
    values.adPersonalizationPurposeConsentStatus === GRANTED &&
    analyticsAllowed;
}
