import { siteConfig } from "@/config/site";

/** Who GlobalARM is, for whom, and on whose experience. Confirmed facts only. */
export function Credentials() {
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
      aria-labelledby="credentials"
      className="bg-surface-deep surface-dark lg:bg-surface-ink"
    >
      <div className="mx-auto max-w-page px-gutter py-14 lg:py-20">
        <h2 id="credentials" className="max-w-[24em] text-heading">
          A corporate finance advisory firm, built on Rahul Dhongde’s
          24+&nbsp;years in the financial industry
        </h2>
        <dl className="mt-10 grid gap-x-16 gap-y-7 border-t pt-7 md:grid-cols-3 lg:mt-14">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="text-lg font-bold">{fact.term}</dt>
              <dd className="mt-1.5 text-muted-foreground">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
