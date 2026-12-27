"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { GalleryMedia } from "./InfiniteGallery";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

const InfiniteGallery = dynamic(() => import("./InfiniteGallery"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[0.2em] text-white/40">
      LOADING ARTIFACT FIELD…
    </div>
  ),
});

const G = (
  slug: string,
  w: number,
  h: number,
  label: string,
  meta: string,
  href?: string
): GalleryMedia => ({
  url: `/assets/gallery/${slug}.webp`,
  width: w,
  height: h,
  label,
  meta,
  href,
});

/** Home: mixed archive (UI, 3D, brand, portrait). */
export const ARCHIVE_IMAGES: GalleryMedia[] = [
  G("laju-pos", 1024, 774, "LAJU POS", "UI/UX · POS SYSTEM", "/work/laju-pos/"),
  G("maioffice", 1024, 816, "MAIOFFICE", "UI/UX · WORKSPACE", "/work/maioffice/"),
  G("vendora", 716, 509, "VENDORA", "UI · DESIGN SYSTEM", "/work/vendora/"),
  G(
    "euphoric-disorder",
    1024,
    640,
    "EUPHORIC DISORDER",
    "E-COMMERCE · 3D",
    "/work/euphoric-disorder/"
  ),
  G("design-verse", 1024, 733, "DESIGN VERSE", "UI/UX · BOOK"),
  G("handcook", 1024, 768, "HANDCOOK", "LANDING PAGE"),
  G(
    "faza-rent-car",
    1024,
    640,
    "FAZA RENT CAR",
    "BOOKING · WEB",
    "/work/faza-rent-car/"
  ),
  G("martial-art-3d", 1024, 1024, "MARTIAL ART 3D", "3D · ICON PACK", "/work/martial-art-3d/"),
  G("mlaku", 1024, 1024, "MLAKU", "UI · TRAVEL WEBSITE", "/work/mlaku/"),
  G("hilangi-indocamp", 1024, 1024, "HILANG-INDOCAMP", "3D · MOTION"),
  G("man-in-clift", 819, 1024, "MAN IN CLIFT", "POSTER · ART"),
  G("hamzah-casual", 800, 1024, "HAMZAH", "PORTRAIT"),
];

/** Work: flagship UI screens only. */
export const CATALOG_IMAGES: GalleryMedia[] = ARCHIVE_IMAGES.filter((m) =>
  [
    "LAJU POS",
    "MAIOFFICE",
    "VENDORA",
    "EUPHORIC DISORDER",
    "DESIGN VERSE",
    "HANDCOOK",
    "FAZA RENT CAR",
  ].includes(m.label ?? "")
);

type Props = {
  variant: "ambient" | "catalog";
  subtitle: string;
  height?: string;
};

export default function InfiniteProjectGallery({
  variant,
  subtitle,
  height = "clamp(420px, 75vh, 700px)",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useSmoothScroll();
  const [visible, setVisible] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [focus, setFocus] = useState<GalleryMedia | null>(null);

  const images = useMemo(
    () => (variant === "ambient" ? ARCHIVE_IMAGES : CATALOG_IMAGES),
    [variant]
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (!e.isIntersecting) setEngaged(false);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEngaged(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [engaged]);

  return (
    <section className="border-t border-b border-[var(--text-main)]/15 bg-[#080808] text-white">
      <div className="px-6 sm:px-12 pt-16 sm:pt-24 pb-8 max-w-[1920px] mx-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-[clamp(2.5rem,7vw,6.5rem)]">
            {variant === "ambient" ? (
              <>
                Visual
                <br />
                Archive
              </>
            ) : (
              <>
                Live Artifact
                <br />
                Field
              </>
            )}
          </h2>
        </div>
        <p className="max-w-md leading-relaxed text-white/70">
          {subtitle}
        </p>
      </div>

      <div
        ref={wrapRef}
        data-cursor={engaged ? "DRAG" : undefined}
        className="relative border-t border-white/15"
        style={{ height }}
      >
        <InfiniteGallery
          images={images}
          backgroundColor="#080808"
          fogColor="#080808"
          fogNear={120}
          fogFar={320}
          imageRadius={0.02}
          autoZoom={variant === "ambient" && !engaged && !isReducedMotion}
          autoZoomSpeed={0.12}
          driftAmount={isReducedMotion ? 0 : 8}
          density={variant === "ambient" ? 5 : 4}
          imageSize={variant === "ambient" ? 14 : 16}
          interactive={engaged}
          paused={!visible}
          onFocusChange={setFocus}
        />

        {engaged && (
          <p className="pointer-events-none absolute right-4 top-4 text-sm text-white/70 sm:right-6 sm:top-6">
            Press Esc to scroll again
          </p>
        )}

        {!engaged && (
          <button
            type="button"
            data-cursor="OPEN"
            onClick={() => setEngaged(true)}
            aria-label="Enable interactive 3D archive"
            className="absolute inset-0 w-full h-full cursor-pointer flex items-end justify-center pb-8 bg-transparent"
          >
            <span className="text-sm font-medium border border-white/60 bg-black/60 px-5 py-3 hover:bg-[#F10000] hover:border-[#F10000] transition-colors">
              Explore the field
            </span>
          </button>
        )}

        {engaged && (
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 font-mono text-sm">
            <span className="text-white/60">
              Drag to move, scroll or pinch to zoom, click an image to focus
            </span>
            <div className="flex items-center gap-3">
              {focus && (
                <span className="bg-white text-black px-3 py-2">
                  {focus.label}, {focus.meta}
                </span>
              )}
              {focus?.href && (
                <Link
                  href={focus.href}
                  data-cursor="VIEW"
                  className="bg-[#F10000] text-white px-3 py-2 hover:bg-white hover:text-black transition-colors"
                >
                  Open case study
                </Link>
              )}
              <button
                type="button"
                data-cursor="OPEN"
                onClick={() => setEngaged(false)}
                className="border border-white/60 px-3 py-2 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                Exit
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
