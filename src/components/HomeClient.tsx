"use client";

import React from "react";
import { Hero } from "@/components/Hero";
import { QuoteScrub } from "@/components/home/QuoteScrub";
import { SelectedWork } from "@/components/home/SelectedWork";
import { PhotoFrame } from "@/components/profile/PhotoFrame";
import InfiniteProjectGallery from "@/components/gallery/InfiniteProjectGallery";
import { NextChapter } from "@/components/motion/NextChapter";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { Footer } from "@/components/Footer";

export const HomeClient: React.FC = () => {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      <Hero />
      <QuoteScrub />
      <SelectedWork />

      <section aria-labelledby="who" className="border-t border-[var(--text-main)]/20 px-5 py-24 sm:px-12 sm:py-32">
        <div className="mx-auto grid max-w-[1720px] grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <PhotoFrame
            src="/assets/hamzah-splash-presenting.webp"
            alt="Hamzah explaining an interface diagram on a whiteboard to a small group"
            width={1536}
            height={1024}
            className="aspect-[3/2] lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <Reveal y={32}>
              <h2
                id="who"
                className="font-['Right_Grotesk',Impact,sans-serif] text-5xl font-bold uppercase leading-[0.95] sm:text-7xl"
              >
                A student who <span className="text-[#F10000]">ships</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed sm:text-xl">
                I study visual communication design at SMK IDN Boarding School in Jonggol, and I design
                products. I work in Figma and Framer, make 3D assets in Blender, and have taught more than 100
                students and trainees.
              </p>
              <TransitionLink
                href="/life/"
                className="btn-fill mt-8 inline-flex min-h-11 items-center border border-[var(--text-main)] px-6 text-sm font-medium"
              >
                My life
              </TransitionLink>
            </Reveal>
          </div>
        </div>
      </section>

      <InfiniteProjectGallery
        variant="ambient"
        subtitle="Screens, 3D renders and brand work from the projects. Open the field to drag through it."
      />

      <NextChapter href="/life/" chapterTitle="My life" summary="Where I study, work and teach." />

      <Footer />
    </main>
  );
};
