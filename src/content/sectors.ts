import type { PhotoKey } from "@/content/photos";

export type Sector = {
  slug: string;
  name: string;
  summary: string;
  questions: string[];
  services: string[];
  photo: PhotoKey;
  /** What tends to make finance hard here. */
  context: string;
  /** Typical situations, not past engagements. */
  scenarios: string[];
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
    photo: "infrastructure",
    context:
      "Cash leaves early and returns late. Approvals, land, weather and public clients all move the schedule, while interest runs to the day.",
    scenarios: [
      "A lender asks for revised projections after a delayed milestone",
      "A claim has to be valued before it can be negotiated",
      "Bank guarantees are using limits the next project needs",
    ],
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
    photo: "engineering",
    context:
      "Every order is its own small business. Margin is decided in the estimate, lost in the variation, and often visible only after delivery.",
    scenarios: [
      "Group companies lend to each other and nobody can see the whole",
      "An overseas contract brings advance payments and guarantees",
      "A family shareholder wants to leave",
    ],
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
    photo: "manufacturingDairy",
    context:
      "Scale helps only when capacity is used. Stock, seasonal supply and credit to distributors absorb cash before profit appears.",
    scenarios: [
      "A plant expansion needs term debt and working capital together",
      "A larger buyer has made an approach",
      "Input credit and refunds are tied up across several states",
    ],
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
    photo: "lenders",
    context:
      "Growth is easy to show and quality takes longer to appear. Investors, auditors and regulators all look for the gap between them.",
    scenarios: [
      "A borrower’s records do not match its bank statements",
      "An investor wants an independent view of the loan book",
      "A new partner or agent needs checking before launch",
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
    photo: "software",
    context:
      "Spending is certain and revenue is a forecast. Each funding round settles a price, a set of rights and a deadline.",
    scenarios: [
      "Founders and investors are far apart on value",
      "The first overseas entity raises questions about ownership and tax",
      "Management accounts cannot answer an investor’s questions",
    ],
  },
];
