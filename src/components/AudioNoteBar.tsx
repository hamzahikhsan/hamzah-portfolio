"use client";

import React, { useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

export const AudioNoteBar: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full border border-[var(--text-main)]/20 bg-[var(--bg-canvas)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:border-[#F10000] transition-colors">
      {/* Left: Indicator & File info */}
      <div className="flex items-center gap-3.5">
        <Magnetic strength={0.4} radius={45}>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
            className="w-11 h-11 rounded-full border border-[var(--text-main)]/30 hover:border-[#F10000] hover:text-[#F10000] bg-[var(--text-main)]/5 flex items-center justify-center transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 ml-0.5 fill-current" />
            )}
          </button>
        </Magnetic>

        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                isPlaying ? "bg-[#F10000] animate-ping" : "bg-[#F10000]"
              }`}
            />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--text-main)]">
              MEMOIR_VOICE_NOTE.WAV
            </span>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)] block">
            [ RECORDED IN BOGOR // 01:24 // 48kHz FLAC ]
          </span>
        </div>
      </div>

      {/* Center: Fake Brutalist Waveform */}
      <div className="flex items-center gap-1 h-7 px-2 overflow-hidden opacity-75">
        {Array.from({ length: 38 }).map((_, idx) => {
          // Pseudorandom static bar heights
          const heightPct = [
            25, 40, 70, 90, 50, 30, 85, 100, 60, 45, 95, 75, 35, 60, 80, 50,
            30, 90, 65, 40, 85, 95, 55, 30, 70, 85, 40, 60, 95, 50, 35, 80,
            65, 40, 90, 55, 30, 75,
          ][idx % 38];

          return (
            <span
              key={idx}
              style={{ height: `${heightPct}%` }}
              className={`w-1 rounded-xs transition-all duration-300 ${
                isPlaying
                  ? "bg-[#F10000] animate-pulse"
                  : "bg-[var(--text-main)]/40"
              }`}
            />
          );
        })}
      </div>

      {/* Right: Audio Tag & Format */}
      <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
        <Volume2 className="w-4 h-4 text-[#F10000]" />
        <span>AUDIO ESSAY</span>
      </div>
    </div>
  );
};
