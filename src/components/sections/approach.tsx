import { Suspense } from "react";

import { StairMotion } from "@/components/motion/stair-motion";
import { ReviewNote } from "@/components/ui/review-note";
import { approach } from "@/content/home";

// Each step stands this much higher than the one before it, on wide screens.
const RISE = 2.75;

export function Approach() {
  const last = approach.steps.length - 1;
  return (
    <section aria-labelledby="approach" className="bg-surface-mist py-section">
      <div className="mx-auto max-w-page px-gutter">
        <div className="relative z-10 max-w-2xl lg:-mb-16">
          <h2 id="approach" className="text-heading">
            How an engagement moves forward
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
            The work changes, but the order rarely does. Each stage ends with
            something you can use, whether or not you go further.
          </p>
          <div className="mt-6">
            <ReviewNote>{approach.review}</ReviewNote>
          </div>
        </div>
        <Suspense>
          <StairMotion>
            <ol className="mt-12 lg:mt-0 lg:grid lg:grid-cols-6">
              {approach.steps.map((step, index) => (
                <li
                  key={step.title}
                  data-stair
                  className="relative grid grid-cols-[3rem_1fr] border-t-2 border-foreground py-5 lg:block lg:border-t-0 lg:py-0 lg:pr-6 lg:pl-5"
                >
                  <div
                    className="hidden lg:block"
                    style={{ height: `${(last - index) * RISE}rem` }}
                  />
                  <div className="contents lg:relative lg:block">
                    <span
                      data-tread
                      aria-hidden="true"
                      className="absolute -left-5 hidden h-0.5 w-[calc(100%+2.75rem)] origin-left bg-foreground lg:block"
                    />
                    {index > 0 && (
                      <span
                        data-riser
                        aria-hidden="true"
                        className="absolute -left-5 hidden w-0.5 origin-bottom bg-foreground lg:block"
                        style={{ height: `${RISE}rem` }}
                      />
                    )}
                    <p className="font-bold text-link tabular-nums lg:pt-5">
                      {index + 1}
                    </p>
                    <div className="lg:mt-3">
                      <h3 className="text-subheading font-bold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        {step.detail}
                      </p>
                      <p className="mt-3 border-l-2 border-highlight pl-3 leading-snug">
                        {step.output}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </StairMotion>
        </Suspense>
      </div>
    </section>
  );
}
