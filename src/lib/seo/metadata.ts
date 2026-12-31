import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

/** Next.js replaces this object per page, so every page spreads it. */
export const sharing = {
  siteName: siteConfig.name,
  locale: "en_IN",
  type: "website",
  images: [
    {
      url: "/brand/share.jpg",
      width: 1200,
      height: 630,
      alt: `${siteConfig.name}: financial clarity for pivotal business decisions`,
    },
  ],
} satisfies Metadata["openGraph"];

export function pageMetadata({
  title,
  description,
  path,
  review,
}: {
  title: string;
  description: string;
  path: string;
  /** Unapproved pages stay out of search engines everywhere. */
  review?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharing, title, description, url: path },
    ...(review ? { robots: { index: false, follow: false } } : {}),
  };
}
