"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface WordScrubProps {
  children: string;
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
  startTrigger?: string;
  endTrigger?: string;
  inlineComponent?: React.ReactNode;
  inlineAfterIndex?: number;
}

export const WordScrub: React.FC<WordScrubProps> = ({
  children,
  className = "",
  highlightWords = [],
  highlightClass = "text-[#F10000]",
  startTrigger = "top 80%",
  endTrigger = "bottom 45%",
  inlineComponent,
  inlineAfterIndex = -1,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = children.split(/\s+/).filter(Boolean);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wordElements = el.querySelectorAll<HTMLElement>(".scrub-word");
    if (!wordElements.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordElements,
        {
          opacity: 0.15,
          y: 4,
        },
        {
          opacity: 1,
          y: 0,
          stagger: {
            each: 0.05,
            from: "start",
          },
          scrollTrigger: {
            trigger: el,
            start: startTrigger,
            end: endTrigger,
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [children, startTrigger, endTrigger]);

  return (
    <div ref={containerRef} className={`select-none ${className}`}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        const isHighlight = highlightWords.some(
          (hw) => hw.toUpperCase() === cleanWord
        );

        return (
          <React.Fragment key={index}>
            <span
              className={`scrub-word inline-block transition-colors duration-200 ${
                isHighlight ? highlightClass : ""
              }`}
            >
              {word}
            </span>{" "}
            {inlineComponent && index === inlineAfterIndex && (
              <span className="inline-block align-middle mx-2">
                {inlineComponent}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
