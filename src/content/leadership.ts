import type { StaticImageData } from "next/image";

/**
 * Only what the client's documents confirm. No title, qualification or
 * registration is stated because none has been supplied.
 */
export const leadership: {
  name: string;
  experience: string;
  role: string;
  biography: string[];
  areas: string[];
  /** Add the real photograph here. Never a stock or generated portrait. */
  portrait?: StaticImageData;
} = {
  name: "Rahul Dhongde",
  experience: "Over 24 years in the financial industry",
  role: "Finance consultant",
  biography: [
    "Rahul Dhongde advises entrepreneurs, growing companies and established businesses on corporate borrowing, strategic financial planning and risk.",
    "The starting point is always the business itself: how it earns, what it owes and what the decision in front of it would change. Recommendations come after that, with their costs and risks set beside them.",
  ],
  areas: [
    "Corporate loan advisory",
    "Credit analysis",
    "Loan structuring and placement",
    "Strategic financial planning",
    "Risk management",
    "Business expansion",
  ],
};
