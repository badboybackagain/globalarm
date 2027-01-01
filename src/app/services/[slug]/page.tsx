import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import {
  isDark,
  PageHeader,
  type HeaderTone,
} from "@/components/sections/page-header";
import {
  Applications,
  ChallengeSection,
  DiagramSection,
  EngagementSteps,
  Faqs,
  FeatureSection,
  PointList,
  RelatedServices,
  ScopeSection,
  SplitSection,
} from "@/components/sections/service-parts";
import { Arrow } from "@/components/ui/arrow";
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

/**
 * Each area of advice has its own surfaces and its own order, so its pages read
 * as a family and differ from the others.
 */
type Look = { header: HeaderTone; diagram: HeaderTone; diagramFirst: boolean };
const looks: Record<string, Look> = {
  "corporate-finance": { header: "paper", diagram: "ink", diagramFirst: true },
  "international-finance": {
    header: "ink",
    diagram: "teal",
    diagramFirst: true,
  },
  "transactions-valuation": {
    header: "teal",
    diagram: "mist",
    diagramFirst: false,
  },
  "risk-disputes": { header: "deep", diagram: "deep", diagramFirst: false },
  "strategic-finance": { header: "mist", diagram: "teal", diagramFirst: false },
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
    title: "heading" in page ? page.heading : page.name,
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
  const look = looks[division.slug];
  const diagram = (
    <DiagramSection
      diagram={service.diagram}
      // A light diagram beside a mist section needs the plain page behind it.
      tone={look.diagram === "mist" ? "paper" : look.diagram}
    />
  );
  return (
    <main id="main">
      <JsonLd
        data={serviceSchema({
          ...service,
          name: service.heading,
          path: servicePath(service.slug),
        })}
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
          title={service.heading}
          tagline={service.title}
          intro={service.help}
          photo={service.photo}
          tone={look.header}
          trail={[
            { href: "/services", label: "Expertise" },
            { href: servicePath(division.slug), label: division.name },
          ]}
        >
          <ButtonLink
            href={`/contact?service=${service.slug}`}
            tone={isDark(look.header) ? "emerald" : "ink"}
          >
            {service.cta.label}
          </ButtonLink>
        </PageHeader>
        <ChallengeSection
          challenge={service.challenge}
          situations={service.situations}
        />
        {look.diagramFirst && diagram}
        <ScopeSection
          scope={service.scope}
          deliverables={service.deliverables}
          tone={look.diagramFirst ? "paper" : "mist"}
        />
        {!look.diagramFirst && diagram}
        <FeatureSection
          feature={service.feature}
          tone={look.diagramFirst ? "mist" : "paper"}
        />
        <EngagementSteps steps={service.approach} benefits={service.benefits} />
        <Applications items={service.applications} />
        <Faqs faqs={service.faqs} considerations={service.considerations} />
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
          title={division.name}
          tagline={division.title}
          intro={division.summary}
          photo={division.photo}
          wide
          trail={[{ href: "/services", label: "Expertise" }]}
        >
          <ReviewNote>{division.review}</ReviewNote>
        </PageHeader>
        <section aria-labelledby="overview" className="py-section">
          <div className="mx-auto grid max-w-page gap-x-16 gap-y-9 px-gutter lg:grid-cols-12">
            <div
              className={children.length ? "lg:col-span-5" : "lg:col-span-8"}
            >
              <h2 id="overview" className="text-heading">
                Where we start
              </h2>
              <div className="mt-5 grid gap-4 text-lg leading-relaxed">
                {division.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            {children.length > 0 && (
              <div className="lg:col-span-7">
                <h2 id="services" className="text-subheading font-bold">
                  Services in this area
                </h2>
                <ul className="mt-4 border-t">
                  {children.map((service) => (
                    <li key={service.slug} className="border-b">
                      <Link
                        href={servicePath(service.slug)}
                        className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span>
                          <span className="block text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] leading-tight font-medium tracking-[-0.03em] group-hover:text-link">
                            {service.name}
                          </span>
                          <span className="mt-1 block text-muted-foreground">
                            {service.summary}
                          </span>
                        </span>
                        <Arrow className="size-5 text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
        <SplitSection id="scope" heading="What we can help with" tone="mist">
          <PointList points={division.scope} />
        </SplitSection>
        <section
          aria-labelledby="connection"
          className="bg-surface-ink py-section surface-dark"
        >
          <div className="mx-auto grid max-w-page gap-x-16 gap-y-9 px-gutter lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="connection"
                className="text-subheading font-bold text-link"
              >
                How it fits together
              </h2>
              <p className="mt-4 text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] leading-[1.25] font-medium tracking-[-0.025em]">
                {division.connection}
              </p>
            </div>
            <div className="lg:col-span-5">
              <h2 className="text-subheading font-bold text-link">
                What to keep in mind
              </h2>
              <ul className="mt-4 grid gap-4 text-muted-foreground">
                {division.considerations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Closing {...division.cta} service={division.slug} />
      </PageMotion>
    </main>
  );
}
