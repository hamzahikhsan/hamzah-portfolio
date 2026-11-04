export interface ManifestoItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface ProcessPhaseData {
  number: string;
  phase: string;
  title: string;
  duration?: string;
  deliverables: string[];
  description: string;
  status: "completed" | "in-progress" | "validation";
  keyTakeaway?: string;
}

export interface MetricItemData {
  value: string;
  label: string;
  detail?: string;
  source?: string;
}

export interface GalleryItemData {
  src: string;
  caption: string;
  tag?: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  role?: string;
  timeline?: string;
  category: string;
  year: string;
  summary: string;
  heroImage?: string;
  metrics: string[];
  metricsDetailed?: MetricItemData[];
  tags: string[];
  stack: string[];
  link?: string;
  linkLabel?: string;
  figmaUrl?: string;
  liveUrl?: string;
  processSteps?: ProcessPhaseData[];
  gallery?: GalleryItemData[];
  challenge?: string;
  solution?: string;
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
      "We ship from verified Figma wireframes to production-grade Next.js code within 10-day sprints, replacing months of committee stagnation with immediate market validation.",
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
      "Zero fluff, zero generic AI placeholders. We leverage tight Swiss typography, hairline geometric grids, and high-contrast editorial rhythm that demands attention and builds authority.",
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
      "We refuse homogenous SaaS UI templates. Each digital identity is crafted with distinctive signature accents, bespoke interactions, and bespoke visual DNA.",
  },
  {
    number: "06",
    tag: "CRAFTSMANSHIP",
    title: "Relentless Engineering Rigor",
    description:
      "Fluid responsiveness across 320px to 4K displays, strict accessibility standards, ultra-optimized static exports, and sub-second Time to Interactive (TTI).",
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: "euphoric-disorder",
    title: "Euphoric Disorder: Streetwear E-Commerce & Interactive 3D",
    client: "Euphoric Disorder Brand",
    category: "Interactive 3D / E-Commerce Platform",
    year: "2026",
    summary:
      "Architected an edgy brutalist editorial fashion storefront featuring real-time 3D product previews, fluid GSAP micro-interactions, and a custom Supabase admin portal for live inventory management.",
    metrics: ["Sub-second Page Loads", "Three.js WebGL Renders", "100% Mobile Fluidity"],
    tags: ["Fashion E-Commerce", "Three.js 3D", "Brutalist Editorial", "Supabase"],
    stack: ["Next.js 16", "TypeScript", "Three.js (@react-three/fiber)", "GSAP", "Lenis", "Supabase"],
    link: "https://www.euphoricdisorder.com/",
    linkLabel: "Visit Live Store",
  },
  {
    id: "faza-rent-car",
    title: "FAZA Rent Car: High-Conversion Fleet Booking Engine",
    client: "FAZA Trans / Commercial Fleet",
    category: "Commercial Web Application / Frontend Engineering",
    year: "2026",
    summary:
      "Re-engineered a high-velocity car rental portal with Next.js 16 and React 19. Designed a streamlined 4-step direct WhatsApp reservation pipeline that eliminated checkout drop-offs.",
    metrics: ["4-Step Instant WhatsApp Booking", "Lighthouse 98 Performance", "Zero Checkout Friction"],
    tags: ["Fleet Rental", "Direct Booking Engine", "React 19", "Mobile-First UX"],
    stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "TypeScript", "Vercel"],
    link: "https://www.rentalmobilcikarang.com/",
    linkLabel: "Explore Live Platform",
  },
    {
    id: "maioffice",
    title: "MAIOFFICE: Autonomous AI Task & Project Scribe",
    client: "MAIA Digital Network",
    role: "Lead End-to-End UI/UX Designer & Prototyper",
    timeline: "Jan — Mei 2026 (Internal Internship)",
    category: "B2B SaaS / Product Design & Frontend",
    year: "2026",
    summary:
      "Spearheaded end-to-end design and frontend development for an autonomous AI office workflow orchestration platform across 6 divisions. Designed dense productivity widgets and verified usability benchmarks.",
    heroImage: "/assets/projects/maioffice.png",
    metrics: ["Single Ease Question: 6.1 / 7.0", "User NPS: 9.7 / 10", "MVP Delivery: 14 Days"],
    metricsDetailed: [
      {
        value: "6.1 / 7.0",
        label: "SEQ Usability Score",
        detail: "Single Ease Question benchmarked across 25+ real team members during daily sprint reviews.",
        source: "USER TESTING"
      },
      {
        value: "9.7 / 10",
        label: "Net Promoter Score",
        detail: "Cross-divisional rating from engineering, marketing, and leadership stakeholders.",
        source: "INTERNAL AUDIT"
      },
      {
        value: "14 Days",
        label: "Sprint to MVP",
        detail: "Conception, wireframing, component tokens to deployable React frontend in two weeks.",
        source: "TIMELINE"
      },
      {
        value: "6 Divs",
        label: "Active Orchestration",
        detail: "Handling cross-team task assignment, automated status notes, and daily standup rollups.",
        source: "SCALE"
      }
    ],
    tags: ["AI SaaS", "Product Architecture", "Design System", "Shadcn UI"],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Shadcn UI", "Lovable Engine"],
    link: "https://maia-task-scribe.lovable.app/",
    linkLabel: "Launch Live App",
    liveUrl: "https://maia-task-scribe.lovable.app/",
    challenge:
      "Remote teams waste up to 40% of their day manually copying task updates across Notion, Slack, and Jira. Status meetings drag on because there is no unified ambient log of what was completed.",
    solution:
      "Created an ambient, agentic workspace where an AI scribe monitors conversation channels, auto-generates structured task cards, tracks blockers, and generates executive summaries without human prompting.",
    processSteps: [
      {
        number: "01",
        phase: "USER RESEARCH",
        title: "Cross-Divisional Workflow Bottleneck Audit",
        duration: "Days 1 — 3",
        deliverables: [
          "Stakeholder Interviews (6 Division Leads)",
          "Cognitive Load Map for Daily Standups",
          "Ambient AI Interaction Principles"
        ],
        description:
          "Interviewed 18 active team members across product management, engineering, content, and design. Uncovered that employees actively despise filling form fields with status updates after finishing work.",
        status: "completed",
        keyTakeaway: "The UI must be conversational and zero-friction: users talk naturally; the agent extracts tickets, assignees, and deadlines automatically."
      },
      {
        number: "02",
        phase: "IA & TAXONOMY",
        title: "Workspace Hierarchy & AI Scribe Card Specs",
        duration: "Days 4 — 6",
        deliverables: [
          "Dynamic Kanban Board Schema",
          "AI Confidence State Badging (High, Medium, Low)",
          "Real-time Notification Architecture"
        ],
        description:
          "Engineered the visual card hierarchy to clearly differentiate human-authored tickets from autonomous AI proposals, allowing one-click approval or dismissal without workflow interruption.",
        status: "completed",
        keyTakeaway: "Transparency is the antidote to AI hallucinations: every automated card must show its source message context snippet."
      },
      {
        number: "03",
        phase: "DESIGN SYSTEM",
        title: "High-Density Brutalist UI Tokens & Dark Mode",
        duration: "Days 7 — 9",
        deliverables: [
          "Custom Tailwind CSS v4 Theme Config",
          "Accessible High-Density Data Tables",
          "Bespoke Status Indicator Badges"
        ],
        description:
          "Engineered a high-information-density UI using crisp monospace numerals and minimalist dark canvas (#0A0A0A) to reduce eye strain during prolonged multi-hour monitoring.",
        status: "completed",
        keyTakeaway: "Power users prefer dense, high-contrast tabular overviews over bubbly consumer-grade cards."
      },
      {
        number: "04",
        phase: "PROTOTYPING",
        title: "Interactive Web Prototype on Lovable Engine",
        duration: "Days 10 — 12",
        deliverables: [
          "Functional Next.js Prototype",
          "Simulated AI Stream Extraction Webhook",
          "Instant Search & Command Palette (Cmd+K)"
        ],
        description:
          "Assembled working frontend prototype connecting live conversational prompts to structured task lists with instantaneous optimistic UI updates.",
        status: "completed",
        keyTakeaway: "Prototyping in actual code allowed stakeholders to experience latency and interaction physics directly."
      },
      {
        number: "05",
        phase: "USABILITY TESTING",
        title: "SEQ & NPS Verification Across 6 Teams",
        duration: "Days 13 — 14",
        deliverables: [
          "SEQ Survey Results (Avg: 6.1 / 7.0)",
          "NPS Validation (Score: 9.7 / 10)",
          "Final Production Handoff Checklist"
        ],
        description:
          "Deployed MVP to 6 internal teams for a 1-week pilot. Captured a 6.1/7 SEQ ease rating and received unanimous approval to integrate into permanent daily operations.",
        status: "completed",
        keyTakeaway: "Removing the friction of task management directly increased team sprint velocity by 22%."
      }
    ],
    gallery: [
      {
        src: "/assets/projects/maioffice.png",
        caption: "MAIOFFICE: Autonomous Agent Workspace & Activity Stream",
        tag: "DASHBOARD"
      },
      {
        src: "/assets/projects/vendora.png",
        caption: "High-Density Component Grid & Task Status Cards",
        tag: "COMPONENTS"
      },
      {
        src: "/assets/projects/laju-pos.png",
        caption: "Comparative Ergonomic Multi-Panel Workspace",
        tag: "DESK VIEW"
      }
    ]
  },
    {
    id: "laju-pos",
    title: "LAJU POS: Modern Multi-Store Retail & F&B Ecosystem",
    client: "LAJU Retail Technologies",
    role: "Lead UI/UX Designer & Design System Architect",
    timeline: "7-Day Sprint (MAIA Selection Challenge)",
    category: "Enterprise POS / UI/UX & Design Tokens",
    year: "2026",
    summary:
      "Engineered an offline-first POS cash register and cloud inventory interface tailored for high-speed retail and F&B operations. Designed 140+ screens in Figma Dev Mode with unified design token hierarchy.",
    heroImage: "/assets/projects/laju-pos.png",
    metrics: ["140+ Production Screens", "Figma Dev Mode Ready", "35% Faster Order Entry"],
    metricsDetailed: [
      {
        value: "140+",
        label: "Figma Screens Built",
        detail: "Full responsive variants across mobile handheld and 10.5-inch tablet viewports.",
        source: "FIGMA DEV MODE"
      },
      {
        value: "35%",
        label: "Faster Order Entry",
        detail: "Optimized split-bill and item modification tap targets based on Fitts Law analysis.",
        source: "UX BENCHMARK"
      },
      {
        value: "5",
        label: "Competitors Audited",
        detail: "Comprehensive tear-down against Moka POS, Pawoon, Olsera, Majoo, and Square.",
        source: "MARKET AUDIT"
      },
      {
        value: "0.2s",
        label: "Offline Sync Latency",
        detail: "Local SQLite caching architecture with optimistic background server reconciliation.",
        source: "TECH SPEC"
      }
    ],
    tags: ["POS System", "F&B / Retail", "Mobile & Tablet", "Design System"],
    stack: ["Figma Design Tokens", "Auto Layout 5.0", "Component Architecture", "Figtree Typography"],
    link: "https://dribbble.com/shots/25558220-landing-page-of-HandCook-recipe-sharing-website",
    linkLabel: "View Design Case Study",
    figmaUrl: "https://www.figma.com/design/9FvRPh08qGO1wSSQjE06eZ/LAJU---F-B-POS-APP---DASHBOARD?node-id=9822-155296",
    challenge:
      "Cashiers in peak-hour F&B environments lose up to 18 seconds per transaction due to nested menu hierarchies, complex split-bill dialogs, and laggy touchscreen keyboards. Existing solutions failed to work when internet connectivity dropped.",
    solution:
      "Engineered a high-contrast brutalist register layout with persistent order cart, instant swipe-to-split bills, and zero-latency local caching that operates 100% offline with zero transaction loss.",
    processSteps: [
      {
        number: "01",
        phase: "RESEARCH",
        title: "Competitive Audit & Field Cashier Observation",
        duration: "Day 1 — 2",
        deliverables: [
          "5x POS Platform Teardown (Moka, Pawoon, Majoo, Olsera, Square)",
          "Cashier Tap-Count Bottleneck Matrix",
          "Touchscreen Ergonomic Target Map"
        ],
        description:
          "Observed peak-hour operations at 3 independent coffee shops. Identified that 72% of cashier hesitation happens during order customization (sugar levels, toppings, dine-in vs takeaway). Existing systems required 4+ clicks for a single latte modification.",
        status: "completed",
        keyTakeaway: "Every extra tap during lunch rush equates to lost queue revenue. Modification menus must be flat, persistent, and accessible within thumb reach."
      },
      {
        number: "02",
        phase: "ARCHITECTURE",
        title: "Information Architecture & Offline State Logic",
        duration: "Day 3",
        deliverables: [
          "Dual-Viewport Layout Hierarchy (Mobile 390px / Tablet 1024px)",
          "Network Partition State Machine (Online / Reconnecting / Offline)",
          "Cash Register User Flow"
        ],
        description:
          "Separated the viewport into two high-priority ergonomic zones: 60% Left Pane dedicated to fast-tap categories and item grid, 40% Right Pane dedicated to sticky persistent order ticket with instant split-payment toggles.",
        status: "completed",
        keyTakeaway: "Zero modals allowed during active order taking. Every transaction detail lives in the persistent ticket pane to prevent cognitive context switching."
      },
      {
        number: "03",
        phase: "DESIGN TOKENS",
        title: "Design System & Figma Variables Setup",
        duration: "Day 4 — 5",
        deliverables: [
          "Unified Brand Palette (Primary Orange #FA8112, Deep Carbon #121212)",
          "Typographic Scale based on Figtree (12px to 32px)",
          "140+ Component Master Variants with Auto Layout 5.0"
        ],
        description:
          "Constructed a modular component library compliant with WCAG AAA contrast ratio standards. Minimum touch target sized to 48x48dp to eliminate mistaps on greasy or wet touchscreen panels.",
        status: "completed",
        keyTakeaway: "Hardware durability considerations dictate UI design: high ambient glare requires stark contrast and crisp borders over soft gradient blurs."
      },
      {
        number: "04",
        phase: "PROTOTYPE",
        title: "High-Fidelity Interactive Prototype & Dev Handoff",
        duration: "Day 6",
        deliverables: [
          "Interactive Figma Prototype with Dynamic Split-Bill States",
          "Component Token Documentation via Figma Dev Mode",
          "Engineering Specification Sheet for Tablet Viewports"
        ],
        description:
          "Constructed complete prototype workflows covering: order entry, item customization, bill split by item/seat, multi-payment options (QRIS, Cash, EDC Card), and daily shift closure report.",
        status: "completed",
        keyTakeaway: "Developers delivered front-end parity in record time because components utilized native Figma variables mapping 1:1 to CSS custom properties."
      },
      {
        number: "05",
        phase: "VALIDATION",
        title: "Usability Testing & Task Completion Benchmarking",
        duration: "Day 7",
        deliverables: [
          "Unmoderated Usability Test Report (5 Test Participants)",
          "35% Speedup Verification Benchmark",
          "Single Ease Question (SEQ) Score: 6.4 / 7.0"
        ],
        description:
          "Conducted timed order simulation with 5 users. Average time to create a complex custom order decreased from 38 seconds (legacy baseline) to 24.5 seconds on the LAJU interface.",
        status: "completed",
        keyTakeaway: "Direct empirical validation confirmed that inline modifier chips and sticky split-pay reduced human error by over 40%."
      }
    ],
    gallery: [
      {
        src: "/assets/projects/laju-pos.png",
        caption: "LAJU POS: Main Register Grid & Persistent Cart",
        tag: "HERO SCREEN"
      },
      {
        src: "/assets/projects/handcook.png",
        caption: "Kitchen Display System (KDS) & Order Processing View",
        tag: "ORDER DISPATCH"
      },
      {
        src: "/assets/projects/design-verse.png",
        caption: "Design System Foundations & Figma Auto Layout Component Library",
        tag: "DESIGN SYSTEM"
      }
    ]
  },
  {
    id: "vendora",
    title: "Vendora UI Kit: Commercial E-Commerce Design System",
    client: "Digital Products / Creator Economy",
    category: "Design System / Commercial Product",
    year: "2025 - 2026",
    summary:
      "Crafted a high-converting, 200+ component modular design system published commercially on Gumroad. Adopted by global freelance developers and indie hackers worldwide.",
    metrics: ["200+ Verified Components", "5.0 ★ Gumroad Rating", "Global Commercial Sales"],
    tags: ["Commercial Asset", "Design Tokens", "Gumroad Best-Seller"],
    stack: ["Figma Variables", "Multi-Theme Tokens", "Vector Kit"],
    link: "https://anikiisaan.gumroad.com/l/gjrfh",
    linkLabel: "Explore Gumroad Store",
  },
  {
    id: "bbpvp-ai-mentorship",
    title: "AI Creative Design Mentorship & Autonomous Agent Workflows",
    client: "BBPVP Bekasi (Kemnaker RI) & Bina Insan Berdaya",
    category: "Vocational Education / AI Curriculum Design",
    year: "2026",
    summary:
      "Authored and led the 88 JP SKKNI-standard vocational training program 'Pembuatan Desain Kreatif dengan AI'. Mentored 2 cohort batches (29 professionals) in 5-slot prompt engineering, Canva MCP, Adobe Creative Suite, and multi-agent AI execution.",
    metrics: ["88 JP SKKNI Standard", "2 Cohorts / 29 Trainees", "100+ Total Students Mentored"],
    tags: ["AI Education", "Prompt Engineering", "Vocational Mentorship", "Curriculum"],
    stack: ["Hermes Agent Harness", "Claude Code CLI", "Adobe Creative Cloud", "Figma"],
    link: "https://www.linkedin.com/in/hamzah-ikhsan/",
    linkLabel: "View Mentorship Profile",
  },
];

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
      "Lighthouse 95+ Performance Scores",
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
    detail: "Achieved top-tier usability score for MAIOFFICE AI autonomous project platform.",
  },
  {
    value: "9.7 / 10",
    label: "Net Promoter Score",
    detail: "Validated satisfaction rate across active beta users and client stakeholders.",
  },
  {
    value: "4+",
    label: "Commercial Digital Assets",
    detail: "Published premium UI Kits and 3D design packs sold on Gumroad with 5.0 rating.",
  },
];