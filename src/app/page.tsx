"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { NextChapter } from "@/components/motion/NextChapter";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const CLIENT_LOGOS = [
  { name: "Nike", src: "/assets/644f815eb2061af0fcc6c5f6_Nike.svg" },
  { name: "Shopify", src: "/assets/644f81b1be86de245a730b60_Shopify_logo.svg" },
  { name: "Barnes & Noble", src: "/assets/644f95236b9b0121f30ccbca_bnglogo_1.svg" },
  { name: "New Line Cinema", src: "/assets/644f95346b9b01b2350ccdd4_New_Line_Cinema_2011_WarnerMedia_Byline_1.svg" },
  { name: "Stash", src: "/assets/644f954022bb32a62c538ed8_stash_1.svg" },
];

const TESTIMONIALS = [
  {
    quote:
      "Hamzah brings a rare combination of razor-sharp product intuition and production-ready execution. His relentless attention to typography, spatial discipline, and rapid MVP delivery transformed how we think about product craftsmanship.",
    name: "Kurt Merriweather",
    title: "VP of Strategy & Innovation",
    image: "/assets/64745f38107043aab0df1ab7_Kurt_Merriweather.webp",
  },
  {
    quote:
      "Working with Hamzah felt like having a senior design architect and a full-stack engineer wrapped into one. He doesn't just draw mockups; he ships living software that delights users.",
    name: "Eli Gratz",
    title: "Head of Product, MAIA",
    image: "/assets/64745f2cfa7c0d5993daebdd_Eli_Gratz.webp",
  },
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      {/* 1. HERO SECTION (1:1 with Won J You: Z-10 Red Name, Z-20 Alpha Portrait, Z-30 Titles) */}
      <Hero />

      {/* 2. AMBIENT CONTINUOUS TICKER MARQUEE */}
      <div className="w-full overflow-hidden border-y border-[var(--text-main)]/15 py-4 bg-[var(--bg-canvas)]">
        <div className="flex whitespace-nowrap animate-ticker-left select-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="inline-flex items-center text-xs sm:text-sm font-medium tracking-widest uppercase text-[var(--text-muted)] mx-6"
            >
              <span>HAMZAH IKHSAN</span>
              <span className="mx-4 text-[#F10000]">&bull;</span>
              <span>PRODUCT DESIGNER</span>
              <span className="mx-4 text-[#F10000]">&bull;</span>
              <span>SWISS BRUTALIST</span>
              <span className="mx-4 text-[#F10000]">&bull;</span>
              <span>DESIGN-TO-CODE SPRINT</span>
              <span className="mx-4 text-[#F10000]">&bull;</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. SECTION: CREATING MY OWN PATH (1:1 with Won J You .section.is--home-quoute & .road) */}
      <section className="py-20 sm:py-32 px-6 sm:px-12 bg-[var(--bg-canvas)] transition-colors duration-300">
        <div className="max-w-[1720px] mx-auto">
          {/* Massive Display Headline */}
          <div className="mb-10 sm:mb-16">
            <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.85]">
              <span className="text-[#F10000]">CREATING MY.</span>
              <br />
              <span className="stroke">OWN PATH</span>
            </h2>
          </div>

          {/* 1:1 Won J You Quote Row with Inline Photographic Strip & Giant Red SVG Mark */}
          <div className="relative mb-20 sm:mb-28 pb-12 sm:pb-20 border-b border-[var(--text-main)]/15">
            <div className="max-w-[88%] sm:max-w-[82%]">
              <div className="font-['Right_Grotesk',Impact,sans-serif] text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.12] text-[var(--text-main)]">
                Do not follow where the path may lead
                {/* Inline 4-photo strip collage 1:1 with Won J You */}
                <span className="inline-block mx-2 sm:mx-3 align-middle w-[130px] sm:w-[190px] lg:w-[240px] aspect-[546/250] rounded-sm overflow-hidden border border-[var(--text-main)]/20 shadow-md">
                  <img
                    src="/assets/644cfbdabc0ae1d3280af086_Quoute_Img.jpg"
                    alt="Candid film frames"
                    className="w-full h-full object-cover filter grayscale contrast-115 hover:grayscale-0 transition-all duration-300"
                  />
                </span>
                Go instead where there is no path and leave a trail.
              </div>

              <div className="mt-6 sm:mt-8 text-xs sm:text-sm md:text-base uppercase tracking-widest text-[#F10000] font-bold">
                Ralph Waldo Emerson
              </div>
            </div>

            {/* Giant red quotation mark SVG in bottom right 1:1 with Won J You */}
            <div className="absolute right-0 bottom-2 sm:bottom-4 w-28 sm:w-44 md:w-60 lg:w-72 pointer-events-none opacity-85">
              <svg width="100%" height="100%" viewBox="0 0 337 313" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M168.612 80.4367L169.551 80.2062L169.439 79.2461L160.541 2.87324L160.404 1.69278L159.238 1.92585C124.55 8.86343 95.7515 19.2804 72.8748 33.2046C50.4197 46.6784 32.9816 66.8767 20.5446 93.739C8.093 120.138 1.90458 155.166 1.90458 198.752V309.975V311.07H3H143.882H144.977V309.975V179.473V178.378H143.882H96.7659C96.4032 147.871 101.35 125.782 111.402 111.899C121.56 97.872 140.538 87.3321 168.612 80.4367ZM334.705 80.4367L335.653 80.2039L335.53 79.2357L325.891 2.86283L325.744 1.695L324.589 1.92585C289.901 8.86354 261.102 19.2807 238.225 33.2053C215.77 46.6791 198.332 66.8772 185.896 93.7392C173.444 120.139 167.256 155.166 167.256 198.752V309.975V311.07H168.351H309.975H311.07V309.975V179.473V178.378H309.975H262.858C262.496 147.871 267.442 125.782 277.495 111.899C287.653 97.872 306.63 87.3321 334.705 80.4367Z" stroke="#F10000" strokeWidth="2.19084"/>
              </svg>
            </div>
          </div>

          {/* 1:1 Won J You .road__row: Candid Studio Image & Editorial Bio Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
            {/* Left Column: Studio Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--text-main)]/15 filter grayscale contrast-110 hover:grayscale-0 transition-all duration-500 shadow-md">
                <img
                  src="/assets/64a5e5bea4914750bddf9387_www.webp"
                  alt="Hamzah at whiteboard sketching systems"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Narrative Editorial */}
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
              <p>
                I’m an independent product designer and design-to-code sprint specialist who fell in love with digital craftsmanship, systems architecture, and the raw beauty of Swiss editorial typography.
              </p>
              <p>
                My work bridges the dangerous chasm between static Figma mockups and production software. Having built <strong className="text-[var(--text-main)]">MAIOFFICE</strong> (6.1/7 SEQ, 9.7 NPS) and <strong className="text-[var(--text-main)]">LAJU POS</strong>, I focus on turning complex workflows into effortless, tactile experiences.
              </p>
              <p>
                Beyond commercial builds, I lead vocational UI/UX training across 5 bootcamps and government institutes—empowering over 100 young designers to write code, respect typography, and create their own trail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION: CHALLENGER OF CONVENTIONAL WISDOM */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300">
        <div className="max-w-[1920px] mx-auto">
          {/* Headline */}
          <div className="mb-16 sm:mb-24">
            <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.85]">
              <span className="stroke">CHALLENGER OF</span>
              <br />
              <span className="text-[var(--text-main)]">CONVENTIONAL</span>
              <br />
              <span className="text-[#F10000]">WISDOM</span>
            </h2>
          </div>

          {/* 2 Side-by-Side Candid Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <div className="relative aspect-[4/5] w-full overflow-hidden filter grayscale contrast-110 hover:grayscale-0 transition-all duration-500">
              <img
                src="/assets/644e5d21181bfed3d9b220c9_Chall_02.webp"
                alt="Studio process and exploration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden filter grayscale contrast-110 hover:grayscale-0 transition-all duration-500">
              <img
                src="/assets/644e5d21a0c93f51888fd02d_Chall_03.webp"
                alt="Field observations and prototyping"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION: LIVE BY PRINCIPLES (1:1 with Won J You: Clean List + Glyphs) */}
      <Manifesto />

      {/* 6. SECTION: EXPERIENCE YOU CAN TRUST & CLIENT LOGOS */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-12">
            <span className="text-xs sm:text-sm uppercase tracking-widest text-[#F10000] font-semibold block mb-2">
              &mdash; Experience You Can Trust
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Partnering with Forward-Thinking Teams
            </h2>
          </div>

          {/* Client Logos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 items-center py-12 border-y border-[var(--text-main)]/15">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="flex items-center justify-center p-6 opacity-60 hover:opacity-100 transition-opacity filter invert-0 dark:invert"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SECTION: TESTIMONIALS (With Red Block Feature & Slider) */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          {/* Left: Testimonial Portrait with Red Backdrop */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              {/* Solid Red Block Behind Image */}
              <div
                className="absolute inset-0 bg-[#F10000] -translate-x-3 -translate-y-3 z-0"
                aria-hidden="true"
              />
              <img
                src={TESTIMONIALS[activeTestimonial].image}
                alt={TESTIMONIALS[activeTestimonial].name}
                className="relative z-10 w-full h-full object-cover filter grayscale contrast-110"
              />
            </div>
          </div>

          {/* Right: Quote, Author, and Navigation */}
          <div className="lg:col-span-7 space-y-8">
            <div className="text-xs uppercase tracking-widest text-[#F10000] font-bold">
              [ TESTIMONIAL 0{activeTestimonial + 1} / 0{TESTIMONIALS.length} ]
            </div>

            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-light text-[var(--text-main)] leading-snug">
              &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-[var(--text-main)]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="text-xl font-bold text-[var(--text-main)]">
                  {TESTIMONIALS[activeTestimonial].name}
                </div>
                <div className="text-sm text-[var(--text-muted)]">
                  {TESTIMONIALS[activeTestimonial].title}
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setActiveTestimonial((prev) =>
                      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous Testimonial"
                  className="w-12 h-12 rounded-full border border-[var(--text-main)]/30 hover:border-[#F10000] hover:text-[#F10000] flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setActiveTestimonial((prev) =>
                      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next Testimonial"
                  className="w-12 h-12 rounded-full border border-[var(--text-main)]/30 hover:border-[#F10000] hover:text-[#F10000] flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEXT CHAPTER CTA (Huge NEXT / CHAPTER with red flood hover) */}
      <NextChapter
        href="/work"
        chapterNumber="01"
        chapterTitle="SELECTED WORKS"
        summary="Deep dive into autonomous AI workflows, enterprise retail POS, and 10-day MVP production sprints."
      />

      {/* 9. SIGNATURE FOOTER */}
      <Footer />
    </main>
  );
}
