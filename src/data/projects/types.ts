export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Persona {
  group: string;
  name: string;
  role: string;
  pains: string[];
  needs: string[];
}

/** A project page is a list of sections. A section is added only when real data exists for it. */
export type Section =
  | { kind: "text"; title?: string; paragraphs: string[] }
  | { kind: "images"; layout: "pair" | "stack" | "grid" | "tall"; images: Img[] }
  | { kind: "facts"; title: string; items: { label: string; value: string }[] }
  | { kind: "cards"; title?: string; intro?: string[]; numbered?: boolean; items: { title?: string; body: string }[] }
  | { kind: "note"; title?: string; body: string }
  | { kind: "personas"; title: string; items: Persona[] }
  | { kind: "scores"; title: string; intro: string; items: { label: string; value: string; note: string; low?: boolean }[] }
  | { kind: "screens"; title: string; intro?: string; items: { image: Img; title: string; body: string }[] }
  | { kind: "steps"; title: string; intro?: string; items: { marker: string; title: string; body: string }[] }
  | { kind: "list"; title: string; intro?: string; items: string[]; outro?: string }
  | { kind: "swatches"; title: string; intro?: string; groups: { name: string; colors: { label: string; hex: string }[] }[]; notes?: string[] };

export interface CaseStudyItem {
  id: string;
  title: string;
  seoTitle: string;
  client: string;
  role: string;
  team?: string;
  duration: string;
  status: string;
  category: string;
  year?: string;
  summary: string;
  cover: Img;
  /** Brand colour blocks on the project page. `fg` must pass WCAG AA on `bg`. */
  theme: { bg: string; fg: string };
  tags: string[];
  tools: string[];
  link?: string;
  linkLabel?: string;
  linkNote?: string;
  sections: Section[];
}

export const image = (path: string, width: number, height: number, alt: string): Img => ({
  src: `/assets/${path}`,
  width,
  height,
  alt,
});
