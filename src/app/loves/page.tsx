import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { LovesVolcanoSection } from "@/components/LovesVolcanoSection";
import { FilmStripVault } from "@/components/FilmStripVault";
import { MusicPlayer } from "@/components/MusicPlayer";
import { MechanicsRoadSection } from "@/components/MechanicsRoadSection";
import { NextChapter } from "@/components/motion/NextChapter";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { absolute: "My Loves — Hamzah Ikhsan" },
  description:
    "Personal craft archive of Hamzah Ikhsan: cinema canon, music, and mechanical riding influences behind his Swiss brutalist web design.",
  alternates: {
    canonical: "https://hamzahikhsan.my.id/loves/",
  },
  openGraph: {
    title: "My Loves — Hamzah Ikhsan",
    description:
      "Personal craft archive of Hamzah Ikhsan: cinema canon, music, and mechanical riding influences behind his Swiss brutalist web design.",
    url: "https://hamzahikhsan.my.id/loves/",
    type: "website",
    images: [{ url: "/assets/editorial/hamzah-motorcycle-craft.webp", width: 800, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Loves — Hamzah Ikhsan",
    description:
      "Personal craft archive of Hamzah Ikhsan: cinema canon, music, and mechanical riding influences behind his Swiss brutalist web design.",
    images: ["/assets/editorial/hamzah-motorcycle-craft.webp"],
  },
};

export default function LovesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      {/* 1. HERO (Z-10 Red SVG MY LOVES, Z-20 Studio Motorcycle Cutout B&W -> Color Liquid Brush) */}
      <PageHero
        massiveTitle="MY LOVES"
        leftDescriptors={["Cinema & Sci-Fi", "Music", "Kinetic AMV", "Mechanical Speed"]}
        missionText="Anatomy of personal obsession. The machines, cinema masterpieces, and subcultures that shape my creative instinct."
        portraitImage="/assets/editorial/hamzah-motorcycle-bw-alpha.webp"
        revealImage="/assets/editorial/hamzah-motorcycle-color-alpha.webp"
        portraitShape="wide"
        portraitMaskStop="94%"
        blobRadius={0.38}
        blobFadeSpeed={2.0}
        portraitAlt="Hamzah Ikhsan seated on a classic black cafe racer motorcycle"
      />

      {/* 2. THE INGRESS / PERSONAL MANIFESTO BANNER */}
      <section className="px-6 sm:px-12 py-10 sm:py-14 border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.015]">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#F10000] animate-ping" />
            <span>CHAPTER 02 // ANATOMY OF OBSESSION</span>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Skills are just syntax; taste is the soul behind them. These are the obsessions, machines, and subcultures that fuel my late-night sprints and visual instinct.
          </p>
        </div>
      </section>

      {/* 3. THE VOLCANO QUOTE (WordScrub + Floating Quotation Mark) */}
      <LovesVolcanoSection />

      {/* 4. CINEMA & SCI-FI ARCHIVES (3D Tilt Film Posters with Directorial Meta) */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-14 sm:mb-20">
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold block mb-4">
              [ 02 / CELLULOID &amp; SCI-FI CANON ]
            </span>
            <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.85]">
              <span className="text-[var(--text-main)]">THE CINEMA </span>
              <span className="stroke">VAULT</span>
            </h2>
          </div>

          <FilmStripVault />
        </div>
      </section>

      {/* 5. MUSIC: 30-second previews */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15">
        <div className="max-w-[1920px] mx-auto">
          <h2 className="mx-auto mb-10 max-w-[960px] font-['Right_Grotesk',Impact,sans-serif] text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">
            Music
          </h2>
          <MusicPlayer />
        </div>
      </section>

      {/* 6. THE MACHINE & THE ASPHALT (Motorcycle Mechanics & Direct Feedback) */}
      <MechanicsRoadSection />

      {/* 7. NEXT CHAPTER TRANSITION: CHAPTER 03 / SELECTED WORKS */}
      <NextChapter
        href="/work/"
        chapterNumber="03"
        chapterTitle="SELECTED WORKS"
        summary="Product design, websites, and design assets."
      />

      {/* 8. SIGNATURE FOOTER */}
      <Footer />
    </main>
  );
}
