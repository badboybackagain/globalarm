import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { RelatedServices } from "@/components/sections/service-parts";
import { Arrow } from "@/components/ui/arrow";
import { ReviewNote } from "@/components/ui/review-note";
import { findInsight, insights, readingTime } from "@/content/insights";
import { resourceGroups } from "@/content/resources";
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
  const sources = resourceGroups
    .flatMap((group) => group.links)
    .filter((link) => insight.sources.includes(link.name));
  const others = insights.filter((item) => item !== insight).slice(0, 2);
  return (
    <main id="main">
      <PageMotion>
        <article>
          <PageHeader
            title={insight.title}
            tagline={`${insight.category}, ${readingTime(insight)} minute read`}
            intro={insight.summary}
            photo={insight.photo}
            trail={[{ href: "/insights", label: "Insights" }]}
          >
            <ReviewNote>{insight.review}</ReviewNote>
          </PageHeader>
          <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-gutter py-section lg:grid-cols-12">
            <aside className="self-start lg:sticky lg:top-28 lg:col-span-4">
              <div className="bg-surface-mist p-6 lg:p-8">
                <h2 className="text-subheading font-bold">In short</h2>
                <ul className="mt-3 grid gap-3">
                  {insight.takeaways.map((item) => (
                    <li key={item} className="border-l-2 border-highlight pl-4">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <nav aria-label="In this article" className="mt-7 max-lg:hidden">
                <ol className="border-t">
                  {insight.sections.map((section, index) => (
                    <li key={section.heading} className="border-b">
                      <a
                        href={`#part-${index + 1}`}
                        className="block py-2.5 hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
            <div className="max-w-[42rem] lg:col-span-8">
              {insight.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`part-${index + 1}`}
                  className="mb-10 scroll-mt-28"
                >
                  <h2 className="text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] leading-tight font-medium tracking-[-0.03em]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 grid gap-4 text-lg leading-relaxed">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul className="grid gap-3">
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
              <div className="border-t pt-6">
                <h2 className="text-lg font-bold">Check the current rules</h2>
                <ul className="mt-2">
                  {sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center font-bold text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        {source.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-muted-foreground">
                  This article is general information. It does not take your
                  circumstances into account and is not legal, tax or investment
                  advice.
                </p>
              </div>
            </div>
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
              <ul className="mt-5 grid gap-x-16 gap-y-8 lg:grid-cols-2">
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
