import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { satoshi } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  // Keep search engines out until the site is approved for launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={satoshi.variable}>
      <body>{children}</body>
    </html>
  );
}
