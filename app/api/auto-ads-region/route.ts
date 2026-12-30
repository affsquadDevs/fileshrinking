import { ADSENSE_LOADER_ENABLED } from "@/lib/ads-config";
import { ADSENSE_ORIGIN, ADSENSE_PRODUCTION_BUILD } from "@/lib/adsense-policy";
import { isAutoAdsArticle, isAutoAdsRegion } from "@/lib/auto-ads-eligibility";

export function GET(request: Request) {
  const referrer = URL.parse(request.headers.get("referer") ?? "");
  const allowed = ADSENSE_LOADER_ENABLED && ADSENSE_PRODUCTION_BUILD &&
    new URL(request.url).origin === ADSENSE_ORIGIN && referrer?.origin === ADSENSE_ORIGIN &&
    isAutoAdsArticle(referrer) && isAutoAdsRegion(request.headers.get("x-vercel-ip-country"));

  return new Response(null, {
    status: allowed ? 204 : 404,
    headers: { "Cache-Control": "private, no-store" },
  });
}
