import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { ExpertiseIndex } from "@/components/sections/expertise-index";
import { PageHeader } from "@/components/sections/page-header";
import { objectives } from "@/content/home";
import {
  divisions,
  findService,
  servicePath,
  servicesIn,
} from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Expertise",
  description:
    "GlobalARM’s areas of advice: corporate finance, international finance, transactions and valuation, risk and disputes, and strategic finance.",
  path: "/services",
});

export default function Page() {
  const areas = divisions.map((division) => ({
    slug: division.slug,
    name: division.name,
    summary: division.summary,
    photo: division.photo,
    links: [
      ...servicesIn(division.slug).map((service) => ({
        href: servicePath(service.slug),
        label: service.name,
        summary: service.summary,
      })),
      {
        href: servicePath(division.slug),
        label: "Overview",
        summary: "How this area of advice works as a whole.",
      },
    ],
  }));
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="One financial question usually leads to another"
          intro="That is why our areas of advice are designed to be used together. Start with the one closest to your question."
        />
        <section aria-label="Areas of expertise" className="pb-section">
          <div className="mx-auto max-w-page px-gutter">
            <ExpertiseIndex areas={areas} />
          </div>
        </section>
        <section
          aria-labelledby="by-question"
          className="bg-surface-mist py-section"
        >
          <div className="mx-auto max-w-page px-gutter">
            <h2 id="by-question" data-motion="lines" className="text-heading">
              Or start from the question
            </h2>
            <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {objectives.map((objective) => (
                <div key={objective.id}>
                  <dt className="text-subheading font-bold">
                    {objective.question}
                  </dt>
                  <dd className="mt-3 flex flex-wrap gap-x-6">
                    {objective.services.map((slug) => {
                      const service = findService(slug);
                      return service ? (
                        <Link
                          key={slug}
                          href={servicePath(slug)}
                          className="inline-flex min-h-9 items-center text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          {service.name}
                        </Link>
                      ) : null;
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <Closing />
      </PageMotion>
    </main>
  );
}
