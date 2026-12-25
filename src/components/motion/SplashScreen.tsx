"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "./SmoothScroll";

export interface SplashScreenProps {
  forceShow?: boolean;
  onComplete?: () => void;
  duration?: number;
}

const SESSION_KEY = "hamzah_splash_seen";
const DIGITS_0_TO_0 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const HUNDREDS_REEL = ["\u00A0", "1"];

interface SplashCard {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotateFrom: number;
  rotateTo: number;
  offsetX: string;
  offsetY: string;
  triggerAt: number;
}

const SPLASH_CARDS: SplashCard[] = [
  {
    id: "presenting",
    src: "/assets/hamzah-splash-presenting.webp",
    alt: "Presenter explaining concepts beside a whiteboard",
    caption: "01 // WHITEBOARD & SYSTEMS",
    rotateFrom: 5,
    rotateTo: 8,
    offsetX: "translate-x-5 sm:translate-x-10",
    offsetY: "-translate-y-4 sm:-translate-y-6",
    triggerAt: 0.08,
  },
  {
    id: "motorcycle",
    src: "/assets/hamzah-splash-motorcycle.webp",
    alt: "Motorcyclist riding at dusk",
    caption: "02 // VELOCITY & CRAFT",
    rotateFrom: -6,
    rotateTo: -11,
    offsetX: "-translate-x-5 sm:-translate-x-10",
    offsetY: "translate-y-3 sm:translate-y-5",
    triggerAt: 0.4,
  },
  {
    id: "studio",
    src: "/assets/hamzah-splash-studio.webp",
    alt: "Minimalist monochrome design studio workspace illustration",
    caption: "03 // STUDIO ENVIRONMENT",
    rotateFrom: -2,
    rotateTo: 1.5,
    offsetX: "translate-x-0",
    offsetY: "translate-y-0",
    triggerAt: 0.72,
  },
];

function emptySubscribe(): () => void {
  return () => {};
}

function getClientMounted(): boolean {
  return true;
}

function getServerMounted(): boolean {
  return false;
}

