export interface ManifestoItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface FrameworkStep {
  step: string;
  title: string;
  timeline: string;
  deliverables: string[];
  focus: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export const MANIFESTO_DATA: ManifestoItem[] = [
  {
    number: "01",
    tag: "VELOCITY",
    title: "Speed as an Architectural Feature",
    description:
      "I ship from tested Figma wireframes to production-grade Next.js code within 10-day sprints, replacing months of committee stagnation with immediate market validation.",
  },
  {
    number: "02",
    tag: "FIDELITY",
    title: "Zero Design-to-Code Parity Gap",
    description:
      "Design systems without code execution are decorative liabilities. Every component is engineered simultaneously in tokens and TypeScript, guaranteeing pixel-perfect release fidelity.",
  },
  {
    number: "03",
    tag: "AESTHETICS",
    title: "Brutalist Editorial Hierarchy",
    description:
      "Zero fluff, zero generic AI placeholders. I use tight Swiss typography, hairline geometric grids, and high-contrast editorial rhythm that demands attention and builds authority.",
  },
  {
    number: "04",
    tag: "OUTCOMES",
    title: "Metric-Driven UX Architecture",
    description:
      "Aesthetics must accelerate user conversion. Every button position, form flow, and layout state is validated against Single Ease Question (SEQ) benchmarks and task completion rates.",
  },
  {
    number: "05",
    tag: "ORIGINALITY",
    title: "Anti-Cookie-Cutter Philosophy",
    description:
      "I refuse homogenous SaaS UI templates. Each digital identity is crafted with distinctive signature accents, custom interactions, and a clear visual identity.",
  },
  {
    number: "06",
    tag: "CRAFTSMANSHIP",
    title: "Relentless Engineering Rigor",
    description:
      "Fluid responsiveness across 320px to 4K displays, strict accessibility standards, and lean static exports.",
  },
];

export { CASE_STUDIES_DATA, OTHER_PROJECTS } from "./projects";
export type { CaseStudyItem, Section, Img } from "./projects";

export const FRAMEWORK_DATA: FrameworkStep[] = [
  {
    step: "01",
    title: "Discovery & Visual Positioning",
    timeline: "Days 1 — 2",
    focus: "Audit, User Journey Mapping, Moodboard & Typographic Direction",
    deliverables: [
      "Competitive UX Tear-down",
      "Information Architecture (IA)",
      "Brutalist Moodboard & Token Spec",
    ],
  },
  {
    step: "02",
    title: "Interactive High-Fidelity Prototype",
    timeline: "Days 3 — 5",
    focus: "Figma Dev Mode Architecture, Interactive States & Design Tokens",
    deliverables: [
      "Figma Prototype with Dynamic States",
      "Responsive Layouts (Mobile, Tablet, Desktop)",
      "Handoff-Ready Token Documentation",
    ],
  },
  {
    step: "03",
    title: "Design-to-Code MVP Sprint",
    timeline: "Days 6 — 10",
    focus: "Next.js 16 App Router, TypeScript, Tailwind CSS v4 & Motion",
    deliverables: [
      "Clean Modular Component Hierarchy",
      "Performance Check Before Release",
      "Dynamic Forms & Micro-interactions",
    ],
  },
  {
    step: "04",
    title: "Deployment & Production Hardening",
    timeline: "Days 11 — 12",
    focus: "Static Site Generation (SSG), Nginx Host Tuning & Zero-Cost Infra",
    deliverables: [
      "Next.js Static Export (`out/`)",
      "Hardened Nginx Configuration & SSL",
      "Automated Rsync CI/CD Deployment Script",
    ],
  },
];

export const METRICS_DATA: MetricItem[] = [
  {
    value: "100+",
    label: "Trainees Mentored",
    detail: "Conducted intensive UI/UX & AI workshops at vocational institutions, SMK IDN, and BBPVP Kemnaker.",
  },
  {
    value: "6.1 / 7",
    label: "SEQ Usability Score",
    detail: "MAIOFFICE average across 10 tasks, tested with 3 first-time users.",
  },
  {
    value: "9.7 / 10",
    label: "NPS",
    detail: "MAIOFFICE, from the same internal usability round.",
  },
  {
    value: "88 JP",
    label: "Training Program",
    detail: "AI creative design program at BBPVP Bekasi, 29 trainees in 2 cohorts.",
  },
];