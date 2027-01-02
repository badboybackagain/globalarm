import type { ServiceCopy } from "@/content/types";

export const strategicFinanceServices: ServiceCopy[] = [
  {
    slug: "virtual-cfo",
    division: "strategic-finance",
    name: "Virtual CFO",
    summary: "Senior finance leadership without a full-time appointment.",
    title: "A CFO’s judgement, without the full-time post",
    description:
      "Virtual CFO services for growing companies: forecasting, budgeting, cash-flow management, reporting, margin analysis and funding readiness.",
    photo: "virtualCfo",
    challenge: {
      heading: "The decisions have grown. The finance team has not.",
      body: [
        "An accountant tells you what happened. At some point a growing company also needs someone to say what is likely to happen, what it means, and what to do about it.",
        "A full-time chief financial officer is a significant cost, and the need may not fill a full week. Going without has a cost too. It is just harder to see.",
      ],
    },
    help: "We work with your existing team to provide financial leadership at the level you need: planning, analysis, control and an informed voice in the decisions that carry money.",
    scope: [
      {
        title: "Forecasting and budgeting",
        detail:
          "Budgets tied to how the business operates, updated as facts change.",
      },
      {
        title: "Cash-flow management",
        detail:
          "Seeing shortfalls early enough to act, and releasing cash held in stock and receivables.",
      },
      {
        title: "Reporting and analysis",
        detail:
          "Management reports that explain margin, cost and performance by product or unit.",
      },
      {
        title: "Systems and controls",
        detail:
          "Improving processes, responsibilities and the quality of data.",
      },
      {
        title: "Tax planning coordination",
        detail: "Bringing your tax advisers in before decisions, not after.",
      },
      {
        title: "Funding readiness",
        detail:
          "Preparing the information that lenders and investors will ask for.",
      },
    ],
    situations: [
      "Revenue is rising but cash is always tight.",
      "The founder still approves every payment.",
      "Investors or lenders want better reporting.",
      "A CFO has left and the business needs cover while it decides.",
    ],
    feature: {
      kind: "lenses",
      heading: "Questions you should be able to answer",
      intro:
        "If any of these takes more than a day to answer, that is usually where we would begin.",
      items: [
        {
          title: "Cash",
          detail: "What is our lowest cash point in the next six months?",
        },
        {
          title: "Margin",
          detail: "Which customers or products actually make money?",
        },
        {
          title: "Commitments",
          detail: "What have we agreed to pay that is not yet in the books?",
        },
        {
          title: "Plan",
          detail: "What has to be true for this year’s budget to hold?",
        },
        {
          title: "Control",
          detail: "Who can commit the company, and to how much?",
        },
      ],
    },
    benefits: [
      "Earlier warning on cash and margin.",
      "Founders and managers freed from routine finance decisions.",
      "Information ready before a lender, investor or buyer asks.",
    ],
    approach: [
      {
        title: "Review",
        detail: "Understand the numbers, the team and the decisions ahead.",
      },
      {
        title: "Prioritise",
        detail: "Agree the few things that will make the most difference.",
      },
      {
        title: "Establish",
        detail: "Set up forecasts, reports and a regular review.",
      },
      {
        title: "Adjust",
        detail: "Scale involvement up or down as the company changes.",
      },
    ],
    considerations: [
      "Directors remain responsible for the company’s decisions and filings.",
      "Statutory audit must be carried out by an independent auditor.",
      "The arrangement works only with timely access to accurate records.",
    ],
    faqs: [
      {
        question: "Does this replace our accountant?",
        answer:
          "No. Bookkeeping and accounts continue with your team or accountant. We work with them and build on what they produce. If bookkeeping itself needs support, tell us and we will discuss it.",
      },
      {
        question: "How much time does it involve?",
        answer:
          "That depends on the business and what is happening in it. We agree the level of involvement at the start and review it.",
      },
      {
        question: "Is it only for start-ups?",
        answer:
          "No. It also suits established smaller companies, family businesses planning a change, and groups that need cover between appointments.",
      },
    ],
    related: ["gst-advisory", "loan-syndication", "enterprise-valuation"],
    cta: {
      heading: "Ready for clearer numbers?",
      label: "Discuss virtual CFO support",
    },
  },
  {
    slug: "gst-advisory",
    division: "strategic-finance",
    name: "GST & Indirect Tax",
    summary: "See how GST affects pricing, cash and contracts.",
    title: "GST is a business question before it is a return",
    description:
      "GST and indirect tax advisory: impact analysis, diagnostic review, planning, refunds, transactions and support with audits and notices.",
    photo: "gstAdvisory",
    challenge: {
      heading: "Compliant, and still losing money to tax",
      body: [
        "A business can file every return on time and still price a contract wrongly, leave credits unclaimed or lock up working capital in refunds.",
        "Those losses do not appear on a notice. They appear as a margin that is slightly worse than it should be.",
      ],
    },
    help: "We look at how GST runs through your operations, from purchase to price to cash, and help correct the points that cost you most.",
    scope: [
      {
        title: "Diagnostic review",
        detail:
          "Classification, credits, documentation and filings, checked for gaps and missed entitlements.",
      },
      {
        title: "Impact and scenario analysis",
        detail:
          "What a rule change, new product or new location would do to price and cash.",
      },
      {
        title: "Planning and business model",
        detail:
          "Supply chain, contracts and invoicing arranged with tax in view.",
      },
      {
        title: "Compliance and refunds",
        detail: "Support with processes, returns and refund claims.",
      },
      {
        title: "Audits, notices and litigation support",
        detail:
          "Preparing facts and figures, and coordinating with qualified representatives.",
      },
      {
        title: "Systems and training",
        detail:
          "Helping finance and IT teams apply the rules in everyday transactions.",
      },
    ],
    situations: [
      "Credits are building up and nobody is sure why.",
      "A new business line or warehouse is planned.",
      "A department audit or notice has arrived.",
      "An acquisition may bring indirect tax exposure with it.",
    ],
    feature: {
      kind: "sequence",
      heading: "From impact to everyday practice",
      intro:
        "Advice is only useful once it reaches the invoice. This is the path we follow.",
      items: [
        {
          title: "Measure the impact",
          detail: "Find where GST touches price, cost and cash.",
        },
        {
          title: "Compare the options",
          detail: "Model alternatives, including leaving things as they are.",
        },
        {
          title: "Put it in place",
          detail: "Change contracts, systems and documents.",
        },
        {
          title: "Manage the change",
          detail: "Train people and check the first few cycles.",
        },
      ],
    },
    benefits: [
      "Credits and refunds followed up properly.",
      "Prices and contracts that reflect the real tax position.",
      "Better prepared responses when questions come.",
    ],
    approach: [
      {
        title: "Review",
        detail: "Examine transactions, returns and processes.",
      },
      {
        title: "Rank",
        detail: "Order issues by value and by risk.",
      },
      {
        title: "Correct",
        detail: "Agree and support changes.",
      },
      {
        title: "Monitor",
        detail: "Watch for rule changes that matter to you.",
      },
    ],
    considerations: [
      "Rates, thresholds and procedures change often, so this page does not list them.",
      "Formal representation is handled by professionals entitled to appear.",
      "Customs duties and other trade taxes are reviewed alongside GST where goods cross a border.",
    ],
    faqs: [
      {
        question: "Can you review past returns?",
        answer:
          "Yes. A diagnostic review looks at past periods for errors and missed credits, within the time limits that apply.",
      },
      {
        question: "Do you advise on GST in a business sale?",
        answer:
          "Yes. The way a transaction is structured can change its indirect tax treatment, so it is best considered before terms are fixed.",
      },
      {
        question: "Is this only for large companies?",
        answer:
          "No. Smaller businesses often have the most to gain, because nobody has looked at the subject as a whole.",
      },
    ],
    related: [
      "virtual-cfo",
      "manufacturing-consulting",
      "mergers-acquisitions",
    ],
    cta: {
      heading: "Is GST costing more than it should?",
      label: "Discuss a GST matter",
    },
  },
  {
    slug: "manufacturing-consulting",
    division: "strategic-finance",
    name: "Manufacturing Business Advisory",
    summary: "Plan, structure and finance a manufacturing operation.",
    title: "Plan the factory on paper first",
    description:
      "Business advisory for manufacturers: business and financial planning, structure, registration and licence coordination, supply and expansion planning.",
    photo: "manufacturingAdvisory",
    challenge: {
      heading: "Fixed costs arrive before the first order",
      body: [
        "Manufacturing commits money early. Land, plant, people and stock are paid for long before a customer pays, and a mistake in the plan is set in concrete, sometimes literally.",
        "The planning stage is the cheapest place to find out that the capacity is wrong, the working capital is missing or a permit takes longer than expected.",
      ],
    },
    help: "We help manufacturers prepare the business and financial plan, choose a structure, and coordinate the registrations and advisers needed to start or expand.",
    scope: [
      {
        title: "Business plan",
        detail:
          "Product, market, capacity, costs and the assumptions behind them.",
      },
      {
        title: "Financial plan",
        detail:
          "Project cost, working capital, break-even and how it will be funded.",
      },
      {
        title: "Structure and registration",
        detail:
          "Choice of entity, business name, and coordination of trademark applications.",
      },
      {
        title: "Licences and permits",
        detail:
          "Identifying what applies, in what order, and who will obtain it.",
      },
      {
        title: "Supply and distribution planning",
        detail:
          "Commercial review of sourcing, dealers, warehousing and channels.",
      },
    ],
    situations: [
      "A trading business is considering making its own product.",
      "An existing plant is full and a second is being discussed.",
      "A lender has asked for a detailed project report.",
      "Supply costs are rising and the current arrangement needs review.",
    ],
    feature: {
      kind: "sequence",
      heading: "Settle these in order",
      intro:
        "Each answer limits the next. Reversing them is where expensive mistakes begin.",
      items: [
        {
          title: "Demand",
          detail: "Who will buy, at what price, and how sure are we?",
        },
        {
          title: "Capacity",
          detail: "How much should the plant make in year one and year five?",
        },
        {
          title: "Location",
          detail: "Which site balances supply, people, transport and permits?",
        },
        {
          title: "Funding",
          detail:
            "What does it cost to reach steady cash flow, not just opening day?",
        },
        {
          title: "Launch",
          detail: "Which approvals, suppliers and dealers must be ready first?",
        },
      ],
    },
    benefits: [
      "A plan that lenders and partners can examine.",
      "Working capital considered from the beginning.",
      "Fewer delays caused by steps taken out of order.",
    ],
    approach: [
      {
        title: "Challenge",
        detail: "Question the idea, the market and the numbers.",
      },
      {
        title: "Plan",
        detail: "Prepare the business and financial plan.",
      },
      {
        title: "Organise",
        detail: "Coordinate structure, registrations and specialists.",
      },
      {
        title: "Follow through",
        detail: "Track cost, time and cash against the plan.",
      },
    ],
    considerations: [
      "Our work is commercial and financial. Process engineering, plant design and quality certification need technical specialists.",
      "Licences are granted by the relevant authorities, on their timetable.",
    ],
    faqs: [
      {
        question: "Do you design production lines?",
        answer:
          "No. We work on the business, financial and regulatory side, and coordinate with engineers and technical consultants.",
      },
      {
        question: "Can you help an existing manufacturer?",
        answer:
          "Yes. Expansion, a new product line, supply costs and working capital are all common starting points.",
      },
    ],
    related: ["loan-syndication", "gst-advisory", "global-expansion"],
    cta: {
      heading: "Planning a plant or an expansion?",
      label: "Discuss manufacturing plans",
    },
  },
];
