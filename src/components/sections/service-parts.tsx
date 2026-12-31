import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Arrow } from "@/components/ui/arrow";
import { ReviewNote } from "@/components/ui/review-note";
import { approach as homeApproach } from "@/content/home";
import { findDivision, findService, servicePath } from "@/content/services";
import type { Feature, Point } from "@/content/types";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-page px-gutter";

/** A heading on the left, everything else on the right. */
export function SplitSection({
  heading,
  id,
  tone = "plain",
  children,
}: {
  heading: string;
  id: string;
  tone?: "plain" | "mist";
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-section", tone === "mist" && "bg-surface-mist")}
    >
      <div className={cn(wrap, "grid gap-x-16 gap-y-8 lg:grid-cols-12")}>
        <h2 id={id} data-motion="lines" className="text-heading lg:col-span-5">
          {heading}
        </h2>
        <div className="lg:col-span-7">{children}</div>
      </div>
    </section>
  );
}

export function PointList({ points }: { points: Point[] }) {
  return (
    <dl className="border-t border-input/40">
      {points.map((point) => (
        <div
          key={point.title}
          className="grid gap-x-8 gap-y-1 border-b border-input/40 py-5 sm:grid-cols-[2fr_3fr]"
        >
          <dt className="text-lg leading-snug font-bold">{point.title}</dt>
          <dd className="text-muted-foreground">{point.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeatureSection({ feature }: { feature: Feature }) {
  const heading = (
    <>
      <h2 id="feature" data-motion="lines" className="max-w-3xl text-heading">
        {feature.heading}
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-surface-ink-muted">
        {feature.intro}
      </p>
    </>
  );
  return (
    <section
      aria-labelledby="feature"
      className="bg-surface-ink py-section text-surface-ink-foreground"
    >
      <div className={wrap}>
        {heading}
        {feature.kind === "compare" && (
          <div className="mt-14 grid gap-y-12 lg:grid-cols-2">
            {feature.columns.map((column, index) => (
              <div
                key={column.title}
                className={cn(
                  index
                    ? "border-t border-surface-ink-border pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
                    : "lg:pr-14",
                )}
              >
                <h3 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight font-medium tracking-[-0.03em]">
                  {column.title}
                </h3>
                <p className="mt-2 text-lg text-surface-ink-muted">
                  {column.summary}
                </p>
                <ul className="mt-7 grid gap-4">
                  {column.items.map((item) => (
                    <li key={item} className="flex gap-4">
                      <Arrow className="mt-1.5 text-highlight" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {feature.kind === "lenses" && (
          <dl className="mt-14 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
            {feature.items.map((item, index) => (
              <div
                key={item.title}
                className={cn(
                  // Five items sit three over two, six sit three over three.
                  "lg:col-span-2",
                  feature.items.length === 5 && index >= 3 && "lg:col-span-3",
                )}
              >
                <dt className="text-subheading font-bold">{item.title}</dt>
                <dd className="mt-2 max-w-md text-surface-ink-muted">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {feature.kind === "sequence" && (
          <ol className="mt-12">
            {feature.items.map((item, index) => (
              <li
                key={item.title}
                // Each step starts a little further right, as the arrow does.
                className="grid gap-x-8 gap-y-1 border-t border-surface-ink-border py-6 sm:grid-cols-[3rem_14rem_1fr] lg:ml-(--indent)"
                style={
                  { "--indent": `${index * 3.5}rem` } as React.CSSProperties
                }
              >
                <span className="font-bold text-highlight tabular-nums">
                  {index + 1}
                </span>
                <h3 className="text-subheading font-bold">{item.title}</h3>
                <p className="max-w-xl text-surface-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export function SituationsAndBenefits({
  situations,
  benefits,
}: {
  situations: string[];
  benefits: string[];
}) {
  return (
    <section aria-labelledby="situations" className="py-section">
      <div className={cn(wrap, "grid gap-x-16 gap-y-16 lg:grid-cols-12")}>
        <div className="lg:col-span-7">
          <h2 id="situations" data-motion="lines" className="text-heading">
            When this is useful
          </h2>
          <ul className="mt-9 grid gap-6">
            {situations.map((situation) => (
              <li key={situation} className="flex gap-5 text-subheading">
                <Arrow className="mt-1.5 size-5 text-link" />
                {situation}
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start bg-surface-mist p-8 lg:col-span-5 lg:p-11">
          <h2 className="text-subheading font-bold">What it should give you</h2>
          <ul className="mt-5 grid gap-4 text-muted-foreground">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EngagementSteps({ steps }: { steps: Point[] }) {
  return (
    <section aria-labelledby="engagement" className="pb-section">
      <div className={wrap}>
        <h2 id="engagement" data-motion="lines" className="text-heading">
          How an engagement would run
        </h2>
        <div className="mt-5">
          <ReviewNote>{homeApproach.review}</ReviewNote>
        </div>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-foreground pt-4">
              <h3 className="text-subheading font-bold">
                <span className="mr-3 text-link tabular-nums">{index + 1}</span>
                {step.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Considerations({ items }: { items: string[] }) {
  return (
    <SplitSection
      id="considerations"
      heading="What to keep in mind"
      tone="mist"
    >
      <ul className="grid max-w-prose gap-5 text-lg leading-relaxed">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </SplitSection>
  );
}

export function Faqs({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <SplitSection id="faqs" heading="Questions people ask first">
      <Accordion hiddenUntilFound className="border-t">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-subheading">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-prose text-muted-foreground">
              <p>{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SplitSection>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const related = slugs.flatMap((slug) => findService(slug) ?? []);
  if (!related.length) return null;
  return (
    <section aria-labelledby="related" className="pb-section">
      <div className={wrap}>
        <h2 id="related" className="text-subheading font-bold">
          Often considered together
        </h2>
        <ul className="mt-6 grid border-t lg:grid-cols-3">
          {related.map((service, index) => (
            <li
              key={service.slug}
              className={cn(
                "border-b lg:border-b-0",
                index > 0 && "lg:border-l",
              )}
            >
              <Link
                href={servicePath(service.slug)}
                className={cn(
                  "group block h-full py-7 focus-visible:outline-2 focus-visible:outline-ring lg:pr-8",
                  index > 0 && "lg:pl-8",
                )}
              >
                <span className="flex items-start justify-between gap-4 text-subheading group-hover:text-link">
                  {service.name}
                  <Arrow className="mt-1.5 text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-2 block text-muted-foreground">
                  {service.summary}
                </span>
                <span className="sr-only">
                  {" "}
                  Part of {findDivision(service.division)?.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
