import Link from "next/link";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { Photo } from "@/components/ui/photo";
import { sectors } from "@/content/sectors";
import { findService, servicePath } from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "The financial questions facing infrastructure, engineering, manufacturing, dairy, lending, fintech, software and start-up businesses.",
  path: "/industries",
});

export default function Page() {
  let photoCount = 0;
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Same principles, different pressure points"
          intro="Every sector has its own way of running short of cash, hiding risk and creating value. These are the questions we would expect to start with."
        />
        {sectors.map((sector) => {
          const flip = sector.photo ? photoCount++ % 2 === 1 : false;
          const services = sector.services.flatMap(
            (slug) => findService(slug) ?? [],
          );
          return (
            <section
              key={sector.slug}
              id={sector.slug}
              aria-labelledby={`${sector.slug}-title`}
              className={cn(
                "py-section",
                sector.photo ? "border-t" : "border-t bg-surface-mist",
              )}
            >
              <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-gutter lg:grid-cols-12">
                {sector.photo && (
                  <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
                    <Photo
                      name={sector.photo}
                      decorative
                      sizes="(min-width: 64rem) 40vw, 90vw"
                      className="aspect-[4/3] lg:aspect-[4/5]"
                    />
                  </div>
                )}
                <div
                  className={cn(
                    "self-center",
                    sector.photo
                      ? "lg:col-span-7"
                      : "lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-16",
                  )}
                >
                  <div className={cn(!sector.photo && "lg:col-span-5")}>
                    <h2
                      id={`${sector.slug}-title`}
                      data-motion="lines"
                      className="text-heading"
                    >
                      {sector.name}
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                      {sector.summary}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "mt-8",
                      !sector.photo && "lg:col-span-7 lg:mt-0",
                    )}
                  >
                    <ul className="border-t border-input/40">
                      {sector.questions.map((question) => (
                        <li
                          key={question}
                          className="border-b border-input/40 py-4 text-subheading"
                        >
                          {question}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 font-bold">Relevant expertise</p>
                    <ul className="mt-1 flex flex-wrap gap-x-6">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={servicePath(service.slug)}
                            className="inline-flex min-h-9 items-center text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
        <Closing heading="Working in a different sector?" />
      </PageMotion>
    </main>
  );
}
