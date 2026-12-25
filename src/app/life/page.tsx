import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { LifeRhymeSection } from "@/components/LifeRhymeSection";
import { MemoirRoadSection } from "@/components/MemoirRoadSection";
import { FastFacts } from "@/components/FastFacts";
import { Framework } from "@/components/Framework";
import { Metrics } from "@/components/Metrics";
import { NextChapter } from "@/components/motion/NextChapter";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { absolute: "My Life — Hamzah Ikhsan" },
  description:
    "Memoir, sprint framework, and milestones of Hamzah Ikhsan—from SMK IDN Bogor to shipping MAIOFFICE and mentoring 100+ vocational design students.",
  alternates: {
    canonical: "https://hamzahikhsan.my.id/life/",
  },
  openGraph: {
    title: "My Life — Hamzah Ikhsan",
    description:
      "Memoir, sprint framework, and milestones of Hamzah Ikhsan—from SMK IDN Bogor to shipping MAIOFFICE and mentoring 100+ vocational design students.",
    url: "https://hamzahikhsan.my.id/life/",
    type: "profile",
    images: [{ url: "/assets/editorial/hamzah-life-capsule.webp", width: 1280, height: 720 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Life — Hamzah Ikhsan",
    description:
      "Memoir, sprint framework, and milestones of Hamzah Ikhsan—from SMK IDN Bogor to shipping MAIOFFICE and mentoring 100+ vocational design students.",
    images: ["/assets/editorial/hamzah-life-capsule.webp"],
  },
};

export default function LifePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      {/* 1. HERO (Z-10 Red SVG MY LIFE, Z-20 Cutout Portrait) */}
      <PageHero
        massiveTitle="MY LIFE"
        leftDescriptors={["Rebel", "Self-Taught", "MVP Builder", "Educator"]}
        missionText="Chronicles of an unconventional designer refusing the corporate agency playbook, building products from first principles."
        portraitImage="/assets/hamzah-casual-crop.webp"
        revealImage="/assets/hamzah-formal-crop.webp"
      />

      {/* 2. THE DISCLAIMER / READER'S WARNING BANNER */}
      <section className="px-6 sm:px-12 py-10 sm:py-14 border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.015]">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#F10000] animate-ping" />
            <span>DISCLAIMER // READER ADVISORY</span>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] max-w-2xl leading-relaxed">
            You might be expecting a polished corporate bio, but consider this a memoir. This is a longer read &mdash; only for those who actually care about the path behind the pixels.
          </p>
        </div>
      </section>

      {/* 3. THE RHYME & WORDS TO LIVE BY (WordScrub + Growing Visual Capsule + Floating Quote Mark) */}
      <LifeRhymeSection />

      {/* 4. THE ROAD LESS TRAVELED (Autobiographical 3-Act Memoir + Audio Note Bar + Asymmetric Photos) */}
      <MemoirRoadSection />

      {/* 5. FAST FACTS (3-Column Brutalist Bento: INTJ Architect, Canon Readings, Bogor/Jakarta Roots) */}
      <FastFacts />

      {/* 6. OPERATING SPRINT FRAMEWORK (Verified Methodology) */}
      <Framework />

      {/* 7. HARD VERIFIED METRICS (SEQ, NPS, Mentorship Counts) */}
      <Metrics />

      {/* 8. NEXT CHAPTER TRANSITION: CHAPTER 02 / MY LOVES */}
      <NextChapter
        href="/loves/"
        chapterNumber="02"
        chapterTitle="MY LOVES"
        summary="The craft, motion disciplines, and mechanical obsessions that fuel my creative engine every single day."
      />

      {/* 9. SIGNATURE FOOTER */}
      <Footer />
    </main>
  );
}
