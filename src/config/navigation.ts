import { insights } from "@/content/insights";
import { photos } from "@/content/photos";
import { divisions, servicePath, servicesIn } from "@/content/services";

export type NavLink = { href: string; label: string };
export type NavDivision = NavLink & { summary: string; services: NavLink[] };
export type NavPhoto = { src: string; width: number; height: number };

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

/** One photograph per division, in the same order. Only the desktop menu needs them. */
export const expertisePhotos: NavPhoto[] = divisions.map((division) => {
  const { src, width, height } = photos[division.photo].src;
  return { src, width, height };
});

// Insights is left out until at least one article is approved.
export const mainNav: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  ...(insights.length ? [{ href: "/insights", label: "Insights" }] : []),
  { href: "/contact", label: "Contact" },
];
