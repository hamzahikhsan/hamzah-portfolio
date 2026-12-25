import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { TransitionLink } from "@/components/motion";
import { CASE_STUDIES_DATA } from "@/data/portfolio";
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
      title: { absolute: "Project Not Found — Hamzah Ikhsan" },
      robots: { index: false, follow: false },
    };
  }

  const pageTitle = project.seoTitle
    ? `${project.seoTitle} — Hamzah Ikhsan`
    : `${project.title} — Hamzah Ikhsan`;
  const pageDescription =
    project.seoDescription ??
    (project.summary.length > 160
      ? `${project.summary.slice(0, 157).replace(/\s+\S*$/, "")}...`
      : project.summary);
  const canonicalUrl = `https://hamzahikhsan.my.id/work/${project.id}/`;
  const ogImage = project.heroImage || `/assets/projects/${project.id}.png`;

  return {
    title: { absolute: pageTitle },
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      type: "article",
      images: [{ url: ogImage, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] font-mono antialiased selection:bg-[#f10000] selection:text-white pt-[84px] sm:pt-[96px] pb-32 transition-colors duration-300">
      {/* Adaptive backdrop strip behind fixed global Navbar so scrolled content stays clean */}
      <div
        className="fixed top-0 inset-x-0 h-[84px] sm:h-[96px] bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-[var(--text-main)]/10 z-40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Breadcrumb Header — positioned cleanly below global fixed Navbar */}
      <nav
        aria-label="Case study navigation"
        className="border-b border-[var(--text-main)]/15 bg-[var(--bg-canvas)]/95 backdrop-blur-md sticky top-[84px] sm:top-[96px] z-30 px-4 sm:px-8 py-3 text-xs flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-3 min-w-0">
          <TransitionLink
            href="/work/"
            data-cursor="OPEN"
            className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors flex items-center gap-1 shrink-0"
          >
            ← <span>WORK INDEX</span>
          </TransitionLink>
          <span className="text-[var(--text-main)]/25">/</span>
          <span className="text-[var(--text-main)] font-bold uppercase truncate max-w-[140px] sm:max-w-none">
            {project.id}
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-[11px] shrink-0">
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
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
              data-cursor="OPEN"
              className="px-3 py-1 bg-[var(--text-main)] text-[var(--bg-canvas)] font-bold uppercase hover:bg-[#f10000] hover:text-white transition-colors"
            >
              {project.linkLabel || "EXTERNAL LINK ↗"}
            </a>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 space-y-16">
        {/* Project Header Banner */}
        <header className="space-y-6 border-b border-[var(--text-main)]/15 pb-12">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[var(--text-muted)]">
            <span className="text-[#f10000] font-bold">
              PROJECT {String(currentIndex + 1).padStart(2, "0")}
            </span>
            <span>{"//"}</span>
            <span className="uppercase">{project.category}</span>
            <span>{"//"}</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-bold text-[var(--text-main)] tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="font-sans text-base sm:text-xl text-[var(--text-muted)] max-w-3xl leading-relaxed font-light">
            {project.summary}
          </p>

          {/* Quick Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--text-main)]/15 text-xs">
            <div>
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">CLIENT</span>
              <span className="font-bold text-[var(--text-main)]">{project.client}</span>
            </div>
            <div>
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">ROLE</span>
              <span className="font-bold text-[var(--text-main)]">{project.role || "Product Designer"}</span>
            </div>
            <div>
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">TIMELINE</span>
              <span className="font-bold text-[var(--text-main)]">{project.timeline || "Agile Sprint"}</span>
            </div>
            <div>
              <span className="text-[var(--text-muted)] block text-[10px] uppercase">STACK</span>
              <span className="font-bold text-[var(--text-main)] truncate block">
                {project.stack.slice(0, 2).join(", ")}
              </span>
            </div>
          </div>
        </header>

        {/* Hero Interactive Device Mockup */}
        <section className="space-y-3">
          <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-2">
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
              <div className="border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02] p-6 sm:p-8 space-y-3">
                <div className="text-[#f10000] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span>[!]</span>
                  <span>THE FRICTION &amp; CHALLENGE</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-[var(--text-main)]/85 leading-relaxed font-light">
                  {project.challenge}
                </p>
              </div>
            )}
            {project.solution && (
              <div className="border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02] p-6 sm:p-8 space-y-3">
                <div className="text-[var(--text-main)] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span className="text-green-600 dark:text-green-500">[✓]</span>
                  <span>ARCHITECTURAL RESOLUTION</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-[var(--text-main)]/85 leading-relaxed font-light">
                  {project.solution}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Verified Impact Metrics */}
        {project.metricsDetailed && project.metricsDetailed.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              VERIFIED OUTCOMES
            </div>
            <MetricsCountUp metrics={project.metricsDetailed} />
          </section>
        )}

        {/* 5-Phase Methodology Progress Stepper */}
        {project.processSteps && project.processSteps.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              EXECUTION RIGOR {"//"} CHRONOLOGICAL PHASES
            </div>
            <ProcessStepper steps={project.processSteps} />
          </section>
        )}

        {/* Design Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-3">
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#f10000]" />
              ARTIFACT VAULT
            </div>
            <DesignGallery items={project.gallery} />
          </section>
        )}

        {/* Footer Next Project Link */}
        <footer className="pt-16 border-t border-[var(--text-main)]/15">
          <TransitionLink
            href={`/work/${nextProject.id}/`}
            data-cursor="VIEW"
            className="group block border border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.02] p-8 sm:p-12 hover:border-[#f10000] transition-colors"
          >
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>NEXT CASE STUDY →</span>
              <span className="text-[#f10000] group-hover:translate-x-2 transition-transform">
                EXPLORE [ENTER]
              </span>
            </div>
            <div className="text-2xl sm:text-4xl font-sans font-bold text-[var(--text-main)] group-hover:text-[#f10000] transition-colors">
              {nextProject.title}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-2 font-mono">
              {nextProject.client} {"//"} {nextProject.year}
            </div>
          </TransitionLink>
        </footer>
      </main>
    </div>
  );
}
