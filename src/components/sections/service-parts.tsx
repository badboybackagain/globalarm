import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DiagramFigure } from "@/components/sections/diagram";
import { isDark, type HeaderTone } from "@/components/sections/page-header";
import { Arrow } from "@/components/ui/arrow";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { approach as homeApproach } from "@/content/home";
import { sectors } from "@/content/sectors";
import { findDivision, findService, servicePath } from "@/content/services";
import type { Diagram, Feature, Point } from "@/content/types";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-page px-gutter";

const surface: Record<HeaderTone, string> = {
  paper: "",
  mist: "bg-surface-mist",
  ink: "bg-surface-ink surface-dark",
  deep: "bg-surface-deep surface-dark",
  teal: "bg-surface-teal surface-dark",
};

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
        <h2 id={id} className="text-heading lg:col-span-5">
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

/** Diagram on the surface that belongs to its area of advice. */
export function DiagramSection({
  diagram,
  tone,
}: {
  diagram: Diagram;
  tone: HeaderTone;
}) {
  return (
    <section
      aria-labelledby="diagram"
      className={cn(
        "py-section",
        surface[tone],
        isDark(tone)
          ? "[--node:rgb(246_248_247/0.08)]"
          : "[--node:var(--card)]",
      )}
    >
      <div className={wrap}>
        <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-12">
          <h2 id="diagram" className="text-heading lg:col-span-6">
            {diagram.heading}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            {diagram.intro}
          </p>
        </div>
        <div className="mt-9 lg:mt-12">
          <DiagramFigure diagram={diagram} />
        </div>
      </div>
    </section>
  );
}

