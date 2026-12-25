"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordScrub } from "@/components/motion/WordScrub";
import { Reveal } from "@/components/motion/Reveal";

const RHYME_QUOTE =
  "Take risks, never settle. Chase mastery, not medals. Build the system, break the mold — see life from different levels.";
// Inline cutout pill after the word "mold"
const INLINE_AFTER_INDEX = 11;

export const LifeRhymeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteMarkRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLSpanElement>(null);
  const stripImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Drifting quotation mark in background
      if (quoteMarkRef.current) {
        gsap.fromTo(
          quoteMarkRef.current,
          { xPercent: 25 },
          {
            xPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: quoteMarkRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Growing inline visual capsule
      if (stripRef.current) {
        gsap.fromTo(
          stripRef.current,
          { width: 28 },
          {
            width: () => stripRef.current!.dataset.fullWidth || "180px",
            ease: "none",
            scrollTrigger: {
              trigger: stripRef.current,
              start: "top 85%",
              end: "top 40%",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onRefreshInit: () => {
                const el = stripRef.current!;
                gsap.set(el, { clearProps: "width" });
                el.dataset.fullWidth = String(el.offsetWidth);
              },
            },
          }
        );
      }

      if (stripImgRef.current) {
        gsap.fromTo(
          stripImgRef.current,
          { filter: "grayscale(1) contrast(1.2)" },
          {
            filter: "grayscale(0) contrast(1)",
            ease: "none",
            scrollTrigger: {
              trigger: stripRef.current,
              start: "top 80%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-32 px-5 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold mb-8">
          <span>[ 01 // WORDS TO LIVE BY ]</span>
        </div>

        {/* WordScrub Headline with Inline Cutout */}
        <div className="relative mb-12 sm:mb-16">
          <div className="max-w-[92%] sm:max-w-[85%]">
            <WordScrub
              className="font-['Right_Grotesk',Impact,sans-serif] text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tight leading-[1.12] text-[var(--text-main)]"
              highlightWords={["MASTERY", "SYSTEM", "LEVELS"]}
              startTrigger="top 80%"
              endTrigger="bottom 45%"
              inlineAfterIndex={INLINE_AFTER_INDEX}
              inlineComponent={
                <span
                  ref={stripRef}
                  className="inline-block align-middle w-[80px] sm:w-[150px] lg:w-[190px] aspect-[16/9] overflow-hidden border border-[#F10000]/60 shadow-lg mx-1.5 sm:mx-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={stripImgRef}
                    src="/assets/editorial/hamzah-life-capsule.webp"
                    alt="Monochrome editorial still-life frame representing focused design craft"
                    className="w-full h-full object-cover"
                  />
                </span>
              }
            >
              {RHYME_QUOTE}
            </WordScrub>
          </div>

          {/* Floating red quotation mark SVG */}
          <div
            ref={quoteMarkRef}
            className="absolute right-0 bottom-0 w-28 sm:w-44 md:w-60 lg:w-72 pointer-events-none opacity-80 will-change-transform"
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 337 313"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M168.612 80.4367L169.551 80.2062L169.439 79.2461L160.541 2.87324L160.404 1.69278L159.238 1.92585C124.55 8.86343 95.7515 19.2804 72.8748 33.2046C50.4197 46.6784 32.9816 66.8767 20.5446 93.739C8.093 120.138 1.90458 155.166 1.90458 198.752V309.975V311.07H3H143.882H144.977V309.975V179.473V178.378H143.882H96.7659C96.4032 147.871 101.35 125.782 111.402 111.899C121.56 97.872 140.538 87.3321 168.612 80.4367ZM334.705 80.4367L335.653 80.2039L335.53 79.2357L325.891 2.86283L325.744 1.695L324.589 1.92585C289.901 8.86354 261.102 19.2807 238.225 33.2053C215.77 46.6791 198.332 66.8772 185.896 93.7392C173.444 120.139 167.256 155.166 167.256 198.752V309.975V311.07H168.351H309.975H311.07V309.975V179.473V178.378H309.975H262.858C262.496 147.871 267.442 125.782 277.495 111.899C287.653 97.872 306.63 87.3321 334.705 80.4367Z"
                stroke="#F10000"
                strokeWidth="2.19084"
              />
            </svg>
          </div>
        </div>

        {/* Attribution Row */}
        <Reveal variant="up" y={20}>
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] pt-6 border-t border-[var(--text-main)]/15">
            <span className="text-[#F10000] font-bold">ETHOS // HAMZAH IKHSAN</span>
            <span>NOT AN ACCIDENT &mdash; A DELIBERATE PATH</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
