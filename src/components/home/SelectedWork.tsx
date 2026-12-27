"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { CASE_STUDIES_DATA } from "@/data/portfolio";

const FEATURED = CASE_STUDIES_DATA.slice(0, 5);

/**
 * Project index. With a mouse, the cover of the hovered row follows the pointer.
 * Touch screens and narrow windows show each cover inline instead.
 */
export function SelectedWork() {
  const stageRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<((x: number, y: number) => void) | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.5;
    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    const toX = gsap.quickTo(preview, "x", { duration, ease: "power3.out" });
    const toY = gsap.quickTo(preview, "y", { duration, ease: "power3.out" });
    moveRef.current = (x, y) => {
      toX(x);
      toY(y);
    };
    return () => {
      moveRef.current = null;
      gsap.killTweensOf(preview);
    };
  }, []);

  const place = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    const preview = previewRef.current;
    if (!stage || !preview) return;
    const rect = stage.getBoundingClientRect();
    const half = preview.offsetWidth / 2;
    const x = Math.min(Math.max(clientX - rect.left + half + 40, half), rect.width - half);
    moveRef.current?.(x, clientY - rect.top);
  };

  return (
    <section aria-labelledby="selected-work" className="border-t border-[var(--text-main)]/20 px-5 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto max-w-[1720px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <h2
            id="selected-work"
            className="font-['Right_Grotesk',Impact,sans-serif] text-[15vw] font-bold uppercase leading-[0.9] sm:text-8xl lg:text-[8vw]"
          >
            Selected <span className="stroke">work</span>
          </h2>
          <TransitionLink
            href="/work/"
            className="btn-fill inline-flex min-h-11 items-center border border-[var(--text-main)] px-6 text-sm font-medium"
          >
            All projects
          </TransitionLink>
        </div>

        <div
          ref={stageRef}
          className="relative"
          onPointerMove={(e) => e.pointerType === "mouse" && place(e.clientX, e.clientY)}
          onPointerLeave={() => setActive(null)}
        >
          <ul className="border-t border-[var(--text-main)]/20">
            {FEATURED.map((project, index) => (
              <li
                key={project.id}
                className={`border-b border-[var(--text-main)]/20 transition-opacity duration-300 ${
                  active !== null && active !== index ? "md:opacity-35" : ""
                }`}
              >
                <TransitionLink
                  href={`/work/${project.id}/`}
                  className="group block py-6 md:py-9"
                  onMouseEnter={() => setActive(index)}
                  onFocus={(e) => {
                    setActive(index);
                    const rect = e.currentTarget.getBoundingClientRect();
                    place(rect.left + rect.width * 0.62, rect.top + rect.height / 2);
                  }}
                  onBlur={() => setActive(null)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.cover.src}
                    alt=""
                    width={project.cover.width}
                    height={project.cover.height}
                    loading="lazy"
                    className="mb-4 aspect-[16/10] w-full object-cover md:[@media(hover:hover)]:hidden"
                  />
                  <span className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-10">
                    <span className="font-['Right_Grotesk',Impact,sans-serif] text-4xl font-bold uppercase leading-[1.02] transition-[color,transform] duration-300 group-hover:translate-x-3 group-hover:text-[#F10000] sm:text-5xl lg:text-[4.6vw] min-[1720px]:text-[80px]">
                      {project.title}
                    </span>
                    <span className="shrink-0 text-sm text-[var(--text-muted)] sm:text-base">
                      {[project.category, project.year].filter(Boolean).join(", ")}
                    </span>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>

          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[16/10] w-[min(32vw,460px)] md:[@media(hover:hover)]:block`}
          >
            <div
              className={`relative h-full w-full overflow-hidden bg-[var(--bg-canvas)] shadow-2xl transition-[opacity,transform] duration-300 ${
                active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
              }`}
            >
              {FEATURED.map((project, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={project.id}
                  src={project.cover.src}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                    active === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
