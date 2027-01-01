import Image from "next/image";

import { HeroMotion } from "@/components/motion/hero-motion";
import { ArrowClip } from "@/components/ui/arrow-shape";
import { ButtonLink } from "@/components/ui/button-link";
import { leadership } from "@/content/leadership";
import { photos } from "@/content/photos";

/**
 * The logo's arrow as a window. Two compositions: on wide screens it rises out of
 * a light page, on small ones it fills the lower half of an ocean-coloured screen.
 */
export function Hero() {
  return (
    <HeroMotion>
      <section className="relative overflow-clip bg-surface-ink text-surface-ink-foreground [--hero:clamp(35rem,calc(100svh-5.5rem),52rem)] lg:min-h-(--hero) lg:bg-background lg:text-foreground">
        <ArrowClip id="hero-arrow" />
        <div className="relative z-10 mx-auto flex max-w-page flex-col px-gutter pt-10 lg:min-h-(--hero) lg:justify-center lg:pt-10 lg:pb-12">
          <h1 className="max-w-[10.5em] text-display">
            Corporate finance for decisions that are hard to reverse
          </h1>
          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-surface-ink-muted lg:max-w-[27rem] lg:text-foreground">
            GlobalARM advises promoters, boards and CFOs on raising capital,
            cross-border finance, transactions, financial risk and strategy.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap lg:max-w-[20rem] xl:max-w-[34rem]">
            <ButtonLink href="/contact" tone="hero">
              Discuss your requirement
            </ButtonLink>
            <ButtonLink href="/services" tone="heroOutline">
              Explore our expertise
            </ButtonLink>
          </div>
          <p className="mt-8 max-w-[22rem] border-l-2 border-highlight pl-4 text-surface-ink-muted lg:mt-10 lg:text-muted-foreground">
            Led by{" "}
            <strong className="font-bold text-surface-ink-foreground lg:text-foreground">
              {leadership.name}
            </strong>
            , with over 24&nbsp;years in the financial industry.
          </p>
        </div>
        <div
          className="relative mt-2 -mr-[14vw] ml-auto aspect-[36.232/33.691] w-[106vw] sm:mr-0 sm:w-[80vw] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[min(59vw,calc(var(--hero)*1.0754))]"
          style={{ clipPath: "url(#hero-arrow)" }}
        >
          <div data-layer className="absolute inset-0 bg-highlight" />
          <div data-layer className="absolute inset-0 bg-brand-teal" />
          <div data-layer className="absolute inset-0 overflow-hidden">
            <div data-settle className="absolute inset-0">
              <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
                <Image
                  src={photos.tower.src}
                  alt=""
                  fill
                  preload
                  quality={55}
                  fetchPriority="high"
                  sizes="(min-width: 64rem) 59vw, 106vw"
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
