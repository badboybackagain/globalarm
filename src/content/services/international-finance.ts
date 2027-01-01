import type { ServiceCopy } from "@/content/types";

export const internationalFinanceServices: ServiceCopy[] = [
  {
    slug: "ecb-compliance",
    division: "international-finance",
    name: "External Commercial Borrowing",
    summary: "Plan overseas borrowing and the compliance that comes with it.",
    title: "Borrowing overseas, with compliance planned from the start",
    description:
      "External commercial borrowing (ECB) advisory: route assessment, end-use, documentation, bank coordination and ongoing reporting considerations.",
    photo: "externalBorrowing",
    challenge: {
      heading: "The rate is only part of the cost",
      body: [
        "Overseas lenders can look attractive beside a domestic quote. The comparison is incomplete until it includes currency movement, hedging, withholding tax, fees and the work of staying compliant for the life of the loan.",
        "External commercial borrowing is also conditional. Who may borrow, from whom, for what purpose and through which route are all set by regulation.",
      ],
    },
    help: "We help finance teams test whether external borrowing suits the purpose, identify the applicable route, and organise the documents and coordination needed before funds are drawn.",
    scope: [
      {
        title: "Suitability and total cost",
        detail:
          "Comparing overseas and domestic borrowing after currency, hedging, tax and fees.",
      },
      {
        title: "Eligibility and route review",
        detail:
          "Checking borrower, lender, purpose and terms against the rules in force.",
      },
      {
        title: "End-use planning",
        detail:
          "Making sure the intended use is permitted, documented and traceable.",
      },
      {
        title: "Documentation and bank coordination",
        detail:
          "Organising what the authorised dealer bank needs for registration and drawdown.",
      },
      {
        title: "Ongoing reporting",
        detail:
          "Setting up the calendar and responsibilities for reporting after drawdown.",
      },
    ],
    situations: [
      "Capital expenditure could be funded by an overseas lender or group company.",
      "An offer has arrived from abroad and needs an independent look.",
      "An existing external loan is changing in amount, terms or lender.",
      "Past reporting is incomplete and the position needs review.",
    ],
    feature: {
      kind: "compare",
      heading: "Two regulatory routes",
      intro:
        "The route decides who must agree before the borrowing goes ahead. Eligibility for each is set by current RBI rules and must be confirmed case by case.",
      columns: [
        {
          title: "Automatic route",
          summary:
            "The case is examined by an authorised dealer bank against set conditions.",
          items: [
            "For proposals that meet every condition of the framework",
            "The bank remains the main point of contact",
            "Registration is still needed before funds are drawn",
          ],
        },
        {
          title: "Approval route",
          summary:
            "The request goes to the Reserve Bank of India through the bank.",
          items: [
            "For proposals outside the automatic conditions",
            "Prior approval is needed, so timing is less certain",
            "The commercial reasoning needs to be set out clearly",
          ],
        },
      ],
    },
    benefits: [
      "A fair comparison between overseas and domestic borrowing.",
      "Regulatory questions raised before commitments are signed.",
      "Reporting duties assigned to people, not discovered later.",
    ],
    approach: [
      {
        title: "Compare",
        detail: "Set the overseas proposal against realistic alternatives.",
      },
      {
        title: "Qualify",
        detail: "Confirm route, eligibility and permitted use.",
      },
      {
        title: "Organise",
        detail: "Prepare documents and coordinate with the bank.",
      },
      {
        title: "Maintain",
        detail: "Put the reporting calendar in place for the life of the loan.",
      },
    ],
    considerations: [
      "We do not publish limits, rates or deadlines here because they change. Each engagement works from the current framework.",
      "Foreign currency debt carries exchange-rate risk that hedging reduces but does not remove.",
      "Banks and regulators decide on registration and approval.",
    ],
    faqs: [
      {
        question: "Is overseas borrowing always cheaper?",
        answer:
          "No. A lower interest rate can be offset by currency movement, hedging, tax and fees. The comparison should be made on total cost.",
      },
      {
        question: "Can the funds be used for any business purpose?",
        answer:
          "No. Permitted uses are defined by regulation, and the funds must be used as declared. Confirm this first, because it can rule a proposal out.",
      },
      {
        question: "What happens after drawdown?",
        answer:
          "Reporting continues for the life of the loan through the authorised dealer bank. We help set out what is due, when, and who is responsible.",
      },
    ],
    related: ["fccb-advisory", "fema-advisory", "loan-syndication"],
    cta: {
      heading: "Considering an overseas lender?",
      label: "Discuss external borrowing",
    },
  },
  {
    slug: "fccb-advisory",
    division: "international-finance",
    name: "Foreign Currency Convertible Bonds",
    summary:
      "Evaluate convertible foreign currency funding and its trade-offs.",
    title: "Debt today, possibly equity tomorrow",
    description:
      "Foreign currency convertible bond (FCCB) advisory: suitability, dilution, currency exposure and coordination with authorised intermediaries.",
    photo: "convertibleBonds",
    challenge: {
      heading: "Three risks in one instrument",
      body: [
        "A foreign currency convertible bond is a loan that the holder may turn into shares. The coupon can be lower than straight debt because investors value that option.",
        "The price of the lower coupon is complexity. The company takes on currency risk, repayment risk and share-price risk together, and they can move against it at the same time.",
      ],
    },
    help: "We help boards and finance teams decide whether a convertible belongs in the capital structure at all, before time is spent on an issue.",
    scope: [
      {
        title: "Suitability assessment",
        detail:
          "Whether scale, governance, listing status and strategy make this a realistic choice.",
      },
      {
        title: "Capital structure modelling",
        detail:
          "Ownership, leverage and cash needs if bonds convert, and if they do not.",
      },
      {
        title: "Currency and repayment exposure",
        detail:
          "What redemption would cost under different exchange-rate conditions.",
      },
      {
        title: "Regulatory mapping",
        detail:
          "Identifying the RBI, SEBI and company-law requirements to be confirmed by counsel.",
      },
      {
        title: "Adviser coordination",
        detail:
          "Working with authorised intermediaries, legal counsel and auditors.",
      },
    ],
    situations: [
      "An established company is funding overseas growth and wants alternatives to straight debt or equity.",
      "The board needs to understand dilution before opening discussions.",
      "Convertible bonds already issued are approaching redemption.",
    ],
    feature: {
      kind: "sequence",
      heading: "Follow the bond through its life",
      intro:
        "The questions that matter change at each point. A board should be comfortable with all four before issue.",
      items: [
        {
          title: "At issue",
          detail:
            "What will the proceeds fund, and is that use permitted under current rules?",
        },
        {
          title: "While outstanding",
          detail:
            "Can interest be serviced if the rupee weakens, and is any of it hedged?",
        },
        {
          title: "If bondholders convert",
          detail:
            "Who owns what afterwards, and does control or earnings per share change materially?",
        },
        {
          title: "If they do not",
          detail:
            "Where does the redemption money come from, in foreign currency, on that date?",
        },
      ],
    },
    benefits: [
      "Dilution and repayment considered side by side.",
      "An early answer on whether the instrument is realistic.",
      "Better-prepared discussions with intermediaries and counsel.",
    ],
    approach: [
      {
        title: "Screen",
        detail: "Check basic suitability before incurring cost.",
      },
      {
        title: "Model",
        detail: "Show conversion and redemption outcomes to the board.",
      },
      {
        title: "Confirm",
        detail:
          "Have legal and regulatory points settled by the right advisers.",
      },
      {
        title: "Coordinate",
        detail: "Support management through the chosen route.",
      },
    ],
    considerations: [
      "These bonds suit a small number of larger, established companies.",
      "Issue, placement and underwriting are regulated activities carried out by authorised intermediaries, not by GlobalARM.",
      "Maturity, amount and end-use conditions must be checked against rules in force at the time.",
    ],
    faqs: [
      {
        question: "How is this different from external commercial borrowing?",
        answer:
          "Both are foreign currency obligations. A convertible bond also gives the holder a right to become a shareholder, which brings in questions of valuation, dilution and securities law.",
      },
      {
        question: "Would a smaller private company use one?",
        answer:
          "Rarely. Cost, disclosure and risk usually make other funding more suitable. We would say so at the screening stage.",
      },
    ],
    related: ["ecb-compliance", "enterprise-valuation", "fema-advisory"],
    cta: {
      heading: "Weighing a convertible issue?",
      label: "Discuss capital options",
    },
  },
  {
    slug: "fema-advisory",
    division: "international-finance",
    name: "FEMA & Cross-Border Advisory",
    summary: "Identify foreign exchange obligations before money moves.",
    title: "Clear the regulatory path before money moves",
    description:
      "FEMA and cross-border transaction advisory: overseas and inbound investment, foreign company offices, regulatory due diligence and documentation.",
    photo: "femaCompliance",
    challenge: {
      heading: "Ordinary transactions, unfamiliar obligations",
      body: [
        "Paying for a stake in an overseas company, receiving foreign investment, opening an office for a foreign parent: commercially these may be simple. Under foreign exchange law each has its own conditions, forms and sequence.",
        "Problems usually come from order, not intent. The money moved first and the question was asked afterwards.",
      ],
    },
    help: "We review a proposed or completed transaction, identify what the foreign exchange framework requires, and help organise the documents and coordination that follow.",
    scope: [
      {
        title: "Outbound investment",
        detail:
          "Funding, acquiring or expanding an interest in an overseas business.",
      },
      {
        title: "Inbound investment",
        detail:
          "Considerations for Indian companies receiving foreign capital.",
      },
      {
        title: "Foreign company presence",
        detail:
          "Support for foreign companies considering a branch, liaison or project office in India.",
      },
      {
        title: "Transaction review",
        detail:
          "Classifying a transaction and identifying approvals, filings and supporting records.",
      },
      {
        title: "Regulatory due diligence",
        detail:
          "Reviewing past transactions and assessing regulatory risk, so gaps can be addressed.",
      },
      {
        title: "Bank and authority coordination",
        detail:
          "Preparing material for authorised banks and, where appropriate, the relevant authority.",
      },
    ],
    situations: [
      "An Indian company is acquiring or setting up a business abroad.",
      "Foreign investors are coming in and the reporting steps are unclear.",
      "A buyer’s diligence has raised a question about an old remittance.",
      "A foreign group is deciding how to establish itself in India.",
    ],
    feature: {
      kind: "compare",
      heading: "The first question is classification",
      intro:
        "Foreign exchange law treats these two kinds of transaction differently, so most reviews start here.",
      columns: [
        {
          title: "Current account",
          summary: "Payments arising from trade, services and income.",
          items: [
            "Imports, exports, fees, interest and similar payments",
            "Many are permitted, some are restricted or need approval",
            "Supporting documents matter as much as the category",
          ],
        },
        {
          title: "Capital account",
          summary: "Transactions that change assets or liabilities abroad.",
          items: [
            "Investment, lending, borrowing and property across borders",
            "Generally allowed only as the regulations specify",
            "Often carries reporting that continues for years",
          ],
        },
      ],
    },
    benefits: [
      "Obligations known while terms can still change.",
      "Records that will satisfy a bank, an auditor or a future buyer.",
      "One coordinated position across finance, legal and banking teams.",
    ],
    approach: [
      {
        title: "Classify",
        detail: "Establish what kind of transaction this is.",
      },
      {
        title: "Map",
        detail: "List conditions, approvals, filings and their order.",
      },
      {
        title: "Prepare",
        detail: "Assemble documents and settle open points with advisers.",
      },
      {
        title: "Coordinate",
        detail: "Support exchanges with the bank and keep the record complete.",
      },
    ],
    considerations: [
      "Limits and procedures change. This page describes subjects, not current rules.",
      "Legal opinions and formal representation need suitably qualified professionals.",
    ],
    faqs: [
      {
        question: "Can you review a transaction that has already happened?",
        answer:
          "Yes. A review sets out what was done, what was required and any gap between them, so that you can decide the next step with legal advice.",
      },
      {
        question: "Do you work with our bank?",
        answer:
          "Yes. Most cross-border steps go through an authorised dealer bank, so coordination with the bank is a normal part of the work.",
      },
      {
        question: "Can individuals ask about overseas investment?",
        answer:
          "Our focus is business transactions. Where a promoter’s personal investment is linked to one, we can discuss how the two connect.",
      },
    ],
    related: ["ecb-compliance", "global-expansion", "corporate-due-diligence"],
    cta: {
      heading: "Unsure what a transaction requires?",
      label: "Discuss a cross-border transaction",
    },
  },
  {
    slug: "global-expansion",
    division: "international-finance",
    name: "Global Expansion",
    summary: "Assess, plan and structure entry into a new country.",
    title: "Choose the market before the market chooses you",
    description:
      "Global expansion advisory for Indian businesses: market research, entry planning, structure, registration coordination and cross-border finance.",
    photo: "globalExpansion",
    challenge: {
      heading: "Demand is the easy part to see",
      body: [
        "Interest from overseas customers is a good reason to look at a market. It does not tell you what it costs to serve them, who already does, which licences apply or how long the business can fund losses there.",
        "Language, hiring, logistics, competition and currency all have a price. The plan should show it.",
      ],
    },
    help: "We help management compare markets on the same terms, choose a structure that fits, and turn the decision into an organised plan with costs and owners.",
    scope: [
      {
        title: "Market and location research",
        detail:
          "Demand, competition, cost, regulation and practical barriers, compared across options.",
      },
      {
        title: "Entry strategy",
        detail:
          "Export, distributor, partnership, acquisition or own entity, and when to move between them.",
      },
      {
        title: "Business structure",
        detail:
          "Entity and holding options, considered with local tax and legal advisers.",
      },
      {
        title: "Registration coordination",
        detail:
          "Managing the steps, documents and local professionals needed to begin operating.",
      },
      {
        title: "Funding and exchange planning",
        detail:
          "How the venture is financed from India, and what that requires.",
      },
    ],
    situations: [
      "Overseas orders have grown enough to justify a local presence.",
      "Two or three countries are being considered and opinions differ.",
      "A partner abroad has proposed a joint venture.",
      "A first overseas entity needs clearer funding and control.",
    ],
    feature: {
      kind: "lenses",
      heading: "What tends to be underestimated",
      intro:
        "These barriers appear in most expansion plans. Naming them early turns them into line items.",
      items: [
        {
          title: "Language and culture",
          detail:
            "How customers buy, how contracts are discussed, how staff expect to be managed.",
        },
        {
          title: "Established competitors",
          detail: "Local firms with relationships and lower cost to serve.",
        },
        {
          title: "Registration and regulation",
          detail: "Licences and approvals that decide the start date.",
        },
        {
          title: "Logistics",
          detail: "Lead times, returns and the working capital they absorb.",
        },
        {
          title: "Key people",
          detail: "Who will run it, and what happens if they leave.",
        },
        {
          title: "Currency",
          detail: "Costs in one currency, revenue in another.",
        },
      ],
    },
    benefits: [
      "Markets compared on evidence instead of enthusiasm.",
      "A structure chosen with funding and exit in mind.",
      "A plan with stages, so commitment can grow with results.",
    ],
    approach: [
      {
        title: "Research",
        detail: "Compare markets using the same questions.",
      },
      {
        title: "Decide",
        detail: "Choose the market, model and level of commitment.",
      },
      {
        title: "Structure",
        detail: "Settle entity, funding and governance with local advisers.",
      },
      {
        title: "Establish",
        detail: "Coordinate registration and the first months of operation.",
      },
    ],
    considerations: [
      "Local law, tax and licensing advice comes from professionals in that country.",
      "Research reduces uncertainty. It does not remove it.",
    ],
    faqs: [
      {
        question: "Which countries can you help with?",
        answer:
          "It depends on the requirement and on the local advisers involved. Tell us the market you have in mind and we will say plainly what we can support.",
      },
      {
        question: "Do we need a company abroad to start?",
        answer:
          "Not always. Exporting or appointing a distributor can test a market at lower cost. The right first step depends on the product, the customer and local rules.",
      },
    ],
    related: [
      "fema-advisory",
      "mergers-acquisitions",
      "manufacturing-consulting",
    ],
    cta: {
      heading: "Have a market in mind?",
      label: "Discuss expansion plans",
    },
  },
];
