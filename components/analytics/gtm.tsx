import { ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { ADSENSE_ORIGIN, ADSENSE_PRODUCTION_BUILD } from "@/lib/adsense-policy";
import { AUTO_ADS_ARTICLES, AUTO_ADS_CMP_ANALYTICS_GRANTED } from "@/lib/auto-ads-eligibility";
import { CONSENT_GATED_GTM_ID, CONSENT_STORAGE_KEY, CONSENT_UPDATED_EVENT } from "@/lib/consent";
import { SITE } from "@/lib/site-config";

const GTM_ID = SITE.gtmContainerId;
const CONSENT_GATED_BUILD = ADSENSE_LOADER_ENABLED && ADSENSE_PRODUCTION_BUILD;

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
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
${CONSENT_GATED_BUILD ? `if (location.origin === ${JSON.stringify(ADSENSE_ORIGIN)}) j.id=${JSON.stringify(CONSENT_GATED_GTM_ID)};` : ""}
j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
  // The site choice gates the Analytics runtime. On an ad article with both
  // choices enabled, the Google CMP must also report an Analytics grant.
  const inline = CONSENT_GATED_BUILD ? `
(function(){
  function loadTagManager() { ${load} }
  if (location.origin !== ${JSON.stringify(ADSENSE_ORIGIN)}) {
    loadTagManager();
    return;
  }
  var isAdArticle = !location.search && ${JSON.stringify(AUTO_ADS_ARTICLES)}.includes(location.pathname);
  var tagLoaded = false;
  function clearAnalyticsCookies() {
    for (var entry of document.cookie.split(';')) {
      var name = entry.trim().split('=')[0];
      if (!/^_ga(?:_[a-zA-Z0-9_-]+)?$/.test(name)) continue;
      var expired = name + '=; Max-Age=0; Path=/; Secure';
      document.cookie = expired;
      document.cookie = expired + '; Domain=' + location.hostname;
    }
  }
  function updateTagManager(event) {
    var choice;
    try {
      choice = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}) || 'null');
    } catch (e) { }
    if (event?.detail?.analytics === false || choice?.analytics !== true || typeof choice.ads !== 'boolean') {
      try {
        clearAnalyticsCookies();
        window.__fsAnalyticsVeto = choice?.analytics === false && !tagLoaded;
      } finally { if (tagLoaded) location.reload(); }
      return;
    }
    window.__fsAnalyticsVeto = false;
    if (tagLoaded) return;
    if (isAdArticle && choice.ads === true) {
      try {
        if (window.googlefc?.getGoogleConsentModeValues?.()?.analyticsStoragePurposeConsentStatus !== 1) return;
      } catch (e) { return; }
    }
    tagLoaded = true;
    loadTagManager();
  }
  window.addEventListener(${JSON.stringify(CONSENT_UPDATED_EVENT)}, updateTagManager);
  window.addEventListener(${JSON.stringify(AUTO_ADS_CMP_ANALYTICS_GRANTED)}, updateTagManager);
  window.addEventListener('storage', function (event) {
    if (event.key === ${JSON.stringify(CONSENT_STORAGE_KEY)} || event.key === null) updateTagManager();
  });
  updateTagManager();
})();` : load;
  return <script id="gtm-loader" dangerouslySetInnerHTML={{ __html: inline }} />;
}

/**
 * The <noscript> fallback iframe. MUST be the first child of <body>.
 */
export function GtmNoScript() {
  if (!GTM_ID || CONSENT_GATED_BUILD) return null;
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
