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
  portraitImage?: string;
  portraitAlt?: string;
  revealImage?: string;
  portraitWidth?: string;
  portraitMaskStop?: string;
  revealMode?: "brush" | "hover-bloom";
  blobRadius?: number;
  blobFadeSpeed?: number;
  minHeight?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  leftDescriptors = ["Rebel", "Entrepreneur", "Disruptor", "Designer"],
  missionText = "My passion is creating meaningful products for the world that solve real problems, delight users, and exceed expectations.",
  massiveTitle,
  portraitImage = "/assets/hamzah-formal-crop.webp",
  portraitAlt,
  revealImage,
  portraitWidth = "clamp(260px, 36vw, 660px)",
  portraitMaskStop = "84%",
  revealMode = "brush",
  blobRadius = 0.35,
  blobFadeSpeed = 2.2,
  minHeight = "100svh",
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

  const portraitMask = `linear-gradient(to bottom, #000 0%, #000 ${portraitMaskStop}, transparent 100%)`;

  return (
    <section
      ref={heroSectionRef}
      className="relative w-full overflow-hidden select-none bg-[var(--bg-canvas)] transition-colors duration-300"
      style={{ minHeight }}
    >
      <h1 className="sr-only">{massiveTitle}</h1>
      {/* Z-30: Top row — role descriptors (left) + mission (right) */}
      <div
        ref={heroTopRef}
        className="relative z-30 max-w-[1720px] mx-auto w-full px-5 sm:px-12 pt-20 sm:pt-28 pointer-events-none will-change-transform"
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

      {/* Z-20: Portrait graphic layer — center bottom-aligned (bottom edge masked smoothly without dimming the red nameplate) */}
      <div
        ref={heroPortraitRef}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pointer-events-none will-change-transform"
        style={{
          top: 0,
          maskImage: portraitMask,
          WebkitMaskImage: portraitMask,
        }}
      >
        <div
          data-cursor={revealImage ? "PLAY" : undefined}
          className="relative pointer-events-auto h-full flex items-end justify-center"
          style={{ width: portraitWidth }}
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
                className="w-full h-full max-h-[82vh] object-contain object-bottom pointer-events-none select-none filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)]"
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
            preserveAspectRatio="xMidYMax meet"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-auto block"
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
