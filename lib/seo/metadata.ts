import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { localesForPath } from "@/lib/i18n/availability";
import { absolutePageUrl, hreflangAlternates } from "@/lib/seo/site-urls";

const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  en: SITE.locale,
  es: "es_ES",
  pt: "pt_PT",
  it: "it_IT",
  de: "de_DE",
  fr: "fr_FR",
  pl: "pl_PL",
  uk: "uk_UA",
};

export interface PageMetaInput {
  title: string;
  description: string;
  /** De-prefixed path with leading slash, e.g. "/compress-jpeg" or "/". The
   *  locale prefix is applied automatically from `locale`. */
  path: string;
  /** Active locale (default English at the root). */
  locale?: Locale;
  /** Override OG image path; defaults to the branded OG image. */
  ogImage?: string;
  /** Mark article pages so OG type is "article". */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  /** Set true to keep a page out of the index (e.g. thank-you pages). */
  noindex?: boolean;
}

/**
 * Builds a complete Metadata object: title, description, canonical, hreflang
 * alternates (every locale + x-default → English), Open Graph and Twitter
 * cards. `path` is the de-prefixed path; the locale prefix is added here.
 */
export function buildMetadata(input: PageMetaInput): Metadata {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const url = absolutePageUrl(input.path, locale);
  const ogImage = new URL(input.ogImage ?? "/og/default.png", SITE.url).href;
  const locales = localesForPath(input.path);

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url, languages: hreflangAlternates(input.path, locales) },
    robots: input.noindex
      ? { index: false, follow: false }
      : { "max-image-preview": "large" },
    openGraph: {
      type: input.type ?? "website",
      siteName: SITE.name,
      title: input.title,
      description: input.description,
      url,
      locale: OPEN_GRAPH_LOCALE[locale],
      alternateLocale: locales.filter((loc) => loc !== locale).map((loc) => OPEN_GRAPH_LOCALE[loc]),
      images: [{ url: ogImage, width: 1200, height: 630, alt: input.title }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      site: SITE.twitterHandle,
      images: [ogImage],
    },
  };
}
