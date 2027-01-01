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
  /** Also the page heading. */
  name: string;
  /** Supporting line under the heading. */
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

export type ServiceCopy = {
  slug: string;
  division: string;
  name: string;
  summary: string;
  /** Supporting line under the heading. */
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

export type FlowNode = { id: string; title: string; detail?: string };

/** Explains how the work fits together. Conceptual, never data or a forecast. */
export type Diagram = { heading: string; intro: string } & (
  | {
      kind: "flow";
      /** Read left to right on wide screens, top to bottom on small ones. */
      stages: FlowNode[][];
      links: [from: string, to: string, label?: string][];
      /** Draws a border after this stage, with a name for each side. */
      border?: { after: number; from: string; to: string };
    }
  | {
      kind: "tracks";
      phases: string[];
      rows: {
        label: string;
        bars: { from: number; to: number; text: string }[];
      }[];
    }
  | {
      kind: "range";
      methods: { title: string; detail: string; from: number; to: number }[];
      overlap: { from: number; to: number; label: string };
    }
  | {
      kind: "matrix";
      columns: string[];
      rows: { label: string; detail: string; marks: boolean[] }[];
    }
  | {
      kind: "horizons";
      rows: { when: string; title: string; detail: string }[];
    }
  | { kind: "ladder"; from: string; to: string; steps: Point[] }
);

export type ServiceProfile = {
  /** Page heading: what the service is called, in full. */
  heading: string;
  deliverables: string[];
  applications: { sector: string; detail: string }[];
  diagram: Diagram;
};

export type Service = ServiceCopy & ServiceProfile;
