import type { ServiceCopy } from "@/content/types";

export const riskServices: ServiceCopy[] = [
  {
    slug: "forensic-audit",
    division: "risk-disputes",
    name: "Forensic Audit & Investigations",
    summary: "Examine records where fraud or misstatement is suspected.",
    title: "Follow the transaction, not the explanation",
    description:
      "Forensic audit and financial investigation: suspected fraud, asset misappropriation, misstated accounts, internal-control review and evidence-based reporting.",
    photo: "forensicAudit",
    challenge: {
      heading: "Suspicion is not evidence",
      body: [
        "An unexplained supplier, stock that never quite reconciles, results that improve just before a loan review. Each may be innocent. Each may also be the visible edge of something larger.",
        "Confronting someone too early can destroy the record. Waiting too long can let the loss grow. The first steps matter most.",
      ],
    },
    help: "We plan a proportionate examination, preserve and test the relevant records, and report what the evidence shows, including where it is inconclusive.",
    scope: [
      {
        title: "Asset misappropriation",
        detail:
          "Cash, inventory, false invoices, and payments to suppliers or employees who do not exist.",
      },
      {
        title: "Financial misrepresentation",
        detail:
          "Altered records, omitted transactions and results made to look better than they are.",
      },
      {
        title: "Corruption and conflicts of interest",
        detail: "Undisclosed relationships, kickbacks and improper approvals.",
      },
      {
        title: "Internal-control assessment",
        detail: "How the control failed, and what would prevent a repeat.",
      },
      {
        title: "Data analysis",
        detail:
          "Computer-assisted testing across full sets of transactions where records allow.",
      },
    ],
    situations: [
      "A whistle-blower or auditor has raised a specific concern.",
      "Lenders or shareholders have asked for an independent examination.",
      "An insurance claim or business loss needs to be quantified.",
      "A dispute or insolvency turns on what the accounts really show.",
    ],
    feature: {
      kind: "sequence",
      heading: "How an examination proceeds",
      intro:
        "The order protects the evidence. Interviews come after the records have been understood, not before.",
      items: [
        {
          title: "Plan",
          detail:
            "Define the allegation, the period, the people and who may know about the work.",
        },
        {
          title: "Preserve",
          detail:
            "Secure documents, systems and correspondence before they change.",
        },
        {
          title: "Examine",
          detail:
            "Trace transactions, test controls and compare records that should agree.",
        },
        {
          title: "Interview",
          detail:
            "Put specific questions, with legal guidance where appropriate.",
        },
        {
          title: "Report",
          detail:
            "State findings, supporting evidence, limits and matters left open.",
        },
      ],
    },
    benefits: [
      "Facts separated from rumour.",
      "A documented trail that counsel can work with.",
      "Control weaknesses identified along with the event.",
    ],
    approach: [
      {
        title: "Listen",
        detail: "Understand the concern in a confidential conversation.",
      },
      {
        title: "Contain",
        detail: "Advise on immediate steps that protect the record.",
      },
      {
        title: "Investigate",
        detail: "Carry out the agreed examination.",
      },
      {
        title: "Advise",
        detail: "Discuss findings, remediation and next steps with counsel.",
      },
    ],
    considerations: [
      "A forensic examination may not find everything and cannot promise recovery.",
      "Whether conduct is criminal is for authorities and courts to decide.",
      "Evidence intended for legal proceedings should be planned with your lawyers from the start.",
    ],
    faqs: [
      {
        question: "How is this different from our annual audit?",
        answer:
          "An annual audit gives an opinion on the financial statements as a whole. A forensic audit looks closely at a particular concern and gathers evidence about it.",
      },
      {
        question: "Can it be done without alerting staff?",
        answer:
          "Often the early stages can be. We agree at the start who should know and how requests for information will be made.",
      },
      {
        question: "Do you quantify losses for claims and disputes?",
        answer:
          "We can discuss financial analysis for matters such as business interruption, delayed projects, cyber incidents, insurance claims and employment or family disputes. Scope is agreed case by case, and any role in court must be settled with counsel.",
      },
      {
        question: "Do you help with AML and KYC concerns?",
        answer:
          "We can discuss financial red flags and onboarding procedures as part of a wider review. Formal regulatory reporting stays with the institution responsible for it.",
      },
    ],
    related: ["corporate-intelligence", "dispute-advisory", "virtual-cfo"],
    cta: {
      heading: "Speak before you confront",
      label: "Request a confidential discussion",
    },
  },
  {
    slug: "corporate-intelligence",
    division: "risk-disputes",
    name: "Corporate Intelligence",
    summary: "Understand who you are really dealing with.",
    title: "Who are you really dealing with?",
    description:
      "Corporate intelligence and background enquiries on companies, promoters and counterparties, covering reputation, relationships and red flags.",
    photo: "corporateIntelligence",
    challenge: {
      heading: "Accounts describe a company, not its conduct",
      body: [
        "A balance sheet will not tell you that a promoter has left two partnerships badly, that the largest customer is a relative, or that a reference was written by a friend.",
        "Those facts usually exist in the open or a few careful questions away. Someone has to look.",
      ],
    },
    help: "We gather and assess lawful, relevant information about a business or individual, and separate what is established from what is only said.",
    scope: [
      {
        title: "Counterparty background",
        detail: "Corporate history, ownership, directorships and track record.",
      },
      {
        title: "Reputation enquiries",
        detail: "How the business is regarded by those who have dealt with it.",
      },
      {
        title: "Relationship mapping",
        detail: "Related parties and connections that have not been disclosed.",
      },
      {
        title: "Red-flag review",
        detail:
          "Litigation, defaults, regulatory matters and inconsistencies in what you have been told.",
      },
    ],
    situations: [
      "A new partner, distributor or investor has limited public history.",
      "The financials are sound but something feels incomplete.",
      "A senior appointment carries significant authority.",
      "Diligence has raised a question the target has not answered well.",
    ],
    feature: {
      kind: "compare",
      heading: "Intelligence and diligence do different jobs",
      intro:
        "They are strongest together. Diligence starts from what the target provides; intelligence starts from everywhere else.",
      columns: [
        {
          title: "Due diligence",
          summary: "Tests the information you were given.",
          items: [
            "Works with the target’s cooperation",
            "Concentrates on records, contracts and numbers",
            "Finds errors, omissions and exposure",
          ],
        },
        {
          title: "Corporate intelligence",
          summary: "Looks for what was not mentioned.",
          items: [
            "Uses public records and discreet enquiry",
            "Concentrates on conduct, connections and reputation",
            "Finds reasons to ask another question",
          ],
        },
      ],
    },
    benefits: [
      "Reputational risk considered before a name is attached to yours.",
      "Undisclosed interests surfaced early.",
      "Findings graded by how reliable the source is.",
    ],
    approach: [
      {
        title: "Frame",
        detail: "Agree the subject, the concern and the legal limits.",
      },
      {
        title: "Gather",
        detail: "Collect records and make discreet enquiries.",
      },
      {
        title: "Weigh",
        detail: "Assess reliability and look for corroboration.",
      },
      {
        title: "Brief",
        detail: "Explain what is known, likely and unknown.",
      },
    ],
    considerations: [
      "We use lawful sources only. We do not obtain private records, intercept communications or misrepresent who we are.",
      "Absence of adverse information is not proof of good standing.",
    ],
    faqs: [
      {
        question: "Will the subject know?",
        answer:
          "Work based on public sources is generally not visible to them. Direct enquiries can be, so we agree the approach first.",
      },
      {
        question: "Can this be combined with financial due diligence?",
        answer:
          "Yes, and it often should be. A finding in one frequently directs the work in the other.",
      },
    ],
    related: [
      "corporate-due-diligence",
      "forensic-audit",
      "mergers-acquisitions",
    ],
    cta: {
      heading: "Have doubts about a counterparty?",
      label: "Request a confidential discussion",
    },
  },
  {
    slug: "dispute-advisory",
    division: "risk-disputes",
    name: "Dispute Advisory",
    summary: "Financial analysis and preparation for commercial disputes.",
    title: "Understand the numbers behind the disagreement",
    description:
      "Commercial dispute advisory: financial analysis, evidence preparation and support for shareholder, partnership, contract and supplier disputes.",
    photo: "disputeAdvisory",
    challenge: {
      heading: "Positions harden faster than facts",
      body: [
        "By the time a disagreement is called a dispute, both sides usually have a version of events they believe. What is missing is an agreed account of the money: what was owed, what was paid, what was lost, and why.",
        "Collecting the critical facts early shows how strong a position really is. That matters whether the aim is to settle or to continue.",
      ],
    },
    help: "We organise the financial record, assess the strengths and weaknesses of each position, and support you and your lawyers through the route you choose.",
    scope: [
      {
        title: "Shareholder and ownership disputes",
        detail:
          "Including minority holders, alleged oppression, and members of LLPs and similar entities.",
      },
      {
        title: "Partnership and fiduciary matters",
        detail:
          "Accounts between partners, and claims that a duty was not met.",
      },
      {
        title: "Contract, supplier and customer disputes",
        detail: "Performance, payment, pricing and the cost of a breach.",
      },
      {
        title: "Management and employment questions",
        detail:
          "Financial analysis where decisions, remuneration or worker classification are challenged.",
      },
      {
        title: "Cross-border disputes",
        detail:
          "Matters that involve more than one currency, standard or jurisdiction.",
      },
    ],
    situations: [
      "Partners or family shareholders no longer agree on the accounts.",
      "A contract has ended badly and the loss has to be calculated.",
      "Settlement is possible, but nobody knows a sensible figure.",
      "Counsel needs financial analysis before filing or replying.",
    ],
    feature: {
      kind: "lenses",
      heading: "Routes to a resolution",
      intro:
        "Each has a different cost, level of formality and degree of control. Your lawyers advise on the choice. We prepare the financial case for it.",
      items: [
        {
          title: "Negotiation",
          detail:
            "The parties settle terms directly, with or without advisers.",
        },
        {
          title: "Mediation",
          detail:
            "A neutral person helps the parties find their own agreement.",
        },
        {
          title: "Conciliation",
          detail:
            "Similar to mediation, but the neutral may propose a settlement.",
        },
        {
          title: "Arbitration",
          detail:
            "A tribunal chosen by the parties hears the case and gives a decision.",
        },
        {
          title: "Litigation",
          detail: "A court decides under its own procedure.",
        },
      ],
    },
    benefits: [
      "An organised record that shortens later stages.",
      "A realistic range for settlement discussions.",
      "Weaknesses in your own position known first by you.",
    ],
    approach: [
      {
        title: "Collect",
        detail: "Bring together contracts, accounts and correspondence.",
      },
      {
        title: "Reconstruct",
        detail: "Build a timeline and a financial account of events.",
      },
      {
        title: "Assess",
        detail: "Test both positions and estimate the amounts at stake.",
      },
      {
        title: "Support",
        detail: "Assist you and counsel through the chosen route.",
      },
    ],
    considerations: [
      "We provide financial and commercial advice. Legal advice and representation come from your lawyers.",
      "We do not act as mediator or arbitrator in a matter where we advise one of the parties.",
      "No outcome can be promised.",
    ],
    faqs: [
      {
        question: "Do we need a lawyer first?",
        answer:
          "For most serious disputes, yes, and early. Limitation periods and privilege are legal questions. We work alongside counsel.",
      },
      {
        question: "Can you help us settle without going to court?",
        answer:
          "We can prepare the financial basis for a negotiation or mediation. A clear, shared set of numbers often makes agreement easier, although it cannot guarantee it.",
      },
    ],
    related: ["forensic-audit", "enterprise-valuation", "debt-restructuring"],
    cta: {
      heading: "In a dispute, or heading for one?",
      label: "Request a confidential discussion",
    },
  },
];
