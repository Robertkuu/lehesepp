import type { ReactNode } from "react";
import type { Viewport } from "next";
import Script from "next/script";
import { bricolage, onest } from "@/app/fonts";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ConsentBanner } from "@/components/ConsentBanner";
import { getDictionary } from "@/i18n";
import { routes, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import "@/app/globals.css";
import "@/app/home.css";

export const viewport: Viewport = {
  themeColor: "#38d091",
};

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${bricolage.variable} ${onest.variable}`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <ConsentBanner t={getDictionary(locale).consent} privacyHref={routes.privacy[locale]} />
        {site.umami.websiteId && (
          <Script src="https://cloud.umami.is/script.js" data-website-id={site.umami.websiteId} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
