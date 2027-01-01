import type { ServiceCopy } from "@/content/types";

export const corporateFinanceServices: ServiceCopy[] = [
  {
    slug: "loan-syndication",
    division: "corporate-finance",
    name: "Loan Syndication",
    summary:
      "Structure a corporate loan and coordinate discussions with lenders.",
    title: "One borrowing requirement, organised for several lenders",
    description:
      "Corporate loan advisory and syndication support: credit analysis, loan structuring, lender materials and coordination through to documentation.",
    photo: "loanSyndication",
    challenge: {
      heading: "A large requirement rarely suits a single conversation",
      body: [
        "Once a funding need passes a certain size, one bank may not want all of the exposure. Bringing in others means several credit teams, several sets of questions and several views on security, all looking at the same business.",
        "Without coordination, each lender sees a slightly different story. That costs time, and it costs credibility.",
      ],
    },
    help: "We help management settle the requirement, prepare one consistent case, and keep discussions with prospective lenders moving on the same facts and the same timetable.",
    scope: [
      {
        title: "Requirement assessment",
        detail:
          "Purpose, amount, timing and the cash flows expected to service the debt.",
      },
      {
        title: "Credit analysis",
        detail:
          "Financial history, projections, existing obligations and the questions a credit team is likely to raise.",
      },
      {
        title: "Loan structuring",
        detail:
          "Tenor, repayment profile, security, covenants and how the facility sits beside current borrowing.",
      },
      {
        title: "Lender engagement",
        detail:
          "Preparing the proposal and coordinating queries, comparisons and responses.",
      },
      {
        title: "Loan placement and documentation support",
        detail:
          "Following the terms through to documentation with your legal advisers.",
      },
    ],
    situations: [
      "A project or capacity expansion needs term funding beyond existing limits.",
      "Several facilities have built up over the years and no longer fit together.",
      "An acquisition depends on borrowing being arranged in step with the deal.",
      "A lender has asked for information the finance team is not set up to produce.",
    ],
    feature: {
      kind: "lenses",
      heading: "What a credit team will look for",
      intro:
        "Most lender questions fall into five groups. We work through all five before a proposal goes out.",
      items: [
        {
          title: "Purpose",
          detail: "Is the use of funds specific, and does the timing match?",
        },
        {
          title: "Repayment",
          detail:
            "Do the cash flows cover the debt in a weak year as well as a good one?",
        },
        {
          title: "Leverage",
          detail:
            "What does the balance sheet look like after drawdown, not before?",
        },
        {
          title: "Security",
          detail: "What is offered, what is already charged, and to whom?",
        },
        {
          title: "Record",
          detail:
            "How has the business handled earlier obligations, and can it explain any lapses?",
        },
      ],
    },
    benefits: [
      "A single, consistent proposal in place of several versions.",
      "Alternatives compared on total cost and conditions, not just the headline rate.",
      "Weak points identified by you before a lender identifies them.",
    ],
    approach: [
      {
        title: "Define",
        detail: "Agree the requirement and what the business can service.",
      },
      {
        title: "Test",
        detail: "Challenge the projections and review existing obligations.",
      },
      {
        title: "Present",
        detail: "Prepare the proposal and coordinate lender discussions.",
      },
      {
        title: "Conclude",
        detail: "Compare terms and support documentation with legal advisers.",
      },
    ],
    considerations: [
      "Approval, amount, pricing and timing are decided by lenders.",
      "Borrowing adds fixed obligations. Sometimes the right advice is to borrow less, or later.",
    ],
    faqs: [
      {
        question: "Does GlobalARM lend money?",
        answer:
          "No. Our role is advisory: assessing the requirement, structuring it and coordinating with lenders, who make their own credit decisions.",
      },
      {
        question: "What should we have ready for a first discussion?",
        answer:
          "A short description of the requirement, its purpose and the timing is enough. Please do not send financial statements through the website. If the discussion continues, we will agree a suitable way to share them.",
      },
      {
        question: "Can existing loans be included?",
        answer:
          "Yes. Current facilities, security and covenants usually shape what new lenders can offer, so we look at them together.",
      },
    ],
    related: ["debt-restructuring", "ecb-compliance", "virtual-cfo"],
    cta: {
      heading: "Preparing to approach lenders?",
      label: "Discuss corporate borrowing",
    },
  },
  {
    slug: "debt-restructuring",
    division: "corporate-finance",
    name: "Debt Restructuring & Settlement",
    summary:
      "Assess repayment pressure and prepare for restructuring or settlement talks.",
    title: "When repayments no longer match the business",
    description:
      "Corporate debt restructuring and one-time settlement advisory: assessing obligations, preparing proposals and supporting lender negotiations.",
    photo: "debtRestructuring",
    challenge: {
      heading: "Options narrow with every missed date",
      body: [
        "Financial stress can come from inside a company or from its market. Either way, the early signs are familiar: working capital used to pay term debt, suppliers stretched, covenants close to the line.",
        "Lenders generally respond better to a borrower who arrives early with a credible plan than to one who arrives late with a request.",
      ],
    },
    help: "We help management understand the full position, decide which route is realistic, and prepare a proposal lenders can evaluate.",
    scope: [
      {
        title: "Debt position review",
        detail:
          "Every facility, its security, guarantees, status and terms, in one place.",
      },
      {
        title: "Viability and cash-flow analysis",
        detail:
          "What the business can service on conservative assumptions, and what must change for that to hold.",
      },
      {
        title: "Corporate debt restructuring support",
        detail:
          "Proposals on repayment period, instalments, rates or the shape of the debt.",
      },
      {
        title: "One-time settlement assessment",
        detail:
          "Whether a settlement is realistic, how it would be funded, and what it leaves behind.",
      },
      {
        title: "Lender negotiation support",
        detail:
          "Preparing for meetings, responding to queries and keeping an accurate record of what is agreed.",
      },
    ],
    situations: [
      "Repayments are being met from working capital or new borrowing.",
      "A sound business has been hit by a delayed project or lost customer.",
      "Several lenders are involved and are not aligned.",
      "A settlement has been suggested and its consequences are unclear.",
    ],
    feature: {
      kind: "compare",
      heading: "Two routes, with different consequences",
      intro:
        "Restructuring and settlement are often mentioned together. They solve different problems.",
      columns: [
        {
          title: "Restructuring",
          summary: "The business continues to repay, on terms it can meet.",
          items: [
            "Suits a viable business under temporary or correctable strain",
            "Lenders need a credible forecast and a reason to believe it",
            "Obligations continue, usually with closer monitoring",
          ],
        },
        {
          title: "One-time settlement",
          summary: "The debt is closed for an agreed amount.",
          items: [
            "Considered when full repayment is unlikely",
            "Needs a certain source of funds and a firm date",
            "Can affect credit history, taxation and future borrowing",
          ],
        },
      ],
    },
    benefits: [
      "A clear view of what is owed, to whom, and on what terms.",
      "Proposals built on numbers that will stand up to questions.",
      "Decisions taken with the after-effects understood.",
    ],
    approach: [
      {
        title: "Stabilise",
        detail: "Map obligations and near-term cash, and stop surprises.",
      },
      {
        title: "Diagnose",
        detail: "Separate what is temporary from what is structural.",
      },
      {
        title: "Propose",
        detail: "Prepare a plan lenders can test against their own criteria.",
      },
      {
        title: "Negotiate",
        detail: "Support discussions and have final terms put in writing.",
      },
    ],
    considerations: [
      "Restructuring and settlement both need lender agreement. Neither is a right, and neither is guaranteed.",
      "The framework for resolving stressed debt changes. The route available must be checked against current rules.",
      "Insolvency proceedings and enforcement action need legal counsel.",
    ],
    faqs: [
      {
        question: "Is this service for personal loans or credit cards?",
        answer: "No. We advise businesses on corporate borrowing.",
      },
      {
        question: "When is the right time to start?",
        answer:
          "As soon as the forecast shows a repayment that cash flow will not cover. More options are open before a default than after one.",
      },
      {
        question: "Will a settlement affect future borrowing?",
        answer:
          "It can. Lenders may take a past settlement into account, and there may be tax consequences. Both should be reviewed with qualified advisers before terms are accepted.",
      },
    ],
    related: ["loan-syndication", "virtual-cfo", "dispute-advisory"],
    cta: {
      heading: "Under repayment pressure?",
      label: "Discuss a debt matter",
    },
  },
];
