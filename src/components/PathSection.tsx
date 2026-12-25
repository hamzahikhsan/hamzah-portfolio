"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordScrub } from "@/components/motion/WordScrub";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "@/components/motion/Reveal";

const QUOTE = "Do not follow where the path may lead. Go instead where there is no path and leave a trail.";
// index of the word "lead." — the photo strip sits right after it
const STRIP_AFTER_INDEX = 7;

export const PathSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLSpanElement>(null);
  const stripImgRef = useRef<HTMLImageElement>(null);
  const quoteMarkRef = useRef<HTMLDivElement>(null);
  const studioImgRef = useRef<HTMLImageElement>(null);
  const studioWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Inline photo strip: grows from a sliver to full width while the sentence is read
      if (stripRef.current) {
        gsap.fromTo(
          stripRef.current,
          { width: 28 },
          {
            width: () => stripRef.current!.dataset.fullWidth + "px",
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
          { filter: "grayscale(1) contrast(1.15)" },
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

      // Giant quotation mark drifts horizontally as the page scrolls vertically
      if (quoteMarkRef.current) {
        gsap.fromTo(
          quoteMarkRef.current,
          { xPercent: 20 },
          {
            xPercent: -30,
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

      // Studio photo: clip reveal + inner parallax
      if (studioWrapRef.current && studioImgRef.current) {
        gsap.fromTo(
          studioWrapRef.current,
          { clipPath: "inset(12% 12% 12% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: studioWrapRef.current,
              start: "top 90%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          studioImgRef.current,
          { yPercent: -10, scale: 1.2 },
          {
            yPercent: 10,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: studioWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Bio paragraphs light up one by one
      gsap.utils.toArray<HTMLElement>(".bio-p").forEach((p) => {
        gsap.fromTo(
          p,
          { opacity: 0.18, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              start: "top 88%",
              end: "top 55%",
              scrub: 0.5,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-32 px-5 sm:px-12 bg-[var(--bg-canvas)] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-[1720px] mx-auto">
        {/* Massive Display Headline — each line wipes in */}
        <div className="mb-8 sm:mb-16">
          <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-[13vw] sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.88]">
            <Reveal variant="mask" y={80}>
              <span className="text-[#F10000] block">CREATING MY</span>
            </Reveal>
            <Reveal variant="mask" y={80} delay={0.12}>
              <span className="stroke block">OWN PATH</span>
            </Reveal>
          </h2>
        </div>

        {/* Quote row: word-by-word scrub + growing photo strip + drifting quote mark */}
        <div className="relative mb-16 sm:mb-28 pb-10 sm:pb-20 border-b border-[var(--text-main)]/15">
          <div className="max-w-[92%] sm:max-w-[82%]">
            <WordScrub
              className="font-['Right_Grotesk',Impact,sans-serif] text-xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.15] text-[var(--text-main)]"
              highlightWords={["PATH", "TRAIL"]}
              startTrigger="top 80%"
              endTrigger="bottom 50%"
              inlineAfterIndex={STRIP_AFTER_INDEX}
              inlineComponent={
                <span
                  ref={stripRef}
                  className="inline-block align-middle w-[95px] sm:w-[190px] lg:w-[240px] aspect-[546/250] overflow-hidden border border-[var(--text-main)]/20 shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={stripImgRef}
                    src="/assets/editorial/hamzah-quote-strip.webp"
                    alt="Monochrome editorial workspace strip showing a designer at a desk"
                    className="w-full h-full object-cover"
                  />
                </span>
              }
            >
              {QUOTE}
            </WordScrub>

            <Reveal variant="up" y={20}>
              <div className="mt-4 sm:mt-8 text-xs sm:text-sm md:text-base uppercase tracking-widest text-[#F10000] font-bold">
                Ralph Waldo Emerson
              </div>
            </Reveal>
          </div>

          <div
            ref={quoteMarkRef}
            className="absolute right-0 bottom-2 sm:bottom-4 w-28 sm:w-44 md:w-60 lg:w-72 pointer-events-none opacity-85 will-change-transform"
          >
            <svg width="100%" height="100%" viewBox="0 0 337 313" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M168.612 80.4367L169.551 80.2062L169.439 79.2461L160.541 2.87324L160.404 1.69278L159.238 1.92585C124.55 8.86343 95.7515 19.2804 72.8748 33.2046C50.4197 46.6784 32.9816 66.8767 20.5446 93.739C8.093 120.138 1.90458 155.166 1.90458 198.752V309.975V311.07H3H143.882H144.977V309.975V179.473V178.378H143.882H96.7659C96.4032 147.871 101.35 125.782 111.402 111.899C121.56 97.872 140.538 87.3321 168.612 80.4367ZM334.705 80.4367L335.653 80.2039L335.53 79.2357L325.891 2.86283L325.744 1.695L324.589 1.92585C289.901 8.86354 261.102 19.2807 238.225 33.2053C215.77 46.6791 198.332 66.8772 185.896 93.7392C173.444 120.139 167.256 155.166 167.256 198.752V309.975V311.07H168.351H309.975H311.07V309.975V179.473V178.378H309.975H262.858C262.496 147.871 267.442 125.782 277.495 111.899C287.653 97.872 306.63 87.3321 334.705 80.4367Z" stroke="#F10000" strokeWidth="2.19084" />
            </svg>
          </div>
        </div>

        {/* Road row: studio photo + bio narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          <div className="lg:col-span-5">
            <TiltCard maxTilt={4}>
              <div
                ref={studioWrapRef}
                data-cursor="VIEW"
                className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--text-main)]/15 filter grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500 shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={studioImgRef}
                  src="/assets/editorial/hamzah-studio-road.webp"
                  alt="Conceptual monochrome illustration of a minimalist design studio desk"
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
            </TiltCard>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            <p className="bio-p">
              I’m an independent product designer and design-to-code sprint specialist who fell in love with digital craftsmanship, systems architecture, and the raw beauty of Swiss editorial typography.
            </p>
            <p className="bio-p">
              My work closes the handoff gap between static Figma mockups and production software. Having built <strong className="text-[var(--text-main)]">MAIOFFICE</strong> (6.1/7 SEQ, 9.7 NPS) and <strong className="text-[var(--text-main)]">LAJU POS</strong>, I focus on turning complex workflows into effortless, tactile experiences.
            </p>
            <p className="bio-p">
              Beyond commercial builds, I lead vocational UI/UX training across 5 bootcamps and government institutes—empowering over 100 young designers to write code, respect typography, and create their own trail.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
