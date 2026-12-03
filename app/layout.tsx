import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { ConsentModeScript } from "@/components/consent/consent-mode-script";
import { GtmScript, GtmNoScript } from "@/components/analytics/gtm";
import { AdSenseLoader } from "@/components/analytics/adsense-loader";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { SiteJsonLd } from "@/components/seo/site-json-ld";
import { DocumentBody, SkipToContent } from "@/components/i18n/document-body";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { ADSENSE_PRODUCTION_BUILD } from "@/lib/adsense-policy";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s ${SITE.titleSeparator} ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      suppressHydrationWarning
      className={`${GeistSans.variable} h-full antialiased`}
    >
      <head>
        {/* 1. Consent Mode v2 defaults (all denied) — MUST come before GTM. */}
        <ConsentModeScript />
        {/* 2. Google Tag Manager loader. */}
        <GtmScript />
      </head>
      <DocumentBody>
        {/* GTM noscript fallback — first child of <body> per Google spec. */}
        <GtmNoScript />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SkipToContent />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster richColors closeButton position="bottom-right" />
          <ConsentBanner />
          {/* AdSense library — injected only after ads consent is granted. */}
          {ADSENSE_PRODUCTION_BUILD && <AdSenseLoader />}
        </ThemeProvider>
        <SiteJsonLd />
      </DocumentBody>
    </html>
  );
}
