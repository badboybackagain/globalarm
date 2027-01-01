import type { ServiceProfile } from "@/content/types";

// The parts of a service page that explain it at a glance: its full name, what an
// engagement produces, where it applies, and a diagram of how the work fits together.
// Diagrams are conceptual. They carry no figures, limits or rates.
export const profiles = {
  "loan-syndication": {
    heading: "Loan Syndication & Corporate Borrowing Advisory",
    deliverables: [
      "A borrowing brief: purpose, amount, timing and repayment source",
      "A credit review with the weak points and how to answer them",
      "A proposed facility structure and the materials lenders will read",
      "A like-for-like comparison of indicative terms",
    ],
    applications: [
      {
        sector: "infrastructure",
        detail: "Term debt whose drawdown follows project milestones.",
      },
      {
        sector: "manufacturing-dairy",
        detail: "Plant expansion funded alongside working capital.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "One requirement, one case, several lenders",
      intro:
        "Coordination matters most in the middle. Every lender works from the same facts, and every question is answered once.",
      stages: [
        [
          {
            id: "business",
            title: "Your business",
            detail: "Purpose, amount, cash flow",
          },
        ],
        [
          {
            id: "case",
            title: "One consistent case",
            detail: "Credit analysis and structure",
          },
        ],
        [
          { id: "term", title: "Term lender", detail: "Long-life assets" },
          { id: "bank", title: "Working-capital bank", detail: "Daily cycle" },
          {
            id: "other",
            title: "Other institutions",
            detail: "Shared exposure",
          },
        ],
        [
          {
            id: "terms",
            title: "Aligned terms",
            detail: "Documented with counsel",
          },
        ],
      ],
      links: [
        ["business", "case"],
        ["case", "term"],
        ["case", "bank"],
        ["case", "other"],
        ["term", "terms"],
        ["bank", "terms"],
        ["other", "terms"],
      ],
    },
  },
  "debt-restructuring": {
    heading: "Debt Restructuring & One-Time Settlement Advisory",
    deliverables: [
      "A debt map: every facility, security, guarantee and due date",
      "A conservative cash-flow forecast and a view on viability",
      "A restructuring or settlement proposal lenders can evaluate",
      "A record of positions taken and terms agreed in writing",
    ],
    applications: [
      {
        sector: "infrastructure",
        detail: "Repayments overtaken by delayed approvals or payments.",
      },
      {
        sector: "engineering",
        detail: "Group companies with overlapping facilities and guarantees.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "The questions that decide the route",
      intro:
        "The choice between restructuring and settlement follows from two honest answers, taken in this order.",
      stages: [
        [
          {
            id: "forecast",
            title: "Will cash flow cover the repayments?",
            detail: "On conservative assumptions",
          },
        ],
        [
          {
            id: "keep",
            title: "Keep the terms",
            detail: "Watch the forecast closely",
          },
          {
            id: "viable",
            title: "Is the business viable with relief?",
            detail: "Tested, not assumed",
          },
        ],
        [
          {
            id: "restructure",
            title: "Restructure",
            detail: "New terms, continued repayment",
          },
          {
            id: "settle",
            title: "Assess a settlement",
            detail: "A certain source of funds",
          },
          {
            id: "legal",
            title: "Take legal advice",
            detail: "Formal processes",
          },
        ],
      ],
      links: [
        ["forecast", "keep", "Yes"],
        ["forecast", "viable", "No"],
        ["viable", "restructure", "Yes"],
        ["viable", "settle", "Partly"],
        ["viable", "legal", "No"],
      ],
    },
  },
  "ecb-compliance": {
    heading: "External Commercial Borrowing & ECB Compliance",
    deliverables: [
      "A full-cost comparison with domestic borrowing",
      "An eligibility, route and end-use review against current rules",
      "A document list and timetable agreed with the authorised bank",
      "A reporting calendar for the life of the loan",
    ],
    applications: [
      {
        sector: "manufacturing-dairy",
        detail: "Imported equipment funded in the currency it is priced in.",
      },
      {
        sector: "infrastructure",
        detail: "Long-term overseas funding for eligible projects.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "How the money and the paperwork travel",
      intro:
        "An overseas loan reaches the business through an authorised bank, and the reporting continues after the funds arrive.",
      border: { after: 0, from: "Overseas", to: "India" },
      stages: [
        [
          {
            id: "lender",
            title: "Overseas lender",
            detail: "Recognised and eligible",
          },
        ],
        [
          {
            id: "bank",
            title: "Authorised dealer bank",
            detail: "Checks, routes and reports",
          },
        ],
        [
          {
            id: "borrower",
            title: "Your company",
            detail: "Services the loan",
          },
          {
            id: "rbi",
            title: "Reserve Bank of India",
            detail: "Registration and returns",
          },
        ],
        [
          {
            id: "use",
            title: "Permitted end use",
            detail: "Evidenced throughout",
          },
        ],
      ],
      links: [
        ["lender", "bank", "Funds"],
        ["bank", "borrower"],
        ["bank", "rbi", "Reports"],
        ["borrower", "use"],
      ],
    },
  },
  "fccb-advisory": {
    heading: "Foreign Currency Convertible Bond Advisory",
    deliverables: [
      "A suitability note comparing FCCBs with debt and equity",
      "Ownership and repayment scenarios, converted and unconverted",
      "A currency exposure view across the life of the bond",
      "A map of approvals, intermediaries and responsibilities",
    ],
    applications: [
      {
        sector: "software-start-ups",
        detail:
          "Growth funding where future equity value is part of the offer.",
      },
      {
        sector: "engineering",
        detail: "Overseas capital for groups with foreign-currency income.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "One bond, two possible endings",
      intro:
        "The company must be able to live with both. That is the test we apply before anything else.",
      border: { after: 0, from: "Overseas", to: "India" },
      stages: [
        [
          {
            id: "investor",
            title: "Overseas investor",
            detail: "Buys a convertible bond",
          },
        ],
        [
          {
            id: "company",
            title: "Issuing company",
            detail: "Pays interest in foreign currency",
          },
        ],
        [
          {
            id: "convert",
            title: "Converted to shares",
            detail: "Debt falls, ownership is diluted",
          },
          {
            id: "repay",
            title: "Repaid at maturity",
            detail: "Foreign currency is needed in full",
          },
        ],
      ],
      links: [
        ["investor", "company", "Funds"],
        ["company", "convert", "Share price rises"],
        ["company", "repay", "It does not"],
      ],
    },
  },
  "fema-advisory": {
    heading: "FEMA & Cross-Border Transaction Advisory",
    deliverables: [
      "A classification of the transaction and the rules it engages",
      "A list of conditions, approvals and filings, with owners and dates",
      "A document set prepared for the authorised bank",
      "A calendar of continuing reports after completion",
    ],
    applications: [
      {
        sector: "engineering",
        detail: "Overseas contracts, guarantees and project offices.",
      },
      {
        sector: "software-start-ups",
        detail: "Foreign investment into an Indian company, and out of it.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "Classify first, then act",
      intro:
        "Most foreign exchange problems begin with a payment made before anyone asked what kind of transaction it was.",
      stages: [
        [
          {
            id: "what",
            title: "What is crossing the border?",
            detail: "Money, shares, property or a guarantee",
          },
        ],
        [
          {
            id: "current",
            title: "Current account",
            detail: "Trade, services and ordinary payments",
          },
          {
            id: "capital",
            title: "Capital account",
            detail: "Changes what is owned or owed abroad",
          },
        ],
        [
          {
            id: "conditions",
            title: "Conditions or approval",
            detail: "Checked against current rules",
          },
        ],
        [
          {
            id: "bank",
            title: "Authorised bank",
            detail: "Payment and reporting",
          },
        ],
      ],
      links: [
        ["what", "current"],
        ["what", "capital"],
        ["current", "conditions"],
        ["capital", "conditions"],
        ["conditions", "bank"],
      ],
    },
  },
  "global-expansion": {
    heading: "International Business Expansion Advisory",
    deliverables: [
      "A comparison of candidate markets on the same criteria",
      "An entry structure with its tax and foreign exchange questions",
      "A launch budget with the cash the parent must commit",
      "A registration and partner plan with local advisers",
    ],
    applications: [
      {
        sector: "software-start-ups",
        detail: "A first overseas entity, sized to early revenue.",
      },
      {
        sector: "manufacturing-dairy",
        detail: "Distribution, logistics and standards in a new market.",
      },
    ],
    diagram: {
      kind: "tracks",
      heading: "Five workstreams, one sequence",
      intro:
        "Expansion slows down when these run one after another. It fails when they run without reference to each other.",
      phases: ["Choose", "Structure", "Launch", "Operate"],
      rows: [
        {
          label: "Market",
          bars: [{ from: 0, to: 2, text: "Demand, competition, location" }],
        },
        {
          label: "Entity and tax",
          bars: [{ from: 1, to: 3, text: "Form, registration, advisers" }],
        },
        {
          label: "Foreign exchange",
          bars: [{ from: 1, to: 4, text: "Permission, remittance, reporting" }],
        },
        {
          label: "Funding",
          bars: [
            { from: 0, to: 3, text: "Budget, parent support, local debt" },
          ],
        },
        {
          label: "People and partners",
          bars: [{ from: 2, to: 4, text: "Hiring, distributors, suppliers" }],
        },
      ],
    },
  },
  "mergers-acquisitions": {
    heading: "Mergers & Acquisitions Advisory",
    deliverables: [
      "Acquisition criteria, or a sale-readiness review",
      "A target or buyer assessment with synergies tested",
      "A deal structure with price, payment and funding options",
      "An issues list carried through negotiation to completion",
    ],
    applications: [
      {
        sector: "manufacturing-dairy",
        detail: "Plant, brand and supply relationships changing hands.",
      },
      {
        sector: "engineering",
        detail: "Simplifying a group, or adding a capability to it.",
      },
    ],
    diagram: {
      kind: "tracks",
      heading: "The life of a transaction",
      intro:
        "The work overlaps by design. Valuation and diligence run together so that each can change the other before terms are fixed.",
      phases: ["Prepare", "Assess", "Structure", "Complete", "Integrate"],
      rows: [
        {
          label: "Strategy",
          bars: [{ from: 0, to: 2, text: "Criteria, search, first approach" }],
        },
        {
          label: "Valuation",
          bars: [{ from: 1, to: 3, text: "Stand-alone value and synergies" }],
        },
        {
          label: "Due diligence",
          bars: [{ from: 1, to: 3, text: "Confirm, question, re-price" }],
        },
        {
          label: "Negotiation",
          bars: [{ from: 1, to: 4, text: "Terms, protections, contract" }],
        },
        {
          label: "Financing",
          bars: [{ from: 2, to: 4, text: "Debt, equity, payment timing" }],
        },
        {
          label: "Implementation",
          bars: [{ from: 3, to: 5, text: "Closing steps and integration" }],
        },
      ],
    },
  },
  "corporate-due-diligence": {
    heading: "Corporate Due Diligence Services",
    deliverables: [
      "An agreed scope built around what would change the decision",
      "An information request list with gaps tracked",
      "Findings ranked by effect on price, terms or the decision",
      "A list of what could not be verified, and why",
    ],
    applications: [
      {
        sector: "financial-institutions",
        detail: "An independent view of a borrower, platform or loan book.",
      },
      {
        sector: "manufacturing-dairy",
        detail: "Assets, permits, supply contracts and working capital.",
      },
    ],
    diagram: {
      kind: "matrix",
      heading: "What each finding can change",
      intro:
        "A review is useful when it moves something. These are the places where findings from each area most often land.",
      columns: ["Price", "Terms", "Go or stop"],
      rows: [
        {
          label: "Financial",
          detail: "Earnings quality, debt, working capital",
          marks: [true, true, true],
        },
        {
          label: "Customers",
          detail: "Concentration, contracts, pricing",
          marks: [true, false, true],
        },
        {
          label: "Tax",
          detail: "Filings, disputes, exposure",
          marks: [true, true, false],
        },
        {
          label: "Legal and secretarial",
          detail: "Title, litigation, records",
          marks: [false, true, true],
        },
        {
          label: "Management",
          detail: "Governance, related parties",
          marks: [false, true, true],
        },
        {
          label: "Assets and property",
          detail: "Existence, condition, charges",
          marks: [true, true, false],
        },
        {
          label: "People",
          detail: "Obligations, key individuals",
          marks: [true, true, false],
        },
        {
          label: "Environment",
          detail: "Permits, liabilities, site history",
          marks: [true, true, true],
        },
      ],
    },
  },
  "enterprise-valuation": {
    heading: "Business & Enterprise Valuation",
    deliverables: [
      "A purpose note: who will rely on the value, and for what",
      "A valuation range from methods that suit the business",
      "The assumptions that matter most, and how far each moves the result",
      "Coordination of a registered valuer where the law requires one",
    ],
    applications: [
      {
        sector: "software-start-ups",
        detail: "Funding rounds, employee options and founder shares.",
      },
      {
        sector: "financial-institutions",
        detail: "Young lending businesses with little history.",
      },
    ],
    diagram: {
      kind: "range",
      heading: "Three views of one business",
      intro:
        "No single method is right. Confidence comes from where independent approaches agree, and from understanding why they differ.",
      methods: [
        {
          title: "Income",
          detail: "What the business is expected to earn",
          from: 34,
          to: 88,
        },
        {
          title: "Market",
          detail: "What comparable businesses are worth",
          from: 24,
          to: 72,
        },
        {
          title: "Assets",
          detail: "What it owns, less what it owes",
          from: 8,
          to: 52,
        },
      ],
      overlap: { from: 34, to: 52, label: "Where the methods agree" },
    },
  },
  "forensic-audit": {
    heading: "Forensic Audit & Financial Investigations",
    deliverables: [
      "A scope and preservation plan agreed at the start",
      "A reconstruction of the transactions in question",
      "A report separating evidence, inference and open points",
      "Control weaknesses, with practical ways to close them",
    ],
    applications: [
      {
        sector: "financial-institutions",
        detail: "Borrower fraud, onboarding failures and altered records.",
      },
      {
        sector: "infrastructure",
        detail: "Contract billing, subcontractors and diverted funds.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "Following the money",
      intro:
        "An investigation moves from a concern to a conclusion through records. Each stage has to stand up without the next one.",
      stages: [
        [
          {
            id: "concern",
            title: "Concern raised",
            detail: "Scope agreed, circle kept small",
          },
        ],
        [
          {
            id: "bank",
            title: "Bank records",
            detail: "Where the money went",
          },
          {
            id: "books",
            title: "Ledgers and invoices",
            detail: "What was recorded",
          },
          {
            id: "logs",
            title: "Emails and messages",
            detail: "Who knew and approved",
          },
        ],
        [
          {
            id: "trace",
            title: "Transactions traced",
            detail: "Sources compared line by line",
          },
        ],
        [
          {
            id: "supported",
            title: "Supported by evidence",
            detail: "Reported with its source",
          },
          {
            id: "open",
            title: "Not established",
            detail: "Said plainly, not implied",
          },
        ],
      ],
      links: [
        ["concern", "bank"],
        ["concern", "books"],
        ["concern", "logs"],
        ["bank", "trace"],
        ["books", "trace"],
        ["logs", "trace"],
        ["trace", "supported"],
        ["trace", "open"],
      ],
    },
  },
  "corporate-intelligence": {
    heading: "Corporate Intelligence & Counterparty Risk",
    deliverables: [
      "A research brief with questions, sources and legal limits",
      "An ownership and relationship map",
      "Findings graded by reliability and consequence",
      "Questions to put to the counterparty before you commit",
    ],
    applications: [
      {
        sector: "financial-institutions",
        detail: "Borrowers, promoters, agents and platform partners.",
      },
      {
        sector: "infrastructure",
        detail: "Joint-venture partners and principal contractors.",
      },
    ],
    diagram: {
      kind: "flow",
      heading: "From a name to a picture",
      intro:
        "A company is the sum of its relationships. We look outward from the counterparty, then back at what it means for you.",
      stages: [
        [
          {
            id: "party",
            title: "The counterparty",
            detail: "Who you are about to rely on",
          },
        ],
        [
          {
            id: "owners",
            title: "Owners and directors",
            detail: "Who controls it",
          },
          {
            id: "related",
            title: "Related companies",
            detail: "What else they run",
          },
          {
            id: "record",
            title: "Public record",
            detail: "Filings, litigation, press",
          },
        ],
        [
          {
            id: "flags",
            title: "Red flags, ranked",
            detail: "Reliability and consequence",
          },
        ],
        [
          {
            id: "decision",
            title: "Your decision",
            detail: "Proceed, protect or decline",
          },
        ],
      ],
      links: [
        ["party", "owners"],
        ["party", "related"],
        ["party", "record"],
        ["owners", "flags"],
        ["related", "flags"],
        ["record", "flags"],
        ["flags", "decision"],
      ],
    },
  },
  "dispute-advisory": {
    heading: "Commercial & Shareholder Dispute Advisory",
    deliverables: [
      "A chronology and an orderly document record",
      "An assessment of the financial position and possible loss",
      "A comparison of routes on cost, time, control and privacy",
      "Financial analysis your lawyers can work from",
    ],
    applications: [
      {
        sector: "infrastructure",
        detail: "Delay, variation and payment claims.",
      },
      {
        sector: "engineering",
        detail: "Supplier, customer and family-shareholder disagreements.",
      },
    ],
    diagram: {
      kind: "ladder",
      heading: "Each step up costs more control",
      intro:
        "Most commercial disputes can be settled on a lower step. Good preparation is what keeps them there.",
      from: "The parties decide",
      to: "Someone else decides",
      steps: [
        {
          title: "Negotiation",
          detail: "Direct, private, and the quickest to start.",
        },
        {
          title: "Mediation or conciliation",
          detail: "A neutral person helps the parties reach their own terms.",
        },
        {
          title: "Arbitration",
          detail:
            "A private tribunal decides, usually because a contract says so.",
        },
        {
          title: "Litigation",
          detail: "A court decides, in public and on its own timetable.",
        },
      ],
    },
  },
  "virtual-cfo": {
    heading: "Virtual CFO & Strategic Financial Advisory",
    deliverables: [
      "A short-term cash forecast that is kept current",
      "A budget with scenarios, and a regular reforecast",
      "A management report that explains why the numbers moved",
      "Finance input for boards, lenders and investors",
    ],
    applications: [
      {
        sector: "software-start-ups",
        detail: "Runway, pricing and investor reporting.",
      },
      {
        sector: "engineering",
        detail: "Contract margins and cash across several entities.",
      },
    ],
    diagram: {
      kind: "horizons",
      heading: "How far ahead the business can see",
      intro:
        "Each horizon answers a different question. Useful finance support connects them, so this week’s cash and the long-term plan tell the same story.",
      rows: [
        {
          when: "Each week",
          title: "Cash position",
          detail: "What is due in, what is due out, and the gap between them.",
        },
        {
          when: "Each month",
          title: "Performance",
          detail: "What changed, why, and what management will do about it.",
        },
        {
          when: "Each year",
          title: "Budget and scenarios",
          detail: "The plan, a harder version of it, and the triggers between.",
        },
        {
          when: "Several years",
          title: "Funding and investment",
          detail: "What growth will need, and when lenders or investors join.",
        },
      ],
    },
  },
  "gst-advisory": {
    heading: "GST & Indirect Tax Advisory",
    deliverables: [
      "A review of how GST runs through your supply chain",
      "A list of exposures, blocked credits and overdue refunds",
      "Changes needed in contracts, pricing and systems",
      "Training for the teams who raise and approve invoices",
    ],
    applications: [
      {
        sector: "manufacturing-dairy",
        detail: "Input credit, multi-state supply and product classification.",
      },
      {
        sector: "infrastructure",
        detail: "Works contracts, advances and retention money.",
      },
    ],
    diagram: {
      kind: "matrix",
      heading: "Where GST touches the business",
      intro:
        "Indirect tax is usually treated as a filing task. Its effects are commercial, and they show up in these places first.",
      columns: ["Pricing", "Cash", "Contracts", "Systems"],
      rows: [
        {
          label: "Purchases",
          detail: "Input credit and supplier compliance",
          marks: [true, true, true, true],
        },
        {
          label: "Sales",
          detail: "Classification and place of supply",
          marks: [true, false, true, true],
        },
        {
          label: "Imports",
          detail: "Customs duty and credit",
          marks: [true, true, false, true],
        },
        {
          label: "Refunds",
          detail: "Eligibility, evidence and delay",
          marks: [false, true, false, true],
        },
        {
          label: "A new line or location",
          detail: "Registration and supply between branches",
          marks: [true, true, true, true],
        },
      ],
    },
  },
  "manufacturing-consulting": {
    heading: "Manufacturing Business Advisory",
    deliverables: [
      "A business case covering demand, location, cost and cash",
      "A supplier and dealer shortlist with selection criteria",
      "A quality and sourcing plan for each main component",
      "A working-capital forecast from first order to steady output",
    ],
    applications: [
      {
        sector: "manufacturing-dairy",
        detail: "A new line, plant or product, from case to steady output.",
      },
      {
        sector: "engineering",
        detail: "Make-or-buy decisions and contract manufacturing.",
      },
    ],
    diagram: {
      kind: "tracks",
      heading: "From an idea to steady output",
      intro:
        "Plant decisions are made early and paid for late. Seeing the streams together shows where cash and time will run short.",
      phases: ["Research", "Plan", "Build", "Distribute"],
      rows: [
        {
          label: "Market and location",
          bars: [{ from: 0, to: 2, text: "Demand, site, regulation" }],
        },
        {
          label: "Suppliers",
          bars: [{ from: 1, to: 3, text: "Raw material and modules" }],
        },
        {
          label: "Quality",
          bars: [{ from: 1, to: 4, text: "Specifications and testing" }],
        },
        {
          label: "Warehousing and dealers",
          bars: [{ from: 2, to: 4, text: "Channels and logistics" }],
        },
        {
          label: "Funding",
          bars: [{ from: 0, to: 4, text: "Capital cost and working capital" }],
        },
      ],
    },
  },
} satisfies Record<string, ServiceProfile>;

export type ProfileKey = keyof typeof profiles;
