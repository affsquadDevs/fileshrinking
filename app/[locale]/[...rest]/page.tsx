import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import { getTool, TOOLS } from "@/lib/site-config";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ContentPageLayout } from "@/components/content/page-layout";
import { toolRenderer } from "@/lib/tools/tool-renderers";
import { getToolContent } from "@/lib/i18n/content/tools";
import { CONTENT_PAGE_SLUGS, getContentPage, isContentPageSlug } from "@/lib/i18n/content/pages";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  PREFIXED_LOCALES,
  isLocale,
  DEFAULT_LOCALE,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { getT } from "@/lib/i18n/messages";

/**
 * Localized non-home, non-blog routes. Renders translated tool pages and
 * static content pages when available. Known pages without a translation
 * redirect temporarily to English and unknown paths return a 404.
 */
export function generateStaticParams() {
  const slugs = [...TOOLS.map(({ slug }) => slug), ...CONTENT_PAGE_SLUGS];
  return PREFIXED_LOCALES.flatMap((locale) =>
    slugs.map((slug) => ({ locale, rest: [slug] })),
  );
}

type Resolved =
  | { kind: "tool"; slug: string; locale: Locale }
  | { kind: "page"; slug: string; locale: Locale };

function resolve(locale: string, rest: string[]): Resolved | null {
  if (!isLocale(locale) || locale === DEFAULT_LOCALE) return null;
  if (rest.length !== 1) return null;
  const slug = rest[0];
  const loc = locale as Locale;
  if (getTool(slug) && getToolContent(slug, loc)) {
    return { kind: "tool", slug, locale: loc };
  }
  if (isContentPageSlug(slug) && getContentPage(slug, loc)) {
    return { kind: "page", slug, locale: loc };
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; rest: string[] }>;
}): Promise<Metadata> {
  const { locale, rest } = await params;
  const r = resolve(locale, rest);
  if (!r) return {};
  if (r.kind === "tool") {
    const c = getToolContent(r.slug, r.locale)!;
    return buildMetadata({
      title: c.metaTitle,
      description: c.metaDescription,
      path: `/${r.slug}`,
      locale: r.locale,
    });
  }
  const c = getContentPage(r.slug, r.locale)!;
  return buildMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: `/${r.slug}`,
    locale: r.locale,
  });
}

export default async function LocalizedCatchAll({
  params,
}: {
  params: Promise<{ locale: string; rest: string[] }>;
}) {
  const { locale, rest } = await params;
  if (!isLocale(locale) || locale === DEFAULT_LOCALE) notFound();

  const r = resolve(locale, rest);

  if (r?.kind === "tool") {
    const c = getToolContent(r.slug, r.locale)!;
    return (
      <ToolPageLayout
        slug={r.slug}
        locale={r.locale}
        heading={c.heading}
        intro={c.intro}
        lastUpdated={c.lastUpdated}
        howTo={c.howTo}
        faqs={c.faqs}
        content={c.content}
      >
        {toolRenderer(r.slug, r.locale)}
      </ToolPageLayout>
    );
  }

  if (r?.kind === "page") {
    const c = getContentPage(r.slug, r.locale)!;
    const t = getT(r.locale);
    return (
      <ContentPageLayout
        title={c.title}
        intro={c.intro}
        lastUpdated={c.lastUpdated}
        locale={r.locale}
        crumbs={[
          { label: t("common.home"), href: localizePath("/", r.locale) },
          { label: c.title },
        ]}
      >
        {c.body}
      </ContentPageLayout>
    );
  }

  const [slug] = rest;
  if (rest.length === 1 && (getTool(slug) || isContentPageSlug(slug))) {
    redirect(`/${slug}`);
  }
  notFound();
}
