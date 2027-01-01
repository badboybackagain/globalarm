import type { ServiceCopy } from "@/content/types";

export const transactionServices: ServiceCopy[] = [
  {
    slug: "mergers-acquisitions",
    division: "transactions-valuation",
    name: "Mergers & Acquisitions",
    summary:
      "Buy-side and sell-side support from first approach to completion.",
    title: "A deal is a decision, then a hundred smaller ones",
    description:
      "M&A advisory for buyers and sellers: target review, transaction readiness, structuring, financing options and completion support.",
    photo: "mergersAcquisitions",
    challenge: {
      heading: "Momentum is the hidden risk",
      body: [
        "Once a transaction starts, everyone involved has a reason to finish it. Deadlines appear, costs mount, and questions that would have stopped the deal in week one become points to be managed in week ten.",
        "Both sides benefit from someone whose job is to keep asking whether the deal still makes sense.",
      ],
    },
    help: "We advise buyers and sellers on preparation, assessment, negotiation and structure, and coordinate the specialists each stage needs.",
    scope: [
      {
        title: "Strategy and criteria",
        detail:
          "What the transaction must achieve, and what would make you walk away.",
      },
      {
        title: "Target and synergy review",
        detail:
          "Commercial fit, financial position and whether the promised benefits are real.",
      },
      {
        title: "Transaction structuring",
        detail:
          "Shares or assets, payment terms, earn-outs, and the tax questions each raises.",
      },
      {
        title: "Financing options",
        detail: "How the purchase is funded and what that leaves behind.",
      },
      {
        title: "Negotiation support",
        detail:
          "Commercial positions on price, exclusivity, material adverse change and indemnities, with counsel handling the drafting.",
      },
      {
        title: "Completion and after",
        detail:
          "Conditions, closing steps and support with post-transaction matters.",
      },
    ],
    situations: [
      "A competitor or supplier has become available.",
      "The owners want to sell, in whole or in part, within a few years.",
      "Two businesses are discussing a merger and need a neutral framework.",
      "An offer has arrived without warning.",
    ],
    feature: {
      kind: "compare",
      heading: "The work differs by side of the table",
      intro:
        "A buyer is trying to learn. A seller is trying to be ready. We advise one side in any transaction.",
      columns: [
        {
          title: "If you are buying",
          summary: "Test the target, the price and the plan.",
          items: [
            "Screen the target against agreed criteria",
            "Scope financial, commercial and tax due diligence",
            "Assess synergies with some scepticism",
            "Match the financing to the target’s real cash flow",
          ],
        },
        {
          title: "If you are selling",
          summary: "Remove surprises before a buyer finds them.",
          items: [
            "Organise records and prepare the data room",
            "Resolve or explain known issues early",
            "Control what is shared, with whom, and when",
            "Compare offers on certainty and terms, not price alone",
          ],
        },
      ],
    },
    benefits: [
      "Clear criteria agreed before emotion enters.",
      "Findings that lead to changes in price or terms.",
      "One view of progress across legal, tax and finance teams.",
    ],
    approach: [
      {
        title: "Prepare",
        detail: "Set objectives, criteria and readiness.",
      },
      {
        title: "Assess",
        detail: "Review the opportunity and scope diligence.",
      },
      {
        title: "Structure",
        detail: "Bring value, funding, tax and risk into one set of terms.",
      },
      {
        title: "Complete",
        detail: "Coordinate conditions, closing and what follows.",
      },
    ],
    considerations: [
      "Many discussions end without a transaction, and sometimes that is the right result.",
      "Legal agreements are drafted and advised on by your lawyers.",
      "Public offers and securities issues require authorised intermediaries.",
    ],
    faqs: [
      {
        question: "Do you act for both parties?",
        answer: "No. We advise one side, so that the advice stays independent.",
      },
      {
        question: "How early should a seller prepare?",
        answer:
          "Well before a buyer is involved. Clean records, settled ownership and resolved tax points take time, and they are visible in the offer.",
      },
      {
        question: "Can you help if we already have a letter of intent?",
        answer:
          "Yes. We would first review what has been agreed, what is binding and what remains open.",
      },
    ],
    related: [
      "corporate-due-diligence",
      "enterprise-valuation",
      "loan-syndication",
    ],
    cta: {
      heading: "Buying, selling or approached?",
      label: "Discuss a transaction",
    },
  },
  {
    slug: "corporate-due-diligence",
    division: "transactions-valuation",
    name: "Corporate Due Diligence",
    summary: "Verify what you have been told before you commit.",
    title: "Verify what you have been told",
    description:
      "Corporate due diligence for investors, buyers and lenders: financial, commercial, tax, regulatory, governance and management review.",
    photo: "dueDiligence",
    challenge: {
      heading: "Every business presents its best version",
      body: [
        "Track record and reputation can be taken for granted when the financial upside looks strong. Investors entering an unfamiliar sector are especially exposed, because they may not know which questions a local buyer would ask first.",
        "Diligence exists to replace assumption with evidence, while there is still time to change the terms or leave.",
      ],
    },
    help: "We scope the review around what would change your decision, examine the information available, and report findings in order of consequence.",
    scope: [
      {
        title: "Financial",
        detail:
          "Quality of earnings, working capital, debt, contingent liabilities and forecasts.",
      },
      {
        title: "Commercial and customer",
        detail:
          "Market position, customer concentration, contracts and pricing power.",
      },
      {
        title: "Tax and regulatory",
        detail:
          "Filings, open matters, licences and exposure that would pass to a buyer.",
      },
      {
        title: "Governance and management",
        detail:
          "Ownership, decision-making, related parties, secretarial records and key people.",
      },
      {
        title: "Reporting",
        detail:
          "Findings ranked by effect on value, terms or the decision itself.",
      },
    ],
    situations: [
      "A private equity or strategic investor is preparing to sign a term sheet.",
      "A lender wants an independent view of a borrower.",
      "A joint venture partner is new to you.",
      "A seller wants to find issues before a buyer does.",
    ],
    feature: {
      kind: "lenses",
      heading: "Specialist areas, added where they matter",
      intro:
        "Few transactions need all of these. We agree which apply, and who is qualified to review them.",
      items: [
        {
          title: "Legal",
          detail: "Title, contracts and litigation, reviewed by counsel.",
        },
        {
          title: "Assets",
          detail: "Existence, condition, ownership and charges.",
        },
        {
          title: "Human resources",
          detail: "Obligations, disputes and dependence on individuals.",
        },
        {
          title: "Intellectual property",
          detail: "What is owned, licensed or only assumed.",
        },
        {
          title: "Environmental",
          detail: "Permits, liabilities and site history.",
        },
        {
          title: "Administrative",
          detail: "Systems, policies and day-to-day compliance.",
        },
      ],
    },
    benefits: [
      "A decision based on tested information.",
      "Issues translated into price, protection or conditions.",
      "A record of what was checked and what could not be.",
    ],
    approach: [
      {
        title: "Scope",
        detail: "Agree the questions that would change the decision.",
      },
      {
        title: "Request",
        detail: "Set the information list and track what is missing.",
      },
      {
        title: "Examine",
        detail: "Test, interview and follow inconsistencies.",
      },
      {
        title: "Report",
        detail: "Set out findings, effects and options.",
      },
    ],
    considerations: [
      "Diligence is limited by access and time. It lowers the chance of a surprise but cannot exclude one.",
      "Legal, environmental and technical opinions come from qualified specialists.",
    ],
    faqs: [
      {
        question: "When should diligence begin?",
        answer:
          "Ideally before a term sheet is signed, with a short review of the points most likely to stop the deal. Detailed work follows once both sides are serious.",
      },
      {
        question: "What if the target will not share something?",
        answer:
          "We record it. A gap is a finding too, and it can be handled through price, conditions or warranties.",
      },
      {
        question: "Is this the same as an audit?",
        answer:
          "No. An audit gives an opinion on financial statements under set standards. Diligence answers the questions a particular decision-maker needs answered.",
      },
    ],
    related: [
      "corporate-intelligence",
      "enterprise-valuation",
      "mergers-acquisitions",
    ],
    cta: {
      heading: "About to commit?",
      label: "Discuss due diligence",
    },
  },
  {
    slug: "enterprise-valuation",
    division: "transactions-valuation",
    name: "Business & Enterprise Valuation",
    summary: "Reach a reasoned, explainable view of what a business is worth.",
    title: "A number you can explain",
    description:
      "Business and enterprise valuation advisory for fundraising, transactions, ESOPs, start-ups and shareholder decisions.",
    photo: "businessValuation",
    challenge: {
      heading: "Value depends on the question",
      body: [
        "The same company can be worth different amounts to a strategic buyer, a minority investor and an employee holding options. None of those figures is wrong. They answer different questions.",
        "Trouble starts when a number produced for one purpose is used for another, or when nobody can explain how it was reached.",
      ],
    },
    help: "We start with why a valuation is needed, choose methods that suit it, and show the assumptions that move the result.",
    scope: [
      {
        title: "Business and equity valuation",
        detail: "For owners, boards, investors and shareholder matters.",
      },
      {
        title: "Fundraising and start-up valuation",
        detail:
          "For companies whose value lies mainly in what they are expected to become.",
      },
      {
        title: "M&A valuation",
        detail:
          "Stand-alone value, synergies and what a buyer can afford to pay for them.",
      },
      {
        title: "ESOP and sweat equity",
        detail:
          "Supporting analysis for employee and founder share arrangements.",
      },
      {
        title: "Brand and intangible assets",
        detail: "Where a name, technology or relationship drives earnings.",
      },
    ],
    situations: [
      "A funding round is planned and founders and investors are far apart.",
      "A shareholder is leaving and the parties need a common starting point.",
      "An employee share plan is being introduced or updated.",
      "The board wants to know what is building value and what is not.",
    ],
    feature: {
      kind: "lenses",
      heading: "What moves the figure",
      intro:
        "Methods differ, but the same few factors do most of the work. We show how sensitive the result is to each.",
      items: [
        {
          title: "Growth",
          detail: "How fast, for how long, and what it costs.",
        },
        {
          title: "Future earnings",
          detail: "Forecasts, and the evidence behind them.",
        },
        {
          title: "Risk",
          detail: "Concentration, competition, funding and dependence.",
        },
        {
          title: "Tangible assets",
          detail: "What the balance sheet holds, at realistic values.",
        },
        {
          title: "Intangible assets",
          detail: "Brand, contracts, know-how and data.",
        },
        {
          title: "Management",
          detail: "Whether results depend on people who may not stay.",
        },
      ],
    },
    benefits: [
      "A range with reasons, instead of a single unexplained figure.",
      "Negotiations that focus on assumptions, where progress is possible.",
      "A clearer sense of what would raise the value of the business.",
    ],
    approach: [
      {
        title: "Purpose",
        detail: "Establish who will rely on the valuation, and for what.",
      },
      {
        title: "Method",
        detail: "Select approaches that suit the business and the purpose.",
      },
      {
        title: "Analysis",
        detail: "Build, test and cross-check the result.",
      },
      {
        title: "Explanation",
        detail: "Set out assumptions, range and sensitivities.",
      },
    ],
    considerations: [
      "Valuations under company, tax, securities or insolvency law may have to be issued by a registered valuer or another specified professional. We confirm this first.",
      "A valuation is an opinion at a date. It is not a price anyone is bound to pay.",
    ],
    faqs: [
      {
        question: "Can you issue a statutory valuation report?",
        answer:
          "Where the law requires a registered valuer or another appointed professional, the report must come from them. We tell you at the outset and coordinate the appointment.",
      },
      {
        question: "How is a start-up valued without profits?",
        answer:
          "By looking at the market, the stage reached, the funding needed and the range of possible outcomes. The result is wider and rests more on judgement, so the assumptions need to be visible.",
      },
      {
        question: "Why give a range?",
        answer:
          "Because small changes in growth or risk change the answer. A range shows how much, which is usually more useful in a negotiation.",
      },
    ],
    related: [
      "mergers-acquisitions",
      "corporate-due-diligence",
      "fccb-advisory",
    ],
    cta: {
      heading: "Need a value you can defend?",
      label: "Discuss a valuation",
    },
  },
];
