import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { RelatedServices } from "@/components/sections/service-parts";
import { Arrow } from "@/components/ui/arrow";
import { ReviewNote } from "@/components/ui/review-note";
import { findInsight, insights } from "@/content/insights";
import { findService } from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  // The build needs one entry. With nothing approved, it is a page not found.
  return insights.length
    ? insights.map(({ slug }) => ({ slug }))
    : [{ slug: "unpublished" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const insight = findInsight((await params).slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.summary,
    path: `/insights/${insight.slug}`,
    review: insight.review,
  });
}

export default async function Page({ params }: PageProps<"/insights/[slug]">) {
  const insight = findInsight((await params).slug);
  if (!insight) notFound();
  const service = findService(insight.service);
  const others = insights.filter((item) => item !== insight).slice(0, 2);
  return (
    <main id="main">
      <PageMotion>
        <article>
          <PageHeader
            title={insight.title}
            intro={insight.summary}
            photo={insight.photo}
            trail={[{ href: "/insights", label: "Insights" }]}
          >
            <ReviewNote>{insight.review}</ReviewNote>
          </PageHeader>
          <div className="mx-auto max-w-page px-gutter py-section">
            {insight.sections.map((section) => (
              <section
                key={section.heading}
                className="grid gap-x-16 gap-y-4 border-t py-10 lg:grid-cols-12 lg:py-14"
              >
                <h2 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] lg:col-span-5">
                  {section.heading}
                </h2>
                <div className="grid max-w-prose gap-5 text-lg leading-relaxed lg:col-span-7">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="mt-1 grid gap-3">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-4">
                          <Arrow className="mt-2 text-link" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            <p className="border-t pt-6 text-muted-foreground">
              This article is general information. It does not take your
              circumstances into account and is not legal, tax or investment
              advice.
            </p>
          </div>
        </article>
        {service && (
          <RelatedServices
            slugs={[service.slug, ...service.related].slice(0, 3)}
          />
        )}
        {others.length > 0 && (
          <section
            aria-labelledby="more"
            className="bg-surface-mist py-section"
          >
            <div className="mx-auto max-w-page px-gutter">
              <h2 id="more" className="text-subheading font-bold">
                More to read
              </h2>
              <ul className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/insights/${item.slug}`}
                      className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-3 max-w-xl text-muted-foreground">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <Closing service={service?.slug} />
      </PageMotion>
    </main>
  );
}
