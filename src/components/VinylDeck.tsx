"use client";

import React, { useState } from "react";
import { Play, Pause, Disc3, Radio } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  bpm: string;
}

const TRACKS: Track[] = [
  {
    id: "01",
    title: "MIDNIGHT SPRINT IN BOGOR",
    artist: "HAMZAH ARCHIVES // SYNTH TAPE",
    duration: "03:42",
    bpm: "92 BPM",
  },
  {
    id: "02",
    title: "NEO-TOKYO OVERCLOCK",
    artist: "CYBERPUNK CHRONICLES",
    duration: "04:15",
    bpm: "128 BPM",
  },
  {
    id: "03",
    title: "MECHANICAL RAIN",
    artist: "LO-FI MONOPHONIC EXPERIMENT",
    duration: "02:58",
    bpm: "84 BPM",
  },
];

export const VinylDeck: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rpm, setRpm] = useState<33 | 45>(33);
  const [activeTrack, setActiveTrack] = useState<number>(0);

  const currentTrack = TRACKS[activeTrack];

  return (
    <div className="w-full border border-[var(--text-main)]/20 bg-[var(--bg-canvas)] p-6 sm:p-10 select-none hover:border-[#F10000] transition-colors relative overflow-hidden">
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
            <Radio className={`w-3.5 h-3.5 ${isPlaying ? "text-[#F10000] animate-pulse" : ""}`} />
            {isPlaying ? "ON AIR / BROADCASTING" : "STANDBY"}
          </span>
          <span className="text-[#F10000] font-bold">DIR: /MUSIC/SELECTS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Rotating Vinyl Turntable Graphic */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Outer Vinyl Platter */}
            <div
              style={{
                animationDuration: isPlaying ? (rpm === 33 ? "2.4s" : "1.6s") : "0s",
              }}
              className={`w-full h-full rounded-full bg-[#0a0a0a] border-4 border-[#222222] shadow-2xl relative flex items-center justify-center ${
                isPlaying ? "animate-spin" : ""
              } transition-transform ease-linear`}
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-4 rounded-full border border-white/5" />
              <div className="absolute inset-8 rounded-full border border-white/5" />
              <div className="absolute inset-12 rounded-full border border-white/5" />
              <div className="absolute inset-16 rounded-full border border-white/10" />

              {/* Vinyl Center Label */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F10000] border-2 border-white/20 flex flex-col items-center justify-center p-2 text-center text-[8px] font-mono font-bold text-white uppercase tracking-tighter">
                <span>HAMZAH</span>
                <span className="text-[6px] tracking-widest mt-0.5 opacity-80">VINYL 01</span>
                <div className="w-3 h-3 rounded-full bg-[#0a0a0a] border border-white/40 mt-1" />
              </div>
            </div>

            {/* Tonearm Simulation */}
            <div
              className={`absolute top-2 right-2 w-20 h-2 bg-[var(--text-main)]/40 origin-top-right transform transition-transform duration-700 pointer-events-none ${
                isPlaying ? "rotate-45 translate-x-2" : "rotate-12 translate-x-4"
              }`}
            >
              <div className="w-3 h-4 bg-[#F10000] absolute -left-1 -top-1" />
            </div>
          </div>

          {/* RPM Selector Pill */}
          <div className="flex items-center gap-3 mt-6">
            <span className="font-mono text-xs text-[var(--text-muted)] uppercase">SPEED:</span>
            <button
              onClick={() => setRpm(33)}
              className={`font-mono text-xs px-2.5 py-1 border transition-all cursor-pointer ${
                rpm === 33
                  ? "border-[#F10000] bg-[#F10000] text-white font-bold"
                  : "border-[var(--text-main)]/20 text-[var(--text-muted)] hover:border-[var(--text-main)]"
              }`}
            >
              33 RPM
            </button>
            <button
              onClick={() => setRpm(45)}
              className={`font-mono text-xs px-2.5 py-1 border transition-all cursor-pointer ${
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
              <span>TRACK {currentTrack.id} // {currentTrack.bpm}</span>
              <span>{currentTrack.duration}</span>
            </div>
            <h4 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
              {currentTrack.title}
            </h4>
            <p className="font-mono text-xs sm:text-sm text-[#F10000] uppercase tracking-wider mt-1">
              {currentTrack.artist}
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center gap-4 pt-2">
            <Magnetic strength={0.4} radius={50}>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-6 py-3 border border-[var(--text-main)]/30 hover:border-[#F10000] bg-[var(--text-main)] hover:bg-[#F10000] text-[var(--bg-canvas)] hover:text-white font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2.5 transition-all cursor-pointer shadow-lg"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>PAUSE ROTATION</span>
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
              {isPlaying ? "PLAYING AUDIO ENGINE" : "CLICK TO PLAY"}
            </span>
          </div>

          {/* Tracklist selection */}
          <div className="space-y-2 pt-4 border-t border-[var(--text-main)]/15">
            {TRACKS.map((t, index) => (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTrack(index);
                  setIsPlaying(true);
                }}
                className={`w-full flex items-center justify-between p-2.5 text-left font-mono text-xs border transition-colors cursor-pointer ${
                  activeTrack === index
                    ? "border-[#F10000] bg-[#F10000]/5 text-[#F10000]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)]/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold">{t.id}.</span>
                  <span className="uppercase">{t.title}</span>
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
