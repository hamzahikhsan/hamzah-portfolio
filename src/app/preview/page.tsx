"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES_DATA } from "@/data/portfolio";
import { DeviceFrameViewer } from "@/components/work/DeviceFrameViewer";
import { ProcessStepper } from "@/components/work/ProcessStepper";
import { MetricsCountUp } from "@/components/work/MetricsCountUp";
import { DesignGallery } from "@/components/work/DesignGallery";

export default function PreviewSandboxPage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("laju-pos");

  const project =
    CASE_STUDIES_DATA.find((p) => p.id === selectedProjectId) ||
    CASE_STUDIES_DATA[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] font-mono antialiased selection:bg-[#f10000] selection:text-white pt-[84px] sm:pt-[96px] pb-32 transition-colors duration-300">
      {/* Adaptive backdrop strip behind fixed global Navbar */}
      <div
        className="fixed top-0 inset-x-0 h-[84px] sm:h-[96px] bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-[var(--text-main)]/10 z-40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Banner Warning: Preview Route — placed safely below fixed global Navbar */}
      <div className="border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.03] px-4 sm:px-8 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#f10000] animate-pulse" />
          <span className="font-bold text-[var(--text-main)] tracking-wider">
            [INTERNAL_SANDBOX_PREVIEW]
          </span>
          <span className="text-[var(--text-muted)] hidden sm:inline">
            {"//"} Swiss Brutalist Components Validation
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Link
            href="/"
            className="text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-4"
          >
            ← Return to Home
          </Link>
          <Link
            href="/work/"
            className="text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-4"
          >
            View Work Index
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 space-y-16">
        {/* Header & Project Selector */}
        <div className="border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--text-main)]/15 pb-6 mb-6">
            <div>
              <div className="text-[#f10000] text-xs font-bold uppercase tracking-widest mb-1">
                EXPERIMENTAL CASE STUDY HARNESS
              </div>
              <h1 className="text-2xl sm:text-4xl font-sans font-bold text-[var(--text-main)] tracking-tight">
                Case Study Progress &amp; Interaction Preview
              </h1>
            </div>

            {/* Project Switcher Tabs */}
            <div className="flex items-center gap-2 bg-[var(--bg-canvas)] p-1 border border-[var(--text-main)]/15">
              <button
                onClick={() => setSelectedProjectId("laju-pos")}
                className={`px-3 py-1.5 text-xs uppercase transition-all ${
                  selectedProjectId === "laju-pos"
                    ? "bg-[var(--text-main)] text-[var(--bg-canvas)] font-bold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                LAJU POS
              </button>
              <button
                onClick={() => setSelectedProjectId("maioffice")}
                className={`px-3 py-1.5 text-xs uppercase transition-all ${
                  selectedProjectId === "maioffice"
                    ? "bg-[var(--text-main)] text-[var(--bg-canvas)] font-bold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                MAIOFFICE AI
              </button>
            </div>
          </div>

          {/* Project Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="border-l border-[var(--text-main)]/15 pl-3">
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">CLIENT</span>
              <span className="font-bold text-[var(--text-main)]">{project.client}</span>
            </div>
            <div className="border-l border-[var(--text-main)]/15 pl-3">
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">ROLE</span>
              <span className="font-bold text-[var(--text-main)]">{project.role || "Lead Designer"}</span>
            </div>
            <div className="border-l border-[var(--text-main)]/15 pl-3">
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">TIMELINE</span>
              <span className="font-bold text-[var(--text-main)]">{project.timeline || "Sprint"}</span>
            </div>
            <div className="border-l border-[var(--text-main)]/15 pl-3">
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">YEAR</span>
              <span className="font-bold text-[var(--text-main)]">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Section 1: Device Frame Viewer */}
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#f10000] font-bold">01 {"//"}</span>
              <span className="uppercase tracking-widest text-[var(--text-main)]/80">
                COMPONENT: DEVICE_FRAME_VIEWER
              </span>
            </div>
            <span className="text-[var(--text-muted)] text-[10px]">
              [RESPONSIVE VIEWPORT MOCKUP]
            </span>
          </div>

          <DeviceFrameViewer
            imageSrc={project.heroImage || "/assets/projects/laju-pos.png"}
            alt={project.title}
            projectUrl={project.link}
            tags={project.tags}
          />
        </section>

        {/* Section 2: Verified Impact Metrics CountUp */}
        {project.metricsDetailed && project.metricsDetailed.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#f10000] font-bold">02 {"//"}</span>
                <span className="uppercase tracking-widest text-[var(--text-main)]/80">
                  COMPONENT: METRICS_COUNT_UP
                </span>
              </div>
              <span className="text-[var(--text-muted)] text-[10px]">
                [ANIMATED EMPIRICAL OUTCOMES]
              </span>
            </div>

            <MetricsCountUp
              metrics={project.metricsDetailed}
              title={`EMPIRICAL EVIDENCE // ${project.client.toUpperCase()}`}
            />
          </section>
        )}

        {/* Section 3: Process Stepper */}
        {project.processSteps && project.processSteps.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#f10000] font-bold">03 {"//"}</span>
                <span className="uppercase tracking-widest text-[var(--text-main)]/80">
                  COMPONENT: PROCESS_STEPPER
                </span>
              </div>
              <span className="text-[var(--text-muted)] text-[10px]">
                [INTERACTIVE 5-PHASE SPRINT BREAKDOWN]
              </span>
            </div>

            <ProcessStepper steps={project.processSteps} />
          </section>
        )}

        {/* Section 4: Design Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#f10000] font-bold">04 {"//"}</span>
                <span className="uppercase tracking-widest text-[var(--text-main)]/80">
                  COMPONENT: DESIGN_GALLERY
                </span>
              </div>
              <span className="text-[var(--text-muted)] text-[10px]">
                [CLICK TO EXPAND HIGH-RES LIGHTBOX]
              </span>
            </div>

            <DesignGallery items={project.gallery} />
          </section>
        )}

        {/* Bottom CTA to dedicated route */}
        <div className="border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02] p-8 text-center space-y-4">
          <div className="text-[10px] text-[#f10000] uppercase tracking-widest font-bold">
            NEXT STEP {"//"} INTEGRATION CONFIRMATION
          </div>
          <h2 className="text-2xl font-sans font-bold text-[var(--text-main)]">
            Ready to review live on mobile and desktop?
          </h2>
          <p className="text-xs text-[var(--text-muted)] max-w-lg mx-auto font-sans leading-relaxed">
            All 4 components are engineered strictly without heavy third-party CSS bloat,
            fully compatible with Next.js static site generation and zero hydration errors.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/work/${project.id}/`}
              className="px-6 py-3 bg-[var(--text-main)] text-[var(--bg-canvas)] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#f10000] hover:text-white transition-colors"
            >
              Open Dedicated /work/{project.id}/ Page →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
