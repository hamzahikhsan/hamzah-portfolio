import React from "react";
import Image from "next/image";
import { TransitionLink } from "@/components/motion";
import type { CaseStudyItem } from "@/data/portfolio";
import { HEADING, splitTitle, titleSize } from "./shared";

/** The next project's colour takes over the end of the page; the whole block is one link. */
export function NextProject({ project }: { project: CaseStudyItem }) {
  const [main, sub] = splitTitle(project.title);
  return (
    <TransitionLink
      href={`/work/${project.id}/`}
      data-cursor="VIEW"
      className="group block overflow-hidden px-4 pt-14 focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current sm:px-6 sm:pt-24"
      style={{ backgroundColor: project.theme.bg, color: project.theme.fg }}
    >
      <span className="mx-auto block max-w-6xl">
        <span className="block text-base font-medium">Next project</span>
        <span className={`${HEADING} mt-3 block leading-[0.9] ${titleSize(main)}`}>
          <span className="line-grow">{main}</span>
        </span>
        {sub && <span className={`${HEADING} mt-3 block text-xl sm:text-3xl`}>{sub}</span>}
        <span className="mx-auto mt-10 block h-40 max-w-3xl overflow-hidden sm:h-64">
          <Image
            src={project.cover.src}
            alt=""
            width={project.cover.width}
            height={project.cover.height}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full translate-y-6 bg-white transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
          />
        </span>
      </span>
    </TransitionLink>
  );
}
