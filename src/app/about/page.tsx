import Link from "next/link";

import { PageMotion } from "@/components/motion/page-motion";
import { Approach } from "@/components/sections/approach";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { SplitSection } from "@/components/sections/service-parts";
import { Arrow } from "@/components/ui/arrow";
import { Portrait } from "@/components/ui/portrait";
import { siteConfig } from "@/config/site";
import { leadership } from "@/content/leadership";
import { divisions, servicePath } from "@/content/services";
import { JsonLd, organizationSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "GlobalARM Corporate Services advises businesses on finance, transactions, risk and cross-border growth, led by Rahul Dhongde’s 24+ years in the financial industry.",
  path: "/about",
});

// The four values come from the client's profile, in our words.
const principles = [
  {
    title: "The client’s position first",
    detail:
      "We start with what the company is trying to do and how it earns. A loan, a bond or a sale comes after that.",
  },
  {
    title: "Experience, used plainly",
    detail:
      "If a recommendation cannot be explained to the whole board, it is not ready.",
  },
  {
    title: "Ready to change course",
    detail:
      "Markets, rules and lenders move. The advice is reviewed when the facts behind it change.",
  },
  {
    title: "A view beyond one country",
    detail:
      "Capital, customers and owners cross borders. We look at a decision from each side.",
  },
  {
    title: "Risk said out loud",
    detail:
      "Every option has a cost and a way of going wrong. You should hear both before you choose.",
  },
  {
    title: "Discretion",
    detail:
      "Financial decisions are sensitive. We ask only for what each stage requires.",
  },
];

const roles = [
  {
    who: "GlobalARM",
    does: "Assesses the position, compares the options, recommends a route and keeps the parties to one timetable.",
  },
  {
    who: "You",
    does: "Supply the facts, set the limits, and make the decision.",
  },
  {
    who: "Independent professionals",
    does: "Lawyers, auditors, registered valuers and authorised banks carry out the work the law reserves for them, under their own appointment.",
  },
];

export default function Page() {
  const [first, second, third] = siteConfig.cities;
  return (
    <main id="main">
      <JsonLd data={organizationSchema} />
      <PageMotion>
        <PageHeader
          title="About GlobalARM"
          tagline="Advice for the decisions that shape a company"
          intro="GlobalARM Corporate Services advises businesses on finance, transactions, risk and growth, in India and across borders."
          photo="concourse"
          tone="teal"
        />
        <section
          aria-labelledby="leadership"
          className="bg-surface-ink py-section surface-dark"
        >
          <div className="mx-auto grid max-w-page items-center gap-x-16 gap-y-8 px-gutter lg:grid-cols-12">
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
              <div className="mt-6 grid gap-4 text-lg leading-relaxed">
                {leadership.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className="mt-8 text-subheading font-bold">Areas of work</h3>
              <ul className="mt-3 grid border-t sm:grid-cols-2 sm:gap-x-10">
                {leadership.areas.map((area) => (
                  <li key={area} className="border-b py-3">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section aria-labelledby="why" className="py-section">
          <div className="mx-auto grid max-w-page gap-x-16 gap-y-6 px-gutter lg:grid-cols-12">
            <h2 id="why" className="text-heading lg:col-span-6">
              Most important decisions do not fit one specialism
            </h2>
            <div className="grid gap-4 text-lg leading-relaxed lg:col-span-6">
              <p>
                Buying a company is a valuation question, a funding question and
                a due diligence question at once. Expanding overseas is a market
                decision until the first payment crosses a border.
              </p>
              <p>
                GlobalARM brings those subjects into one advisory relationship.
                We help owners and finance teams see the whole decision, choose
                a route, and coordinate the people who carry it out.
              </p>
            </div>
            <ul className="mt-4 grid gap-x-8 border-t sm:grid-cols-2 lg:col-span-12 lg:grid-cols-5">
              {divisions.map((division) => (
                <li key={division.slug} className="max-lg:border-b">
                  <Link
                    href={servicePath(division.slug)}
                    className="group flex min-h-14 items-center justify-between gap-3 font-bold hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {division.name}
                    <Arrow className="text-link" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section
          aria-labelledby="principles"
          className="bg-surface-mist py-section"
        >
          <div className="mx-auto max-w-page px-gutter">
            <h2 id="principles" className="text-heading">
              What guides the work
            </h2>
            <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
              {principles.map((point) => (
                <div
                  key={point.title}
                  className="border-t-2 border-foreground pt-4"
                >
                  <dt className="text-subheading font-bold">{point.title}</dt>
                  <dd className="mt-1 text-muted-foreground">{point.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section
          aria-labelledby="roles"
          className="bg-surface-deep py-section surface-dark"
        >
          <div className="mx-auto max-w-page px-gutter">
            <h2 id="roles" className="text-heading">
              Who does what
            </h2>
            <dl className="mt-8 grid gap-x-12 gap-y-7 lg:grid-cols-3">
              {roles.map((role) => (
                <div key={role.who} className="border-t pt-4">
                  <dt className="text-subheading font-bold text-link">
                    {role.who}
                  </dt>
                  <dd className="mt-1 text-lg">{role.does}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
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
