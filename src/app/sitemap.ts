import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { insights } from "@/content/insights";
import { divisions, servicePath, services } from "@/content/services";

/** Approved pages only, so a staging sitemap matches the production one. */
export default function sitemap(): MetadataRoute.Sitemap {
  const approved = insights.filter((insight) => !insight.review);
  return [
    "",
    "/about",
    "/services",
    ...[...divisions, ...services]
      .filter((page) => !page.review)
      .map((page) => servicePath(page.slug)),
    "/industries",
    ...(approved.length ? ["/insights"] : []),
    ...approved.map((insight) => `/insights/${insight.slug}`),
    "/resources",
    "/contact",
    "/privacy",
    "/disclaimer",
  ].map((path) => ({ url: `${siteConfig.url}${path}` }));
}