function readSessionSeen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  forceShow = true,
  onComplete,
  duration = 2300,
}) => {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientMounted,
    getServerMounted
  );
  const smoothScroll = useSmoothScroll();

  const shouldSkip =
    !isMounted ||
    smoothScroll.isReducedMotion ||
    (!forceShow && readSessionSeen());

  const [isFinished, setIsFinished] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const fillTextRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hundredsReelRef = useRef<HTMLDivElement>(null);
  const tensReelRef = useRef<HTMLDivElement>(null);
  const onesReelRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Immediately complete if skipped (e.g. prefers-reduced-motion or repeat session)
  useEffect(() => {
    if (!isMounted || !shouldSkip) return;
    onCompleteRef.current?.();
  }, [isMounted, shouldSkip]);

  // GSAP Timeline: mechanical rolling odometer + diagonal red fill + 3-photo flash + curtain exit
  useEffect(() => {
    if (!isMounted || shouldSkip || isFinished) return;

    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    smoothScroll.stop();

    const durationSec = Math.max(1.2, duration / 1000);
    const counter = { value: 0 };

    const updateVisualProgress = () => {
      const val = Math.max(0, Math.min(100, counter.value));
      const pct = val / 100;

      // 1. Fill diagonal display wordmark left-to-right (0% -> 100%)
      if (fillTextRef.current) {
        const rightInset = Math.max(0, (1 - pct) * 100);
        fillTextRef.current.style.clipPath = `inset(0 ${rightInset.toFixed(2)}% 0 0)`;
      }

      // 2. Mechanical rolling odometer reels (zero React re-renders per frame)
      const onesPos = val >= 100 ? 0 : val % 10;
      const tensInt = Math.floor(val / 10);
      const tensCarry = Math.max(0, (val % 10) - 9);
      const tensPos = val >= 100 ? 10 : Math.min(10, tensInt + tensCarry);
      const hundredsPos = val >= 99 ? Math.min(1, val - 99) : 0;

      if (onesReelRef.current) {
        gsap.set(onesReelRef.current, {
          yPercent: -(onesPos / DIGITS_0_TO_0.length) * 100,
        });
      }
      if (tensReelRef.current) {
        gsap.set(tensReelRef.current, {
          yPercent: -(tensPos / DIGITS_0_TO_0.length) * 100,
        });
      }
      if (hundredsReelRef.current) {
        gsap.set(hundredsReelRef.current, {
          yPercent: -(hundredsPos / HUNDREDS_REEL.length) * 100,
        });
      }
    };

    const ctx = gsap.context(() => {
      // Initial states
      updateVisualProgress();

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const spec = SPLASH_CARDS[idx];
        gsap.set(cardEl, {
          opacity: 0,
          scale: 0.86,
          y: 30,
          rotation: spec.rotateFrom,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(SESSION_KEY, "true");
          } catch {
            // Ignore private-mode storage restrictions
          }
          smoothScroll.start();
          smoothScroll.refreshScrollTriggers();
          setIsFinished(true);
          onCompleteRef.current?.();
        },
      });

      // Rolling odometer + diagonal wordmark fill
      tl.to(
        counter,
        {
          value: 100,
          duration: durationSec,
          ease: "power2.inOut",
          onUpdate: updateVisualProgress,
        },
        0
      );

      // 3-photo editorial flash stack timed to 00% -> 100% progress
      SPLASH_CARDS.forEach((spec, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;
        tl.to(
          cardEl,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotation: spec.rotateTo,
            duration: 0.42,
            ease: "power3.out",
          },
          durationSec * spec.triggerAt
        );
      });

      // Exit beat: flash stack launches upward, then black shutter wipes up
      const exitStart = durationSec + 0.16;
      if (stackRef.current) {
        tl.to(
          stackRef.current,
          {
            yPercent: -135,
            opacity: 0.85,
            duration: 0.44,
            ease: "power3.in",
          },
          exitStart
        );
      }

      tl.to(
        root,
        {
          yPercent: -100,
          duration: 0.74,
          ease: "power4.inOut",
        },
        exitStart + 0.16
      );
    }, root);

    return () => {
      ctx.revert();
      smoothScroll.start();
    };
  }, [isMounted, shouldSkip, isFinished, duration, smoothScroll]);

  if (!isMounted || shouldSkip || isFinished) {
    return null;
  }

  return (
    <div
      key="hamzah-splash"
      ref={rootRef}
      data-splash-id="hamzah-splash"
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#000000] text-[#FFFFFF] select-none overflow-hidden will-change-transform"
      role="dialog"
      aria-label="Loading Hamzah Ikhsan portfolio"
      aria-modal="true"
    >
      {/* Top-left: Minimalist LOADING indicator */}
      <div className="absolute top-8 left-8 sm:top-12 sm:left-12 z-30">
        <span className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-[#FFFFFF]/80 font-medium">
          LOADING
        </span>
      </div>

      {/* Centerpiece: Massive Tilted Diagonal Display Wordmark (non-heading div, fill wipes 0% -> 100%) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-10"
      >
        <div className="relative transform -rotate-[17deg] scale-110 sm:scale-125 md:scale-135 lg:scale-150 whitespace-nowrap select-none">
          {/* Base Stroke Outline Layer */}
          <div
            className="font-['Right_Grotesk',Impact,sans-serif] text-[18vw] sm:text-[16vw] font-bold tracking-tight uppercase leading-none"
            style={{
              WebkitTextStroke: "2px #F10000",
              color: "transparent",
            }}
          >
            HAMZAH IKHSAN
          </div>

          {/* Progressive Solid Red Fill Layer */}
          <div
            ref={fillTextRef}
            className="absolute inset-0 font-['Right_Grotesk',Impact,sans-serif] text-[18vw] sm:text-[16vw] font-bold tracking-tight uppercase leading-none text-[#F10000]"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            HAMZAH IKHSAN
          </div>
        </div>
      </div>

      {/* Center 3-Photo Editorial Flash Stack */}
      <div
        ref={stackRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 will-change-transform"
      >
        {SPLASH_CARDS.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ zIndex: 20 + idx }}
            className={`absolute w-44 sm:w-56 md:w-64 bg-[#FFFFFF] p-2 sm:p-2.5 pb-6 sm:pb-7 shadow-2xl will-change-transform ${card.offsetX} ${card.offsetY}`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.src}
                alt={card.alt}
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
                className="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
            <span className="mt-2 block font-mono text-[8px] sm:text-[9px] tracking-[0.18em] text-[#111111]/70 uppercase truncate">
              {card.caption}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Right: Mechanical Rolling Odometer 00% -> 100% */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 z-30 flex items-baseline gap-1 font-['Right_Grotesk',Impact,sans-serif] font-bold text-[#F10000] tracking-tighter tabular-nums"
      >
        <div className="flex items-start text-5xl sm:text-7xl leading-none">
          {/* Hundreds Reel */}
          <div className="h-[1em] overflow-hidden">
            <div ref={hundredsReelRef} className="flex flex-col will-change-transform">
              {HUNDREDS_REEL.map((digit, i) => (
                <span key={`h-${i}`} className="h-[1em] leading-none block">
                  {digit}
                </span>
              ))}
            </div>
          </div>

          {/* Tens Reel */}
          <div className="h-[1em] overflow-hidden">
            <div ref={tensReelRef} className="flex flex-col will-change-transform">
              {DIGITS_0_TO_0.map((digit, i) => (
                <span key={`t-${i}`} className="h-[1em] leading-none block">
                  {digit}
                </span>
              ))}
            </div>
          </div>

          {/* Ones Reel */}
          <div className="h-[1em] overflow-hidden">
            <div ref={onesReelRef} className="flex flex-col will-change-transform">
              {DIGITS_0_TO_0.map((digit, i) => (
                <span key={`o-${i}`} className="h-[1em] leading-none block">
                  {digit}
                </span>
              ))}
            </div>
          </div>
        </div>
        <span className="text-2xl sm:text-4xl leading-none">%</span>
      </div>

      {/* Bottom Left Status Indicator */}
      <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 z-30 hidden sm:flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#F10000] animate-pulse" />
        <span className="text-[10px] font-mono tracking-widest text-[#888888] uppercase">
          HAMZAH IKHSAN // PORTFOLIO 2026
        </span>
      </div>
    </div>
  );
};
