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
  G("design-verse", 1024, 733, "DESIGN VERSE", "BRAND · WEB"),
  G("handcook", 1024, 768, "HANDCOOK", "APP · UI"),
  G(
    "faza-rent-car",
    1024,
    640,
    "FAZA RENT CAR",
    "BOOKING · WEB",
    "/work/faza-rent-car/"
  ),
  G("martial-art-3d", 1024, 1024, "MARTIAL ART 3D", "3D · RENDER"),
  G("mlaku", 1024, 1024, "MLAKU", "3D · ICON PACK"),
  G("hilangi-indocamp", 1024, 1024, "HILANGI INDOCAMP", "BRAND · IDENTITY"),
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
  index: string;
  title: string;
  subtitle: string;
  height?: string;
};

export default function InfiniteProjectGallery({
  variant,
  index,
  title,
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
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#F10000] mb-4">
            {index} {"//"} {title}
          </p>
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
        <p className="font-mono text-[11px] sm:text-xs tracking-wider text-white/60 max-w-md leading-relaxed">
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

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4 sm:p-6 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-white/70">
          <span>
            [{engaged ? "INTERACTIVE" : "IDLE"}] · {images.length} ARTIFACTS
          </span>
          <span>{engaged ? "ESC TO RELEASE SCROLL" : ""}</span>
        </div>

        {!engaged && (
          <button
            type="button"
            data-cursor="OPEN"
            onClick={() => setEngaged(true)}
            aria-label="Enable interactive 3D archive"
            className="absolute inset-0 w-full h-full cursor-pointer flex items-end justify-center pb-8 bg-transparent"
          >
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] border border-white/60 bg-black/60 px-5 py-3 hover:bg-[#F10000] hover:border-[#F10000] transition-colors">
              [ CLICK / TAP TO DRIFT ]
            </span>
          </button>
        )}

        {engaged && (
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.18em]">
            <span className="text-white/60">
              DRAG · SCROLL/PINCH TO ZOOM · CLICK IMAGE TO FOCUS
            </span>
            <div className="flex items-center gap-3">
              {focus && (
                <span className="bg-white text-black px-3 py-2">
                  {focus.label} — {focus.meta}
                </span>
              )}
              {focus?.href && (
                <Link
                  href={focus.href}
                  data-cursor="VIEW"
                  className="bg-[#F10000] text-white px-3 py-2 hover:bg-white hover:text-black transition-colors"
                >
                  OPEN CASE STUDY →
                </Link>
              )}
              <button
                type="button"
                data-cursor="OPEN"
                onClick={() => setEngaged(false)}
                className="border border-white/60 px-3 py-2 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                EXIT
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
