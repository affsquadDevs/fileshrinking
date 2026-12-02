import { HomeView } from "@/components/pages/home-view";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getHomeContent } from "@/lib/i18n/content/home";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site-config";

const home = getHomeContent(DEFAULT_LOCALE);

export const metadata = buildMetadata({
  title: `${home.metaTitle} ${SITE.titleSeparator} ${SITE.name}`,
  description: home.metaDescription,
  path: "/",
});

export default function HomePage() {
  return <HomeView locale={DEFAULT_LOCALE} />;
}
