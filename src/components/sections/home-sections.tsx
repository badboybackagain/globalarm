import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import {
  ObjectivesTabs,
  type ObjectiveView,
} from "@/components/sections/objectives";
import { PointList } from "@/components/sections/service-parts";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { published, showReviewContent } from "@/config/publication";
import { engagements, engagementTemplate } from "@/content/engagements";
import { leadership } from "@/content/leadership";
import { objectives, testimonials as allTestimonials } from "@/content/home";
import { insights } from "@/content/insights";
import { sectors } from "@/content/sectors";
import { findService, servicePath } from "@/content/services";
import { cn } from "@/lib/utils";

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
    <section
      aria-labelledby="objectives"
      className="bg-surface-mist py-section"
    >
      <div className="mx-auto max-w-page px-gutter">
        <h2 id="objectives" className="mb-8 text-heading lg:mb-12">
          Start from what you need to do
        </h2>
        {/* Boundaries let the browser start each block separately. */}
        <Suspense>
          <ObjectivesTabs objectives={views} />
        </Suspense>
      </div>
    </section>
  );
}

export function Engagements() {
  const cases = published(engagements);
  if (!cases.length) {
    // The agreed layout, for private review. It describes, and invents nothing.
    return showReviewContent ? (
      <section aria-labelledby="engagements" className="border-t py-section">
        <div className="mx-auto max-w-page px-gutter">
          <h2 id="engagements" className="text-heading">
            Selected engagements
          </h2>
          <div className="mt-4">
            <ReviewNote>
              No approved case studies yet. This is what each one must contain.
            </ReviewNote>
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {engagementTemplate.map((part) => (
              <div key={part.title} className="border-t-2 border-dashed pt-4">
                <dt className="text-lg font-bold">{part.title}</dt>
                <dd className="mt-1 text-muted-foreground">{part.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    ) : null;
  }
  return (
    <section aria-labelledby="engagements" className="border-t py-section">
      <div className="mx-auto max-w-page px-gutter">
        <h2 id="engagements" className="text-heading">
          Selected engagements
        </h2>
        {cases.map((item) => (
          <article
            key={item.slug}
            className="mt-10 grid gap-x-16 gap-y-6 border-t pt-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <Photo
                name={item.photo}
                decorative
                sizes="(min-width: 64rem) 38vw, 90vw"
                className="aspect-[4/3]"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-link">{item.sector}</p>
              <h3 className="mt-1 text-heading">{item.title}</h3>
              <PointList
                points={[
                  { title: "Challenge", detail: item.challenge },
                  { title: "Context", detail: item.context },
                  { title: "GlobalARM’s role", detail: item.role },
                  { title: "Approach", detail: item.approach },
                  { title: "Outcome", detail: item.outcome },
                ]}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Leadership() {
  const { portrait } = leadership;
  return (
    <section
      aria-labelledby="leadership"
      className="bg-surface-teal surface-dark"
    >
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-8 px-gutter py-section lg:grid-cols-12">
        <div className={portrait ? "lg:col-span-4" : "lg:col-span-5"}>
          {portrait && (
            <Image
              src={portrait}
              alt={leadership.name}
              sizes="(min-width: 64rem) 30vw, 90vw"
              className="mb-8 aspect-[4/5] object-cover notch"
            />
          )}
          <h2 id="leadership" className="text-display">
            {leadership.name}
          </h2>
          <p className="mt-4 text-subheading text-link">
            {leadership.role}. {leadership.experience}.
          </p>
        </div>
        <div className={portrait ? "lg:col-span-8" : "lg:col-span-7"}>
          <div className="grid gap-4 text-lg leading-relaxed">
            {leadership.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-7 grid border-t sm:grid-cols-2 sm:gap-x-10">
            {leadership.areas.map((area) => (
              <li key={area} className="border-b py-3 font-bold">
                {area}
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" tone="outlineInk" className="mt-8">
            About GlobalARM
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function SectorsSection() {
  const [lead, ...others] = sectors;
  // Small screens list the sectors as rows, so five photographs fit in two screens.
  const tile = (sector: (typeof sectors)[number], large = false) => (
    <Link
      href={`/industries#${sector.slug}`}
      className={cn(
        "group h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        large
          ? "flex flex-col"
          : "grid grid-cols-[6.5rem_1fr] items-center gap-x-5 sm:block",
      )}
    >
      <div className={large ? "grow" : undefined}>
        <Photo
          name={sector.photo}
          decorative
          sizes={
            large
              ? "(min-width: 64rem) 40vw, 90vw"
              : "(min-width: 64rem) 32vw, (min-width: 40rem) 45vw, 7rem"
          }
          fill={large}
          className={
            large
              ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[26rem]"
              : "aspect-square [--notch:1.5rem] sm:aspect-[16/9] sm:[--notch:2.5rem] lg:aspect-auto lg:h-46"
          }
        />
      </div>
      <div className={large ? "pt-4" : "sm:pt-4"}>
        <h3 className="flex items-center justify-between gap-4 text-subheading font-bold group-hover:text-link">
          {sector.name}
          <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </h3>
        <p className="mt-1 text-muted-foreground">{sector.questions[0]}</p>
      </div>
    </Link>
  );
  return (
    <section aria-labelledby="sectors" className="py-section">
      <div className="mx-auto max-w-page px-gutter">
        <h2 id="sectors" className="max-w-[20em] text-heading">
          The sector decides which question comes first
        </h2>
        <ul className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-9 lg:mt-12 lg:grid-cols-12">
          <li className="sm:col-span-2 lg:col-span-5 lg:row-span-2">
            {tile(lead, true)}
          </li>
          {others.map((sector, index) => (
            <li
              key={sector.slug}
              className={index % 2 ? "lg:col-span-3" : "lg:col-span-4"}
            >
              {tile(sector)}
            </li>
          ))}
        </ul>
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
        <div className="mt-10 grid gap-x-16 gap-y-10 border-t border-input/40 pt-10 lg:grid-cols-12">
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
          <h2 id="insights" className="text-heading">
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
