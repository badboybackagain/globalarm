import type { PhotoKey } from "@/content/photos";

/**
 * Case studies. Publish one only when the client behind it has agreed in writing
 * to every line. Never add an invented or composite case.
 */
export type Engagement = {
  slug: string;
  title: string;
  sector: string;
  photo: PhotoKey;
  challenge: string;
  context: string;
  role: string;
  approach: string;
  outcome: string;
  /** Only figures the client has verified. */
  metrics?: { value: string; label: string }[];
  review?: string;
};

export const engagements: Engagement[] = [];

/** What each part must contain. Shown in private review builds only. */
export const engagementTemplate = [
  {
    title: "Challenge",
    detail: "What the client needed to decide or resolve.",
  },
  { title: "Context", detail: "Sector, size and timing, as far as agreed." },
  { title: "GlobalARM’s role", detail: "Exactly what was done, and by whom." },
  { title: "Approach", detail: "The analysis, options and recommendation." },
  { title: "Outcome", detail: "A result the client has confirmed in writing." },
];
