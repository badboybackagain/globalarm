import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "The limits of the information on this website and of GlobalARM’s advisory role.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="Please read this before relying on anything on this website."
      sections={[
        {
          heading: "General information",
          body: [
            "The content here describes subjects and services in general terms. It does not take your circumstances into account and is not financial, legal, tax, investment or regulatory advice. Reading it, or contacting us, does not create an advisory relationship.",
          ],
        },
        {
          heading: "No promised outcome",
          body: [
            "Lenders, investors, regulators, courts and counterparties make their own decisions. GlobalARM does not guarantee funding, approval, interest rates, settlement terms, recovery, valuation or investment returns.",
          ],
        },
        {
          heading: "Regulated and reserved work",
          body: [
            "Some work may be carried out only by a licensed or appointed professional, such as an advocate, statutory auditor, registered valuer, merchant banker or registered investment adviser. Nothing here should be read as a claim to hold such a licence or appointment.",
          ],
        },
        {
          heading: "Changing rules",
          body: [
            "Law and regulation change. Check the current position with the relevant authority or a qualified adviser before acting.",
          ],
        },
        {
          heading: "Investments",
          body: [
            "Investments can fall as well as rise in value. Nothing on this website is an offer, solicitation or recommendation to buy or sell any security or financial product.",
          ],
        },
        {
          heading: "External websites",
          body: [
            "We provide links for convenience. We do not control those websites, and a link does not imply endorsement in either direction.",
          ],
        },
      ]}
    />
  );
}
