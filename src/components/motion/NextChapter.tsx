"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "./TransitionLink";

export interface NextChapterProps {
  href?: string;
  chapterNumber?: string;
  chapterTitle?: string;
  summary?: string;
  className?: string;
}

export const NextChapter: React.FC<NextChapterProps> = ({
  href = "/work/",
  chapterTitle = "Selected works",
  summary,
  className = "",
}) => {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[var(--bg-canvas)] transition-colors duration-300 ${className}`}
    >
      <TransitionLink
        href={href}
        data-cursor="OPEN"
        data-cursor-magnetic="true"
        className="group relative block w-full select-none overflow-hidden border-t border-[var(--text-main)]/15 px-5 py-20 sm:px-12 sm:py-28"
      >
        {/* Red curtain on hover and keyboard focus */}
        <div
          className="absolute inset-0 z-0 origin-top scale-y-0 transform bg-[#F10000] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:origin-bottom group-hover:scale-y-100 group-focus-visible:scale-y-100"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-[1720px] flex-col gap-6 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
          <div className="flex items-end justify-between gap-6">
            <span className="font-['Right_Grotesk',Impact,sans-serif] text-[15vw] font-bold uppercase leading-[0.88] sm:text-8xl lg:text-[9vw]">
              {chapterTitle}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-20 sm:w-20"
            />
          </div>
          {summary && <p className="max-w-xl text-base sm:text-lg">{summary}</p>}
        </div>
      </TransitionLink>
    </section>
  );
};
