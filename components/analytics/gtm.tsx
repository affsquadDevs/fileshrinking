import { ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { ADSENSE_ORIGIN, ADSENSE_PRODUCTION_BUILD } from "@/lib/adsense-policy";
import { AUTO_ADS_ARTICLES, AUTO_ADS_CMP_ANALYTICS_GRANTED } from "@/lib/auto-ads-eligibility";
import { CONSENT_STORAGE_KEY, CONSENT_UPDATED_EVENT } from "@/lib/consent";
import { SITE } from "@/lib/site-config";

const GTM_ID = SITE.gtmContainerId;

/**
 * GTM container loader. Rendered as a raw inline <script> in <head>, AFTER
 * ConsentModeScript so the consent defaults are already in the dataLayer when
 * the container initialises. Consent Mode then governs which tags may fire.
 * (Kept as a raw <script> rather than next/script so React 19 places it in
 * <head> in a guaranteed order alongside the consent defaults.)
 */
export function GtmScript() {
  if (!GTM_ID) return null;
  const load = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
  // The Google CMP can send Analytics Consent Mode updates on ad articles.
  // When both choices apply, require Analytics opt-in from the site and CMP.
  const inline = ADSENSE_LOADER_ENABLED && ADSENSE_PRODUCTION_BUILD ? `
(function(){
  function loadTagManager() { ${load} }
  if (location.origin !== ${JSON.stringify(ADSENSE_ORIGIN)} || location.search ||
      !${JSON.stringify(AUTO_ADS_ARTICLES)}.includes(location.pathname)) {
    loadTagManager();
    return;
  }
  function loadWithAnalyticsConsent() {
    try {
      var choice = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}) || 'null');
      if (!choice || choice.analytics !== true) return;
      if (choice.ads === true && window.googlefc?.getGoogleConsentModeValues?.()?.analyticsStoragePurposeConsentStatus !== 1) return;
    } catch (e) { return; }
    window.removeEventListener(${JSON.stringify(CONSENT_UPDATED_EVENT)}, loadWithAnalyticsConsent);
    window.removeEventListener(${JSON.stringify(AUTO_ADS_CMP_ANALYTICS_GRANTED)}, loadWithAnalyticsConsent);
    loadTagManager();
  }
  window.addEventListener(${JSON.stringify(CONSENT_UPDATED_EVENT)}, loadWithAnalyticsConsent);
  window.addEventListener(${JSON.stringify(AUTO_ADS_CMP_ANALYTICS_GRANTED)}, loadWithAnalyticsConsent);
  loadWithAnalyticsConsent();
})();` : load;
  return <script id="gtm-loader" dangerouslySetInnerHTML={{ __html: inline }} />;
}

/**
 * The <noscript> fallback iframe. MUST be the first child of <body>.
 */
export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
