"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

interface Film {
  frameCode: string;
  title: string;
  year: string;
  director: string;
  genre: string;
  tag: string;
  image: string;
  description: string;
}

const FILMS: Film[] = [
  {
    frameCode: "01A",
    title: "BREAKING BAD",
    year: "2008–2013",
    director: "VINCE GILLIGAN",
    genre: "CRIME DRAMA // THRILLER",
    tag: "MORAL COLLAPSE",
    image: "/assets/cinema-breaking-bad.webp",
    description:
      "A chemistry teacher’s transformation into a drug kingpin, told with patient tension, precise visual storytelling, and unforgettable character work.",
  },
  {
    frameCode: "02A",
    title: "ATTACK ON TITAN",
    year: "2013–2023",
    director: "HAJIME ISAYAMA",
    genre: "DARK FANTASY // ANIME",
    tag: "WALLS & REVELATIONS",
    image: "/assets/cinema-attack-on-titan.webp",
    description:
      "A relentless fight for survival that keeps widening its world, shifting its allegiances, and asking what freedom costs.",
  },
  {
    frameCode: "03A",
    title: "ALL QUIET ON THE WESTERN FRONT",
    year: "2022",
    director: "EDWARD BERGER",
    genre: "WAR DRAMA // HISTORICAL",
    tag: "THE HUMAN COST",
    image: "/assets/cinema-all-quiet-western-front.webp",
    description:
      "A visceral anti-war story following young soldiers through the brutal reality of the Western Front and the machinery of conflict.",
  },
  {
    frameCode: "04A",
    title: "MARVEL CINEMATIC UNIVERSE",
    year: "2008–PRESENT",
    director: "MARVEL STUDIOS",
    genre: "SUPERHERO // FRANCHISE",
    tag: "CONNECTED WORLDS",
    image: "/assets/cinema-mcu.webp",
    description:
      "An interconnected world of heroes and long-form storytelling, building shared stakes across films, characters, and cosmic-scale events.",
  },
];

