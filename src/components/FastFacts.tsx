"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiltCard } from "@/components/motion/TiltCard";
import { BookOpen, MapPin, Compass } from "lucide-react";

interface FactItem {
  number: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  meta: string[];
  icon: React.ElementType;
}

const FACTS: FactItem[] = [
  {
    number: "01",
    category: "PERSONALITY & ENGINE",
    headline: "THE INTJ ARCHITECT",
    description:
      "Deeply introverted by default, energized by system architectures and high-leverage execution. I believe quiet observation, rigorous design tokens, and relentless focus build far more value than office theater.",
    image: "/assets/hamzah-formal-crop.webp",
    imageAlt: "Hamzah Ikhsan focused portrait",
    meta: ["SOLITUDE AS SUPERPOWER", "FIRST-PRINCIPLES MINDSET"],
    icon: Compass,
  },
  {
    number: "02",
    category: "CANON & LITERARY ROOTS",
    headline: "ESSENTIAL READINGS",
    description:
      "Formative texts: Vignelli’s Canon, The Design of Everyday Things, Clean Code, and Swiss Graphic Design. A deep conviction that timeless typography and mathematical grids outlive fleeting software trends.",
    image: "/assets/editorial/hamzah-mentoring-whiteboard.webp",
    imageAlt: "Conceptual wireframe whiteboard illustration symbolizing design system study",
    meta: ["SWISS TYPOGRAPHY", "SYSTEMS ARCHITECTURE"],
    icon: BookOpen,
  },
  {
    number: "03",
    category: "TERRITORY & ROOTS",
    headline: "BOGOR TO THE WORLD",
    description:
      "Rooted in Bogor & Jakarta, building for global product teams. From late-night SMK IDN coding sessions to mentoring 100+ vocational students and shipping production MVPs.",
    image: "/assets/editorial/hamzah-vocational-class.webp",
    imageAlt: "Conceptual illustration of a minimalist vocational design classroom",
    meta: ["BOGOR / JAKARTA", "100+ DESIGNERS MENTORED"],
    icon: MapPin,
  },
];

export const FastFacts: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = el.querySelectorAll<HTMLElement>(".fast-fact-card");

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300">
      <div className="max-w-[1920px] mx-auto">
        {/* Massive 1:1 Display Header: FAST (solid) FACTS (stroke) */}
        <div className="mb-16 sm:mb-24">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold block mb-4">
            [ 03 / PERSPECTIVE &amp; TRAITS ]
          </span>
          <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-6xl sm:text-8xl md:text-9xl lg:text-[10vw] font-bold uppercase tracking-tight leading-[0.85]">
            <span className="text-[var(--text-main)]">FAST </span>
            <span className="stroke">FACTS</span>
          </h2>
        </div>

        {/* 3-Column Bento Cards */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {FACTS.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.number}
                className="fast-fact-card border border-[var(--text-main)]/15 bg-[var(--bg-canvas)] hover:border-[#F10000] transition-colors duration-300 group flex flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between pb-6 border-b border-[var(--text-main)]/15 mb-6">
                    <span className="font-mono text-xs font-bold text-[#F10000] group-hover:translate-x-1 transition-transform">
                      {fact.number} {"//"} {fact.category}
                    </span>
                    <Icon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#F10000] transition-colors" />
                  </div>

                  {/* Card Title */}
                  <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-2xl sm:text-3xl font-bold uppercase text-[var(--text-main)] group-hover:text-[#F10000] transition-colors tracking-tight mb-4">
                    {fact.headline}
                  </h3>

                  {/* Image with 3D Tilt */}
                  <div className="mb-6">
                    <TiltCard maxTilt={4}>
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--text-main)]/15 filter grayscale contrast-110 group-hover:grayscale-0 transition-[filter] duration-500 shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={fact.image}
                          alt={fact.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </TiltCard>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[var(--text-muted)] group-hover:text-[var(--text-main)] leading-relaxed transition-colors duration-300 mb-6">
                    {fact.description}
                  </p>
                </div>

                {/* Bottom Meta Tags */}
                <div className="pt-4 border-t border-[var(--text-main)]/15 flex flex-wrap gap-2">
                  {fact.meta.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase px-2 py-1 border border-[var(--text-main)]/20 text-[var(--text-muted)] group-hover:border-[#F10000]/40 group-hover:text-[#F10000] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
