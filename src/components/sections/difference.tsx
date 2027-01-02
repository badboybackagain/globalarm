import { Arrow } from "@/components/ui/arrow";
import { Photo } from "@/components/ui/photo";
import { ReviewNote } from "@/components/ui/review-note";
import { differences } from "@/content/home";

/** Why GlobalARM: what a hard decision demands, answered line by line. */
export function Difference() {
  return (
    <section aria-labelledby="difference" className="py-section">
      <div className="mx-auto max-w-page px-gutter">
        <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="difference" className="text-subheading font-bold text-link">
              Why work with GlobalARM
            </h2>
            <p
              data-motion="ink"
              className="mt-4 text-[clamp(1.5rem,1.1rem+1.55vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.03em] text-pretty"
            >
              {differences.statement}
            </p>
          </div>
          <div className="lg:col-span-5">
            <Photo
              name="adviserDecision"
              decorative
              sizes="(min-width: 64rem) 38vw, 90vw"
              className="aspect-[16/10] [--notch:clamp(2.5rem,5vw,4.5rem)]"
            />
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 gap-x-16 pb-3 text-muted-foreground lg:grid"
          >
            <p className="col-span-5">What the decision brings with it</p>
            <p className="col-span-7 pl-10">How we work on it</p>
          </div>
          <dl className="border-t border-foreground">
            {differences.rows.map((row) => (
              <div
                key={row.need}
                className="grid gap-x-16 gap-y-2 border-b py-5 lg:grid-cols-12 lg:py-6"
              >
                <dt className="text-lg leading-snug font-bold lg:col-span-5">
                  {row.need}
                </dt>
                <dd className="relative pl-8 text-lg leading-snug lg:col-span-7 lg:pl-10">
                  <Arrow className="absolute top-1 left-0 size-4.5 text-link" />
                  {row.answer}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <ReviewNote>{differences.review}</ReviewNote>
          </div>
        </div>
      </div>
    </section>
  );
}
