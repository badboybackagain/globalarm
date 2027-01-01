import { ButtonLink } from "@/components/ui/button-link";
import { Portrait } from "@/components/ui/portrait";
import { siteConfig } from "@/config/site";
import { leadership } from "@/content/leadership";

/**
 * Straight after the hero: who leads GlobalARM, whom it advises and where.
 * Confirmed facts only.
 */
export function Leadership() {
  const [first, second, third] = siteConfig.cities;
  const facts = [
    {
      term: "Who we advise",
      detail:
        "Promoters, directors, CFOs, investors, established companies and growing businesses",
    },
    {
      term: "What we do",
      detail:
        "Assess the position, compare the options, and coordinate the lenders, banks and specialists involved",
    },
    {
      term: "Where",
      detail: `${first}, ${second} and ${third}, and work that runs between them`,
    },
  ];
  return (
    <section
      aria-labelledby="leadership"
      className="bg-surface-teal surface-dark"
    >
      <div className="mx-auto grid max-w-page items-center gap-x-16 gap-y-7 px-gutter py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Portrait />
        </div>
        <div className="lg:col-span-8">
          <h2 id="leadership" className="text-heading">
            {leadership.name}
          </h2>
          <p className="mt-2 text-subheading text-link">
            {leadership.role}. {leadership.experience}.
          </p>
          <p className="mt-5 max-w-prose text-lg leading-relaxed">
            {leadership.biography[0]}
          </p>
          <dl className="mt-7 grid gap-x-10 gap-y-5 border-t pt-6 md:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-lg font-bold">{fact.term}</dt>
                <dd className="mt-1 text-muted-foreground">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/about" tone="outlineInk" className="mt-8">
            About GlobalARM
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
