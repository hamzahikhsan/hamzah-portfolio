"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface GalleryItem {
  src: string;
  caption: string;
  aspectRatio?: "square" | "video" | "portrait";
  tag?: string;
}

interface DesignGalleryProps {
  items: GalleryItem[];
  title?: string;
}

export const DesignGallery: React.FC<DesignGalleryProps> = ({
  items,
  title = "HIGH-FIDELITY SCREEN ARCHIVE",
}) => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <div className="w-full border border-[var(--text-main)]/15 bg-[var(--bg-canvas)] font-mono">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.03] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f10000]" />
          <span className="text-[var(--text-muted)] uppercase tracking-widest text-[11px]">
            {title}
          </span>
        </div>
        <span className="text-[var(--text-muted)] text-[10px]">
          TOTAL ARTIFACTS: {items.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--text-main)]/15">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(item)}
            className="group relative bg-[var(--bg-canvas)] p-4 cursor-pointer overflow-hidden transition-colors hover:bg-[var(--text-main)]/[0.03]"
          >
            <div className="relative aspect-video w-full overflow-hidden border border-[var(--text-main)]/15 bg-[#050505]">
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-3 py-1 bg-white text-black text-[10px] uppercase font-bold tracking-wider">
                  [+] EXPAND VIEW
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="text-[var(--text-main)]/85 truncate pr-2 font-sans font-medium">
                {item.caption}
              </span>
              {item.tag && (
                <span className="text-[9px] uppercase text-[#f10000] border border-[#f10000]/40 px-1.5 py-0.5 whitespace-nowrap">
                  {item.tag}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full border border-white/20 bg-[#0c0c0c] p-4 font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs">
              <span className="text-white font-bold">{selectedImage.caption}</span>
              <button
                onClick={() => setSelectedImage(null)}
                className="px-2 py-1 bg-white/10 hover:bg-white text-white hover:text-black transition-colors text-[10px] uppercase"
              >
                [ESC / CLOSE]
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.caption}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
