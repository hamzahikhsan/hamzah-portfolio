import React from "react";
import type { Section } from "@/data/portfolio";

export const HEADING = "font-['Right_Grotesk',Impact,sans-serif] font-bold uppercase";
export const BODY = "text-[17px] leading-relaxed text-[var(--text-main)]/85";
export const TILE = "bg-[color-mix(in_srgb,var(--text-main)_6%,var(--bg-canvas))]";

/** "Name: what it is" becomes the huge name plus a smaller line. */
export function splitTitle(title: string): [string, string | undefined] {
  const [main, ...rest] = title.split(": ");
  return [main, rest.join(": ") || undefined];
}

/** Short names can be huge; a long one would fill the screen. */
export function titleSize(main: string) {
  return main.length <= 22 ? "text-[clamp(3.5rem,13vw,11rem)]" : "text-[clamp(2.75rem,8vw,6.5rem)]";
}

export interface Chapter {
  id: string;
  title: string;
  sections: Section[];
}

/** A titled section opens a chapter; images, notes and untitled text stay with the one above. */
export function toChapters(sections: Section[]): Chapter[] {
  const chapters: Chapter[] = [];
  for (const section of sections) {
    const title = "title" in section ? section.title : undefined;
    const current = chapters[chapters.length - 1];
    if (current && (!title || section.kind === "note")) {
      current.sections.push(section);
      continue;
    }
    const name = title ?? "Overview";
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    chapters.push({ id, title: name, sections: [section] });
  }
  return chapters;
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((paragraph) => (
        <p key={paragraph} className={`${BODY} max-w-[68ch]`}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

export function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 marker:text-[#F10000] ${className}`}>
      {items.map((item) => (
        <li key={item} className={`${BODY} break-inside-avoid`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
