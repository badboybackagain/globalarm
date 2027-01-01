import { PageHeader } from "@/components/sections/page-header";
import {
  ContactForm,
  type ServiceGroup,
} from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";
import { divisions, servicesIn } from "@/content/services";
import { JsonLd, organizationSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Discuss a financing, transaction, valuation, cross-border or forensic requirement with GlobalARM Corporate Services by email or phone.",
  path: "/contact",
});

const next = [
  "A first conversation about the decision, the timing and who is involved.",
  "If we are not the right adviser, we say so.",
  "If we are, the scope, fee basis and way of exchanging documents are agreed in writing before work starts.",
];

const large =
  "inline-block py-1 text-subheading underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-highlight";

export default function Page() {
  const groups: ServiceGroup[] = [
    ...divisions.map((division) => ({
      label: division.name,
      options: [
        ...servicesIn(division.slug).map((service) => ({
          value: service.slug,
          label: service.name,
        })),
        { value: division.slug, label: `${division.name} (general)` },
      ],
    })),
    { label: "Other", options: [{ value: "other", label: "Something else" }] },
  ];
  return (
    <main id="main">
      <JsonLd data={organizationSchema} />
      <PageHeader
        title="Discuss your requirement"
        tagline="Tell us about the decision in front of you"
        intro="Say what you need, how soon, and what has already been tried. A few sentences are enough."
        tone="mist"
      />
      <section className="mx-auto grid max-w-page gap-x-16 gap-y-12 px-gutter py-section lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-heading">Your enquiry</h2>
          <p className="mt-4 mb-8 max-w-prose border-l-2 border-highlight pl-4">
            This form is a preview. It checks your details and prepares an email
            for you to send yourself. It does not send or store anything.
          </p>
          <noscript>
            <p className="mb-8 font-bold">
              The form needs JavaScript. Please email or call instead.
            </p>
          </noscript>
          <ContactForm groups={groups} />
        </div>
        <aside
          aria-label="Contact details"
          className="grid gap-8 self-start lg:sticky lg:top-28 lg:col-span-4"
        >
          <div className="bg-surface-ink p-7 surface-dark lg:p-9">
            <h2 className="font-bold">Email</h2>
            <a href={`mailto:${siteConfig.email}`} className={large}>
              {siteConfig.email}
            </a>
            <h2 className="mt-7 font-bold">Phone</h2>
            <ul>
              {siteConfig.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className={large}>
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 font-bold">Cities</h2>
            <p className="mt-1 text-muted-foreground">
              {siteConfig.cities.join(", ")}
            </p>
            <p className="mt-7 border-t pt-6 text-muted-foreground">
              For a sensitive matter, call first. Please do not put allegations
              or confidential records in an email.
            </p>
          </div>
          <div>
            <h2 className="text-subheading font-bold">What happens next</h2>
            <ol className="mt-3 border-t">
              {next.map((step, index) => (
                <li key={step} className="flex gap-4 border-b py-3.5">
                  <span className="font-bold text-link tabular-nums">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </main>
  );
}
