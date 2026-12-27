import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { NextChapter } from "@/components/motion/NextChapter";
import { Footer } from "@/components/Footer";
import { TransitionLink } from "@/components/motion";

export const metadata: Metadata = {
  title: { absolute: "Thoughts & Essays — Hamzah Ikhsan" },
  description:
    "Writing by Hamzah Ikhsan on design, code, and teaching. No essays are published yet.",
  alternates: {
    canonical: "https://hamzahikhsan.my.id/thoughts/",
  },
  openGraph: {
    title: "Thoughts & Essays — Hamzah Ikhsan",
    description:
      "Writing by Hamzah Ikhsan on design, code, and teaching. No essays are published yet.",
    url: "https://hamzahikhsan.my.id/thoughts/",
    type: "website",
    images: [{ url: "/assets/editorial/hamzah-mentoring-whiteboard.webp", width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thoughts & Essays — Hamzah Ikhsan",
    description:
      "Writing by Hamzah Ikhsan on design, code, and teaching. No essays are published yet.",
    images: ["/assets/editorial/hamzah-mentoring-whiteboard.webp"],
  },
};

export default function ThoughtsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      {/* 1:1 Page Hero with Full-Bleed Display Text */}
      <PageHero
        massiveTitle="THOUGHTS"
        leftDescriptors={["Velocity", "Architecture", "AI Era Moat", "Pedagogy"]}
        missionText="Writing to taste life twice: notes on design, code, and teaching."
        portraitImage="/assets/hamzah-formal-crop.webp"
        revealImage="/assets/hamzah-casual-crop.webp"
      />

      {/* Chapter Header */}
      <section className="px-6 sm:px-12 py-16 sm:py-24 border-b border-[var(--text-main)]/15">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#F10000] font-bold mb-6">
            <span>[ CHAPTER 04 / EDITORIAL ESSAYS ]</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.9]">
                <span className="text-[var(--text-main)]">WRITING TO </span>
                <br />
                <span className="stroke">TASTE LIFE </span>
                <br />
                <span className="text-[#F10000]">TWICE.</span>
              </h2>
              <p className="mt-8 text-xl sm:text-2xl text-[var(--text-muted)] italic font-light leading-relaxed max-w-2xl">
                &ldquo;We write to taste life twice, in the moment and in retrospect.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-4 p-8 border border-[var(--text-main)]/15 space-y-2">
              <span className="text-xs uppercase tracking-wider text-[#F10000] font-bold block">
                THE DISPATCH
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Design systems, code literacy, AI, and vocational education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Essays list: empty until real essays are published */}
      <section className="border-b border-[var(--text-main)]/15 px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1920px] space-y-4">
          <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl font-bold uppercase text-[var(--text-main)] sm:text-5xl">
            No essays published yet
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
            Until the first one is up, the project pages show how I research and design.
          </p>
          <TransitionLink
            href="/work/"
            className="btn-fill inline-flex min-h-11 items-center border border-[var(--text-main)]/30 px-5 text-base text-[var(--text-main)]"
          >
            See the projects
          </TransitionLink>
        </div>
      </section>

      {/* Next Chapter CTA: CONTACT */}
      <NextChapter
        href="/contact/"
        chapterNumber="05"
        chapterTitle="INITIATE CONTACT"
        summary="Ready to build? Lock in your sprint slot or schedule an architectural consultation."
      />

      {/* Signature Footer */}
      <Footer />
    </main>
  );
}
