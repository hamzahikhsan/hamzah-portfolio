"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  InteractivePortrait,
  Magnetic,
  ROUTE_TRANSITION_EVENT,
} from "@/components/motion";

interface PageHeroProps {
  leftDescriptors?: string[];
  missionText?: string;
  massiveTitle: string;
  /** Screen-reader heading when the big title alone is not enough. */
  heading?: string;
  portraitImage?: string;
  portraitAlt?: string;
  revealImage?: string;
  portraitShape?: keyof typeof PORTRAIT_SHAPES;
  portraitMaskStop?: string;
  revealMode?: "brush" | "hover-bloom";
  blobRadius?: number;
  blobFadeSpeed?: number;
}

/**
 * The portrait is sized by height, so its empty sides may run past the screen.
 * `maxHeight` is the height at which the visible figure is as wide as the screen,
 * `lift` pulls the head up between the two text columns on wide screens.
 */
const PORTRAIT_SHAPES = {
  bust: { aspect: "1200 / 1536", maxHeight: "175vw", lift: "lg:-mt-[6svh]" },
  wide: { aspect: "1200 / 1400", maxHeight: "124vw", lift: "-mt-[6svh] mb-[max(56px,9vw)] lg:-mt-[13svh] lg:mb-0" },
};

export const PageHero: React.FC<PageHeroProps> = ({
  leftDescriptors = [],
  missionText = "",
  massiveTitle,
  heading,
  portraitImage = "/assets/hamzah-formal-crop.webp",
  portraitAlt,
  revealImage,
  portraitShape = "bust",
  portraitMaskStop = "84%",
  revealMode = "brush",
  blobRadius = 0.35,
  blobFadeSpeed = 2.2,
}) => {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTopRef = useRef<HTMLDivElement>(null);
  const heroTopInnerRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const heroSvgRef = useRef<HTMLDivElement>(null);
  const heroSvgInnerRef = useRef<HTMLDivElement>(null);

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

  // Subtle entrance micro-rise synchronized with PageTransitionOverlay reveal
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const handleRouteReveal = () => {
      if (heroTopInnerRef.current) {
        gsap.fromTo(
          heroTopInnerRef.current,
          { y: 16, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }

      if (heroSvgInnerRef.current) {
        gsap.fromTo(
          heroSvgInnerRef.current,
          { y: 20 },
          {
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          }
        );
      }
    };

    window.addEventListener(ROUTE_TRANSITION_EVENT, handleRouteReveal);
    return () => {
      window.removeEventListener(ROUTE_TRANSITION_EVENT, handleRouteReveal);
    };
  }, []);

  const shape = PORTRAIT_SHAPES[portraitShape];
  const portraitMask = `linear-gradient(to bottom, #000 0%, #000 ${portraitMaskStop}, transparent 100%)`;

  return (
    // The hero is only as tall as its text plus portrait, and never taller than the screen,
    // so narrow and tall windows do not open a gap between the two.
    <section
      ref={heroSectionRef}
      className="relative flex max-h-[100svh] min-h-[520px] w-full flex-col overflow-hidden select-none bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      <h1 className="sr-only">{heading ?? massiveTitle}</h1>
      {/* Z-30: Top row — role descriptors (left) + mission (right) */}
      <div
        ref={heroTopRef}
        className="relative z-30 max-w-[1720px] mx-auto w-full shrink-0 px-5 sm:px-12 pt-24 sm:pt-28 pointer-events-none will-change-transform"
      >
        <div
          ref={heroTopInnerRef}
          className="w-full flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6"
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
      </div>

      {/* Z-20: Portrait stage, fills the height left under the text */}
      <div
        ref={heroPortraitRef}
        className={`relative z-20 min-h-0 pointer-events-none will-change-transform ${shape.lift}`}
        style={{
          flex: `0 1 min(86svh, ${shape.maxHeight})`,
          maskImage: portraitMask,
          WebkitMaskImage: portraitMask,
        }}
      >
        <div
          data-cursor={revealImage ? "PLAY" : undefined}
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-auto flex items-end justify-center"
          style={{ aspectRatio: shape.aspect }}
        >
          {revealImage ? (
            <InteractivePortrait
              baseImageUrl={portraitImage}
              revealImageUrl={revealImage}
              revealMode={revealMode}
              blobRadius={blobRadius}
              blobFadeSpeed={blobFadeSpeed}
              alt={portraitAlt ?? massiveTitle}
              className="w-full h-full"
            />
          ) : (
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="w-full h-full flex items-end justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portraitImage}
                alt={portraitAlt ?? massiveTitle}
                className="w-full h-full object-contain object-bottom pointer-events-none select-none filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Z-10: Giant red SVG display text — BEHIND portrait */}
      <div
        ref={heroSvgRef}
        className="absolute inset-x-0 bottom-1 sm:bottom-0 z-10 pointer-events-none will-change-transform px-1 sm:px-0"
      >
        <div ref={heroSvgInnerRef}>
          <svg
            width="100%"
            viewBox="0 0 1000 165"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="block h-[max(96px,16.5vw)] w-full"
            style={{ display: "block" }}
          >
            <text
              x="8"
              y="148"
              textLength="984"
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
      </div>
    </section>
  );
};
