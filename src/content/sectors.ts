import type { PhotoKey } from "@/content/photos";

export type Sector = {
  slug: string;
  name: string;
  summary: string;
  questions: string[];
  services: string[];
  photo?: PhotoKey;
};

// Written as the questions a sector faces, not as a claim about past clients.
export const sectors: Sector[] = [
  {
    slug: "infrastructure",
    name: "Infrastructure",
    summary:
      "Long projects, large commitments and payment that arrives in stages. Small delays have large financial effects.",
    questions: [
      "Does the repayment schedule survive a six-month delay?",
      "How are guarantees and retention money affecting working capital?",
      "Which claims are worth pursuing, and what are they worth?",
    ],
    services: ["loan-syndication", "debt-restructuring", "dispute-advisory"],
    photo: "span",
  },
  {
    slug: "engineering",
    name: "Engineering",
    summary:
      "Order-driven businesses, often organised as groups, where growth means more entities, more facilities and more complexity.",
    questions: [
      "Would the group be simpler and stronger with fewer companies?",
      "Which contracts earn a margin after the cost of funds?",
      "How should an overseas order be financed and hedged?",
    ],
    services: ["mergers-acquisitions", "virtual-cfo", "fema-advisory"],
    photo: "gable",
  },
  {
    slug: "manufacturing-dairy",
    name: "Manufacturing & dairy",
    summary:
      "Capital goes into plant and stock before it comes back as revenue. In dairy, supply is daily and shelf life is short.",
    questions: [
      "What does the next line or plant really cost to reach steady cash?",
      "How much cash is held in stock and receivables?",
      "What is the business worth to a strategic buyer?",
    ],
    services: [
      "manufacturing-consulting",
      "gst-advisory",
      "enterprise-valuation",
    ],
    photo: "hall",
  },
  {
    slug: "financial-institutions",
    name: "Lenders, NBFCs & fintech",
    summary:
      "Regulated or closely watched businesses whose product is trust, and whose losses can hide in the detail.",
    questions: [
      "Can we rely on what this borrower has told us?",
      "Are onboarding checks finding what they should?",
      "How will investors value a young loan book?",
    ],
    services: [
      "corporate-due-diligence",
      "forensic-audit",
      "corporate-intelligence",
    ],
  },
  {
    slug: "software-start-ups",
    name: "Software & start-ups",
    summary:
      "Value that lies mostly in the future, with a finance function that is still being built.",
    questions: [
      "How long will current cash last, on honest assumptions?",
      "What valuation can we defend in the next round?",
      "How should employee shares be planned?",
    ],
    services: ["virtual-cfo", "enterprise-valuation", "global-expansion"],
  },
];
