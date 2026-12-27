"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ROUTE_TRANSITION_EVENT } from "@/components/motion/PageTransitionOverlay";
import type { CaseStudyItem } from "@/data/portfolio";
import { HEADING, splitTitle, titleSize } from "./shared";

/** Full-width block in the project's brand colour, with the cover rising over its bottom edge. */
export function CoverBand({ project }: { project: CaseStudyItem }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ["start 0.5", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const [main, sub] = splitTitle(project.title);
  const { bg, fg } = project.theme;

  useEffect(() => {
    const title = titleRef.current;
    if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rise = () =>
      gsap.fromTo(
        title.querySelectorAll("[data-word]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.07, overwrite: "auto", clearProps: "transform" }
      );
    const ctx = gsap.context(rise, title);
    window.addEventListener(ROUTE_TRANSITION_EVENT, rise);
    return () => {
      window.removeEventListener(ROUTE_TRANSITION_EVENT, rise);
      ctx.revert();
    };
  }, []);

  return (
    <div style={{ "--band-bg": bg, "--band-fg": fg } as React.CSSProperties}>
      <div className="bg-[var(--band-bg)] px-4 pb-32 pt-10 text-[var(--band-fg)] sm:px-6 sm:pb-44 sm:pt-16">
        <div className="mx-auto max-w-6xl space-y-6">
          <p className="text-base font-medium">{[project.category, project.year].filter(Boolean).join(", ")}</p>
          <h1 ref={titleRef} className={`${HEADING} leading-[0.9]`}>
            <span className={`block ${titleSize(main)}`}>
              {main.split(" ").map((word, index) => (
                <React.Fragment key={`${word}-${index}`}>
                  <span className="inline-block overflow-hidden pt-[0.06em] align-bottom">
                    <span data-word="" className="inline-block">
                      {word}
                    </span>
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
            {sub && <span className="mt-3 block text-2xl leading-tight sm:text-4xl">{sub}</span>}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">{project.summary}</p>
          {project.link && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex min-h-12 items-center border-2 border-[var(--band-fg)] bg-[var(--band-fg)] px-6 text-base font-medium text-[var(--band-bg)] transition-colors hover:bg-transparent hover:text-[var(--band-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--band-fg)]"
              >
                {project.linkLabel ?? "Visit"}
              </a>
              {project.linkNote && <span className="text-sm">{project.linkNote}</span>}
            </div>
          )}
        </div>
      </div>

      <div ref={coverRef} className="relative mx-auto -mt-24 max-w-6xl px-4 sm:-mt-36 sm:px-6">
        <motion.div style={{ y: reduced ? 0 : y }} className="mx-auto w-fit max-w-full">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(max-width: 1152px) 100vw, 1100px"
            loading="eager"
            fetchPriority="high"
            className="h-auto max-h-[80vh] w-auto max-w-full border border-[var(--text-main)]/15 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
          />
        </motion.div>
      </div>
    </div>
  );
}
