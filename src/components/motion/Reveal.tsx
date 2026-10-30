"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** "up" = slide+fade, "mask" = clip-path wipe from bottom, "stagger" = animate each direct child in sequence */
  variant?: "up" | "mask" | "stagger";
  delay?: number;
  y?: number;
}

/**
 * One-shot scroll-entry reveal (non-scrubbed). Honors prefers-reduced-motion.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = "",
  variant = "up",
  delay = 0,
  y = 60,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: "top 85%", once: true } as const;
      if (variant === "stagger") {
        gsap.from(el.children, {
          y,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay,
          scrollTrigger: trigger,
        });
      } else if (variant === "mask") {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)", y: y / 2 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1.1,
            ease: "power4.out",
            delay,
            scrollTrigger: trigger,
          }
        );
      } else {
        gsap.from(el, {
          y,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          delay,
          scrollTrigger: trigger,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [variant, delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
