"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Play, Pause, Disc3, Radio } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  bpm: string;
  youtubeId: string;
}

const TRACKS: Track[] = [
  {
    id: "01",
    title: "MATASABURO",
    artist: "YORUSHIKA",
    duration: "YOUTUBE",
    bpm: "OFFICIAL AUDIO",
    youtubeId: "siNFnlqtd8M",
  },
  {
    id: "02",
    title: "EVERYTHING U ARE",
    artist: "HINDIA",
    duration: "YOUTUBE",
    bpm: "OFFICIAL AUDIO",
    youtubeId: "lB8ASupNtlw",
  },
  {
    id: "03",
    title: "FUNK UNIVERSO",
    artist: "IROKZ",
    duration: "YOUTUBE",
    bpm: "OFFICIAL AUDIO",
    youtubeId: "sOHPHVJBvf4",
  },
];

export const VinylDeck: React.FC = () => {
  const { isReducedMotion } = useSmoothScroll();
  const [isPlaying, setIsPlaying] = useState(false);
  const [rpm, setRpm] = useState<33 | 45>(33);
  const [activeTrack, setActiveTrack] = useState<number>(0);
  const [embedError, setEmbedError] = useState(false);

  const deckRef = useRef<HTMLDivElement>(null);
  const platterRef = useRef<HTMLDivElement>(null);
  const tonearmRef = useRef<HTMLDivElement>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);

  const currentTrack = TRACKS[activeTrack];

  // Initialize continuous GSAP vinyl platter rotation (paused at timeScale 0)
  useEffect(() => {
    const deck = deckRef.current;
    const platter = platterRef.current;
    const tonearm = tonearmRef.current;
    if (!deck || !platter || !tonearm) return;

    const ctx = gsap.context(() => {
      gsap.set(tonearm, { rotation: 8, transformOrigin: "88% 18%" });

      const spin = gsap.to(platter, {
        rotation: "+=360",
        duration: 1.818, // 33⅓ RPM = 1.818s per revolution
        ease: "none",
        repeat: -1,
      });
      spin.timeScale(0);
      spinTweenRef.current = spin;
    }, deck);

    return () => {
      spinTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  // Smooth belt-drive spin-up / coast-down + RPM scaling + precision tonearm tracking
  useEffect(() => {
    const spin = spinTweenRef.current;
    const tonearm = tonearmRef.current;

    if (spin) {
      const targetScale =
        isPlaying && !isReducedMotion ? (rpm === 45 ? 1.35 : 1.0) : 0;
      gsap.to(spin, {
        timeScale: targetScale,
        duration: isReducedMotion ? 0.05 : isPlaying ? 0.95 : 0.85,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (tonearm) {
      // Slightly deeper tracking angle per track groove (01 -> outer, 03 -> inner)
      const grooveAngle = 31 + activeTrack * 3.5;
      gsap.to(tonearm, {
        rotation: isPlaying ? grooveAngle : 8,
        duration: isReducedMotion ? 0.05 : 0.72,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  }, [isPlaying, rpm, activeTrack, isReducedMotion]);

  return (
    <div
      ref={deckRef}
      className="w-full border border-[var(--text-main)]/20 bg-[var(--bg-canvas)] p-6 sm:p-10 select-none hover:border-[#F10000] transition-colors relative overflow-hidden"
    >
      {/* Top Bar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--text-main)]/15 gap-4 mb-8">
        <div className="flex items-center gap-3">
          <Disc3 className="w-5 h-5 text-[#F10000]" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[var(--text-main)]">
            BRUTALIST AUDIO DECK // ANALOG SELECTS
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <Radio
              className={`w-3.5 h-3.5 ${
                isPlaying ? "text-[#F10000] animate-pulse" : ""
              }`}
            />
            {isPlaying ? "ON AIR / BROADCASTING" : "STANDBY (CLICK-ONLY)"}
          </span>
          <span className="text-[#F10000] font-bold">DIR: /MUSIC/SELECTS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: GSAP Inertial Vinyl Turntable & Precision Tonearm */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Outer Vinyl Platter (GSAP-driven continuous inertia) */}
            <div
              ref={platterRef}
              className="w-full h-full rounded-full bg-[#0a0a0a] border-4 border-[#222222] shadow-2xl relative flex items-center justify-center will-change-transform"
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-4 rounded-full border border-white/5" />
              <div className="absolute inset-8 rounded-full border border-white/5" />
              <div className="absolute inset-12 rounded-full border border-white/5" />
              <div className="absolute inset-16 rounded-full border border-white/10" />
              {/* Specular groove highlight mark so rotation is clearly legible */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1 h-4 bg-white/15 rounded-full" />

              {/* Vinyl Center Label */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F10000] border-2 border-white/20 flex flex-col items-center justify-center p-2 text-center text-[8px] font-mono font-bold text-white uppercase tracking-tighter">
                <span>HAMZAH</span>
                <span className="text-[6px] tracking-widest mt-0.5 opacity-80">
                  TRACK {currentTrack.id}
                </span>
                <div className="w-3 h-3 rounded-full bg-[#0a0a0a] border border-white/40 mt-1" />
              </div>
            </div>

            {/* Tonearm Pivot & Headshell (GSAP-choreographed arm sweep) */}
            <div
              ref={tonearmRef}
              aria-hidden="true"
              className="absolute top-2 -right-2 w-28 h-5 pointer-events-none will-change-transform"
            >
              {/* Pivot Hub */}
              <div className="w-5 h-5 rounded-full border border-[var(--text-main)]/50 bg-[var(--bg-canvas)] absolute right-1 top-0 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F10000]" />
              </div>
              {/* Arm Shaft */}
              <div className="absolute top-2 right-5 left-2 h-[3px] bg-[var(--text-main)]/65" />
              {/* Cartridge Headshell */}
              <div className="w-3.5 h-4 bg-[#F10000] absolute left-0 top-0.5 border border-white/30" />
            </div>
          </div>

          {/* RPM Selector Pill */}
          <div className="flex items-center gap-3 mt-6">
            <span className="font-mono text-xs text-[var(--text-muted)] uppercase">
              SPEED:
            </span>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => setRpm(33)}
              className={`font-mono text-xs px-2.5 py-1 border transition-colors cursor-pointer ${
                rpm === 33
                  ? "border-[#F10000] bg-[#F10000] text-white font-bold"
                  : "border-[var(--text-main)]/20 text-[var(--text-muted)] hover:border-[var(--text-main)]"
              }`}
            >
              33 RPM
            </button>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => setRpm(45)}
              className={`font-mono text-xs px-2.5 py-1 border transition-colors cursor-pointer ${
                rpm === 45
                  ? "border-[#F10000] bg-[#F10000] text-white font-bold"
                  : "border-[var(--text-main)]/20 text-[var(--text-muted)] hover:border-[var(--text-main)]"
              }`}
            >
              45 RPM
            </button>
          </div>
        </div>

        {/* Right: Active Track Info & Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] mb-2">
              <span>
                TRACK {currentTrack.id} {"//"} {currentTrack.bpm}
              </span>
              <span>{currentTrack.duration}</span>
            </div>
            <h4 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
              {currentTrack.title}
            </h4>
            <p className="font-mono text-xs sm:text-sm text-[#F10000] uppercase tracking-wider mt-1">
              {currentTrack.artist}
            </p>
          </div>

          {/* Official YouTube player is mounted ONLY after an explicit user click (zero autoplay on load). */}
          {isPlaying && (
            <div className="space-y-2" key={currentTrack.youtubeId}>
              <div className="relative aspect-video w-full overflow-hidden border border-[var(--text-main)]/20 bg-black">
                <iframe
                  title={`${currentTrack.title} — ${currentTrack.artist} on YouTube`}
                  src={`https://www.youtube-nocookie.com/embed/${currentTrack.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture;"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onError={() => setEmbedError(true)}
                  allowFullScreen
                />
              </div>
              <p
                className="text-[11px] font-mono text-[var(--text-muted)]"
                aria-live="polite"
              >
                {embedError
                  ? "EMBED UNAVAILABLE — use the official YouTube link below."
                  : "Official YouTube player. If playback is blocked or unavailable in your region, open the track on YouTube."}{" "}
                <a
                  href={`https://www.youtube.com/watch?v=${currentTrack.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="text-[#F10000] underline underline-offset-2 hover:text-[var(--text-main)]"
                >
                  OPEN ON YOUTUBE ↗
                </a>
              </p>
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Magnetic strength={0.35} radius={50}>
              <button
                type="button"
                data-cursor="PLAY"
                onClick={() => {
                  if (isPlaying) {
                    setIsPlaying(false);
                  } else {
                    setEmbedError(false);
                    setIsPlaying(true);
                  }
                }}
                className="px-6 py-3 border border-[var(--text-main)]/30 hover:border-[#F10000] bg-[var(--text-main)] hover:bg-[#F10000] text-[var(--bg-canvas)] hover:text-white font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2.5 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>PAUSE TURNTABLE</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>SPIN TURNTABLE</span>
                  </>
                )}
              </button>
            </Magnetic>

            <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase">
              {isPlaying
                ? `SPINNING AT ${rpm} RPM`
                : "CLICK TO SPIN & PLAY TRACK"}
            </span>
          </div>

          {/* Tracklist selection */}
          <div className="space-y-2 pt-4 border-t border-[var(--text-main)]/15">
            {TRACKS.map((t, index) => (
              <button
                key={t.id}
                type="button"
                data-cursor="PLAY"
                onClick={() => {
                  setActiveTrack(index);
                  setEmbedError(false);
                  // Track selection is an explicit user click gesture
                  setIsPlaying(true);
                }}
                className={`w-full flex items-center justify-between p-2.5 text-left font-mono text-xs border transition-colors cursor-pointer ${
                  activeTrack === index
                    ? "border-[#F10000] bg-[#F10000]/5 text-[#F10000]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)]/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold tabular-nums">{t.id}.</span>
                  <span className="uppercase">{t.title}</span>
                  <span className="hidden sm:inline text-[10px] opacity-60">
                    — {t.artist}
                  </span>
                </div>
                <span className="text-[10px] opacity-70">{t.duration}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
