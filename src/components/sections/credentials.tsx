import { siteConfig } from "@/config/site";

export function Credentials() {
  const [first, second, third] = siteConfig.cities;
  return (
    <section
      aria-labelledby="credentials"
      className="bg-surface-ink text-surface-ink-foreground"
    >
      <div className="mx-auto grid max-w-page gap-x-10 gap-y-14 px-gutter py-section lg:grid-cols-12">
        <h2
          id="credentials"
          data-motion="lines"
          className="text-heading lg:col-span-8"
        >
          Rahul Dhongde brings over 24&nbsp;years of financial-industry
          experience to decisions that are hard to reverse
        </h2>
        <dl className="grid content-end gap-8 lg:col-span-3 lg:col-start-10">
          <div>
            <dt className="font-bold">Who we advise</dt>
            <dd className="mt-1 text-surface-ink-muted">
              Promoters, boards, CFOs, investors and established companies
            </dd>
          </div>
          <div>
            <dt className="font-bold">What we cover</dt>
            <dd className="mt-1 text-surface-ink-muted">
              Corporate and international finance, transactions, forensics and
              financial strategy
            </dd>
          </div>
          <div>
            <dt className="font-bold">Cities</dt>
            <dd className="mt-1 text-surface-ink-muted">
              {first}, {second} and {third}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
