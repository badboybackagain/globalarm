export type ResourceGroup = {
  title: string;
  description: string;
  links: { name: string; url: string; note: string }[];
};

// Supplied by the client. Listing a body does not imply any connection with it.
export const resourceGroups: ResourceGroup[] = [
  {
    title: "Finance and corporate regulation",
    description: "Banking, company law, securities and insolvency.",
    links: [
      {
        name: "Reserve Bank of India",
        url: "https://www.rbi.org.in",
        note: "Banking, foreign exchange and external borrowing",
      },
      {
        name: "Securities and Exchange Board of India",
        url: "https://www.sebi.gov.in",
        note: "Securities markets and intermediaries",
      },
      {
        name: "Ministry of Corporate Affairs",
        url: "https://www.mca.gov.in",
        note: "Company law, filings and company records",
      },
      {
        name: "Department of Financial Services",
        url: "https://financialservices.gov.in",
        note: "Banking, insurance and financial institutions policy",
      },
      {
        name: "National Company Law Tribunal",
        url: "https://nclt.gov.in",
        note: "Company and insolvency matters",
      },
    ],
  },
  {
    title: "Tax and trade",
    description: "Direct tax, GST, customs and foreign trade.",
    links: [
      {
        name: "Income Tax Department",
        url: "https://incometaxindia.gov.in",
        note: "Direct tax law and guidance",
      },
      {
        name: "Central Board of Indirect Taxes and Customs",
        url: "https://www.cbic.gov.in",
        note: "GST and customs",
      },
      {
        name: "Department of Revenue",
        url: "https://dor.gov.in",
        note: "Tax policy and administration",
      },
      {
        name: "Directorate General of Foreign Trade",
        url: "https://www.dgft.gov.in",
        note: "Import and export policy",
      },
      {
        name: "Indian Trade Portal",
        url: "https://indiantradeportal.in",
        note: "Tariffs and market information for exporters",
      },
    ],
  },
  {
    title: "Enforcement and governance",
    description: "Financial crime, vigilance and public information.",
    links: [
      {
        name: "Financial Intelligence Unit",
        url: "https://fiuindia.gov.in",
        note: "Reporting of suspicious transactions",
      },
      {
        name: "Serious Fraud Investigation Office",
        url: "https://sfio.gov.in",
        note: "Investigation of corporate fraud",
      },
      {
        name: "Directorate of Enforcement",
        url: "https://enforcementdirectorate.gov.in",
        note: "Foreign exchange and money-laundering law",
      },
      {
        name: "Central Bureau of Investigation",
        url: "https://cbi.gov.in",
        note: "Investigation agency",
      },
      {
        name: "Central Vigilance Commission",
        url: "https://cvc.gov.in",
        note: "Vigilance in public administration",
      },
      {
        name: "RTI Online",
        url: "https://rtionline.gov.in",
        note: "Right to information requests",
      },
    ],
  },
  {
    title: "News",
    description: "A newspaper, not a regulator.",
    links: [
      {
        name: "The Hindu BusinessLine",
        url: "https://www.thehindubusinessline.com",
        note: "Business and economic reporting",
      },
    ],
  },
];
