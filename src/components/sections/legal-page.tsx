import { PageHeader } from "@/components/sections/page-header";
import { ReviewNote } from "@/components/ui/review-note";

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <main id="main">
      <PageHeader title={title} intro={intro}>
        <ReviewNote>Needs legal review before launch.</ReviewNote>
      </PageHeader>
      <div className="mx-auto max-w-page px-gutter pb-section">
        {sections.map((section) => (
          <section
            key={section.heading}
            className="grid gap-x-16 gap-y-3 border-t py-9 lg:grid-cols-12"
          >
            <h2 className="text-subheading font-bold lg:col-span-5">
              {section.heading}
            </h2>
            <div className="grid max-w-prose gap-4 lg:col-span-7">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
