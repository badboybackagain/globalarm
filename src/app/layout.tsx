import type { Metadata, Viewport } from "next";
import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { brand } from "@/config/brand";
import { allowIndexing } from "@/config/publication";
import { siteConfig } from "@/config/site";
import { satoshi } from "@/lib/fonts";
import { sharing } from "@/lib/seo/metadata";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Corporate finance and strategic advisory`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  openGraph: sharing,
  twitter: { card: "summary_large_image" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: brand.colors.editorialWhite,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={satoshi.variable}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-60 -translate-y-20 bg-highlight px-5 py-3 font-bold text-highlight-foreground focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <Suspense>
          <SiteFooter />
        </Suspense>
      </body>
    </html>
  );
}
