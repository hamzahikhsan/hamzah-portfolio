"use client";

import React from "react";
import Image from "next/image";
import { TransitionLink } from "@/components/motion";
import { CASE_STUDIES_DATA } from "../data/portfolio";
import { ExternalLink, CheckCircle2, Tag, ArrowUpRight } from "lucide-react";

export const CaseStudies: React.FC = () => {
  return (
    <section id="work" className="py-20 sm:py-28 px-6 sm:px-12 border-b border-[var(--text-main)]/15 bg-[var(--bg-canvas)]">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--text-main)]/15 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#F10000] font-bold mb-2">
              <span>[ 02 / SELECTED WORK ]</span>
            </div>
            <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-4xl sm:text-6xl font-bold uppercase text-[var(--text-main)] tracking-tight">
              FEATURED CASE STUDIES
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] uppercase tracking-wider max-w-md">
            Engineered design systems, enterprise SaaS solutions, and high-performance web applications with verified commercial outcomes.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-16">
          {CASE_STUDIES_DATA.map((project, index) => (
            <article
              key={project.id}
              className="border border-[var(--text-main)]/15 p-6 sm:p-10 hover:border-[#F10000]/60 transition-colors bg-[var(--bg-canvas)]"
            >
              {/* Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--text-main)]/15 text-xs text-[var(--text-muted)] font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-[#F10000] font-bold">
                    CASE #{String(index + 1).padStart(2, "0")}
                  </span>
                  <span>/</span>
                  <span className="uppercase text-[var(--text-main)]">{project.client}</span>
                  {project.role && (
                    <>
                      <span>/</span>
                      <span className="hidden sm:inline text-[var(--text-muted)]">{project.role}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[var(--text-main)] font-semibold">{project.year}</span>
                  <span className="px-2 py-0.5 border border-[#F10000]/40 text-[#F10000] uppercase text-[10px] tracking-wider font-bold">
                    VERIFIED
                  </span>
                </div>
              </div>

              {/* Visual Preview Banner */}
              {project.heroImage && (
                <div className="my-6 border border-[var(--text-main)]/15 overflow-hidden group bg-[#0A0A0A]">
                  <TransitionLink
                    href={`/work/${project.id}/`}
                    data-cursor="VIEW"
                    className="block relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden"
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                      sizes="(max-width: 1024px) 100vw, 1920px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/90 backdrop-blur border border-white/20 text-[10px] tracking-widest text-white uppercase font-mono">
                      INTERACTIVE CASE STUDY &amp; LIFECYCLE
                    </div>
                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 bg-[#F10000] text-white text-xs uppercase font-bold tracking-wider opacity-90 group-hover:opacity-100 transition-opacity shadow-lg">
                      <span>READ FULL CASE STUDY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </TransitionLink>
                </div>
              )}

              {/* Main Content: Split Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                {/* Left Column: Title & Description */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-2xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight mb-3 leading-tight">
                      <TransitionLink
                        href={`/work/${project.id}/`}
                        data-cursor="VIEW"
                        className="hover:text-[#F10000] transition-colors"
                      >
                        {project.title}
                      </TransitionLink>
                    </h3>
                    <p className="text-sm text-[#F10000] font-mono uppercase tracking-wider mb-4">
                      {project.category}
                    </p>
                    <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 border border-[var(--text-main)]/15 text-[var(--text-main)]"
                      >
                        <Tag className="w-3 h-3 text-[#F10000]" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <TransitionLink
                      href={`/work/${project.id}/`}
                      data-cursor="VIEW"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F10000] text-white text-xs uppercase tracking-wider font-bold hover:bg-black hover:text-white border border-[#F10000] transition-colors shadow-sm"
                    >
                      <span>VIEW CASE STUDY &amp; PROGRESS</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </TransitionLink>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--text-main)]/30 text-[var(--text-main)] text-xs uppercase tracking-wider font-semibold hover:border-[#F10000] hover:text-[#F10000] transition-colors"
                      >
                        <span>{project.linkLabel || "Live Platform"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Verified Hard Metrics & Tech Stack */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 sm:p-8 border border-[var(--text-main)]/15 bg-black/20">
                  {/* Verified Metrics Block */}
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#F10000] font-bold mb-4 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>VERIFIED OUTCOMES</span>
                    </h4>
                    <ul className="space-y-3">
                      {project.metrics.map((metric) => (
                        <li
                          key={metric}
                          className="text-xs sm:text-sm text-[var(--text-main)] font-semibold flex items-center gap-2.5"
                        >
                          <span className="w-2 h-2 bg-[#F10000] inline-block shrink-0" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Block */}
                  <div className="pt-4 border-t border-[var(--text-main)]/15">
                    <h4 className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-bold mb-3">
                      TECHNOLOGY &amp; TOOLS
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2.5 py-1 border border-[var(--text-main)]/15 text-[var(--text-muted)] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
