import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { TransitionLink } from "@/components/motion";
import { CASE_STUDIES_DATA } from "@/data/portfolio";
import { CaseStudyView } from "@/components/work/CaseStudyView";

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

  const pageTitle = `${project.seoTitle} — Hamzah Ikhsan`;
  const pageDescription =
    project.summary.length > 160
      ? `${project.summary.slice(0, 157).replace(/\s+\S*$/, "")}...`
      : project.summary;
  const canonicalUrl = `https://hamzahikhsan.my.id/work/${project.id}/`;
  const ogImage = project.cover.src;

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
    <div className="min-h-screen bg-[var(--bg-canvas)] pt-[84px] text-[var(--text-main)] antialiased selection:bg-[#f10000] selection:text-white sm:pt-[96px]">
      <nav aria-label="Project navigation" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <TransitionLink
          href="/work/"
          data-cursor="OPEN"
          className="inline-flex min-h-11 items-center text-sm text-[var(--text-muted)] hover:text-[var(--text-main)]"
        >
          ← All projects
        </TransitionLink>
      </nav>

      <main>
        <CaseStudyView project={project} next={nextProject} />
      </main>
    </div>
  );
}