/** The problem beside the moments when people usually call. */
export function ChallengeSection({
  challenge,
  situations,
}: {
  challenge: { heading: string; body: string[] };
  situations: string[];
}) {
  return (
    <section aria-labelledby="challenge" className="py-section">
      <div className={cn(wrap, "grid gap-x-16 gap-y-10 lg:grid-cols-12")}>
        <div className="lg:col-span-6">
          <h2 id="challenge" className="text-heading">
            {challenge.heading}
          </h2>
          <div className="mt-5 grid gap-4 text-lg leading-relaxed">
            {challenge.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <h3 className="text-subheading font-bold">When companies call us</h3>
          <ul className="mt-4 border-t">
            {situations.map((situation) => (
              <li key={situation} className="flex gap-4 border-b py-4 text-lg">
                <Arrow className="mt-1.5 text-link" />
                {situation}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** What the work covers, and what is in your hands afterwards. */
export function ScopeSection({
  scope,
  deliverables,
  tone,
}: {
  scope: Point[];
  deliverables: string[];
  tone: "paper" | "mist";
}) {
  return (
    <section
      aria-labelledby="scope"
      className={cn("py-section", surface[tone])}
    >
      <div className={cn(wrap, "grid gap-x-16 gap-y-10 lg:grid-cols-12")}>
        <div className="lg:col-span-7">
          <h2 id="scope" className="mb-6 text-heading">
            What we can help with
          </h2>
          <PointList points={scope} />
        </div>
        <div className="self-start bg-surface-ink p-6 surface-dark sm:p-8 lg:sticky lg:top-28 lg:col-span-5 lg:p-10">
          <h3 className="text-subheading font-bold">What you should receive</h3>
          <ul className="mt-4 border-t">
            {deliverables.map((item) => (
              <li key={item} className="border-b py-3.5 leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The comparison, set of lenses or sequence that is particular to a service. */
export function FeatureSection({
  feature,
  tone,
}: {
  feature: Feature;
  tone: "paper" | "mist";
}) {
  return (
    <section
      aria-labelledby="feature"
      className={cn("py-section", surface[tone])}
    >
      <div className={wrap}>
        <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-12">
          <h2 id="feature" className="text-heading lg:col-span-6">
            {feature.heading}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            {feature.intro}
          </p>
        </div>
        {feature.kind === "compare" && (
          <div className="mt-9 grid gap-x-1 gap-y-1 lg:mt-12 lg:grid-cols-2">
            {feature.columns.map((column, index) => (
              <div
                key={column.title}
                className={cn(
                  "p-6 sm:p-9",
                  index
                    ? "bg-surface-teal surface-dark"
                    : "bg-surface-ink surface-dark",
                )}
              >
                <h3 className="text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] leading-tight font-medium tracking-[-0.03em]">
                  {column.title}
                </h3>
                <p className="mt-2 text-lg text-muted-foreground">
                  {column.summary}
                </p>
                <ul className="mt-5 border-t">
                  {column.items.map((item) => (
                    <li key={item} className="border-b py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {feature.kind === "lenses" && (
          <dl className="mt-9 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-6">
            {feature.items.map((item, index) => (
              <div
                key={item.title}
                className={cn(
                  // Five items sit three over two, six sit three over three.
                  "border-t-2 border-foreground pt-4 lg:col-span-2",
                  feature.items.length === 5 && index >= 3 && "lg:col-span-3",
                )}
              >
                <dt className="text-subheading font-bold">{item.title}</dt>
                <dd className="mt-1 max-w-md text-muted-foreground">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {feature.kind === "sequence" && (
          <ol className="mt-9 border-b lg:mt-12">
            {feature.items.map((item, index) => (
              <li
                key={item.title}
                className="grid gap-x-8 gap-y-1 border-t py-4 sm:grid-cols-[2rem_15rem_1fr]"
              >
                <span className="text-subheading font-bold text-link tabular-nums">
                  {index + 1}
                </span>
                <h3 className="text-subheading font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/** Four stages, and what they are meant to achieve. */
export function EngagementSteps({
  steps,
  benefits,
}: {
  steps: Point[];
  benefits: string[];
}) {
  return (
    <section aria-labelledby="engagement" className="py-section">
      <div className={wrap}>
        <h2 id="engagement" className="text-heading">
          How an engagement would run
        </h2>
        <div className="mt-4">
          <ReviewNote>{homeApproach.review}</ReviewNote>
        </div>
        <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-foreground pt-4">
              <h3 className="text-subheading font-bold">
                <span className="mr-3 text-link tabular-nums">{index + 1}</span>
                {step.title}
              </h3>
              <p className="mt-1 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-x-8 gap-y-3 lg:grid-cols-4">
          <h3 className="text-lg font-bold">What it is for</h3>
          <ul className="grid gap-x-8 gap-y-3 text-lg leading-snug lg:col-span-3 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="border-l-2 border-highlight pl-4">
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Where the service applies. Typical uses, not past engagements. */
export function Applications({
  items,
}: {
  items: { sector: string; detail: string }[];
}) {
  return (
    <section aria-labelledby="applications" className="pb-section">
      <div className={wrap}>
        <h2 id="applications" className="text-heading">
          Where it applies
        </h2>
        <ul className="mt-7 grid gap-x-8 gap-y-8 md:grid-cols-2">
          {items.map((item) => {
            const sector = sectors.find(({ slug }) => slug === item.sector)!;
            return (
              <li key={item.sector}>
                <Link
                  href={`/industries#${sector.slug}`}
                  className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-7 lg:grid-cols-[13rem_minmax(0,1fr)]"
                >
                  <Photo
                    name={sector.photo}
                    decorative
                    sizes="13rem"
                    className="aspect-square [--notch:1.5rem] sm:aspect-[4/3] sm:[--notch:2.25rem]"
                  />
                  <span>
                    <span className="block text-subheading font-bold group-hover:text-link">
                      {sector.name}
                    </span>
                    <span className="mt-1 block text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Questions first, with the limits of the work beside them. */
export function Faqs({
  faqs,
  considerations,
}: {
  faqs: { question: string; answer: string }[];
  considerations: string[];
}) {
  return (
    <section aria-labelledby="faqs" className="bg-surface-mist py-section">
      <div className={cn(wrap, "grid gap-x-16 gap-y-10 lg:grid-cols-12")}>
        <div className="lg:col-span-7">
          <h2 id="faqs" className="mb-6 text-heading">
            Questions people ask first
          </h2>
          <Accordion hiddenUntilFound className="border-t border-input/40">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.question}
                value={faq.question}
                className="border-input/40"
              >
                <AccordionTrigger className="text-subheading">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-prose text-muted-foreground">
                  <p>{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="self-start bg-card p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <h2 id="considerations" className="text-subheading font-bold">
            What to keep in mind
          </h2>
          <ul className="mt-4 grid gap-3.5">
            {considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const related = slugs.flatMap((slug) => findService(slug) ?? []);
  if (!related.length) return null;
  return (
    <section aria-labelledby="related" className="py-section">
      <div className={wrap}>
        <h2 id="related" className="text-heading">
          Often considered together
        </h2>
        <ul className="mt-7 grid border-t lg:grid-cols-3">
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
