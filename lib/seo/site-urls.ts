/**
 * Indexable URLs shared by the XML and plain-text sitemaps.
 */
import { SITE, TOOLS, COMPANY_LINKS, LEGAL_LINKS } from "@/lib/site-config";
import { POSTS } from "@/lib/blog/registry";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { localesForPath } from "@/lib/i18n/availability";
import { getLocalizedPost } from "@/lib/blog/i18n";
import { HOME_CONTENT_UPDATED } from "@/lib/i18n/content/home";
import { getToolContent } from "@/lib/i18n/content/tools";
import { getContentPage } from "@/lib/i18n/content/pages";

function getIndexablePaths(): string[] {
  return [...new Set([
    "/",
    ...TOOLS.map(({ slug }) => `/${slug}`),
    ...COMPANY_LINKS.map(({ href }) => href),
    ...LEGAL_LINKS.map(({ href }) => href),
    ...POSTS.map(({ slug }) => `/blog/${slug}`),
  ])];
}

export function absolutePageUrl(path: string, locale: Locale): string {
  const localizedPath = localizePath(path, locale);
  // Match the root URL spelling Next.js emits in canonical and alternate tags.
  return localizedPath === "/" ? SITE.url : new URL(localizedPath, SITE.url).href;
}

export function hreflangAlternates(
  path: string,
  locales = localesForPath(path),
): Record<string, string> {
  const alternates = Object.fromEntries(
    locales.map((locale) => [LOCALE_META[locale].bcp47, absolutePageUrl(path, locale)]),
  );
  alternates["x-default"] = absolutePageUrl(path, DEFAULT_LOCALE);
  return alternates;
}

function getLastModified(path: string, locale: Locale): string | undefined {
  if (path === "/") return HOME_CONTENT_UPDATED;
  if (path.startsWith("/blog/")) {
    const post = getLocalizedPost(path.slice("/blog/".length), locale);
    return post?.dateModified ?? post?.datePublished;
  }

  const slug = path.slice(1);
  return getToolContent(slug, locale)?.lastUpdated ?? getContentPage(slug, locale)?.lastUpdated;
}

export interface LocalizedSitemapEntry {
  url: string;
  lastModified?: string;
  alternates: Record<string, string>;
}

export function getLocalizedSitemap(): LocalizedSitemapEntry[] {
  return getIndexablePaths().flatMap((path) => {
    const locales = localesForPath(path);
    const alternates = hreflangAlternates(path, locales);
    return locales.map((locale) => ({
      url: absolutePageUrl(path, locale),
      lastModified: getLastModified(path, locale),
      alternates,
    }));
  });
}
