import type { PhotoKey } from "@/content/photos";

export type Point = { title: string; detail: string };

/** The one section that differs in form from page to page. */
export type Feature =
  | {
      kind: "compare";
      heading: string;
      intro: string;
      columns: { title: string; summary: string; items: string[] }[];
    }
  | { kind: "lenses"; heading: string; intro: string; items: Point[] }
  | { kind: "sequence"; heading: string; intro: string; items: Point[] };

export type Division = {
  slug: string;
  name: string;
  /** Page heading. */
  title: string;
  /** One sentence for menus and lists. */
  summary: string;
  description: string;
  photo: PhotoKey;
  overview: string[];
  scope: Point[];
  connection: string;
  considerations: string[];
  cta: { heading: string; label: string };
  /** Why the page is waiting for approval. Its presence hides it in production. */
  review?: string;
};

export type Service = {
  slug: string;
  division: string;
  name: string;
  summary: string;
  title: string;
  description: string;
  photo: PhotoKey;
  challenge: { heading: string; body: string[] };
  help: string;
  scope: Point[];
  situations: string[];
  feature: Feature;
  benefits: string[];
  approach: Point[];
  considerations: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
  cta: { heading: string; label: string };
  review?: string;
};
