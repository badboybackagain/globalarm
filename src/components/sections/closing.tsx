import { ArrowClip } from "@/components/ui/arrow-shape";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";

/** Last section of every page: one next step, and two ways to skip the form. */
export function Closing({
  heading = "What decision is in front of you?",
  label = "Discuss your requirement",
  service,
}: {
  heading?: string;
  label?: string;
  service?: string;
}) {
  const plain =
    "inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-current";
  return (
    <section
      aria-labelledby="closing"
      className="relative overflow-clip bg-highlight text-highlight-foreground"
    >
      <ArrowClip id="closing-arrow" />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 aspect-[36.232/33.691] h-[86%] bg-background/15"
        style={{ clipPath: "url(#closing-arrow)" }}
      />
      <div className="relative mx-auto max-w-page px-gutter py-section">
        <h2
          id="closing"
          data-motion="lines"
          className="max-w-[12em] text-title"
        >
          {heading}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed">
          A short description is enough to start. Please keep confidential
          documents for a later, secure exchange.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink
            tone="inkOnColor"
            href={service ? `/contact?service=${service}` : "/contact"}
          >
            {label}
          </ButtonLink>
          <a href={`mailto:${siteConfig.email}`} className={plain}>
            {siteConfig.email}
          </a>
          <a href={siteConfig.phones[0].href} className={plain}>
            {siteConfig.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
}
