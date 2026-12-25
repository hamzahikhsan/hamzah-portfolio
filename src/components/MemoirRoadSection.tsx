"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { AudioNoteBar } from "@/components/AudioNoteBar";

export const MemoirRoadSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paras = el.querySelectorAll<HTMLElement>(".memoir-p");

    const ctx = gsap.context(() => {
      paras.forEach((p) => {
        gsap.fromTo(
          p,
          { opacity: 0.2, y: 20 },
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
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300"
    >
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="mb-16 sm:mb-24">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold mb-4">
            <span>[ 02 // AUTOBIOGRAPHY &amp; CHRONICLES ]</span>
          </div>
          <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.85]">
            <Reveal variant="mask" y={80}>
              <span className="text-[var(--text-main)] block">THE ROAD</span>
            </Reveal>
            <Reveal variant="mask" y={80} delay={0.1}>
              <span className="stroke block">LESS TRAVELED</span>
            </Reveal>
          </h2>
        </div>

        {/* Audio Note Bar */}
        <div className="mb-16 sm:mb-20 max-w-4xl">
          <AudioNoteBar />
        </div>

        {/* Multi-column Asymmetric Narrative with Editorial Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Photos & Highlights */}
          <div className="lg:col-span-5 space-y-12">
            {/* Photo 1: Whiteboard & System Thinking */}
            <div>
              <TiltCard maxTilt={4}>
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--text-main)]/15 filter grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500 shadow-xl group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/editorial/hamzah-mentoring-whiteboard.webp"
                    alt="Conceptual wireframe whiteboard illustration in high-contrast monochrome"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </TiltCard>
              <div className="flex items-center justify-between mt-3 text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                <span>FIG 01. SYSTEMS &amp; WIREFRAME THINKING</span>
                <span className="text-[#F10000]">CONCEPTUAL PLATE</span>
              </div>
            </div>

            {/* Photo 2: Students & Classroom Workshop */}
            <div>
              <TiltCard maxTilt={4}>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--text-main)]/15 filter grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500 shadow-xl group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/editorial/hamzah-vocational-class.webp"
                    alt="Conceptual illustration of a vocational design training classroom"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </TiltCard>
              <div className="flex items-center justify-between mt-3 text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                <span>FIG 02. CLASSROOM TO PRODUCTION</span>
                <span className="text-[#F10000]">100+ STUDENTS</span>
              </div>
            </div>

            {/* Pull Quote Box */}
            <div className="p-8 border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02]">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F10000] font-bold block mb-3">
                CORE CONVICTION
              </span>
              <p className="font-['Right_Grotesk',Impact,sans-serif] text-2xl sm:text-3xl font-bold uppercase leading-snug text-[var(--text-main)]">
                &ldquo;Code is the ultimate expression of design intent. When designers understand the runtime, compromises disappear.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: In-Depth Memoir Story */}
          <div className="lg:col-span-7 space-y-10 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            {/* Act 1 */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F10000] font-bold block">
                [ ACT 01 // THE SPARK &amp; SOLITUDE ]
              </span>
              <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
                Self-Taught Roots at SMK IDN Bogor
              </h3>
              <p className="memoir-p">
                I never took the sanitized corporate agency route. My obsession with digital craftsmanship started during my years at <strong className="text-[var(--text-main)]">SMK IDN Bogor</strong>. While traditional curriculums pushed students toward isolated graphic templates or rote backend exercises, I discovered the electric intersection of spatial 3D and live browser code.
              </p>
              <p className="memoir-p">
                Late nights were spent studying open-source component systems, tearing apart Awwwards websites, and obsessing over Swiss typography. It became obvious very early on: a mockup in Figma is merely an opinion, but working software in the browser is the only undeniable truth.
              </p>
            </div>

            {/* Act 2 */}
            <div className="space-y-4 pt-6 border-t border-[var(--text-main)]/15">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F10000] font-bold block">
                [ ACT 02 // THE CRUCIBLE &amp; PRODUCTION SPRINT ]
              </span>
              <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
                Architecting Enterprise Software
              </h3>
              <p className="memoir-p">
                Stepping into product roles at <strong className="text-[var(--text-main)]">MAIA Digital</strong> and collaborating with fast-moving startup founders forced me to forge a new workflow: <strong className="text-[#F10000]">Design-to-Code in 10-Day Sprints</strong>.
              </p>
              <p className="memoir-p">
                Leading the product design and frontend execution for <strong className="text-[var(--text-main)]">MAIOFFICE</strong> wasn’t just about making slick dark-mode screens. It meant designing real-time AI transcription flows, architecting strict design token pipelines, and achieving a benchmark <strong className="text-[var(--text-main)]">6.1 / 7.0 Single Ease Question score</strong> from enterprise users.
              </p>
            </div>

            {/* Act 3 */}
            <div className="space-y-4 pt-6 border-t border-[var(--text-main)]/15">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F10000] font-bold block">
                [ ACT 03 // THE PEDAGOGY &amp; LEGACY ]
              </span>
              <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
                Empowering The Next Wave of Creators
              </h3>
              <p className="memoir-p">
                Treating your craft as a closed garden is the fastest way to stagnation. Over the past three years, I’ve led hands-on vocational bootcamps and government workshops at <strong className="text-[var(--text-main)]">BBPVP Kemnaker</strong>, mentoring more than 100 young Indonesian designers.
              </p>
              <p className="memoir-p">
                I teach them what agencies won’t: how to write real CSS, respect grid math, benchmark usability with hard numbers, and embrace the discipline of shipping without excuses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
