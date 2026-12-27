"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { TRACKS } from "@/data/tracks";

type Status = "idle" | "loading" | "playing" | "paused" | "error";

const PREVIEW_SECONDS = 30;
const BARS = 24;
const CONTROL =
  "flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center transition-colors hover:text-[#F10000] active:scale-95";
const LINK =
  "inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-[#F10000]";

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Spotify-style widget that plays the official 30-second previews without leaving the page. */
export const MusicPlayer: React.FC = () => {
  const { isReducedMotion } = useSmoothScroll();
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(PREVIEW_SECONDS);
  const [muted, setMuted] = useState(false);
  const [hasVisualizer, setHasVisualizer] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const graphRef = useRef<{ context: AudioContext; analyser: AnalyserNode } | null>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  const track = TRACKS[index];
  const isBusy = status === "playing" || status === "loading";

  // The bars follow the real audio. Touch devices skip it: routing sound through
  // Web Audio there lets the phone's silent switch mute the song.
  const connectVisualizer = (audio: HTMLAudioElement) => {
    if (graphRef.current) {
      void graphRef.current.context.resume();
      return;
    }
    if (isReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    try {
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 64;
      context.createMediaElementSource(audio).connect(analyser);
      analyser.connect(context.destination);
      void context.resume();
      graphRef.current = { context, analyser };
      setHasVisualizer(true);
    } catch {
      // Without Web Audio the song still plays; only the bars are left out.
    }
  };

  const start = (next: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const { preview } = TRACKS[next];
    if (audio.getAttribute("src") !== preview) {
      audio.src = preview;
      setTime(0);
      setDuration(PREVIEW_SECONDS);
    } else if (audio.error) {
      audio.load();
    }
    setIndex(next);
    setStatus("loading");
    connectVisualizer(audio);
    audio.play().catch((error: DOMException) => {
      // AbortError only means another track was picked while this one was loading.
      if (error.name === "AbortError") return;
      setStatus(error.name === "NotAllowedError" ? "paused" : "error");
    });
  };

  const toggle = () => {
    if (isBusy) audioRef.current?.pause();
    else start(index);
  };

  const step = (direction: 1 | -1) => {
    const audio = audioRef.current;
    if (direction === -1 && audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setTime(0);
      return;
    }
    start((index + direction + TRACKS.length) % TRACKS.length);
  };

  const seek = (seconds: number) => {
    const next = Math.min(Math.max(seconds, 0), duration);
    if (audioRef.current) audioRef.current.currentTime = next;
    setTime(next);
  };

  const handleEnded = () => {
    if (index < TRACKS.length - 1) {
      start(index + 1);
      return;
    }
    if (audioRef.current) audioRef.current.currentTime = 0;
    setTime(0);
    setStatus("paused");
  };

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
      void graphRef.current?.context.close();
      graphRef.current = null;
    };
  }, []);

  useEffect(() => {
    const analyser = graphRef.current?.analyser;
    const bars = barsRef.current?.children;
    if (status !== "playing" || !analyser || !bars) return;

    const levels = new Uint8Array(analyser.frequencyBinCount);
    let frame = 0;
    const draw = () => {
      analyser.getByteFrequencyData(levels);
      for (let i = 0; i < bars.length; i += 1) {
        (bars[i] as HTMLElement).style.transform = `scaleY(${Math.max(0.08, levels[i] / 255)})`;
      }
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      for (let i = 0; i < bars.length; i += 1) {
        (bars[i] as HTMLElement).style.transform = "scaleY(0.08)";
      }
    };
  }, [status, hasVisualizer]);

  return (
    <div className="mx-auto w-full max-w-[960px]">
      <audio
        ref={audioRef}
        preload="none"
        crossOrigin="anonymous"
        muted={muted}
        onPlaying={() => setStatus("playing")}
        onWaiting={() => setStatus("loading")}
        onPause={(event) => {
          const audio = event.currentTarget;
          if (audio.paused && !audio.ended) setStatus((s) => (s === "error" ? s : "paused"));
        }}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || PREVIEW_SECONDS)}
        onEnded={handleEnded}
        onError={() => setStatus("error")}
      />

      <div className="border border-[var(--text-main)]/20 p-5 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
          <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-[var(--text-main)]/10 sm:w-72">
            <AnimatePresence initial={false}>
              <motion.img
                key={track.id}
                src={track.cover}
                alt={`Cover art for ${track.title} by ${track.artist}`}
                width={600}
                height={600}
                loading="lazy"
                draggable={false}
                initial={isReducedMotion ? false : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: isReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-5">
            <div aria-live="polite">
              <p className="break-words font-['Right_Grotesk',Impact,sans-serif] text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
                {track.title}
              </p>
              <p className="mt-2 text-lg text-[var(--text-muted)]">{track.artist}</p>
            </div>

            <div
              ref={barsRef}
              aria-hidden="true"
              className={`h-12 items-end gap-1 ${hasVisualizer ? "flex" : "hidden"}`}
            >
              {Array.from({ length: BARS }, (_, i) => (
                <span
                  key={i}
                  className="h-full flex-1 origin-bottom bg-[#F10000]"
                  style={{ transform: "scaleY(0.08)" }}
                />
              ))}
            </div>

            <div>
              <input
                type="range"
                className="player-seek"
                style={{ "--progress": `${(time / duration) * 100}%` } as React.CSSProperties}
                min={0}
                max={duration}
                step={0.1}
                value={time}
                disabled={status === "idle" || status === "error"}
                aria-label="Seek in preview"
                aria-valuetext={`${clock(time)} of ${clock(duration)}`}
                onChange={(event) => seek(Number(event.target.value))}
                onKeyDown={(event) => {
                  // The fine step keeps dragging smooth; arrow keys jump 5 seconds instead.
                  const jump = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[event.key];
                  if (!jump) return;
                  event.preventDefault();
                  seek(time + jump);
                }}
              />
              <div className="flex justify-between text-sm tabular-nums text-[var(--text-muted)]">
                <span>{clock(time)}</span>
                <span>{clock(duration)}</span>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous song" className={`${CONTROL} -ml-3`}>
                  <SkipBack className="h-6 w-6 fill-current" aria-hidden="true" />
                </button>
                <Magnetic strength={0.3} radius={50}>
                  <button
                    type="button"
                    data-cursor="PLAY"
                    onClick={toggle}
                    aria-label={isBusy ? `Pause ${track.title}` : `Play ${track.title}`}
                    className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center bg-[#F10000] text-white transition-transform hover:scale-105 active:scale-95"
                  >
                    {status === "loading" ? (
                      <LoaderCircle className="h-7 w-7 motion-safe:animate-spin" aria-hidden="true" />
                    ) : status === "playing" ? (
                      <Pause className="h-7 w-7 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="h-7 w-7 fill-current" aria-hidden="true" />
                    )}
                  </button>
                </Magnetic>
                <button type="button" onClick={() => step(1)} aria-label="Next song" className={CONTROL}>
                  <SkipForward className="h-6 w-6 fill-current" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((value) => !value)}
                  aria-label="Mute"
                  aria-pressed={muted}
                  className={`${CONTROL} ml-auto`}
                >
                  {muted ? (
                    <VolumeX className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-6 w-6" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <p role="status" className={status === "error" ? "mt-5 text-[#ED0000]" : "sr-only"}>
          {status === "error" ? "This preview did not load. You can still hear the song on Apple Music." : ""}
        </p>

        <ol className="mt-6 border-t border-[var(--text-main)]/20">
          {TRACKS.map((item, i) => {
            const isCurrent = i === index;
            return (
              <li key={item.id} className="border-b border-[var(--text-main)]/20">
                <button
                  type="button"
                  data-cursor="PLAY"
                  onClick={() => (isCurrent ? toggle() : start(i))}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`flex min-h-16 w-full cursor-pointer items-center gap-4 text-left transition-colors hover:bg-[var(--text-main)]/5 ${
                    isCurrent ? "text-[#ED0000]" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.cover} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{item.title}</span>
                    <span className="block truncate text-sm text-[var(--text-muted)]">{item.artist}</span>
                  </span>
                  <span className="shrink-0 pr-2 text-sm tabular-nums text-[var(--text-muted)]">
                    {isCurrent && status === "playing" ? "Playing" : clock(PREVIEW_SECONDS)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-[var(--text-muted)]">
          <p>30-second previews from iTunes.</p>
          <p className="flex flex-wrap items-center gap-x-4">
            <span>Full song:</span>
            <a href={track.appleUrl} target="_blank" rel="noreferrer" data-cursor="OPEN" className={LINK}>
              Apple Music
            </a>
            <a href={track.spotifyUrl} target="_blank" rel="noreferrer" data-cursor="OPEN" className={LINK}>
              {track.spotifyUrl.includes("/search/") ? "Search on Spotify" : "Spotify"}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