const SPROCKET_COUNT = 22;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const FilmStripVault: React.FC = () => {
  const { isReducedMotion } = useSmoothScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollTrack, setCanScrollTrack] = useState(true);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const stateRef = useRef({
    x: 0,
    maxScroll: 0,
    dragging: false,
    pointerId: -1,
    startClientX: 0,
    startX: 0,
    lastClientX: 0,
    lastTime: 0,
    velocityX: 0,
  });

  const syncProgressUI = useCallback((x: number) => {
    const maxScroll = stateRef.current.maxScroll;
    const ratio = maxScroll > 0 ? clamp(-x / maxScroll, 0, 1) : 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.18, ratio)})`;
    }
    const idx = Math.round(ratio * (FILMS.length - 1));
    setActiveIndex(clamp(idx, 0, FILMS.length - 1));
  }, []);

  const measureBounds = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
    stateRef.current.maxScroll = maxScroll;
    setCanScrollTrack(maxScroll > 8);

    const clampedX = clamp(stateRef.current.x, -maxScroll, 0);
    if (clampedX !== stateRef.current.x) {
      stateRef.current.x = clampedX;
      gsap.set(track, { x: clampedX });
    }
    syncProgressUI(clampedX);
  }, [syncProgressUI]);

  const animateTrackTo = useCallback(
    (targetX: number, duration = 0.75) => {
      const track = trackRef.current;
      if (!track) return;

      const clamped = clamp(targetX, -stateRef.current.maxScroll, 0);
      stateRef.current.x = clamped;

      if (isReducedMotion) {
        gsap.set(track, { x: clamped });
        syncProgressUI(clamped);
        return;
      }

      gsap.to(track, {
        x: clamped,
        duration,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: () => {
          const liveX = Number(gsap.getProperty(track, "x")) || 0;
          stateRef.current.x = liveX;
          syncProgressUI(liveX);
        },
        onComplete: () => {
          stateRef.current.x = clamped;
          syncProgressUI(clamped);
        },
      });
    },
    [isReducedMotion, syncProgressUI]
  );

  const stepReel = useCallback(
    (direction: -1 | 1) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const firstCard = track.firstElementChild as HTMLElement | null;
      const stepPx = firstCard ? firstCard.offsetWidth + 28 : 380;
      animateTrackTo(stateRef.current.x - direction * stepPx, 0.65);
    },
    [animateTrackTo]
  );

  // Measure bounds + GSAP ScrollTrigger entrance
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    measureBounds();

    const root = rootRef.current;
    const viewport = viewportRef.current;
    if (!root || !viewport) return;

    const ro = new ResizeObserver(() => measureBounds());
    ro.observe(viewport);

    const ctx = gsap.context(() => {
      if (isReducedMotion) return;
      const cards = root.querySelectorAll<HTMLElement>(".film-vault-card");
      if (!cards.length) return;
      gsap.from(cards, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });
    }, root);

    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, [isReducedMotion, measureBounds]);

  // Horizontal trackpad / shift-wheel inertia without blocking vertical Lenis scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      if (stateRef.current.maxScroll <= 0) return;
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (Math.abs(delta) < 1) return;

      const nextX = clamp(
        stateRef.current.x - delta * 1.15,
        -stateRef.current.maxScroll,
        0
      );
      if (nextX !== stateRef.current.x) {
        e.preventDefault();
        animateTrackTo(nextX, 0.45);
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [animateTrackTo]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (stateRef.current.maxScroll <= 0) return;

    const track = trackRef.current;
    if (track) {
      gsap.killTweensOf(track);
      stateRef.current.x = Number(gsap.getProperty(track, "x")) || 0;
    }

    stateRef.current.dragging = true;
    stateRef.current.pointerId = e.pointerId;
    stateRef.current.startClientX = e.clientX;
    stateRef.current.startX = stateRef.current.x;
    stateRef.current.lastClientX = e.clientX;
    stateRef.current.lastTime = performance.now();
    stateRef.current.velocityX = 0;

    setIsDraggingUI(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;

    const track = trackRef.current;
    if (!track) return;

    const now = performance.now();
    const dt = Math.max(8, now - s.lastTime);
    const dxFrame = e.clientX - s.lastClientX;
    s.velocityX = dxFrame / dt; // px per ms
    s.lastClientX = e.clientX;
    s.lastTime = now;

    const rawX = s.startX + (e.clientX - s.startClientX);
    // Subtle rubber-band resistance at film reel ends
    let nextX = rawX;
    if (rawX > 0) {
      nextX = rawX * 0.25;
    } else if (rawX < -s.maxScroll) {
      nextX = -s.maxScroll + (rawX + s.maxScroll) * 0.25;
    }

    s.x = nextX;
    gsap.set(track, { x: nextX });
    syncProgressUI(clamp(nextX, -s.maxScroll, 0));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;

    s.dragging = false;
    s.pointerId = -1;
    setIsDraggingUI(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const momentumDistance = clamp(s.velocityX * 220, -420, 420);
    animateTrackTo(s.x + momentumDistance, 0.85);
  };

  return (
    <div ref={rootRef} className="w-full space-y-6 overflow-hidden">
      {/* Reel Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--text-main)]/15">
        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--text-muted)]">
          <span className="inline-block w-2 h-2 bg-[#F10000]" />
          <span>35MM CONTACT REEL</span>
          <span className="text-[var(--text-main)] font-bold tabular-nums">
            0{activeIndex + 1} / 0{FILMS.length}
          </span>
          <span className="hidden sm:inline text-[var(--text-muted)]">
            — DRAG TO SCRUB STRIP
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-cursor="OPEN"
            onClick={() => stepReel(-1)}
            disabled={!canScrollTrack}
            aria-label="Scroll film strip left"
            className="w-9 h-9 border border-[var(--text-main)]/25 flex items-center justify-center text-[var(--text-main)] hover:border-[#F10000] hover:bg-[#F10000] hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            data-cursor="OPEN"
            onClick={() => stepReel(1)}
            disabled={!canScrollTrack}
            aria-label="Scroll film strip right"
            className="w-9 h-9 border border-[var(--text-main)]/25 flex items-center justify-center text-[var(--text-main)] hover:border-[#F10000] hover:bg-[#F10000] hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tactile 35mm Sprocket Film Strip Container */}
      <div className="border-y border-[var(--text-main)]/20 bg-[var(--text-main)]/[0.02] py-4">
        {/* Top Perforation Rail */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-3 px-2 mb-4 opacity-30 overflow-hidden"
        >
          {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
            <span
              key={`top-sp-${i}`}
              className="h-2.5 w-4 shrink-0 rounded-[2px] border border-[var(--text-main)]/60"
            />
          ))}
        </div>

        {/* Draggable Film Strip Viewport */}
        <div
          ref={viewportRef}
          data-cursor="DRAG"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{ touchAction: "pan-y" }}
          className={`relative w-full overflow-hidden select-none ${
            isDraggingUI ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-6 sm:gap-7 will-change-transform px-1 py-1"
          >
            {FILMS.map((film, idx) => (
              <article
                key={film.frameCode}
                className="film-vault-card group flex flex-col justify-between shrink-0 w-[80vw] sm:w-[350px] md:w-[380px] lg:w-[410px] xl:w-[440px]"
              >
                <TiltCard maxTilt={4}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--text-main)]/15 bg-black/40 group-hover:border-[#F10000] transition-colors duration-300">
                    {/* Poster Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={film.image}
                      alt={`${film.title} poster`}
                      draggable={false}
                      className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-[filter,transform] duration-700 pointer-events-none"
                    />

                    {/* Gradient Mask Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-85 group-hover:opacity-70 transition-opacity duration-300" />

                    {/* Top Meta Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/80">
                      <span className="px-2 py-0.5 border border-white/25 bg-black/70">
                        {film.year}
                      </span>
                      <span className="text-[#F10000] font-bold">
                        {film.tag}
                      </span>
                    </div>

                    {/* Bottom Card Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-mono text-white/65 uppercase block mb-1">
                        FRAME {film.frameCode} {"//"} DIR. {film.director}
                      </span>
                      <h4 className="font-['Right_Grotesk',Impact,sans-serif] text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight leading-none">
                        {film.title}
                      </h4>
                    </div>
                  </div>
                </TiltCard>

                {/* Description & Metadata Underneath */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                    <span>{film.genre}</span>
                    <span className="text-[#F10000] font-bold tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-3 leading-relaxed group-hover:text-[var(--text-main)] transition-colors duration-300">
                    {film.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Perforation Rail */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-3 px-2 mt-4 opacity-30 overflow-hidden"
        >
          {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
            <span
              key={`bot-sp-${i}`}
              className="h-2.5 w-4 shrink-0 rounded-[2px] border border-[var(--text-main)]/60"
            />
          ))}
        </div>
      </div>

      {/* Reel Scrub Progress Indicator */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 h-[2px] bg-[var(--text-main)]/15 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0.18)" }}
            className="absolute inset-0 bg-[#F10000] origin-left will-change-transform"
          />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--text-muted)]">
          SWISS VAULT // 4 TITLES
        </span>
      </div>
    </div>
  );
};
