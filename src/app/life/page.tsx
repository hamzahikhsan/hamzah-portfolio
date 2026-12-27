import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { PhotoFrame } from "@/components/profile/PhotoFrame";
import { ExperienceList } from "@/components/profile/ExperienceList";
import { NextChapter } from "@/components/motion/NextChapter";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import { Footer } from "@/components/Footer";
import { EXPERIENCE } from "@/data/experience";

const DESCRIPTION =
  "Hamzah Ikhsan studies visual communication design at SMK IDN Boarding School, designs products, and has taught more than 100 students and trainees.";
const OG_IMAGE = { url: "/assets/hamzah-splash-presenting.webp", width: 1536, height: 1024 };

export const metadata: Metadata = {
  title: { absolute: "My Life — Hamzah Ikhsan" },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://hamzahikhsan.my.id/life/",
  },
  openGraph: {
    title: "My Life — Hamzah Ikhsan",
    description: DESCRIPTION,
    url: "https://hamzahikhsan.my.id/life/",
    type: "profile",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Life — Hamzah Ikhsan",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const STORY = [
  {
    title: "School",
    text: [
      "I study visual communication design at SMK IDN Boarding School in Jonggol, from 2024 to 2027. I work on interfaces in Figma and Framer, and I explore graphic design and 3D assets in Blender.",
      "Some of those 3D assets I sell on Gumroad. In September 2025 I won a national gold medal in English at the Pekan Olimpiade Siswa Nasional.",
    ],
  },
  {
    title: "Product work",
    text: [
      "From January to April 2026 I interned as a UI/UX designer at MAIA Digital Network. I did UX research and designed the AI Project Manager feature of MAIOFFICE, an internal project management tool, while Ismail handled the core module.",
      "Three first-time users tried 10 tasks. The average score was 6.1 out of 7 on the Single Ease Question.",
    ],
  },
  {
    title: "Teaching",
    text: [
      "I started in October 2024, teaching graphic design and UI/UX basics to high school students through projects.",
      "Since then I have taught classes and a bootcamp in Bekasi, Karawang and Tangerang, and an AI creative design program at BBPVP Bekasi. More than 100 students and trainees so far.",
    ],
  },
];

const TOOLS = [
  { job: "Design in", names: "Figma, Framer" },
  { job: "Model in", names: "Blender" },
  { job: "Build with", names: "Next.js, TypeScript, Tailwind CSS, GSAP" },
];

const CERTIFICATES = [
  {
    name: "National gold medal, English",
    issuer: "Pekan Olimpiade Siswa Nasional 4.0, September 2025",
  },
  {
    name: "Google UX Design Specialization",
    issuer: "Coursera, credential 6SGA6OKODWIF",
  },
  {
    name: "UI/UX Design Mastery, Gold",
    issuer: "Skilvul, credential juNHbmOfQFyS-0O3PY-FVA",
  },
];

const HEADING =
  "font-['Right_Grotesk',Impact,sans-serif] font-bold uppercase leading-[0.9] text-5xl sm:text-7xl lg:text-8xl";

export default function LifePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] transition-colors duration-300">
      <PageHero
        massiveTitle="MY LIFE"
        leftDescriptors={["Student", "Designer", "Trainer"]}
        missionText="Where I study, what I have worked on, and who I have taught."
        portraitImage="/assets/hamzah-casual-crop.webp"
        revealImage="/assets/hamzah-formal-crop.webp"
        portraitAlt="Portrait of Hamzah Ikhsan"
      />

      <section className="border-t border-[var(--text-main)]/20 px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-[1720px]">
          <Reveal y={40}>
            <p className="max-w-[30ch] text-3xl font-medium leading-[1.2] sm:text-5xl lg:text-6xl">
              Hello, I&rsquo;m Hamzah. Friends call me Aniki. I like turning ideas into digital things that
              make sense to the people using them.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="px-5 sm:px-12">
        <div className="mx-auto max-w-[1720px]">
          {STORY.map((part) => (
            <section
              key={part.title}
              className="grid grid-cols-1 gap-6 border-t border-[var(--text-main)]/20 py-16 sm:py-24 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className={`${HEADING} lg:col-span-5`}>{part.title}</h2>
              <Reveal y={32} className="lg:col-span-7">
                <div className="max-w-[46ch] space-y-5 text-xl leading-relaxed sm:text-2xl">
                  {part.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      <PhotoFrame
        src="/assets/hamzah-splash-presenting.webp"
        alt="Hamzah explaining an interface diagram on a whiteboard to a small group"
        width={1536}
        height={1024}
        className="aspect-[3/2] w-full lg:aspect-[16/9]"
      />

      <section aria-labelledby="experience" className="px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-[1720px]">
          <h2 id="experience" className={`${HEADING} mb-10 sm:mb-16`}>
            Where I have <span className="text-[#F10000]">worked</span>
          </h2>
          <ExperienceList items={EXPERIENCE} />
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-12 sm:pb-36">
        <div className="mx-auto grid max-w-[1720px] grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={`${HEADING} mb-10`}>Tools</h2>
            <dl className="space-y-8">
              {TOOLS.map((tool) => (
                <div key={tool.job}>
                  <dt className="text-[var(--text-muted)]">{tool.job}</dt>
                  <dd className="mt-1 text-2xl font-medium sm:text-4xl">{tool.names}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={`${HEADING} mb-10`}>Certificates</h2>
            <ul className="border-t border-[var(--text-main)]/20">
              {CERTIFICATES.map((certificate) => (
                <li key={certificate.name} className="border-b border-[var(--text-main)]/20 py-6">
                  <p className="text-xl font-medium sm:text-2xl">{certificate.name}</p>
                  <p className="mt-1 break-words text-[var(--text-muted)]">{certificate.issuer}</p>
                </li>
              ))}
            </ul>
            <TransitionLink
              href="/work/"
              className="btn-fill mt-10 inline-flex min-h-11 items-center border border-[var(--text-main)] px-6 text-sm font-medium"
            >
              See the projects
            </TransitionLink>
          </div>
        </div>
      </section>

      <NextChapter href="/loves/" chapterTitle="My loves" summary="Films, music and motorcycles." />

      <Footer />
    </main>
  );
}
