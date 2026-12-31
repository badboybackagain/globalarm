import { PageMotion } from "@/components/motion/page-motion";
import { Approach } from "@/components/sections/approach";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { PointList, SplitSection } from "@/components/sections/service-parts";
import { siteConfig } from "@/config/site";
import { JsonLd, organizationSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "GlobalARM Corporate Services advises businesses on finance, transactions, risk and cross-border growth, led by Rahul Dhongde’s 24+ years in the financial industry.",
  path: "/about",
});

const principles = [
  {
    title: "The business before the instrument",
    detail:
      "A loan, a bond or a sale is a means. We start with what the company is trying to do and how it earns.",
  },
  {
    title: "Risk said out loud",
    detail:
      "Every option has a cost and a way of going wrong. You should hear both before you choose.",
  },
  {
    title: "Plain language",
    detail:
      "If a recommendation cannot be explained to the whole board, it is not ready.",
  },
  {
    title: "The right professional for each part",
    detail:
      "Where work needs a lawyer, auditor, registered valuer or authorised bank, we say so and coordinate with them.",
  },
  {
    title: "Discretion",
    detail:
      "Financial decisions are sensitive. We ask only for the information a stage requires.",
  },
];

export default function Page() {
  const [first, second, third] = siteConfig.cities;
  return (
    <main id="main">
      <JsonLd data={organizationSchema} />
      <PageMotion>
        <PageHeader
          title="Advice for the decisions that shape a company"
          intro="GlobalARM Corporate Services works with businesses on finance, transactions, risk and growth, in India and across borders."
          photo="arch"
          layout="band"
        />
        <SplitSection
          id="why"
          heading="Most important decisions do not fit one specialism"
        >
          <div className="grid max-w-prose gap-5 text-lg leading-relaxed">
            <p>
              Buying a company is a valuation question, a funding question and a
              due diligence question at once. Expanding overseas is a market
              decision until the first payment crosses a border.
            </p>
            <p>
              GlobalARM brings those subjects into one advisory relationship. We
              help owners and finance teams see the whole decision, choose a
              route, and coordinate the lenders, counsel and specialists who
              carry it out.
            </p>
          </div>
        </SplitSection>
        <section
          aria-labelledby="leadership"
          className="bg-surface-ink py-section text-surface-ink-foreground"
        >
          <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-gutter lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="leadership" data-motion="lines" className="text-display">
                Rahul Dhongde
              </h2>
              <p className="mt-6 text-subheading text-highlight">
                Over 24&nbsp;years in the financial industry
              </p>
            </div>
            <div className="grid content-end gap-5 text-lg leading-relaxed text-surface-ink-muted lg:col-span-5">
              <p>
                Rahul Dhongde is a finance consultant who works with
                entrepreneurs, growing companies and established businesses.
              </p>
              <p>
                Areas of work include corporate borrowing, loan structuring and
                syndication, credit analysis, business expansion and strategic
                financial planning, with close attention to risk.
              </p>
              <p>
                The approach is practical: understand the company, look at the
                numbers without optimism, and set out choices that management
                can act on.
              </p>
            </div>
          </div>
        </section>
        <SplitSection id="principles" heading="How we try to work" tone="mist">
          <PointList points={principles} />
        </SplitSection>
        <Approach />
        <SplitSection id="cities" heading={`${first}, ${second}, ${third}`}>
          <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
            Write or call to discuss work in, or between, any of these cities.
            Meetings are by appointment.
          </p>
        </SplitSection>
        <Closing />
      </PageMotion>
    </main>
  );
}
