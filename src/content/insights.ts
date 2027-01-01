import { published } from "@/config/publication";
import type { PhotoKey } from "@/content/photos";

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  photo: PhotoKey;
  service: string;
  category: string;
  /** What to remember, in three lines. */
  takeaways: string[];
  /** Names from resources.ts, where the current rules can be checked. */
  sources: string[];
  sections: { heading: string; body: string[]; list?: string[] }[];
  /** Drafts have no author or date until a qualified person approves them. */
  review?: string;
};

const draft = "Editorial draft. Needs professional review before publication.";

const allInsights: Insight[] = [
  {
    slug: "preparing-for-corporate-funding",
    title: "Before you ask for funding, answer these five questions",
    summary:
      "Most funding proposals are weakened by a question the company could have answered itself.",
    photo: "capitalAdvisory",
    service: "loan-syndication",
    category: "Funding",
    takeaways: [
      "Name the asset or cost, its price and its date",
      "Test repayment on a year that goes badly",
      "Disclose weak points before the lender finds them",
    ],
    sources: ["Reserve Bank of India", "Department of Financial Services"],
    review: draft,
    sections: [
      {
        heading: "What exactly is the money for?",
        body: [
          "“Growth” is not a use of funds. A machine, a warehouse, ninety more days of receivables or the repayment of a more expensive loan each have a cost, a date and an effect on cash. Lenders can assess those.",
          "Being specific also helps you choose the right kind of finance. A long-lived asset paid for with short-term borrowing creates a problem that arrives on schedule.",
        ],
      },
      {
        heading: "What happens in a bad year?",
        body: [
          "Almost every projection rises. The useful one falls. Reduce sales, delay collections and see whether the loan can still be serviced. If it cannot, it is better to know before signing, while the amount and repayment profile are open to change.",
        ],
      },
      {
        heading: "What will the lender find?",
        body: [
          "Expect questions about related parties, statutory dues, past delays, customer concentration and existing charges on assets. None of these need end a discussion. Leaving them to be discovered might.",
        ],
        list: [
          "List every facility, its limit, security and covenants",
          "Explain any past delay in plain language",
          "Reconcile tax filings, accounts and bank statements",
        ],
      },
      {
        heading: "Is debt the right instrument?",
        body: [
          "Debt needs regular payment whether or not the project performs. Equity shares the risk and also the ownership. For early or uncertain projects, a smaller loan with more equity can be the safer structure.",
        ],
      },
      {
        heading: "Who will answer the questions?",
        body: [
          "A proposal is a conversation that may last months. Decide who owns it, where the documents are kept and how quickly the company can respond. A slow, inconsistent reply says more than a weak ratio.",
        ],
      },
    ],
  },
  {
    slug: "due-diligence-questions",
    title: "What due diligence is really asking",
    summary:
      "The checklist can run to hundreds of lines. Underneath it are four questions.",
    photo: "dueDiligence",
    service: "corporate-due-diligence",
    category: "Transactions",
    takeaways: [
      "Trace what was said to what can be shown",
      "Ask whether past profit will survive new ownership",
      "Decide early what would make you walk away",
    ],
    sources: ["Ministry of Corporate Affairs", "National Company Law Tribunal"],
    review: draft,
    sections: [
      {
        heading: "Is it true?",
        body: [
          "The first job is to compare what was said with what can be shown. Revenue is traced to contracts and cash. Assets are traced to title. Differences are not always dishonest, but every one has a reason and the reason is informative.",
        ],
      },
      {
        heading: "Will it last?",
        body: [
          "Accurate past profits can still be fragile. A single customer, a key employee, a licence due for renewal or a price nobody has raised in years can each decide what the next owner actually receives.",
        ],
        list: [
          "How much revenue would remain if the largest customer left?",
          "Which contracts end or change when ownership does?",
          "Who holds the relationships that matter?",
        ],
      },
      {
        heading: "What comes with it?",
        body: [
          "A buyer of shares usually takes on the company’s history. Tax positions, disputes, guarantees and employee obligations come too. Finding them early allows them to be priced, excluded or covered by protection in the agreement.",
        ],
      },
      {
        heading: "Do we still want it?",
        body: [
          "Diligence is often treated as a hurdle on the way to signing. It is more useful as a decision point. Agree in advance what would make you change the price, change the terms or walk away. Those lines are difficult to draw in the final week.",
        ],
      },
    ],
  },
  {
    slug: "understanding-business-valuation",
    title: "Why one business can have three valuations",
    summary:
      "A valuation answers a question. Change the question and the figure moves.",
    photo: "businessValuation",
    service: "enterprise-valuation",
    category: "Valuation",
    takeaways: [
      "Settle the purpose before the method",
      "Use more than one approach, and explain the gap",
      "Find the two assumptions that drive the result",
    ],
    sources: [
      "Ministry of Corporate Affairs",
      "Securities and Exchange Board of India",
    ],
    review: draft,
    sections: [
      {
        heading: "Purpose comes first",
        body: [
          "A strategic buyer may pay for savings that only it can make. A minority investor has no control and may discount for that. A tax or company-law valuation can follow a prescribed basis. The business is the same in each case, but the interest being valued is not.",
        ],
      },
      {
        heading: "Three common ways to look",
        body: [
          "Income approaches estimate future cash flows and adjust them for time and risk. Market approaches compare similar companies or transactions. Asset approaches start from what the business owns and owes.",
          "Using more than one is a check, not a formality. When they disagree widely, the reason usually points to the assumption that needs most attention.",
        ],
      },
      {
        heading: "Look for the assumption that matters",
        body: [
          "In a growing company, a small change in the expected growth rate can alter the result more than every other input combined. Ask to see the range, and ask which two assumptions drive it.",
        ],
        list: [
          "What growth is assumed, and what has been achieved?",
          "How much of the value lies beyond the forecast period?",
          "What was treated as unusual and removed from past profits?",
        ],
      },
      {
        heading: "Use it for what it was made for",
        body: [
          "A valuation carries a date and a purpose. Reusing an old one for a different decision is a frequent cause of dispute between shareholders. If circumstances have changed, the figure probably has as well.",
        ],
      },
    ],
  },
  {
    slug: "planning-international-expansion",
    title: "International expansion: what to settle before the first flight",
    summary:
      "An overseas entity is easy to open and hard to close. A few decisions are better made at home.",
    photo: "globalExpansion",
    service: "global-expansion",
    category: "International",
    takeaways: [
      "Set a limit on what you will spend finding out",
      "Compare several markets on the same questions",
      "Start with the lightest structure that works",
    ],
    sources: ["Reserve Bank of India", "Directorate General of Foreign Trade"],
    review: draft,
    sections: [
      {
        heading: "Decide what would count as success",
        body: [
          "Set the result you expect in the first two years and the most you are prepared to spend finding out. Without those figures, a slow start turns into an indefinite commitment.",
        ],
      },
      {
        heading: "Compare markets with the same questions",
        body: [
          "Enthusiasm usually belongs to one country, because someone knows someone there. Put two or three through the same comparison: demand, competitors, cost to serve, licences, tax, hiring and time to first revenue.",
        ],
      },
      {
        heading: "Begin with the lightest structure that works",
        body: [
          "Direct export, a distributor, a partner, an acquisition and a subsidiary form a ladder of commitment. Moving up when results justify it is far less costly than climbing down.",
        ],
        list: [
          "What can be tested without a local company?",
          "Who will own the customer relationship?",
          "How can each arrangement be ended?",
        ],
      },
      {
        heading: "Plan the money in both directions",
        body: [
          "Funding an overseas venture from India raises foreign exchange requirements, and so does bringing profits home. These should be confirmed with your bank and advisers before funds move, because the order of steps can matter as much as the steps themselves.",
        ],
      },
    ],
  },
  {
    slug: "external-borrowing-considerations",
    title: "Overseas borrowing: compare the whole cost, not the rate",
    summary:
      "A lower rate abroad is the start of a comparison, not the end of one.",
    photo: "externalBorrowing",
    service: "ecb-compliance",
    category: "International",
    takeaways: [
      "Compare full cost, including hedging and tax",
      "Confirm the purpose is permitted before terms",
      "Plan for reporting until the loan is repaid",
    ],
    sources: ["Reserve Bank of India"],
    review:
      "Editorial draft on a regulated subject. Needs review against current RBI rules.",
    sections: [
      {
        heading: "The rate is one line in the calculation",
        body: [
          "A foreign currency loan has to be repaid in that currency. If income is in rupees, a fall in the rupee raises the cost of every instalment. Hedging can limit this, for a price.",
        ],
        list: [
          "Interest, fees and arrangement costs",
          "Hedging, for all or part of the term",
          "Tax on interest paid overseas",
          "The cost of reporting and compliance",
        ],
      },
      {
        heading: "Purpose is a condition",
        body: [
          "The use of external commercial borrowing is regulated. Confirm that your purpose is permitted before discussing terms, and keep records that show the funds were used as declared.",
        ],
      },
      {
        heading: "The route affects the timetable",
        body: [
          "Some proposals can go ahead through an authorised dealer bank if they meet set conditions. Others need prior approval. Involve the bank early. It will need documents that take time to prepare.",
        ],
      },
      {
        heading: "Compliance lasts as long as the loan",
        body: [
          "Reporting does not end at drawdown. Name the person responsible, record the dates, and review the arrangement whenever terms change.",
        ],
      },
    ],
  },
  {
    slug: "first-steps-when-fraud-is-suspected",
    title: "The first days after you suspect fraud",
    summary: "What you do early decides what you will be able to prove later.",
    photo: "forensicAudit",
    service: "forensic-audit",
    category: "Risk",
    takeaways: [
      "Keep the circle small and write down who knows",
      "Preserve originals, and do not open or alter files",
      "Involve counsel before anyone is confronted",
    ],
    sources: [
      "Serious Fraud Investigation Office",
      "Ministry of Corporate Affairs",
    ],
    review: draft,
    sections: [
      {
        heading: "Slow down and tell few people",
        body: [
          "The instinct is to confront. Doing so can warn the person responsible and accuse the wrong one. Limit knowledge to those who must act, and note who has been told and when.",
        ],
      },
      {
        heading: "Protect the record",
        body: [
          "Evidence disappears through routine as often as through intent. Backups are overwritten, phones are reset, files are tidied. Pause deletion, secure originals and avoid opening or altering files yourself.",
        ],
        list: [
          "Preserve email, accounting logs and access records",
          "Keep originals and work from copies",
          "Write down what raised the concern, in your own words",
        ],
      },
      {
        heading: "Bring in counsel early",
        body: [
          "Employment law, confidentiality, notification duties and the use of evidence are legal questions. An investigation planned with lawyers from the beginning is more likely to be useful at the end.",
        ],
      },
      {
        heading: "Ask how, as well as who",
        body: [
          "Identifying a person closes one incident. Understanding the control that failed prevents the next. A good examination covers both, and says plainly what it could not establish.",
        ],
      },
    ],
  },
  {
    slug: "when-to-consider-a-virtual-cfo",
    title: "Five signs you have outgrown your finance function",
    summary:
      "The accounts are up to date, and you still cannot answer the question that matters.",
    photo: "virtualCfo",
    service: "virtual-cfo",
    category: "Strategic finance",
    takeaways: [
      "A forecast matters more than another report",
      "Clear limits let others decide",
      "Prepare months before a large decision",
    ],
    sources: ["Ministry of Corporate Affairs", "Income Tax Department"],
    review: draft,
    sections: [
      {
        heading: "Cash surprises you",
        body: [
          "Profitable companies run short of cash when growth absorbs it. If a shortfall is noticed only in the week it arrives, the business needs a forecast more than it needs another report.",
        ],
      },
      {
        heading: "Every decision waits for one person",
        body: [
          "When the founder approves each payment, the control is real but so is the queue. Clear limits and responsibilities allow others to act within them.",
        ],
      },
      {
        heading: "Reports arrive, and nothing changes",
        body: [
          "A monthly pack that nobody discusses is a cost. A shorter one that explains three movements and proposes one action is management information.",
        ],
      },
      {
        heading: "Outsiders ask better questions than insiders",
        body: [
          "If a bank or investor asks something about the business that has never been asked internally, note it. They are showing you what a finance leader would want to know.",
        ],
      },
      {
        heading: "A large decision is close",
        body: [
          "Funding, acquisition, a new site or a sale each need several months of financial preparation. Part-time senior support can cover that period, and will show whether a permanent appointment is justified.",
        ],
      },
    ],
  },
];

export const insights = published(allInsights);
export const findInsight = (slug: string) =>
  insights.find((insight) => insight.slug === slug);

/** Minutes at 200 words a minute, never less than two. */
export const readingTime = ({ sections }: Insight) => {
  const text = sections.flatMap((s) => [
    s.heading,
    ...s.body,
    ...(s.list ?? []),
  ]);
  return Math.max(2, Math.ceil(text.join(" ").split(/\s+/).length / 200));
};
