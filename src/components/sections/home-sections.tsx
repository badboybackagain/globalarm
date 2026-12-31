import Link from "next/link";
import { Suspense } from "react";

import {
  ObjectivesTabs,
  type ObjectiveView,
} from "@/components/sections/objectives";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { published } from "@/config/publication";
import { objectives, testimonials as allTestimonials } from "@/content/home";
import { insights } from "@/content/insights";
import { sectors } from "@/content/sectors";
import { findService, servicePath } from "@/content/services";

export function Objectives() {
  const views: ObjectiveView[] = objectives.map(
    ({ services, ...objective }) => ({
      ...objective,
      links: services.flatMap((slug) => {
        const service = findService(slug);
        return service
          ? [
              {
                href: servicePath(slug),
                label: service.name,
                summary: service.summary,
              },
            ]
          : [];
      }),
    }),
  );
  return (
    <section aria-labelledby="objectives" className="py-section">
      <div className="mx-auto max-w-page px-gutter">
        <h2 id="objectives" className="mb-10 text-subheading lg:mb-14">
          What do you need to do?
        </h2>
        {/* Boundaries let the browser start each block separately. */}
        <Suspense>
          <ObjectivesTabs objectives={views} />
        </Suspense>
      </div>
    </section>
  );
}

export function Leadership() {
  return (
    <section
      aria-labelledby="leadership"
      className="border-t bg-background pt-section"
    >
      <div className="mx-auto grid max-w-page gap-x-10 gap-y-10 px-gutter pb-section lg:grid-cols-12">
        <h2
          id="leadership"
          data-motion="lines"
          className="text-display lg:col-span-7"
        >
          Rahul Dhongde
        </h2>
        <div className="self-end lg:col-span-5">
          <p className="text-subheading">
            Finance consultant with over 24&nbsp;years in the financial
            industry.
          </p>
          <p className="mt-5 max-w-prose text-muted-foreground">
            Rahul advises entrepreneurs, growing companies and established
            businesses on corporate borrowing, strategic financial planning and
            risk. The work spans loan advisory, credit analysis and structuring,
            and the financial side of business growth.
          </p>
          <ButtonLink href="/about" tone="outline" className="mt-8">
            About GlobalARM
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function SectorsSection() {
  return (
    <section aria-labelledby="sectors" className="pb-section">
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-gutter lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-6">
          <Photo
            name="hall"
            decorative
            sizes="(min-width: 64rem) 48vw, 90vw"
            className="aspect-[4/3] lg:aspect-[5/6] lg:h-[min(86svh,48rem)] lg:w-full"
          />
        </div>
        <div className="self-center lg:col-span-6">
          <h2 id="sectors" data-motion="lines" className="text-heading">
            The sector decides which question comes first
          </h2>
          <ul className="mt-10 border-t">
            {sectors.map((sector) => (
              <li key={sector.slug} className="border-b">
                <Link
                  href={`/industries#${sector.slug}`}
                  className="group block py-5 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="text-subheading font-bold group-hover:text-link">
                    {sector.name}
                  </span>
                  <span className="mt-1 block text-muted-foreground">
                    {sector.questions[0]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const testimonials = published(allTestimonials);
  if (!testimonials.length) return null;
  const [lead, ...others] = testimonials;
  const credit = (item: typeof lead) => (
    <figcaption className="mt-6">
      <span className="font-bold">{item.role}</span>
      <span className="block text-muted-foreground">{item.organisation}</span>
    </figcaption>
  );
  return (
    <section
      aria-labelledby="testimonials"
      className="bg-surface-mist py-section"
    >
      <div className="mx-auto max-w-page px-gutter">
        <h2 id="testimonials" className="text-subheading">
          What clients have said
        </h2>
        <figure className="mt-8 max-w-6xl">
          <blockquote className="text-[clamp(1.625rem,1.1rem+1.9vw,3rem)] leading-[1.18] font-medium tracking-[-0.03em] text-pretty">
            <p>“{lead.quote}”</p>
          </blockquote>
          {credit(lead)}
        </figure>
        <div className="mt-16 grid gap-x-16 gap-y-12 border-t border-input/40 pt-12 lg:grid-cols-12">
          {others.map((item, index) => (
            <figure
              key={item.organisation}
              className={index ? "lg:col-span-5" : "lg:col-span-7"}
            >
              <blockquote className="text-lg leading-relaxed">
                <p>“{item.quote}”</p>
              </blockquote>
              {credit(item)}
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <ReviewNote>{lead.review}</ReviewNote>
        </div>
      </div>
    </section>
  );
}

export function InsightsSection() {
  if (!insights.length) return null;
  const [lead, ...others] = insights;
  return (
    <section aria-labelledby="insights" className="py-section">
      <div className="mx-auto max-w-page px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="insights" data-motion="lines" className="text-heading">
            Worth reading before you decide
          </h2>
          <Link
            href="/insights"
            className="py-2 font-bold text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            All insights
          </Link>
        </div>
        <div className="mt-6">
          <ReviewNote>{lead.review}</ReviewNote>
        </div>
        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <article className="lg:col-span-7">
            <Link
              href={`/insights/${lead.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Photo
                name={lead.photo}
                decorative
                sizes="(min-width: 64rem) 55vw, 90vw"
                className="aspect-[16/10]"
              />
              <h3 className="mt-6 max-w-xl text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] group-hover:text-link">
                {lead.title}
              </h3>
              <p className="mt-3 max-w-xl text-muted-foreground">
                {lead.summary}
              </p>
            </Link>
          </article>
          <ul className="border-t lg:col-span-5">
            {others.slice(0, 4).map((insight) => (
              <li key={insight.slug} className="border-b">
                <Link
                  href={`/insights/${insight.slug}`}
                  className="group block py-6 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <h3 className="text-subheading font-bold group-hover:text-link">
                    {insight.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {insight.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
