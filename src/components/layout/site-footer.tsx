import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { expertiseNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const link =
  "inline-block py-1.5 text-surface-ink-muted underline-offset-4 hover:text-surface-ink-foreground hover:underline focus-visible:outline-2 focus-visible:outline-highlight";

export function SiteFooter() {
  const services = expertiseNav.flatMap((division) => division.services);
  return (
    <footer className="bg-surface-deep text-surface-ink-foreground">
      <div className="mx-auto max-w-page px-gutter pt-20 pb-10">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo reversed className="h-13" />
            <p className="mt-6 max-w-sm text-surface-ink-muted">
              Corporate finance and strategic advisory for businesses facing
              consequential financial decisions.
            </p>
            <address className="mt-8 grid justify-items-start not-italic">
              <a
                href={`mailto:${siteConfig.email}`}
                className="py-1 text-subheading underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-highlight"
              >
                {siteConfig.email}
              </a>
              {siteConfig.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className={link}>
                  {phone.label}
                </a>
              ))}
            </address>
          </div>
          <nav aria-label="Services" className="lg:col-span-5">
            <h2 className="font-bold">Services</h2>
            <ul className="mt-3 sm:columns-2 sm:gap-10">
              {services.map((service) => (
                <li key={service.href} className="break-inside-avoid">
                  <Link href={service.href} className={link}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid grid-cols-2 gap-10 lg:col-span-3">
            <nav aria-label="Company">
              <h2 className="font-bold">Company</h2>
              <ul className="mt-3">
                {[
                  { href: "/services", label: "Expertise" },
                  ...mainNav,
                  { href: "/resources", label: "Resources" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="font-bold">Cities</h2>
              <ul className="mt-3 text-surface-ink-muted">
                {siteConfig.cities.map((city) => (
                  <li key={city} className="py-1.5">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-6 border-t border-surface-ink-border pt-8 text-caption text-surface-ink-muted lg:grid-cols-12 lg:gap-10">
          <p className="max-w-prose lg:col-span-8">
            Information on this website is general. It is not legal, tax,
            investment or regulatory advice, and it is not an offer of finance.
          </p>
          <ul className="flex gap-6 lg:col-span-4 lg:justify-end">
            <li>
              <Link href="/privacy" className={link}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className={link}>
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
