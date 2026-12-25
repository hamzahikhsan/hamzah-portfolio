"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

export interface AudioNoteBarProps {
  /** Optional path to a real audio recording (.wav / .mp3 / .ogg). When omitted, displays honest pending status. */
  src?: string;
  title?: string;
  meta?: string;
}

const WAVEFORM_BARS = [
  25, 40, 70, 90, 50, 30, 85, 100, 60, 45, 95, 75, 35, 60, 80, 50, 30, 90, 65,
  40, 85, 95, 55, 30, 70, 85, 40, 60, 95, 50, 35, 80, 65, 40, 90, 55, 30, 75,
];

export const AudioNoteBar: React.FC<AudioNoteBarProps> = ({
  src,
  title,
  meta,
}) => {
  const hasAudioFile = Boolean(src && src.trim().length > 0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressRatio, setProgressRatio] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgressRatio(audio.currentTime / audio.duration);
      }
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setProgressRatio(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [hasAudioFile]);

  const handleTogglePlayback = () => {
    if (!hasAudioFile || !audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const displayTitle =
    title ??
    (hasAudioFile
      ? "MEMOIR VOICE NOTE"
      : "MEMOIR VOICE NOTE // RECORDING PENDING");

  const displayMeta =
    meta ??
    (hasAudioFile
      ? "[ STUDIO VOICE NOTE — CLICK TO LISTEN ]"
      : "[ AUDIO RECORDING NOT YET PUBLISHED — PREVIEW PLACEHOLDER ]");

  return (
    <div className="w-full border border-[var(--text-main)]/20 bg-[var(--bg-canvas)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:border-[var(--text-main)]/40 transition-colors">
      {hasAudioFile && <audio ref={audioRef} src={src} preload="none" />}

      {/* Left: Playback Control & Honest File Status */}
      <div className="flex items-center gap-3.5">
        {hasAudioFile ? (
          <Magnetic strength={0.35} radius={45}>
            <button
              type="button"
              data-cursor="PLAY"
              onClick={handleTogglePlayback}
              aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
              className="w-11 h-11 rounded-full border border-[var(--text-main)]/30 hover:border-[#F10000] hover:text-[#F10000] bg-[var(--text-main)]/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 ml-0.5 fill-current" />
              )}
            </button>
          </Magnetic>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Voice note recording not yet published"
            title="Voice note audio recording has not been published yet"
            className="w-11 h-11 rounded-full border border-[var(--text-main)]/20 bg-[var(--text-main)]/5 text-[var(--text-muted)] flex items-center justify-center opacity-60 cursor-not-allowed shrink-0"
          >
            <VolumeX className="w-4 h-4" />
          </button>
        )}

        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                isPlaying
                  ? "bg-[#F10000] animate-pulse"
                  : hasAudioFile
                    ? "bg-[#F10000]"
                    : "bg-[var(--text-muted)]"
              }`}
            />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--text-main)]">
              {displayTitle}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)] block">
            {displayMeta}
          </span>
        </div>
      </div>

      {/* Center: Swiss Waveform Visual */}
      <div
        aria-hidden="true"
        className={`flex items-center gap-1 h-7 px-2 overflow-hidden ${
          hasAudioFile ? "opacity-80" : "opacity-35"
        }`}
      >
        {WAVEFORM_BARS.map((heightPct, idx) => {
          const isPassed =
            hasAudioFile && idx / WAVEFORM_BARS.length <= progressRatio;
          return (
            <span
              key={idx}
              style={{ height: `${heightPct}%` }}
              className={`w-1 rounded-xs transition-colors duration-200 ${
                isPassed
                  ? "bg-[#F10000]"
                  : "bg-[var(--text-main)]/40"
              }`}
            />
          );
        })}
      </div>

      {/* Right: Honest Status Tag */}
      <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] shrink-0">
        {hasAudioFile ? (
          <>
            <Volume2 className="w-4 h-4 text-[#F10000]" />
            <span>{isPlaying ? "PLAYING" : "VOICE NOTE"}</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />
            <span>COMING SOON</span>
          </>
        )}
      </div>
    </div>
  );
};
