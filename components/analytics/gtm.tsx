import { SITE } from "@/lib/site-config";
import {
  PRODUCTION_TAG_ORIGIN,
  PRODUCTION_TAGS_ENABLED,
} from "@/lib/production-tag-policy";

const GTM_ID = SITE.gtmContainerId;

/**
 * GTM container loader. Rendered as a raw inline <script> in <head>, AFTER
 * ConsentModeScript so the consent defaults are already in the dataLayer when
 * the container initialises. The published container can change independently
 * of the app, so check the origin before loading it at all.
 * (Kept as a raw <script> rather than next/script so React 19 places it in
 * <head> in a guaranteed order alongside the consent defaults.)
 */
export function GtmScript() {
  if (!PRODUCTION_TAGS_ENABLED || !GTM_ID) return null;
  const inline = `(function(w,d,s,l,i){
if(w.location.origin!==${JSON.stringify(PRODUCTION_TAG_ORIGIN)})return;
w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
  return <script id="gtm-loader" dangerouslySetInnerHTML={{ __html: inline }} />;
}
