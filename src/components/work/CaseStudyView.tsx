import React from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyItem } from "@/data/portfolio";
import { ChapterNav } from "./case/ChapterNav";
import { CoverBand } from "./case/CoverBand";
import { NextProject } from "./case/NextProject";
import { SectionBody } from "./case/SectionBody";
import { HEADING, toChapters } from "./case/shared";

/** Projects with fewer chapters than this are short enough to read without an index. */
const NAV_FROM = 3;

interface CaseStudyViewProps {
  project: CaseStudyItem;
  next?: CaseStudyItem;
}

export function CaseStudyView({ project, next }: CaseStudyViewProps) {
  const facts = [
    { label: "Client", value: project.client },
    { label: "My role", value: project.role },
    { label: "Duration", value: project.duration },
    { label: "Status", value: project.status },
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
    ...(project.tools.length ? [{ label: "Tools", value: project.tools.join(", ") }] : []),
  ];
  const chapters = toChapters(project.sections);
  const indexed = chapters.length >= NAV_FROM;
  const themeVars = { "--band-bg": project.theme.bg, "--band-fg": project.theme.fg } as React.CSSProperties;

  return (
    <article style={themeVars}>
      <header>
        <CoverBand project={project} />
        <dl className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-x-6 px-4 sm:px-6 lg:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-[var(--text-main)]/15 py-4">
              <dt className="text-sm text-[var(--text-muted)]">{fact.label}</dt>
              <dd className="break-words text-base font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div
        id="case-body"
        className={`mx-auto mt-12 max-w-6xl px-4 pb-24 sm:mt-20 sm:px-6 sm:pb-36 ${
          indexed ? "lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12" : ""
        }`}
      >
        {indexed && <ChapterNav items={chapters.map(({ id, title }) => ({ id, title }))} />}

        <div className="min-w-0 space-y-24 sm:space-y-36">
          {chapters.map((chapter, chapterIndex) => (
            <section key={chapter.id} className="space-y-8 sm:space-y-10">
              {/* Jump target sits above the heading so the sticky chips do not cover it. */}
              <span id={chapter.id} aria-hidden="true" className="relative -top-16 block h-0 lg:top-0" />
              <Reveal variant="mask" y={24} className="!mt-0">
                <h2 className={`${HEADING} break-words text-4xl leading-[0.95] sm:text-6xl`}>{chapter.title}</h2>
              </Reveal>
              {chapter.sections.map((section, index) => (
                <SectionBody
                  key={`${section.kind}-${index}`}
                  section={section}
                  theme={project.theme}
                  lede={chapterIndex === 0 && index === 0}
                />
              ))}
            </section>
          ))}
        </div>
      </div>

      {next && <NextProject project={next} />}
    </article>
  );
}
