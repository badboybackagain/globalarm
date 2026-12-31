import { insights } from "@/content/insights";
import { divisions, servicePath, servicesIn } from "@/content/services";

export type NavLink = { href: string; label: string };
export type NavDivision = NavLink & { summary: string; services: NavLink[] };

/** Plain data, so the client header does not bundle page content. */
export const expertiseNav: NavDivision[] = divisions.map((division) => ({
  href: servicePath(division.slug),
  label: division.name,
  summary: division.summary,
  services: servicesIn(division.slug).map((service) => ({
    href: servicePath(service.slug),
    label: service.name,
  })),
}));

// Insights is left out until at least one article is approved.
export const mainNav: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  ...(insights.length ? [{ href: "/insights", label: "Insights" }] : []),
  { href: "/contact", label: "Contact" },
];
