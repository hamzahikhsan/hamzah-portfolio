"use client";

import React from "react";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { Gauge, Cpu, Wrench } from "lucide-react";

export const MechanicsRoadSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-36 px-6 sm:px-12 bg-[var(--bg-canvas)] border-t border-[var(--text-main)]/15 transition-colors duration-300">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="mb-16 sm:mb-24">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#F10000] font-bold block mb-4">
            [ 03 / MECHANICAL VELOCITY &amp; GEAR ]
          </span>
          <h2 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] font-bold uppercase tracking-tight leading-[0.85]">
            <Reveal variant="mask" y={80}>
              <span className="text-[var(--text-main)] block">THE MACHINE</span>
            </Reveal>
            <Reveal variant="mask" y={80} delay={0.1}>
              <span className="stroke block">&amp; THE ASPHALT</span>
            </Reveal>
          </h2>
        </div>

        {/* 2-Column Asymmetric Mechanics Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Giant Motorcycle Visual with 3D Tilt */}
          <div className="lg:col-span-7">
            <TiltCard maxTilt={4}>
              <div
                data-cursor="VIEW"
                className="relative aspect-[4/5] sm:aspect-[16/10] w-full overflow-hidden border border-[var(--text-main)]/15 bg-black/60 shadow-2xl group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/editorial/hamzah-motorcycle-craft.webp"
                  alt="Motorcycle rider on the road in high-contrast editorial framing"
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                {/* Technical HUD Overlay on Hover */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/90">
                  <span className="bg-black/70 px-2.5 py-1 border border-white/20">
                    RIDE // DIRECT FEEDBACK
                  </span>
                  <span className="text-[#F10000] font-bold bg-black/70 px-2 py-1">
                    OPEN ROAD // FOCUS
                  </span>
                </div>
              </div>
            </TiltCard>

            <div className="flex items-center justify-between mt-4 text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
              <span>FIG 01. MACHINE &amp; RIDER</span>
              <span className="text-[#F10000]">HIGHWAY MEDITATION // BOGOR</span>
            </div>
          </div>

          {/* Right: Technical Insights & Philosophy */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F10000] font-bold block">
                ANALOG HARMONY
              </span>
              <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl sm:text-4xl font-bold uppercase text-[var(--text-main)] tracking-tight">
                Direct Physical Feedback
              </h3>
              <p className="text-base text-[var(--text-muted)] leading-relaxed">
                When riding a motorcycle or tuning a machine, there is zero room for hallucinated state. The throttle cable is tactile, the brake pressure is direct, and the chassis either holds the apex or washes out.
              </p>
              <p className="text-base text-[var(--text-muted)] leading-relaxed">
                This exact uncompromising reality informs my software architecture: zero abstraction bloat, razor-sharp feedback loops, and absolute control over every pixel on the canvas.
              </p>
            </div>

            {/* Spec Bento Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--text-main)]/15">
              <div className="p-4 border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02]">
                <Gauge className="w-4 h-4 text-[#F10000] mb-2" />
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block">
                  FEEDBACK
                </span>
                <span className="font-['Right_Grotesk',Impact,sans-serif] text-lg font-bold text-[var(--text-main)] uppercase">
                  Zero Latency
                </span>
              </div>

              <div className="p-4 border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02]">
                <Cpu className="w-4 h-4 text-[#F10000] mb-2" />
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block">
                  COMPUTE
                </span>
                <span className="font-['Right_Grotesk',Impact,sans-serif] text-lg font-bold text-[var(--text-main)] uppercase">
                  Linux Workstation
                </span>
              </div>

              <div className="p-4 border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02]">
                <Wrench className="w-4 h-4 text-[#F10000] mb-2" />
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block">
                  CRAFT
                </span>
                <span className="font-['Right_Grotesk',Impact,sans-serif] text-lg font-bold text-[var(--text-main)] uppercase">
                  First Principles
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
