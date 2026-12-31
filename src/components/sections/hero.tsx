import Image from "next/image";

import { HeroMotion } from "@/components/motion/hero-motion";
import { ArrowClip } from "@/components/ui/arrow-shape";
import { ButtonLink } from "@/components/ui/button-link";
import { photos } from "@/content/photos";

export function Hero() {
  return (
    <HeroMotion>
      <section className="relative overflow-clip [--hero:clamp(36rem,calc(100svh-4.75rem),60rem)] lg:min-h-(--hero)">
        <ArrowClip id="hero-arrow" />
        <div className="relative z-10 mx-auto flex max-w-page flex-col px-gutter pt-10 lg:min-h-(--hero) lg:justify-between lg:pt-[clamp(2.5rem,7svh,5.5rem)] lg:pb-14">
          <h1 data-intro className="max-w-[9.6em] text-display">
            Financial clarity for pivotal business decisions
          </h1>
          <div className="mt-8 max-w-[25rem]">
            <p data-intro data-support className="text-lg leading-relaxed">
              GlobalARM Corporate Services helps businesses with financing,
              transactions, growth and cross-border finance, through careful,
              structured advice.
            </p>
            <div
              data-intro
              data-support
              className="mt-8 flex flex-col items-start gap-3"
            >
              <ButtonLink href="/contact">Discuss your requirement</ButtonLink>
              <ButtonLink href="/services" tone="outline">
                Explore our expertise
              </ButtonLink>
            </div>
          </div>
        </div>
        <div
          data-intro
          className="relative mt-10 ml-auto aspect-[36.232/33.691] w-[92vw] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[min(61vw,calc(var(--hero)*1.0754))]"
          style={{ clipPath: "url(#hero-arrow)" }}
        >
          <div data-layer className="absolute inset-0 bg-highlight" />
          <div data-layer className="absolute inset-0 bg-brand-teal" />
          <div data-layer className="absolute inset-0 overflow-hidden">
            <div data-photo className="absolute inset-0">
              <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
                <Image
                  src={photos.tower.src}
                  alt=""
                  fill
                  preload
                  quality={55}
                  fetchPriority="high"
                  sizes="(min-width: 64rem) 61vw, 92vw"
                  className="object-cover object-[50%_40%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </HeroMotion>
  );
}
