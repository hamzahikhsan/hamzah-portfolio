import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { CASE_STUDIES_DATA, CaseStudyItem } from "@/data/portfolio";
import { DeviceFrameViewer } from "@/components/work/DeviceFrameViewer";
import { ProcessStepper } from "@/components/work/ProcessStepper";
import { MetricsCountUp } from "@/components/work/MetricsCountUp";
import { DesignGallery } from "@/components/work/DesignGallery";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES_DATA.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = CASE_STUDIES_DATA.find((p) => p.id === slug);

  if (!project) {
    return {
      title: "Project Not Found // Hamzah Ikhsan",
    };
  }

  return {
    title: `${project.title} // Case Study // Hamzah Ikhsan`,
    description: project.summary,
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = CASE_STUDIES_DATA.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  // Find index for next/prev project navigation
  const currentIndex = CASE_STUDIES_DATA.findIndex((p) => p.id === slug);
  const nextProject =
    CASE_STUDIES_DATA[(currentIndex + 1) % CASE_STUDIES_DATA.length];

  return (
    <div className="min-h-screen bg-[#080808] text-white font-mono antialiased selection:bg-[#f10000] selection:text-white pb-32">
      {/* Top Breadcrumb Header */}
      <nav className="border-b border-white/10 bg-[#0e0e0e] sticky top-0 z-40 px-4 sm:px-8 py-3 text-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/work"
            className="text-white/60 hover:text-white transition-colors flex items-center gap-1"
          >
            ← <span>WORK INDEX</span>
          </Link>
          <span className="text-white/20">/</span>
          <span className="text-white/80 font-bold uppercase truncate max-w-[200px] sm:max-w-none">
            {project.id}
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f10000] hover:underline hidden sm:inline"
            >
              [FIGMA FILE ↗]
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white text-black font-bold uppercase hover:bg-[#f10000] hover:text-white transition-colors"
            >
              {project.linkLabel || "EXTERNAL LINK ↗"}
            </a>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        {/* Project Header Banner */}
        <header className="space-y-6 border-b border-white/10 pb-12">
          <div className="flex items-center gap-3 text-xs text-white/50">
            <span className="text-[#f10000] font-bold">PROJECT {String(currentIndex + 1).padStart(2, "0")}</span>
            <span>//</span>
            <span className="uppercase">{project.category}</span>
            <span>//</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="font-sans text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed font-light">
            {project.summary}
          </p>

          {/* Quick Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-xs">
            <div>
              <span className="text-white/40 block text-[10px] uppercase">CLIENT</span>
              <span className="font-bold text-white">{project.client}</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase">ROLE</span>
              <span className="font-bold text-white">{project.role || "Product Designer"}</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase">TIMELINE</span>
              <span className="font-bold text-white">{project.timeline || "Agile Sprint"}</span>
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase">STACK</span>
              <span className="font-bold text-white truncate block">
                {project.stack.slice(0, 2).join(", ")}
              </span>
            </div>
          </div>
        </header>

        {/* Hero Interactive Device Mockup */}
        <section className="space-y-3">
          <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#f10000]" />
            PRIMARY INTERACTION SURFACE
          </div>
          <DeviceFrameViewer
            imageSrc={project.heroImage || `/assets/projects/${project.id}.png`}
            alt={project.title}
            projectUrl={project.link}
            tags={project.tags}
          />
        </section>

        {/* Challenge & Solution Dual Cards */}
        {(project.challenge || project.solution) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.challenge && (
              <div className="border border-white/10 bg-[#0c0c0c] p-6 sm:p-8 space-y-3">
                <div className="text-[#f10000] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span>[!]</span>
                  <span>THE FRICTION & CHALLENGE</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed font-light">
                  {project.challenge}
                </p>
              </div>
            )}
            {project.solution && (
              <div className="border border-white/10 bg-[#0c0c0c] p-6 sm:p-8 space-y-3">
                <div className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span className="text-green-500">[✓]</span>
                  <span>ARCHITECTURAL RESOLUTION</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed font-light">
                  {project.solution}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Verified Impact Metrics */}
        {project.metricsDetailed && project.metricsDetailed.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              VERIFIED OUTCOMES
            </div>
            <MetricsCountUp metrics={project.metricsDetailed} />
          </section>
        )}

        {/* 5-Phase Methodology Progress Stepper */}
        {project.processSteps && project.processSteps.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              EXECUTION RIGOR // CHRONOLOGICAL PHASES
            </div>
            <ProcessStepper steps={project.processSteps} />
          </section>
        )}

        {/* Design Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              ARTIFACT VAULT
            </div>
            <DesignGallery items={project.gallery} />
          </section>
        )}

        {/* Footer Next Project Link */}
        <footer className="pt-16 border-t border-white/10">
          <Link
            href={`/work/${nextProject.id}`}
            className="group block border border-white/10 bg-[#0c0c0c] p-8 sm:p-12 hover:border-[#f10000] transition-colors"
          >
            <div className="text-xs text-white/40 uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>NEXT CASE STUDY →</span>
              <span className="text-[#f10000] group-hover:translate-x-2 transition-transform">
                EXPLORE [ENTER]
              </span>
            </div>
            <div className="text-2xl sm:text-4xl font-sans font-bold text-white group-hover:text-[#f10000] transition-colors">
              {nextProject.title}
            </div>
            <div className="text-xs text-white/50 mt-2 font-mono">
              {nextProject.client} // {nextProject.year}
            </div>
          </Link>
        </footer>
      </main>
    </div>
  );
}
