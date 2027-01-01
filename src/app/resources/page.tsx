import { PageMotion } from "@/components/motion/page-motion";
import { Closing } from "@/components/sections/closing";
import { PageHeader } from "@/components/sections/page-header";
import { Arrow } from "@/components/ui/arrow";
import { resourceGroups } from "@/content/resources";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Official resources",
  description:
    "Official Indian sources for banking, company law, securities, tax, trade and enforcement, collected in one place.",
  path: "/resources",
});

export default function Page() {
  return (
    <main id="main">
      <PageMotion>
        <PageHeader
          title="Official resources"
          tagline="Go to the source"
          intro="Rules change, and summaries go out of date. These are the official websites to check. Listing them does not mean they endorse or are connected with GlobalARM."
        />
        <div className="mx-auto max-w-page px-gutter pb-section">
          {resourceGroups.map((group) => (
            <section
              key={group.title}
              aria-labelledby={group.title}
              className="grid gap-x-16 gap-y-6 border-t py-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h2 id={group.title} className="text-subheading font-bold">
                  {group.title}
                </h2>
                <p className="mt-2 text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <ul className="lg:col-span-8">
                {group.links.map((link) => (
                  <li key={link.url} className="border-b first:border-t">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-6 py-4 focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <span>
                        <span className="block text-lg font-bold group-hover:text-link">
                          {link.name}
                        </span>
                        <span className="block text-muted-foreground">
                          {link.note}
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                      <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Closing heading="Need help applying a rule to your case?" />
      </PageMotion>
    </main>
  );
}
