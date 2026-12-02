"use client";

import { useEffect, type ReactNode } from "react";
import { useLocale, useT } from "@/components/i18n/locale-provider";
import { LOCALE_META } from "@/lib/i18n/config";

export function DocumentBody({ children }: { children: ReactNode }) {
  const { bcp47: language } = LOCALE_META[useLocale()];

  // Body language is present on the prerendered page. Keep the document
  // language in sync when the shared layout survives a locale change.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <body lang={language} className="flex min-h-full flex-col">{children}</body>;
}

export function SkipToContent() {
  const t = useT();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow focus:ring-2 focus:ring-ring"
    >
      {t("common.skipToContent")}
    </a>
  );
}
