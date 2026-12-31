import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { insights } from "@/content/insights";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Short, practical articles on corporate funding, due diligence, valuation, overseas borrowing, forensic investigation and virtual CFO support.",
  path: "/insights",
  review: insights.every((insight) => insight.review) ? "drafts" : undefined,
});

export default function Page() {
  if (!insights.length) notFound();
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Worth reading before you decide"
          intro="Short notes on the questions that come up before a loan, a deal, an investigation or a move abroad."
        >
          <ReviewNote>{insights[0].review}</ReviewNote>
        </PageHeader>
        <section aria-label="Articles" className="pb-section">
          <ul className="mx-auto grid max-w-page gap-x-16 gap-y-16 px-gutter lg:grid-cols-12">
            {insights.map((insight, index) => {
              // The lead runs wide; the rest alternate seven and five columns.
              const wide = index % 4 === 1 || index % 4 === 0;
              const lead = index === 0;
              return (
                <li
                  key={insight.slug}
                  className={cn(
                    lead
                      ? "lg:col-span-12"
                      : wide
                        ? "lg:col-span-7"
                        : "lg:col-span-5",
                  )}
                >
                  <Link
                    href={`/insights/${insight.slug}`}
                    className={cn(
                      "group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                      lead && "lg:grid lg:grid-cols-12 lg:gap-x-16",
                    )}
                  >
                    <div className={cn(lead && "lg:col-span-7")}>
                      <Photo
                        name={insight.photo}
                        decorative
                        sizes="(min-width: 64rem) 56vw, 90vw"
                        className={cn(
                          "aspect-[16/10]",
                          !lead && "lg:aspect-auto lg:h-[24rem]",
                        )}
                      />
                    </div>
                    <div
                      className={cn(
                        "pt-6",
                        lead && "lg:col-span-5 lg:self-center lg:pt-0",
                      )}
                    >
                      <h2
                        className={cn(
                          "font-medium tracking-[-0.03em] group-hover:text-link",
                          lead
                            ? "text-heading"
                            : "text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.12]",
                        )}
                      >
                        {insight.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-muted-foreground">
                        {insight.summary}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <Closing />
      </PageMotion>
    </main>
  );
}
