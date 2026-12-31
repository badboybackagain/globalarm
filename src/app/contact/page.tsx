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
        title="Tell us about the decision you are facing"
        intro="Say what you need, how soon, and what has already been tried. We can take it from there."
      />
      <section className="mx-auto grid max-w-page gap-x-16 gap-y-12 px-gutter pb-section lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-heading">Your enquiry</h2>
          <p className="mt-4 mb-10 max-w-prose border-l-2 border-highlight pl-4">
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
          className="self-start bg-surface-ink p-8 text-surface-ink-foreground lg:sticky lg:top-28 lg:col-span-4 lg:p-10"
        >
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
          <p className="mt-1 text-surface-ink-muted">
            {siteConfig.cities.join(", ")}
          </p>
          <p className="mt-7 border-t border-surface-ink-border pt-6 text-surface-ink-muted">
            For a sensitive matter, call first. Please do not put allegations or
            confidential records in an email.
          </p>
        </aside>
      </section>
    </main>
  );
}
