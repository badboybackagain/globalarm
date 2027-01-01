import type { Point } from "@/content/types";

export type Objective = {
  id: string;
  label: string;
  question: string;
  body: string;
  /** What the first piece of work usually is. */
  first: string;
  /** Service slugs, checked against what is published. */
  services: string[];
};

export const objectives: Objective[] = [
  {
    id: "raise-capital",
    label: "Raise capital",
    question: "How much should we raise, and in what form?",
    body: "Settle the purpose, the amount and what the business can service. Then approach lenders or investors with one consistent case.",
    first:
      "A short review of the purpose, the amount and what existing cash flow can support.",
    services: ["loan-syndication", "ecb-compliance", "enterprise-valuation"],
  },
  {
    id: "expand",
    label: "Expand internationally",
    question: "Which market first, and through what structure?",
    body: "Compare countries on the same terms, understand the foreign exchange rules, and fund the move in a way the parent company can support.",
    first: "One page comparing two or three markets on the same criteria.",
    services: ["global-expansion", "fema-advisory", "ecb-compliance"],
  },
  {
    id: "transact",
    label: "Buy, sell or merge",
    question: "Is this the right deal at the right price?",
    body: "Bring valuation, due diligence, structure and funding into one conversation, so a finding in one can change the others.",
    first:
      "Agreeing what the deal must achieve, and what would make you walk away.",
    services: [
      "mergers-acquisitions",
      "corporate-due-diligence",
      "enterprise-valuation",
    ],
  },
  {
    id: "assess-risk",
    label: "Assess a financial risk",
    question: "What actually happened, and what can be shown?",
    body: "Preserve the record, examine it carefully and learn what the evidence supports before anyone acts on a suspicion.",
    first: "A confidential call about what has been noticed. No documents yet.",
    services: ["forensic-audit", "corporate-intelligence", "dispute-advisory"],
  },
  {
    id: "strengthen",
    label: "Strengthen financial operations",
    question: "Can we see far enough ahead?",
    body: "Add forecasting, cash control and useful reporting to a finance function the business has outgrown.",
    first:
      "A look at the current reports, and the questions they cannot answer.",
    services: ["virtual-cfo", "gst-advisory", "manufacturing-consulting"],
  },
  {
    id: "navigate",
    label: "Resolve debt or regulatory pressure",
    question: "What are our options, and how long do we have?",
    body: "Map the obligations, separate the urgent from the important, and prepare a proposal that lenders or authorities can evaluate.",
    first: "A single list of what is owed, to whom, and by when.",
    services: ["debt-restructuring", "fema-advisory", "dispute-advisory"],
  },
];

export const approach: {
  steps: (Point & { output: string })[];
  review: string;
} = {
  review: "Proposed method. GlobalARM to confirm it matches how they work.",
  steps: [
    {
      title: "Understand",
      detail: "The decision in front of you, and what is driving it.",
      output: "A clear brief, agreed in writing",
    },
    {
      title: "Assess",
      detail: "The financial context, records and constraints.",
      output: "The facts, gaps and limits in one place",
    },
    {
      title: "Evaluate",
      detail: "Realistic options, with the risk each one carries.",
      output: "Options compared on the same terms",
    },
    {
      title: "Structure",
      detail: "A recommended route, with terms, timing and roles.",
      output: "A recommendation you can take to the board",
    },
    {
      title: "Coordinate",
      detail: "Lenders, counsel, banks and specialists through execution.",
      output: "One timetable across every party",
    },
    {
      title: "Continue",
      detail: "Ongoing support, where you ask for it.",
      output: "Follow-up on conditions and reporting",
    },
  ],
};

/** What a hard decision asks for, beside how GlobalARM works. */
export const differences: {
  statement: string;
  rows: { need: string; answer: string }[];
  review: string;
} = {
  review:
    "Positioning. GlobalARM to confirm each line describes how they work.",
  statement:
    "A loan changes what a company is worth. A valuation changes what it can borrow. A border changes both. We advise on the whole decision, because that is how its consequences arrive.",
  rows: [
    {
      need: "Funding, tax, risk and strategy pull in different directions",
      answer:
        "One advisory conversation across all of them, so a change in one is tested against the others.",
    },
    {
      need: "Several institutions ask different questions about the same business",
      answer:
        "One consistent case, and one point of coordination between lenders, banks, counsel and specialists.",
    },
    {
      need: "Deadlines push everyone towards saying yes",
      answer:
        "Costs, conditions and ways it could go wrong, set out before any recommendation.",
    },
    {
      need: "The subject is sensitive inside and outside the company",
      answer:
        "We ask only for what each stage requires, and agree how it will be shared.",
    },
    {
      need: "The obligations continue after the signing",
      answer:
        "Support with conditions, reporting and follow-up, for as long as you ask for it.",
    },
  ],
};

export type Testimonial = {
  quote: string;
  role: string;
  organisation: string;
  review?: string;
};

// Exact client wording. Do not edit, shorten or add to these.
export const testimonials: Testimonial[] = [
  {
    quote:
      "The team’s deal experience and calm but thorough approach was key to helping us achieve a successful transaction. We are delighted with the outcome and would like to thank them for their unwavering support and for going the extra mile.",
    role: "Managing Director",
    organisation: "A reputed dairy plant",
    review: "Permission to publish is not confirmed.",
  },
  {
    quote:
      "Global ARM’s expert knowledge truly helped us navigate the extremely complex transition phase of our entire group of companies. The team of Global ARM made a dedicated effort to turn around our proposal in a professional manner, allowing us time to clarify many questions we had. Global ARM is supported by a professional empathetic administration team. Now we would like to maintain a long-term association with them and have no hesitation in recommending the name of Global ARM for expert advise & execution.",
    role: "Group CEO",
    organisation: "An engineering company",
    review: "Permission to publish is not confirmed.",
  },
  {
    quote:
      "We are happy with services to date and how engaging, supportive and helpful Global ARM and the rest of the team have been. Services to date have been presented at our level of understanding. We appreciate the quick resolution for our complex assignment and are happy to work in future.",
    role: "Managing Director",
    organisation: "A reputed infrastructure group",
    review: "Permission to publish is not confirmed.",
  },
];
