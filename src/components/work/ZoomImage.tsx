"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import type { Img } from "@/data/portfolio";

interface ZoomImageProps {
  image: Img;
  /** Classes for the clickable frame. */
  className?: string;
  /** Classes for the thumbnail itself. */
  imgClassName?: string;
  sizes?: string;
  eager?: boolean;
  /** Shown over the bottom edge of a cropped image. */
  hint?: string;
}

/** Thumbnail that opens the full image in a modal dialog (Escape or the Close button closes it). */
export function ZoomImage({
  image,
  className = "",
  imgClassName = "h-auto w-full",
  sizes = "(max-width: 768px) 100vw, 1100px",
  eager = false,
  hint,
}: ZoomImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={`Open full image: ${image.alt}`}
        data-cursor="VIEW"
        className={`group relative block w-full cursor-zoom-in overflow-hidden border border-[var(--text-main)]/15 bg-white ${className}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={`${imgClassName} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none`}
        />
        {hint && (
          <span className="absolute inset-x-0 bottom-0 bg-black/80 px-4 py-3 text-sm text-white">
            {hint}
          </span>
        )}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={image.alt}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        data-lenis-prevent=""
        className="m-auto max-h-[92vh] w-[min(96vw,1400px)] max-w-none overflow-auto border border-white/20 bg-black p-0 text-white backdrop:bg-black/85"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 bg-black px-4 py-2">
          <span className="truncate text-sm">{image.alt}</span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn-fill min-h-11 shrink-0 border border-white/30 px-4 text-sm font-medium [--btn-fill-text:#000] [--btn-fill:#fff]"
          >
            Close
          </button>
        </div>
        {open && (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="96vw"
            className="h-auto w-full bg-white"
          />
        )}
      </dialog>
    </>
  );
}
