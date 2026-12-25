"use client";

import React, { useState } from "react";
import Image from "next/image";

interface DeviceFrameViewerProps {
  imageSrc: string;
  alt: string;
  projectUrl?: string;
  aspectRatio?: "video" | "square" | "wide";
  tags?: string[];
}

export const DeviceFrameViewer: React.FC<DeviceFrameViewerProps> = ({
  imageSrc,
  alt,
  projectUrl,
  aspectRatio = "video",
  tags = [],
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");

  const aspectClass =
    aspectRatio === "video"
      ? "aspect-video"
      : aspectRatio === "square"
      ? "aspect-square"
      : "aspect-[21/9]";

  return (
    <div className="w-full border border-[var(--text-main)]/15 bg-[var(--bg-canvas)] font-mono text-xs overflow-hidden">
      {/* Brutalist Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.03]">
        {/* Window controls */}
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#f10000]/70 border border-[#f10000]" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50 border border-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50 border border-green-500" />
          <span className="ml-3 text-[10px] text-[var(--text-muted)] tracking-wider hidden sm:inline">
            SYSTEM://FRAME_VIEWER/0.1
          </span>
        </div>

        {/* URL / status bar */}
        <div className="flex items-center gap-2 bg-[var(--bg-canvas)] px-3 py-1 border border-[var(--text-main)]/15 text-[var(--text-muted)] text-[11px] max-w-[240px] sm:max-w-md truncate">
          <span className="text-[#f10000] font-bold shrink-0">200 OK</span>
          <span className="text-[var(--text-main)]/30">|</span>
          <span className="truncate">{projectUrl || "https://hamzahikhsan.my.id/work/"}</span>
        </div>

        {/* Action toggles */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setDeviceMode("desktop")}
            className={`px-2 py-0.5 text-[10px] uppercase border transition-colors ${
              deviceMode === "desktop"
                ? "border-[var(--text-main)] bg-[var(--text-main)] text-[var(--bg-canvas)] font-bold"
                : "border-[var(--text-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            DESK
          </button>
          <button
            onClick={() => setDeviceMode("mobile")}
            className={`px-2 py-0.5 text-[10px] uppercase border transition-colors ${
              deviceMode === "mobile"
                ? "border-[var(--text-main)] bg-[var(--text-main)] text-[var(--bg-canvas)] font-bold"
                : "border-[var(--text-main)]/20 text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            MOBI
          </button>
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="ml-2 px-2 py-0.5 text-[10px] uppercase border border-[var(--text-main)]/20 text-[var(--text-muted)] hover:border-[var(--text-main)] hover:text-[var(--text-main)] transition-colors"
          >
            {isZoomed ? "[-] 100%" : "[+] FIT"}
          </button>
        </div>
      </div>

      {/* Viewport Canvas */}
      <div
        className={`relative w-full bg-[var(--text-main)]/[0.02] p-4 sm:p-8 flex items-center justify-center transition-all ${
          deviceMode === "mobile" ? "max-w-sm mx-auto" : ""
        }`}
      >
        <div
          className={`relative w-full ${aspectClass} overflow-hidden border border-[var(--text-main)]/15 bg-[#050505] group`}
        >
          {/* Real project screenshot */}
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            className={`object-cover object-top transition-transform duration-700 ${
              isZoomed ? "scale-125" : "scale-100 group-hover:scale-105"
            }`}
          />

          {/* Grain overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Watermark badge */}
          <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm border border-white/15 px-2 py-1 text-[10px] text-white/80 uppercase tracking-widest">
            {alt}
          </div>
        </div>
      </div>

      {/* Frame footer with tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-4 py-2 border-t border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.03] text-[10px] text-[var(--text-muted)]">
          <span className="text-[#f10000] font-bold">TAGS:</span>
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-[var(--bg-canvas)] border border-[var(--text-main)]/15 text-[var(--text-main)]/80"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
