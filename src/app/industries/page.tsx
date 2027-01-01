import Link from "next/link";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { sectors } from "@/content/sectors";
import { findService, servicePath } from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Industries we advise",
  description:
    "The financial questions facing infrastructure, engineering, manufacturing, dairy, lending, fintech, software and start-up businesses.",
  path: "/industries",
});

export default function Page() {
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Industries we advise"
          tagline="Same principles, different pressure points"
          intro="Every sector has its own way of running short of cash, hiding risk and creating value. These are the questions and situations we would expect to start with."
          tone="ink"
        />
        {sectors.map((sector, index) => {
          const services = sector.services.flatMap(
            (slug) => findService(slug) ?? [],
          );
          return (
            <section
              key={sector.slug}
              id={sector.slug}
              aria-labelledby={`${sector.slug}-title`}
              className={cn(
                "scroll-mt-16 py-section",
                index % 2 === 1 && "bg-surface-mist",
              )}
            >
              <div className="mx-auto max-w-page px-gutter">
                <div className="grid items-center gap-x-16 gap-y-7 lg:grid-cols-12">
                  <div
                    className={cn("lg:col-span-7", index % 2 && "lg:order-2")}
                  >
                    <Photo
                      name={sector.photo}
                      decorative
                      sizes="(min-width: 64rem) 52vw, 90vw"
                      className="aspect-[16/9]"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <h2 id={`${sector.slug}-title`} className="text-heading">
                      {sector.name}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed">
                      {sector.summary}
                    </p>
                    <p className="mt-3 text-muted-foreground">
                      {sector.context}
                    </p>
                  </div>
                </div>
                <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="text-lg font-bold">Questions to settle</h3>
                    <ul className="mt-3 border-t border-input/40">
                      {sector.questions.map((question) => (
                        <li
                          key={question}
                          className="border-b border-input/40 py-3 text-lg leading-snug"
                        >
                          {question}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-lg font-bold">Typical situations</h3>
                    <ul className="mt-3 border-t border-input/40">
                      {sector.scenarios.map((scenario) => (
                        <li
                          key={scenario}
                          className="border-b border-input/40 py-3"
                        >
                          {scenario}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-3">
                    <h3 className="text-lg font-bold">Where we can help</h3>
                    <ul className="mt-3">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={servicePath(service.slug)}
                            className="inline-flex min-h-9 items-center font-bold text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <ButtonLink
                      tone="outline"
                      href={`/contact?service=${sector.services[0]}`}
                      className="mt-4"
                    >
                      Discuss this sector
                    </ButtonLink>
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
