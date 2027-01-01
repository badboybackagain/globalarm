import type { StaticImageData } from "next/image";

import financeDiscussion from "@/assets/photos/hero/corporate-finance-discussion.webp";

import capitalAdvisory from "@/assets/photos/pillars/corporate-funding-review.webp";
import internationalFinance from "@/assets/photos/pillars/international-finance-discussion.webp";
import transactions from "@/assets/photos/pillars/transaction-document-review.webp";
import riskForensics from "@/assets/photos/pillars/financial-records-examination.webp";
import strategicFinance from "@/assets/photos/pillars/financial-planning-session.webp";

import loanSyndication from "@/assets/photos/services/loan-syndication-proposal-meeting.webp";
import debtRestructuring from "@/assets/photos/services/debt-restructuring-review.webp";
import externalBorrowing from "@/assets/photos/services/external-commercial-borrowing-port.webp";
import convertibleBonds from "@/assets/photos/services/convertible-bonds-market-analysis.webp";
import femaCompliance from "@/assets/photos/services/fema-compliance-documentation.webp";
import globalExpansion from "@/assets/photos/services/global-expansion-airport-travellers.webp";
import mergersAcquisitions from "@/assets/photos/services/mergers-acquisitions-agreement-signing.webp";
import dueDiligence from "@/assets/photos/services/due-diligence-figures-check.webp";
import businessValuation from "@/assets/photos/services/business-valuation-charts.webp";
import forensicAudit from "@/assets/photos/services/forensic-audit-document-examination.webp";
import corporateIntelligence from "@/assets/photos/services/corporate-intelligence-research.webp";
import disputeAdvisory from "@/assets/photos/services/dispute-advisory-negotiation.webp";
import virtualCfo from "@/assets/photos/services/virtual-cfo-working-session.webp";
import gstAdvisory from "@/assets/photos/services/gst-invoice-review.webp";
import manufacturingAdvisory from "@/assets/photos/services/manufacturing-site-assessment.webp";

import infrastructure from "@/assets/photos/industries/transport-infrastructure.webp";
import engineering from "@/assets/photos/industries/engineering-drawing-review.webp";
import manufacturingDairy from "@/assets/photos/industries/dairy-processing-vat.webp";
import lenders from "@/assets/photos/industries/lender-credit-team.webp";
import software from "@/assets/photos/industries/software-founders.webp";

import boardroom from "@/assets/photos/company/corporate-boardroom.webp";
import adviserDecision from "@/assets/photos/company/adviser-weighing-a-decision.webp";

type PhotoAsset = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position. Keeps the subject in view when a frame crops the photo. */
  focus?: string;
};

// Credits and licences: docs/design/ASSET_INVENTORY.md
export const photos = {
  // Homepage hero.
  financeDiscussion: {
    src: financeDiscussion,
    alt: "Advisers discussing a financial proposal around a table",
  },
  // Advisory pillars: homepage, menu, services directory and pillar pages.
  capitalAdvisory: {
    src: capitalAdvisory,
    alt: "Hands pointing at printed financial charts during a funding discussion",
    focus: "100% 78%",
  },
  internationalFinance: {
    src: internationalFinance,
    alt: "Three people talking beside a window above an international business district",
    focus: "100% 72%",
  },
  transactions: {
    src: transactions,
    alt: "Two people pointing at a clause in a document",
  },
  riskForensics: {
    src: riskForensics,
    alt: "A file of financial records with documents pulled out for examination",
    focus: "70% 50%",
  },
  strategicFinance: {
    src: strategicFinance,
    alt: "A team planning around a table covered with charts",
    focus: "70% 45%",
  },
  // Specialist services: one photograph each.
  loanSyndication: {
    src: loanSyndication,
    alt: "A borrower presenting a proposal to a group at a table",
    focus: "28% 50%",
  },
  debtRestructuring: {
    src: debtRestructuring,
    alt: "Three colleagues working through difficult figures at a laptop",
    focus: "60% 40%",
  },
  externalBorrowing: {
    src: externalBorrowing,
    alt: "A container port handling international trade",
  },
  convertibleBonds: {
    src: convertibleBonds,
    alt: "A laptop showing a market price chart",
    focus: "18% 50%",
  },
  femaCompliance: {
    src: femaCompliance,
    alt: "Hands completing an official record",
  },
  globalExpansion: {
    src: globalExpansion,
    alt: "Two travellers with luggage walking through an airport",
    focus: "58% 50%",
  },
  mergersAcquisitions: {
    src: mergersAcquisitions,
    alt: "A person in a suit signing an agreement",
    focus: "38% 50%",
  },
  dueDiligence: {
    src: dueDiligence,
    alt: "A hand checking figures against printed tables",
    focus: "62% 50%",
  },
  businessValuation: {
    src: businessValuation,
    alt: "Performance charts on a clipboard beside company files",
    focus: "40% 50%",
  },
  forensicAudit: {
    src: forensicAudit,
    alt: "Hands examining a document through a magnifying glass",
    focus: "55% 50%",
  },
  corporateIntelligence: {
    src: corporateIntelligence,
    alt: "A person pointing at information on a laptop",
    focus: "55% 50%",
  },
  disputeAdvisory: {
    src: disputeAdvisory,
    alt: "A man making his case to two people across a table",
    focus: "62% 50%",
  },
  virtualCfo: {
    src: virtualCfo,
    alt: "An adviser and a business owner reviewing work on a laptop",
    focus: "38% 50%",
  },
  gstAdvisory: {
    src: gstAdvisory,
    alt: "The amounts column of a printed invoice",
    focus: "40% 50%",
  },
  manufacturingAdvisory: {
    src: manufacturingAdvisory,
    alt: "A site manager completing an assessment over plans",
    focus: "50% 50%",
  },
  // Industries: the same photograph wherever the industry appears.
  infrastructure: {
    src: infrastructure,
    alt: "A motorway interchange beside the water, from above",
  },
  engineering: {
    src: engineering,
    alt: "Two engineers pointing at a technical drawing",
    focus: "45% 50%",
  },
  manufacturingDairy: {
    src: manufacturingDairy,
    alt: "A stainless steel vat in a dairy",
  },
  lenders: {
    src: lenders,
    alt: "A finance team reviewing reports around a table, from above",
    focus: "60% 50%",
  },
  software: {
    src: software,
    alt: "Two software founders talking in front of their screens",
    focus: "60% 50%",
  },
  // Company.
  boardroom: {
    src: boardroom,
    alt: "An empty boardroom with full-height windows",
    focus: "62% 50%",
  },
  adviserDecision: {
    src: adviserDecision,
    alt: "A man in a suit considering a document in a folder",
    focus: "58% 35%",
  },
} satisfies Record<string, PhotoAsset>;

export type PhotoKey = keyof typeof photos;

export const photo = (key: PhotoKey): PhotoAsset => photos[key];
