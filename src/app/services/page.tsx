import Link from "next/link";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { Arrow } from "@/components/ui/arrow";
import { Photo } from "@/components/ui/photo";
import { objectives } from "@/content/home";
import {
  divisions,
  findService,
  servicePath,
  servicesIn,
} from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Corporate finance and advisory services",
  description:
    "GlobalARM’s services by area: corporate finance, international finance, transactions and valuation, risk and disputes, and strategic finance.",
  path: "/services",
});

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Every service on one page, by area first and by objective second. */
export default function Page() {
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Corporate finance and advisory services"
          intro="Find a service by area of advice, or go straight to the objective that matches yours."
        >
          <Link
            href="#by-objective"
            className={`font-bold text-link underline-offset-4 hover:underline ${focus}`}
          >
            Search by objective
          </Link>
        </PageHeader>
        <nav aria-label="Areas of expertise" className="border-y bg-background">
          <ul className="mx-auto flex max-w-page flex-wrap gap-x-8 px-gutter py-2">
            {divisions.map((division) => (
              <li key={division.slug}>
                <a
                  href={`#${division.slug}`}
                  className={`inline-flex min-h-11 items-center font-bold hover:text-link ${focus}`}
                >
                  {division.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto max-w-page px-gutter">
          {divisions.map((division) => (
            <section
              key={division.slug}
              id={division.slug}
              aria-labelledby={`${division.slug}-title`}
              className="grid scroll-mt-24 gap-x-16 gap-y-6 border-b py-12 last:border-b-0 lg:grid-cols-12 lg:py-16"
            >
              <div className="lg:col-span-5">
                <h2 id={`${division.slug}-title`} className="text-heading">
                  <Link
                    href={servicePath(division.slug)}
                    className={`hover:text-link ${focus}`}
                  >
                    {division.name}
                  </Link>
                </h2>
                <p className="mt-3 max-w-md text-lg text-muted-foreground">
                  {division.summary}
                </p>
                <Photo
                  name={division.photo}
                  decorative
                  sizes="24rem"
                  className="mt-7 aspect-[16/9] max-w-sm [--notch:2.5rem] max-lg:hidden"
                />
              </div>
              <ul className="border-t lg:col-span-7">
                {servicesIn(division.slug).map((service) => (
                  <li key={service.slug} className="border-b">
                    <Link
                      href={servicePath(service.slug)}
                      className={`group flex items-center justify-between gap-6 py-4.5 ${focus}`}
                    >
                      <span>
                        <span className="block text-subheading leading-snug font-bold group-hover:text-link">
                          {service.heading}
                        </span>
                        <span className="mt-1 block text-muted-foreground">
                          {service.summary}
                        </span>
                      </span>
                      <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={servicePath(division.slug)}
                    className={`inline-flex min-h-12 items-center font-bold text-link underline-offset-4 hover:underline ${focus}`}
                  >
                    About {division.name.toLowerCase()}
                  </Link>
                </li>
              </ul>
            </section>
          ))}
        </div>
        <section
          id="by-objective"
          aria-labelledby="by-objective-title"
          className="scroll-mt-20 bg-surface-ink py-section surface-dark"
        >
          <div className="mx-auto max-w-page px-gutter">
            <h2 id="by-objective-title" className="text-heading">
              Search by objective
            </h2>
            <ul className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
              {objectives.map((objective) => (
                <li
                  key={objective.id}
                  className="border-t-2 border-highlight pt-4"
                >
                  <h3 className="text-subheading font-bold">
                    {objective.label}
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {objective.question}
                  </p>
                  <ul className="mt-3">
                    {objective.services.map((slug) => {
                      const service = findService(slug);
                      return service ? (
                        <li key={slug}>
                          <Link
                            href={servicePath(slug)}
                            className={`inline-flex min-h-9 items-center font-bold text-link underline-offset-4 hover:underline ${focus}`}
                          >
                            {service.name}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Closing />
      </PageMotion>
    </main>
  );
}
