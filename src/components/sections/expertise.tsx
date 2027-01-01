import { ExpertisePanels } from "@/components/sections/expertise-panels";
import { divisions, servicePath, servicesIn } from "@/content/services";

// Without JavaScript the panels become a plain list with everything open.
const openAll = `
  [data-panels] { display: grid !important; height: auto !important; }
  [data-panels] h3 button { height: auto !important; }
  [data-panels] h3 button span { display: none; }
  [data-panel-body] {
    grid-template-rows: 1fr !important;
    position: relative !important;
    visibility: visible !important;
    opacity: 1 !important;
  }
`;

export function Expertise() {
  // One area is held back until it is approved.
  const countWord = divisions.length === 6 ? "Six" : "Five";
  return (
    <section aria-labelledby="expertise" className="py-section">
      <div className="mx-auto max-w-page px-gutter">
        <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-12">
          <h2 id="expertise" className="text-heading lg:col-span-7">
            {countWord} areas of advice that work as one
          </h2>
          <p className="text-lg text-muted-foreground lg:col-span-5">
            Most mandates touch more than one. Open an area to see its services.
          </p>
        </div>
        <div className="mt-9 lg:mt-12">
          <noscript>
            <style>{openAll}</style>
          </noscript>

          <ExpertisePanels
            areas={divisions.map((division) => ({
              slug: division.slug,
              name: division.name,
              summary: division.summary,
              photo: division.photo,
              href: servicePath(division.slug),
              services: servicesIn(division.slug).map((service) => ({
                href: servicePath(service.slug),
                label: service.name,
              })),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
