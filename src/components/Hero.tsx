"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InteractivePortrait } from "@/components/motion/InteractivePortrait";
import { Magnetic } from "@/components/motion/Magnetic";

export const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTopRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const heroSvgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    gsap.registerPlugin(ScrollTrigger);

    const section = heroSectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // 1. Top descriptors fast parallax upward
      if (heroTopRef.current) {
        gsap.to(heroTopRef.current, {
          yPercent: -35,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 2. Interactive Portrait counter-speed & subtle scale-down
      if (heroPortraitRef.current) {
        gsap.to(heroPortraitRef.current, {
          yPercent: 14,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 3. Giant SVG Nameplate slow scrub
      if (heroSvgRef.current) {
        gsap.to(heroSvgRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroSectionRef}
      className="relative w-full overflow-hidden select-none bg-[var(--bg-canvas)] transition-colors duration-300"
      style={{ minHeight: "100svh" }}
    >
      {/* Z-30: Top row — role descriptors (left) + mission (right) */}
      <div
        ref={heroTopRef}
        className="relative z-30 max-w-[1720px] mx-auto w-full px-6 sm:px-12 pt-24 sm:pt-28 flex flex-col md:flex-row justify-between items-start gap-6 pointer-events-none will-change-transform"
      >
        <div className="pointer-events-auto">
          <Magnetic strength={0.3} radius={70}>
            <div
              className="font-bold uppercase text-[var(--text-main)] leading-[1.05] cursor-default"
              style={{ fontSize: "clamp(18px, 2.4vw, 42px)", letterSpacing: "-0.01em" }}
            >
              <div>Rebel</div>
              <div>Entrepreneur</div>
              <div>Disruptor</div>
              <div>Designer</div>
            </div>
          </Magnetic>
        </div>
        <div
          className="pointer-events-auto md:text-right"
          style={{ maxWidth: "clamp(200px, 22vw, 400px)" }}
        >
          <Magnetic strength={0.2} radius={60}>
            <p
              className="font-normal text-[var(--text-main)] leading-snug opacity-90 cursor-default"
              style={{ fontSize: "clamp(13px, 1.35vw, 22px)" }}
            >
              My passion is creating meaningful products for the world that solves
              real problems, delights users and exceeds expectations.
            </p>
          </Magnetic>
        </div>
      </div>

      {/* Z-20: Interactive portrait — ABOVE the red nameplate */}
      <div
        ref={heroPortraitRef}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pointer-events-none will-change-transform"
        style={{ top: 0 }}
      >
        <div
          className="relative pointer-events-auto h-full flex items-end justify-center"
          style={{ width: "clamp(280px, 36vw, 660px)" }}
        >
          <InteractivePortrait
            baseImageUrl="/assets/hamzah-formal-crop.webp"
            revealImageUrl="/assets/hamzah-casual-crop.webp"
            blobRadius={0.35}
            blobFadeSpeed={2.2}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Z-10: Giant red name SVG — BEHIND portrait */}
      <div
        ref={heroSvgRef}
        className="absolute inset-x-0 z-10 pointer-events-none will-change-transform"
        style={{ bottom: "-0.06em" }}
      >
        <svg
          width="100%"
          viewBox="0 0 1000 165"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="HAMZAH IKHSAN"
          role="heading"
          aria-level={1}
          className="w-full h-[95px] sm:h-auto block overflow-visible"
          style={{ display: "block", overflow: "visible" }}
        >
          <text
            x="2"
            y="148"
            textLength="996"
            lengthAdjust="spacingAndGlyphs"
            fill="#F10000"
            fontFamily="'Right Grotesk', 'PPRightGrotesk-TallBold', Impact, 'Arial Black', sans-serif"
            fontWeight="800"
            fontSize="160"
            letterSpacing="-3"
          >
            HAMZAH IKHSAN
          </text>
        </svg>
      </div>

      {/* Z-25: Bottom gradient fade */}
      <div
        className="absolute inset-x-0 bottom-0 z-25 pointer-events-none"
        style={{
          height: "18vh",
          backgroundImage: "linear-gradient(to bottom, transparent 0%, var(--bg-canvas) 100%)",
        }}
      />
    </section>
  );
};
