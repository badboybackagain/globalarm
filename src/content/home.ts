import type { Point } from "@/content/types";

export type Objective = {
  id: string;
  label: string;
  question: string;
  body: string;
  /** Service slugs, checked against what is published. */
  services: string[];
};

export const objectives: Objective[] = [
  {
    id: "raise-capital",
    label: "Raise capital",
    question: "How much should we raise, and in what form?",
    body: "Settle the purpose, the amount and what the business can service. Then approach lenders or investors with one consistent case.",
    services: ["loan-syndication", "ecb-compliance", "enterprise-valuation"],
  },
  {
    id: "expand",
    label: "Expand internationally",
    question: "Which market first, and through what structure?",
    body: "Compare countries on the same terms, understand the foreign exchange rules, and fund the move in a way the parent company can support.",
    services: ["global-expansion", "fema-advisory", "ecb-compliance"],
  },
  {
    id: "transact",
    label: "Buy, sell or merge",
    question: "Is this the right deal at the right price?",
    body: "Bring valuation, due diligence, structure and funding into one conversation, so a finding in one can change the others.",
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
    services: ["forensic-audit", "corporate-intelligence", "dispute-advisory"],
  },
  {
    id: "strengthen",
    label: "Strengthen financial operations",
    question: "Can we see far enough ahead?",
    body: "Add forecasting, cash control and useful reporting to a finance function the business has outgrown.",
    services: ["virtual-cfo", "gst-advisory", "manufacturing-consulting"],
  },
  {
    id: "navigate",
    label: "Resolve debt or regulatory pressure",
    question: "What are our options, and how long do we have?",
    body: "Map the obligations, separate the urgent from the important, and prepare a proposal that lenders or authorities can evaluate.",
    services: ["debt-restructuring", "fema-advisory", "dispute-advisory"],
  },
];

export const approach: { steps: Point[]; review: string } = {
  review: "Proposed method. GlobalARM to confirm it matches how they work.",
  steps: [
    {
      title: "Understand",
      detail: "The decision in front of you, and what is driving it.",
    },
    {
      title: "Assess",
      detail: "The financial context, records and constraints.",
    },
    {
      title: "Evaluate",
      detail: "Realistic options, with the risk each one carries.",
    },
    {
      title: "Structure",
      detail: "A recommended route, with terms, timing and roles.",
    },
    {
      title: "Coordinate",
      detail: "Lenders, counsel, banks and specialists through execution.",
    },
    {
      title: "Continue",
      detail: "Ongoing support, where you ask for it.",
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
