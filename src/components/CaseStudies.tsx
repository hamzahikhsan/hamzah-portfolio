"use client";

import React from "react";
import Image from "next/image";
import { TransitionLink } from "@/components/motion";
import { Reveal } from "@/components/motion/Reveal";
import { CASE_STUDIES_DATA, OTHER_PROJECTS } from "../data/portfolio";

const HEADING = "font-['Right_Grotesk',Impact,sans-serif] font-bold uppercase";

export const CaseStudies: React.FC = () => {
  const count = CASE_STUDIES_DATA.length;

  return (
    <section
      id="work"
      className="border-b border-[var(--text-main)]/15 bg-[var(--bg-canvas)] px-4 py-20 sm:px-12 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 space-y-3">
          <h2 className={`${HEADING} text-4xl leading-none text-[var(--text-main)] sm:text-6xl`}>
            Projects
          </h2>
          <p className="max-w-xl text-base text-[var(--text-muted)]">
            Product design, UI, 3D, websites and teaching.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {CASE_STUDIES_DATA.map((project, index) => {
            // The first project leads; the last one spans too so no row is left half empty.
            const wide = index === 0 || (index === count - 1 && count % 2 === 0);
            return (
              <li key={project.id} className={wide ? "md:col-span-2" : ""}>
                <Reveal y={40} delay={wide ? 0 : ((index - 1) % 2) * 0.1}>
                <TransitionLink href={`/work/${project.id}/`} data-cursor="VIEW" className="group block">
                  <div
                    className={`relative overflow-hidden border border-[var(--text-main)]/15 bg-white ${
                      wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes={wide ? "(max-width: 1152px) 100vw, 1100px" : "(max-width: 768px) 100vw, 550px"}
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                  </div>
                  <p className="mt-4 text-sm text-[var(--text-muted)]">
                    {[project.category, project.year].filter(Boolean).join(", ")}
                  </p>
                  <h3 className={`${HEADING} text-2xl leading-tight text-[var(--text-main)] group-hover:text-[#F10000] sm:text-3xl`}>
                    <span className="line-grow">{project.title}</span>
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>
                </TransitionLink>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-24 space-y-8">
          <h2 className={`${HEADING} text-3xl leading-none text-[var(--text-main)] sm:text-4xl`}>
            Other projects
          </h2>
          <ul>
            {OTHER_PROJECTS.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-4 border-t border-[var(--text-main)]/15 py-4"
              >
                <Image
                  src={item.image}
                  alt=""
                  width={96}
                  height={72}
                  className="h-[72px] w-24 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-medium text-[var(--text-main)]">{item.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{item.kind}</p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    aria-label={`View ${item.title}`}
                    className="btn-fill inline-flex min-h-11 shrink-0 items-center border border-[var(--text-main)]/30 px-4 text-sm text-[var(--text-main)]"
                  >
                    View
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
