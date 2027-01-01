import Link from "next/link";
import { Suspense } from "react";

import { RouteMap } from "@/components/motion/route-map";
import { Arrow } from "@/components/ui/arrow";
import { servicePath, servicesIn } from "@/content/services";

export function International() {
  return (
    <section
      aria-labelledby="international"
      className="relative overflow-clip bg-surface-ink surface-dark"
    >
      <div className="mx-auto max-w-page px-gutter pt-section lg:pb-section">
        <div className="relative z-10 lg:w-1/2">
          <h2 id="international" className="max-w-[13em] text-heading">
            International finance, with both sides of the border in view
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Borrowing overseas, taking foreign investment or opening in a new
            market each adds a second currency, a second regulator and a second
            set of dates.
          </p>
          <ul className="mt-7 max-w-xl border-t">
            {servicesIn("international-finance").map((service) => (
              <li key={service.slug} className="border-b">
                <Link
                  href={servicePath(service.slug)}
                  className="group flex items-center justify-between gap-6 py-3.5 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span>
                    <span className="block text-lg font-bold group-hover:text-link">
                      {service.name}
                    </span>
                    <span className="block text-muted-foreground">
                      {service.summary}
                    </span>
                  </span>
                  <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%]">
        <Suspense>
          <RouteMap className="aspect-[3/2] w-full lg:aspect-auto lg:h-full lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]" />
        </Suspense>
      </div>
      <ul className="relative z-10 mx-auto flex max-w-page flex-wrap gap-x-8 gap-y-1 px-gutter pb-10 text-caption text-muted-foreground lg:absolute lg:right-0 lg:bottom-0 lg:pb-8">
        <li className="flex items-center gap-3">
          <span aria-hidden="true" className="h-0.5 w-8 bg-highlight" />
          Capital coming in
        </li>
        <li className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-8 border-t-2 border-dotted border-foreground"
          />
          Business going out
        </li>
      </ul>
    </section>
  );
}
