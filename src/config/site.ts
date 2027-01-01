// Only facts confirmed by the client's documents or brief belong here.
// Every component reads contact details from this file.
export const siteConfig = {
  name: "GlobalARM Corporate Services",
  shortName: "GlobalARM",
  description:
    "Corporate finance, international finance, transaction, forensic and strategic advisory for businesses facing consequential financial decisions.",
  url: "https://www.globalarm.in",
  email: "rahul@globalarm.in",
  phones: [
    { label: "+91 94223 21513", href: "tel:+919422321513" },
    { label: "+91 88050 68007", href: "tel:+918805068007" },
  ],
  // Listed on the visiting card. Not confirmed as offices, so never call them that.
  cities: ["Pune", "Mumbai", "Dubai"],
} as const;
