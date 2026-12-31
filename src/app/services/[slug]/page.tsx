import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import {
  PageHeader,
  type HeaderLayout,
} from "@/components/sections/page-header";
import {
  Considerations,
  EngagementSteps,
  Faqs,
  FeatureSection,
  PointList,
  RelatedServices,
  SituationsAndBenefits,
  SplitSection,
} from "@/components/sections/service-parts";
import { ButtonLink } from "@/components/ui/button-link";
import { ReviewNote } from "@/components/ui/review-note";
import {
  divisions,
  findDivision,
  findService,
  servicePath,
  services,
  servicesIn,
} from "@/content/services";
import type { Division, Service } from "@/content/types";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/** Services in one division share an opening, so the family is recognisable. */
const layouts: Record<string, HeaderLayout> = {
  "corporate-finance": "split",
  "international-finance": "ink",
  "transactions-valuation": "band",
  "risk-disputes": "ink",
  "strategic-finance": "split",
};

export function generateStaticParams() {
  return [...divisions, ...services].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = findService(slug) ?? findDivision(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.name,
    description: page.description,
    path: servicePath(slug),
    review: page.review,
  });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (service) return <ServicePage service={service} />;
  const division = findDivision(slug);
  if (division) return <DivisionPage division={division} />;
  notFound();
}

function ServicePage({ service }: { service: Service }) {
  const division = findDivision(service.division)!;
  return (
    <main id="main">
      <JsonLd
        data={serviceSchema({ ...service, path: servicePath(service.slug) })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Expertise", path: "/services" },
          { name: division.name, path: servicePath(division.slug) },
          { name: service.name, path: servicePath(service.slug) },
        ])}
      />
      <PageMotion>
        <PageHeader
          title={service.title}
          intro={service.help}
          photo={service.photo}
          layout={layouts[service.division]}
          trail={[
            { href: "/services", label: "Expertise" },
            { href: servicePath(division.slug), label: division.name },
          ]}
        >
          <ButtonLink
            href={`/contact?service=${service.slug}`}
            tone={layouts[service.division] === "ink" ? "emerald" : "ink"}
          >
            {service.cta.label}
          </ButtonLink>
        </PageHeader>
        <SplitSection id="challenge" heading={service.challenge.heading}>
          <div className="grid max-w-prose gap-5 text-lg leading-relaxed">
            {service.challenge.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SplitSection>
        <SplitSection id="scope" heading="What we can help with" tone="mist">
          <PointList points={service.scope} />
        </SplitSection>
        <FeatureSection feature={service.feature} />
        <SituationsAndBenefits
          situations={service.situations}
          benefits={service.benefits}
        />
        <EngagementSteps steps={service.approach} />
        <Considerations items={service.considerations} />
        <Faqs faqs={service.faqs} />
        <RelatedServices slugs={service.related} />
        <Closing {...service.cta} service={service.slug} />
      </PageMotion>
    </main>
  );
}

function DivisionPage({ division }: { division: Division }) {
  const children = servicesIn(division.slug);
  return (
    <main id="main">
      <JsonLd
        data={serviceSchema({ ...division, path: servicePath(division.slug) })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Expertise", path: "/services" },
          { name: division.name, path: servicePath(division.slug) },
        ])}
      />
      <PageMotion>
        <PageHeader
          title={division.title}
          intro={division.summary}
          photo={division.photo}
          layout="band"
          trail={[{ href: "/services", label: "Expertise" }]}
        >
          <ReviewNote>{division.review}</ReviewNote>
        </PageHeader>
        <SplitSection id="overview" heading={division.name}>
          <div className="grid max-w-prose gap-5 text-lg leading-relaxed">
            {division.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SplitSection>
        {children.length > 0 && (
          <section aria-labelledby="services" className="pb-section">
            <div className="mx-auto max-w-page px-gutter">
              <h2 id="services" className="text-subheading font-bold">
                Services in this area
              </h2>
              <ul className="mt-6 border-t">
                {children.map((service) => (
                  <li key={service.slug} className="border-b">
                    <Link
                      href={servicePath(service.slug)}
                      className="group grid items-baseline gap-x-16 gap-y-2 py-7 focus-visible:outline-2 focus-visible:outline-ring lg:grid-cols-12"
                    >
                      <span className="text-[clamp(1.625rem,1.2rem+1.4vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em] group-hover:text-link lg:col-span-7">
                        {service.name}
                      </span>
                      <span className="text-muted-foreground lg:col-span-5">
                        {service.summary}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <SplitSection id="scope" heading="What we can help with" tone="mist">
          <PointList points={division.scope} />
        </SplitSection>
        <section
          aria-labelledby="connection"
          className="bg-surface-ink py-section text-surface-ink-foreground"
        >
          <div className="mx-auto max-w-page px-gutter">
            <h2 id="connection" className="text-subheading">
              How it fits together
            </h2>
            <p className="mt-6 max-w-5xl text-[clamp(1.5rem,1.1rem+1.6vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.03em]">
              {division.connection}
            </p>
          </div>
        </section>
        <SplitSection id="considerations" heading="What to keep in mind">
          <ul className="grid max-w-prose gap-5 text-lg leading-relaxed">
            {division.considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </SplitSection>
        <Closing {...division.cta} service={division.slug} />
      </PageMotion>
    </main>
  );
}
