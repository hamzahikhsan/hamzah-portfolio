import React from "react";
import { Reveal } from "@/components/motion/Reveal";
import { WordScrub } from "@/components/motion/WordScrub";
import type { CaseStudyItem, Img, Section } from "@/data/portfolio";
import { ScoreBar } from "../ScoreBar";
import { ZoomImage } from "../ZoomImage";
import { HorizontalScreens } from "./HorizontalScreens";
import { BODY, BulletList, HEADING, Paragraphs, TILE } from "./shared";

/** Images taller than this ratio are cropped on the page and opened in full on click. */
const TALL_RATIO = 1.6;

const isTall = (image: Img) => image.height / image.width > TALL_RATIO;
const isSquare = (image: Img) => Math.abs(image.height / image.width - 1) < 0.1;

function Figure({ image }: { image: Img }) {
  const tall = isTall(image);
  return (
    <ZoomImage image={image} className={tall ? "max-h-[70vh]" : ""} hint={tall ? "View the full image" : undefined} />
  );
}

/** Black or white, whichever reads better on the swatch. */
function textOn(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#FFFFFF";
}

interface SectionBodyProps {
  section: Section;
  theme: CaseStudyItem["theme"];
  /** The opening section: its first paragraph is set large and lights up word by word. */
  lede?: boolean;
}

