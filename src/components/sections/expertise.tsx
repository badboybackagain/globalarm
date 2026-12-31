import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { SwapMotion } from "@/components/motion/swap-motion";
import { Arrow } from "@/components/ui/arrow";
import { ReviewNote } from "@/components/ui/review-note";
import { photos } from "@/content/photos";
import { divisions, servicePath, servicesIn } from "@/content/services";

export function Expertise() {
  // One area is held back in production until it is approved.
  const countWord = divisions.length === 6 ? "Six" : "Five";
  return (
    <section aria-labelledby="expertise" className="bg-surface-mist py-section">
      <div className="mx-auto max-w-page px-gutter">
        <h2
          id="expertise"
          data-motion="lines"
          className="max-w-[17em] text-heading"
        >
          {countWord} areas of advice, built to work together on one decision
        </h2>
        <Suspense>
          <SwapMotion className="mt-14 grid gap-x-16 lg:mt-20 lg:grid-cols-12">
            <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-28 h-[min(74svh,44rem)] overflow-hidden bg-surface-ink notch">
                {divisions.map((division, index) => (
                  <div
                    key={division.slug}
                    data-frame
                    className={`absolute inset-0 ${index ? "invisible" : ""}`}
                  >
                    <Image
                      src={photos[division.photo].src}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 40vw, 1px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              {divisions.map((division) => (
                <article
                  key={division.slug}
                  data-step
                  className="grid content-center border-b border-input/40 py-10 first:pt-0 last:border-b-0 lg:min-h-[52svh] lg:py-14"
                >
                  <Image
                    src={photos[division.photo].src}
                    alt=""
                    sizes="(min-width: 64rem) 1px, 90vw"
                    className="mb-7 aspect-[16/10] w-full object-cover notch [--notch:3.5rem] lg:hidden"
                  />
                  <h3 className="text-[clamp(1.625rem,1.2rem+1.4vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                    <Link
                      href={servicePath(division.slug)}
                      className="decoration-highlight decoration-2 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {division.name}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted-foreground">
                    {division.summary}
                  </p>
                  {division.review && (
                    <div className="mt-5">
                      <ReviewNote>{division.review}</ReviewNote>
                    </div>
                  )}
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {servicesIn(division.slug).map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={servicePath(service.slug)}
                          className="group flex min-h-11 items-center gap-3 font-bold hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          <Arrow className="size-3.5 text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </SwapMotion>
        </Suspense>
      </div>
    </section>
  );
}
