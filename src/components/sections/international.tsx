import Link from "next/link";
import { Suspense } from "react";

import { RouteMap } from "@/components/motion/route-map";
import { ButtonLink } from "@/components/ui/button-link";
import { servicePath, servicesIn } from "@/content/services";

export function International() {
  return (
    <section
      aria-labelledby="international"
      className="relative overflow-clip bg-surface-ink text-surface-ink-foreground"
    >
      <div className="mx-auto grid max-w-page items-center gap-y-6 px-gutter py-section lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-5">
          <h2 id="international" data-motion="lines" className="text-heading">
            A border changes the funding, the rules and the risk
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-surface-ink-muted">
            Overseas borrowing, foreign investment and a new market each bring a
            second set of obligations. We help you see them before you commit.
          </p>
          <ul className="mt-8 max-w-md border-t border-surface-ink-border">
            {servicesIn("international-finance").map((service) => (
              <li
                key={service.slug}
                className="border-b border-surface-ink-border"
              >
                <Link
                  href={servicePath(service.slug)}
                  className="block py-3.5 font-medium transition-colors duration-(--duration-fast) hover:text-highlight focus-visible:outline-2 focus-visible:outline-highlight"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={servicePath("international-finance")}
            tone="outlineInk"
            className="mt-9"
          >
            International finance overview
          </ButtonLink>
        </div>
        <Suspense>
          <RouteMap className="-mx-gutter aspect-[3/2] w-[calc(100%+2*var(--page-gutter))] max-w-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:aspect-auto lg:h-full lg:w-[64%] lg:[mask-image:linear-gradient(to_right,transparent,black_13%)]" />
        </Suspense>
      </div>
    </section>
  );
}
