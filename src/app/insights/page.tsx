import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { insights, readingTime, type Insight } from "@/content/insights";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Short, practical articles on corporate funding, due diligence, valuation, overseas borrowing, forensic investigation and virtual CFO support.",
  path: "/insights",
  review: insights.every((insight) => insight.review) ? "drafts" : undefined,
});

function Meta({ insight }: { insight: Insight }) {
  return (
    <p className="text-link">
      {insight.category}, {readingTime(insight)} minute read
    </p>
  );
}

export default function Page() {
  if (!insights.length) notFound();
  const [first, ...rest] = insights;
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Insights"
          tagline="Worth reading before you decide"
          intro="Short notes on the questions that come up before a loan, a deal, an investigation or a move abroad."
        >
          <ReviewNote>{insights[0].review}</ReviewNote>
        </PageHeader>
        <section aria-label="Articles" className="pt-2 pb-section">
          <div className="mx-auto max-w-page px-gutter">
            <Link
              href={`/insights/${first.slug}`}
              className="group grid items-center gap-x-16 gap-y-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <Photo
                  name={first.photo}
                  decorative
                  sizes="(min-width: 64rem) 52vw, 90vw"
                  className="aspect-[16/9]"
                />
              </div>
              <div className="lg:col-span-5">
                <Meta insight={first} />
                <h2 className="mt-2 text-heading group-hover:text-link">
                  {first.title}
                </h2>
                <p className="mt-3 text-lg text-muted-foreground">
                  {first.summary}
                </p>
              </div>
            </Link>
            <ul className="mt-12 border-t">
              {rest.map((insight) => (
                <li key={insight.slug} className="border-b">
                  <Link
                    href={`/insights/${insight.slug}`}
                    className="group grid items-center gap-x-10 gap-y-3 py-6 focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_6fr_5fr]"
                  >
                    <Photo
                      name={insight.photo}
                      decorative
                      sizes="13rem"
                      className="aspect-[16/10] [--notch:1.75rem] max-sm:hidden"
                    />
                    <div>
                      <Meta insight={insight} />
                      <h2 className="mt-1 text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] leading-tight font-medium tracking-[-0.03em] group-hover:text-link">
                        {insight.title}
                      </h2>
                    </div>
                    <p className="text-muted-foreground sm:col-start-2 lg:col-start-3">
                      {insight.summary}
                    </p>
                  </Link>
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