export function SectionBody({ section, theme, lede }: SectionBodyProps) {
  switch (section.kind) {
    case "text": {
      const [first, ...rest] = section.paragraphs;
      if (!lede) {
        return (
          <Reveal y={24} className="space-y-5">
            <Paragraphs items={section.paragraphs} />
          </Reveal>
        );
      }
      return (
        <div className="space-y-8">
          <WordScrub className="text-2xl font-medium leading-snug sm:text-4xl sm:leading-tight" endTrigger="bottom 55%">
            {first}
          </WordScrub>
          {rest.length > 0 && (
            <Reveal y={24} className="space-y-5">
              <Paragraphs items={rest} />
            </Reveal>
          )}
        </div>
      );
    }

    case "images": {
      if (section.layout === "grid") {
        const square = section.images.every(isSquare);
        return (
          <Reveal
            variant="stagger"
            y={24}
            className={`grid gap-3 sm:gap-4 ${square ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}
          >
            {section.images.map((image) => (
              <ZoomImage
                key={image.src}
                image={image}
                className={square ? "aspect-square" : "aspect-[4/3]"}
                imgClassName={square ? "h-full w-full object-contain" : "h-full w-full object-cover object-top"}
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            ))}
          </Reveal>
        );
      }
      return (
        <div className={`grid items-start gap-4 ${section.layout === "pair" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
          {section.images.map((image) => (
            <Reveal key={image.src} variant="mask" y={32}>
              <Figure image={image} />
            </Reveal>
          ))}
        </div>
      );
    }

    case "facts":
      return (
        <Reveal y={32}>
          <dl className="grid gap-3 sm:grid-cols-2">
            {section.items.map((item, index) => (
              <div
                key={item.label}
                className={`${TILE} p-5 sm:p-6 ${index === section.items.length - 1 && index % 2 === 0 ? "sm:col-span-2" : ""}`}
              >
                <dt className="text-sm text-[var(--text-muted)]">{item.label}</dt>
                <dd className="mt-2 text-lg leading-snug sm:text-xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      );

    case "cards": {
      const List = section.numbered ? "ol" : "ul";
      return (
        <div className="space-y-6">
          {section.intro && <Paragraphs items={section.intro} />}
          <Reveal y={32}>
            <List className="grid gap-3 sm:grid-cols-2">
              {section.items.map((item, index) => (
                <li
                  key={item.body}
                  className={`${TILE} space-y-3 p-5 sm:p-7 ${index === 0 && section.items.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                >
                  {section.numbered && (
                    <span aria-hidden="true" className={`${HEADING} block text-5xl leading-none text-[#F10000]`}>
                      {index + 1}
                    </span>
                  )}
                  {item.title && <h3 className="text-xl font-medium leading-snug">{item.title}</h3>}
                  <p className="text-base leading-relaxed text-[var(--text-main)]/75">{item.body}</p>
                </li>
              ))}
            </List>
          </Reveal>
        </div>
      );
    }

    case "note":
      return (
        <Reveal y={32}>
          <div className="space-y-3 p-6 sm:p-10" style={{ backgroundColor: theme.bg, color: theme.fg }}>
            {section.title && <h3 className="text-base font-medium">{section.title}</h3>}
            <p className="max-w-[60ch] text-xl leading-snug sm:text-2xl">{section.body}</p>
          </div>
        </Reveal>
      );

    case "personas":
      return (
        <Reveal y={32}>
          <div className="grid gap-3 md:grid-cols-2">
            {section.items.map((persona) => (
              <article key={persona.name} className={`${TILE} space-y-4 p-5 sm:p-7`}>
                <header>
                  <p className="text-sm text-[var(--text-muted)]">{persona.group}</p>
                  <h3 className={`${HEADING} text-4xl`}>{persona.name}</h3>
                  <p className="text-base">{persona.role}</p>
                </header>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-[var(--text-muted)]">Pain points</h4>
                  <BulletList items={persona.pains} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-[var(--text-muted)]">Needs</h4>
                  <BulletList items={persona.needs} />
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      );

    case "scores":
      return (
        <div className="space-y-6">
          <p className={`${BODY} max-w-[68ch]`}>{section.intro}</p>
          <dl className="grid gap-3 sm:grid-cols-2">
            {section.items.map((item) => (
              <div key={item.label} className={`${TILE} p-5 sm:p-7`}>
                <dt className="text-base font-medium">{item.label}</dt>
                <dd>
                  <span className={`${HEADING} block text-7xl sm:text-8xl ${item.low ? "text-[#F10000]" : ""}`}>
                    {item.value}
                  </span>
                  <ScoreBar value={Number(item.value)} max={7} low={item.low} />
                  <span className="block text-sm leading-relaxed text-[var(--text-muted)]">{item.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case "screens":
      return (
        <div className="space-y-6">
          {section.intro && <p className={`${BODY} max-w-[68ch]`}>{section.intro}</p>}
          <HorizontalScreens items={section.items} />
        </div>
      );

    case "steps":
      return (
        <div className="space-y-6">
          {section.intro && <p className={`${BODY} max-w-[68ch]`}>{section.intro}</p>}
          <ol className="space-y-4" style={{ "--n": section.items.length } as React.CSSProperties}>
            {section.items.map((item, index) => (
              <li key={item.title} className="stack-step" style={{ "--i": index } as React.CSSProperties}>
                <div
                  className={`${TILE} flex min-h-52 gap-4 border border-[var(--text-main)]/15 p-5 sm:gap-6 sm:p-4`}
                >
                  <span
                    aria-hidden="true"
                    className={`${HEADING} flex size-10 shrink-0 items-center justify-center text-xl sm:size-12 sm:text-2xl`}
                    style={{ backgroundColor: theme.bg, color: theme.fg }}
                  >
                    {item.marker}
                  </span>
                  <div className="space-y-4 pt-1.5 sm:pt-2 sm:pb-2">
                    <h3 className="text-xl font-medium leading-snug sm:text-2xl">{item.title}</h3>
                    <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-main)]/75">{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case "list":
      return (
        <Reveal y={24} className="space-y-6">
          {section.intro && <p className={`${BODY} max-w-[68ch]`}>{section.intro}</p>}
          <BulletList items={section.items} className="gap-x-10 sm:columns-2" />
          {section.outro && <p className={`${BODY} max-w-[68ch]`}>{section.outro}</p>}
        </Reveal>
      );

    case "swatches":
      return (
        <div className="space-y-8">
          {section.intro && <p className={`${BODY} max-w-[68ch]`}>{section.intro}</p>}
          {section.groups.map((group) => (
            <div key={group.name} className="space-y-3">
              <h3 className="text-lg font-medium">{group.name}</h3>
              <Reveal variant="mask" y={24}>
                <ul className="flex flex-wrap border border-[var(--text-main)]/15">
                  {group.colors.map((color) => (
                    <li
                      key={`${color.label}-${color.hex}`}
                      className="flex h-36 min-w-[33.333%] flex-1 flex-col justify-end p-3 text-sm sm:h-52 sm:min-w-[20%]"
                      style={{ backgroundColor: `#${color.hex}`, color: textOn(color.hex) }}
                    >
                      <span className="font-medium">{color.label}</span>
                      <span>#{color.hex}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
          {section.notes && <Paragraphs items={section.notes} />}
        </div>
      );
  }
}
