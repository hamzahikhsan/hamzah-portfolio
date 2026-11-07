"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InteractivePortrait } from "@/components/motion/InteractivePortrait";
import { Magnetic } from "@/components/motion/Magnetic";

interface PageHeroProps {
  leftDescriptors?: string[];
  missionText?: string;
  massiveTitle: string;
  portraitImage?: string;
  revealImage?: string;
  minHeight?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  leftDescriptors = ["Rebel", "Entrepreneur", "Disruptor", "Designer"],
  missionText = "My passion is creating meaningful products for the world that solves real problems, delights users and exceeds expectations.",
  massiveTitle,
  portraitImage = "/assets/hamzah-formal-crop.webp",
  revealImage,
  minHeight = "100svh",
}) => {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTopRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const heroSvgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

      // 2. Portrait counter-speed & subtle scale-down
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
      style={{ minHeight }}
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
              {leftDescriptors.map((desc, idx) => (
                <div key={idx}>{desc}</div>
              ))}
            </div>
          </Magnetic>
        </div>
        <div
          className="pointer-events-auto md:text-right"
          style={{ maxWidth: "clamp(200px, 24vw, 420px)" }}
        >
          <Magnetic strength={0.2} radius={60}>
            <p
              className="font-normal text-[var(--text-main)] leading-snug opacity-90 cursor-default"
              style={{ fontSize: "clamp(13px, 1.35vw, 22px)" }}
            >
              {missionText}
            </p>
          </Magnetic>
        </div>
      </div>

      {/* Z-20: Portrait graphic layer — center bottom-aligned */}
      <div
        ref={heroPortraitRef}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pointer-events-none will-change-transform"
        style={{ top: 0 }}
      >
        <div
          className="relative pointer-events-auto h-full flex items-end justify-center"
          style={{ width: "clamp(280px, 36vw, 660px)" }}
        >
          {revealImage ? (
            <InteractivePortrait
              baseImageUrl={portraitImage}
              revealImageUrl={revealImage}
              blobRadius={0.35}
              blobFadeSpeed={2.2}
              className="w-full h-full"
            />
          ) : (
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="w-full h-full flex items-end justify-center"
            >
              <img
                src={portraitImage}
                alt={massiveTitle}
                className="w-full h-full max-h-[82vh] object-contain object-bottom pointer-events-none select-none filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Z-10: Giant red SVG display text — BEHIND portrait */}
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
          aria-label={massiveTitle}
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
            {massiveTitle}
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