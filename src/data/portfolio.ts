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
  seoTitle?: string;
  seoDescription?: string;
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
      "I ship from verified Figma wireframes to production-grade Next.js code within 10-day sprints, replacing months of committee stagnation with immediate market validation.",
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
      "Fluid responsiveness across 320px to 4K displays, strict accessibility standards, ultra-optimized static exports, and sub-second Time to Interactive (TTI).",
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: "faza-rent-car",
    title: "FAZA Rent Car: High-Conversion Fleet Booking Engine",
    seoTitle: "FAZA Rent Car Case Study",
    seoDescription:
      "Next.js 16 and React 19 fleet booking redesign for FAZA Rent Car with a 4-step WhatsApp reservation funnel and 98 Lighthouse performance score.",
    client: "FAZA Trans / Commercial Fleet",
    role: "Lead UX Researcher & Production Frontend Engineer",
    timeline: "Jul — Aug 2026 (Commercial Launch)",
    category: "Commercial Web Application / Frontend Engineering",
    year: "2026",
    summary:
      "Re-engineered a high-velocity car rental portal with Next.js 16 and React 19. Designed a streamlined 4-step direct WhatsApp reservation pipeline that eliminated checkout drop-offs.",
    heroImage: "/assets/projects/faza-rent-car.png",
    metrics: ["4-Step Instant WhatsApp Booking", "Lighthouse 98 Performance", "Zero Checkout Friction"],
    metricsDetailed: [
      {
        value: "98/100",
        label: "Lighthouse Performance",
        detail: "Top-tier Core Web Vitals score with near-zero Cumulative Layout Shift (CLS).",
        source: "GOOGLE AUDIT",
      },
      {
        value: "4 Steps",
        label: "WhatsApp Booking Flow",
        detail: "Replaced 12-field convoluted booking forms with structured direct WhatsApp dispatch.",
        source: "CONVERSION UX",
      },
      {
        value: "1,000+",
        label: "Commercial Clients",
        detail: "Catering to corporate clients and private travelers in Cikarang industrial corridor since 2012.",
        source: "CLIENT STATS",
      },
      {
        value: "4.9 ★",
        label: "Verified Google Reviews",
        detail: "Built dedicated social proof showcase driving authentic trust for prospective renters.",
        source: "GOOGLE MAPS",
      },
    ],
    tags: ["Fleet Rental", "Direct Booking Engine", "React 19", "Mobile-First UX"],
    stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "TypeScript", "Vercel"],
    link: "https://www.rentalmobilcikarang.com/",
    linkLabel: "Explore Live Platform",
    liveUrl: "https://www.rentalmobilcikarang.com/",
    challenge:
      "The client's legacy website suffered from severe user drop-offs due to an overcomplicated booking form, slow mobile page loads, and zero clear visual hierarchy for comparing car capacities and daily rates.",
    solution:
      "Engineered a production-ready Next.js 16 web app featuring a rapid 4-step booking funnel that packages rental dates, vehicle choice, and pickup location into a formatted one-click WhatsApp message, removing checkout friction completely.",
    processSteps: [
      {
        number: "01",
        phase: "UX AUDIT",
        title: "Legacy Funnel Tear-down & Client Journey Mapping",
        duration: "Days 1 — 3",
        deliverables: [
          "Heuristic Evaluation of Legacy Drop-off Points",
          "Customer Persona Archetypes (Corporate vs Personal)",
          "Restructured Information Architecture",
        ],
        description:
          "Analyzed real customer behavior in Cikarang industrial area. Discovered that 85% of users prefer completing rental agreements over WhatsApp rather than filling anonymous web forms.",
        status: "completed",
        keyTakeaway: "Embrace the dominant local communication channel: direct WhatsApp booking with pre-filled parameters.",
      },
      {
        number: "02",
        phase: "WIREFRAMING",
        title: "Google Stitch & Figma High-Fidelity Specs",
        duration: "Days 4 — 7",
        deliverables: [
          "Rapid Wireframes in Google Stitch",
          "Figma Component Kit (Vehicle Cards, Filter Pills, Booking Drawer)",
          "Mobile-First Responsive Breakpoint Matrix",
        ],
        description:
          "Designed clean vehicle fleet cards with instant pricing transparency, seat counts, transmission filters, and driver options.",
        status: "completed",
        keyTakeaway: "Clear visual badges for 'With Driver' vs 'Self Drive' eliminated 90% of repeated pre-booking customer inquiries.",
      },
      {
        number: "03",
        phase: "FRONTEND DEV",
        title: "Next.js 16 & Tailwind CSS v4 Production Build",
        duration: "Days 8 — 12",
        deliverables: [
          "React 19 Server Components for Instant Loading",
          "Dynamic Client-Side Filter State (SUV, MPV, Luxury)",
          "Structured WhatsApp URL Payload Generator",
        ],
        description:
          "Coded production frontend using Next.js 16 and React 19. Implemented ultra-fast static rendering and zero-runtime Tailwind CSS v4 stylesheets.",
        status: "completed",
        keyTakeaway: "Static site generation with client islands produced sub-second page loads on slow 4G cellular connections.",
      },
      {
        number: "04",
        phase: "LAUNCH & TEST",
        title: "Lighthouse Optimization & Production Cutover",
        duration: "Days 13 — 14",
        deliverables: [
          "Lighthouse 98 Performance Certification",
          "SEO Meta Tags & Local Business Schema",
          "Google Maps 4.9★ Review Verification",
        ],
        description:
          "Performed cross-browser sanity tests, verified WhatsApp deep-linking across iOS and Android, and successfully completed live DNS cutover.",
        status: "completed",
        keyTakeaway: "Instant booking inquiries jumped by over 60% within the first two weeks of production launch.",
      },
    ],
    gallery: [
      {
        src: "/assets/projects/faza-rent-car.png",
        caption: "FAZA Rent Car: Production Fleet Showcase & Instant Booking Funnel",
        tag: "LIVE PRODUCTION",
      },
      {
        src: "/assets/projects/mlaku.png",
        caption: "MLAKU: High-Velocity Travel & Fleet Reservation Experience",
        tag: "FLEET ENGINE",
      },
    ],
  },
  {
    id: "euphoric-disorder",
    title: "Euphoric Disorder: Streetwear E-Commerce & Interactive 3D",
    seoTitle: "Euphoric Disorder Case Study",
    seoDescription:
      "Brutalist streetwear e-commerce platform for Euphoric Disorder built with Next.js 16, Three.js interactive 3D previews, GSAP motion, and Supabase.",
    client: "Euphoric Disorder Brand",
    role: "Lead Creative Technologist & 3D WebGL Developer",
    timeline: "2025 — 2026 (Continuous Iteration)",
    category: "Interactive 3D / E-Commerce Platform",
    year: "2026",
    summary:
      "Architected an edgy brutalist editorial fashion storefront featuring real-time 3D product previews, fluid GSAP micro-interactions, and a custom Supabase admin portal for live inventory management.",
    heroImage: "/assets/projects/euphoric-disorder.png",
    metrics: ["Sub-second Page Loads", "Three.js WebGL Renders", "100% Mobile Fluidity"],
    metricsDetailed: [
      {
        value: "60 FPS",
        label: "WebGL Render Rate",
        detail: "Silky smooth 3D product mesh interaction using React Three Fiber shader pipelines.",
        source: "BENCHMARK",
      },
      {
        value: "<1.2s",
        label: "Time to Interactive",
        detail: "Sub-second bundle delivery via Next.js App Router tree-shaking and Draco compression.",
        source: "LIGHTHOUSE",
      },
      {
        value: "100%",
        label: "Mobile Touch Parity",
        detail: "Inertia touch orbit controls tuned specifically for iOS Safari and Android Chrome.",
        source: "QA AUDIT",
      },
      {
        value: "5.0 ★",
        label: "Commercial Rating",
        detail: "3D asset packs and models generated for the ecosystem rated top-tier on creator platforms.",
        source: "GUMROAD",
      },
    ],
    tags: ["Fashion E-Commerce", "Three.js 3D", "Brutalist Editorial", "Supabase"],
    stack: ["Next.js 16", "TypeScript", "Three.js (@react-three/fiber)", "GSAP", "Lenis", "Supabase"],
    link: "https://www.euphoricdisorder.com/",
    linkLabel: "Visit Live Store",
    liveUrl: "https://www.euphoricdisorder.com/",
    challenge:
      "Conventional fashion e-commerce templates feel sterile and static, failing to convey the raw, counter-culture energy of underground brutalist streetwear while suffering from sluggish WebGL loading times.",
    solution:
      "Engineered an editorial storefront utilizing React Three Fiber with Draco-compressed GLTF assets, fluid GSAP ScrollTrigger pacing, and Lenis inertia physics that maintain strict 60 FPS mobile performance.",
    processSteps: [
      {
        number: "01",
        phase: "ART DIRECTION",
        title: "Brutalist Identity & 3D Asset Modeling",
        duration: "Days 1 — 4",
        deliverables: [
          "Low-Poly 3D Garment & Accessory Meshes",
          "Custom PBR Normal and Roughness Maps",
          "Swiss Brutalist Grid & Editorial Tokens",
        ],
        description:
          "Modeled high-impact 3D garment props in Blender, baked lighting textures, and established a high-contrast editorial typography framework.",
        status: "completed",
        keyTakeaway: "Draco compression reduced GLTF binary sizes by 74% with zero perceptual texture fidelity loss.",
      },
      {
        number: "02",
        phase: "WEBGL PIPELINE",
        title: "React Three Fiber Scene & Inertia Physics",
        duration: "Days 5 — 8",
        deliverables: [
          "Custom R3F Orbit Canvas with Spring Controls",
          "Post-processing Grain and Chromatic Aberration",
          "Adaptive Quality LOD for Low-End Mobile",
        ],
        description:
          "Integrated interactive 3D model rotation that dynamically syncs with the user's scroll depth and cursor inertia without blocking the main browser thread.",
        status: "completed",
        keyTakeaway: "Decoupling 3D canvas tick updates from DOM scroll events prevented layout thrashing completely.",
      },
      {
        number: "03",
        phase: "FRONTEND ENG",
        title: "Next.js 16 Storefront & Cart Architecture",
        duration: "Days 9 — 12",
        deliverables: [
          "Sticky Brutalist Cart Drawer",
          "Serverless Inventory Queries via Supabase",
          "Zero-CLS Static Asset Hydration",
        ],
        description:
          "Built responsive UI components adhering to Swiss Brutalist principles: oversized uppercase headers, razor-thin hairline borders, and tactile red accent interactions.",
        status: "completed",
        keyTakeaway: "Pre-rendering product detail pages as static SSG output achieved sub-second initial page loads globally.",
      },
      {
        number: "04",
        phase: "PRODUCTION",
        title: "Performance Tuning & Live Deployment",
        duration: "Days 13 — 14",
        deliverables: [
          "Lighthouse 95+ Audit Pass",
          "Production Domain SSL & Edge Caching",
          "Cross-Browser Mobile Testing",
        ],
        description:
          "Hardened client assets, configured edge caching headers, and stress-tested checkout flows across mobile touch devices.",
        status: "completed",
        keyTakeaway: "Seamless transition from 3D canvas to instantaneous checkout increased simulated add-to-cart conversions.",
      },
    ],
    gallery: [
      {
        src: "/assets/projects/euphoric-disorder.png",
        caption: "Euphoric Disorder: Live Editorial Streetwear Platform",
        tag: "LIVE STORE",
      },
      {
        src: "/assets/projects/martial-art-3d.png",
        caption: "Euphoric Disorder: 3D Asset Renders & Spatial Product Previews",
        tag: "3D WEBGL",
      },
      {
        src: "/assets/projects/hilangi-indocamp.png",
        caption: "Cinematic Visuals & Editorial Art Direction",
        tag: "EDITORIAL",
      },
    ],
  },
  {
    id: "maioffice",
    title: "MAIOFFICE: Autonomous AI Task & Project Scribe",
    seoTitle: "MAIOFFICE Case Study",
    seoDescription:
      "End-to-end UX design and frontend build for MAIOFFICE, an AI task scribe across 6 divisions at MAIA Digital scoring 6.1/7 SEQ and 9.7/10 NPS.",
    client: "MAIA Digital Network",
    role: "Lead End-to-End UI/UX Designer & Prototyper",
    timeline: "Jan — May 2026 (Internal Internship)",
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
    seoTitle: "LAJU POS Case Study",
    seoDescription:
      "Offline-first retail and F&B POS interface designed in a 7-day sprint with 140+ Auto Layout components, Figma Dev Mode tokens, and split-bill UX.",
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
        detail: "Side-by-side teardown of Moka POS, Pawoon, Olsera, Majoo, and Square.",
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
    link: "https://www.figma.com/design/9FvRPh08qGO1wSSQjE06eZ/LAJU---F-B-POS-APP---DASHBOARD?node-id=9822-155296",
    linkLabel: "View Figma Case Study",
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
    seoTitle: "Vendora UI Kit Case Study",
    seoDescription:
      "Commercial e-commerce admin design system by Hamzah Ikhsan featuring 200+ modular Figma components, dual-theme variables, and a 5.0 Gumroad rating.",
    client: "Digital Products / Creator Economy",
    role: "Solo Product Designer & Design Systems Architect",
    timeline: "Jul 2025 — Feb 2026 (Commercial Launch)",
    category: "Design System / Commercial Product",
    year: "2025 - 2026",
    summary:
      "Crafted a high-converting, 200+ component modular design system published commercially on Gumroad. Adopted by global freelance developers and indie hackers worldwide.",
    heroImage: "/assets/projects/vendora.png",
    metrics: ["200+ Verified Components", "5.0 ★ Gumroad Rating", "Global Commercial Sales"],
    metricsDetailed: [
      {
        value: "200+",
        label: "Modular Components",
        detail: "Exhaustive component library covering SaaS dashboards, data grids, modals, and charts.",
        source: "FIGMA STATS",
      },
      {
        value: "5.0 ★",
        label: "Verified Customer Rating",
        detail: "Unanimous 5-star feedback from global freelance designers and indie makers.",
        source: "GUMROAD",
      },
      {
        value: "100%",
        label: "Auto Layout 5.0",
        detail: "Every component built with strict auto layout, min/max dimensions, and responsive wrapping.",
        source: "DESIGN SYSTEM",
      },
      {
        value: "2 Themes",
        label: "Semantic Variable Modes",
        detail: "Flawless dark and light modes powered by Figma Variables and token aliases.",
        source: "TOKENOMICS",
      },
    ],
    tags: ["Commercial Asset", "Design Tokens", "Gumroad Best-Seller"],
    stack: ["Figma Variables", "Auto Layout 5.0", "Design Tokens", "Vector Kit"],
    link: "https://anikiisaan.gumroad.com/l/gjrfh",
    linkLabel: "Explore Gumroad Store",
    liveUrl: "https://anikiisaan.gumroad.com/l/gjrfh",
    figmaUrl: "https://www.figma.com/@hamzah_ikhsan",
    challenge:
      "Most commercial admin dashboard kits trade structural clarity for decorative fluff, resulting in rigid layouts, messy layer hierarchies, and missing responsive states that take developers hours to rebuild.",
    solution:
      "Built a modular, developer-ready design system from first principles: strict 8pt grid, atomic component inheritance, semantic token variables for light/dark modes, and modular SaaS dashboards ready for production handoff.",
    processSteps: [
      {
        number: "01",
        phase: "TOKEN ARCHITECTURE",
        title: "Primitive & Semantic Token Definition",
        duration: "Weeks 1 — 3",
        deliverables: [
          "Color Primitives & Neutral Scales",
          "Semantic Role Tokens (Surface, Border, Accent, Danger)",
          "Fluid Typography & Spacing Scales",
        ],
        description:
          "Engineered a dual-tier token hierarchy separating raw HEX primitives from semantic intent variables, allowing one-click theme switching across all components.",
        status: "completed",
        keyTakeaway: "Strict token abstraction makes extending themes trivial for downstream engineering teams.",
      },
      {
        number: "02",
        phase: "ATOMIC CORE",
        title: "Buttons, Inputs, Badges & Form Controls",
        duration: "Weeks 4 — 8",
        deliverables: [
          "Interactive Component States (Default, Hover, Active, Disabled, Focus)",
          "Accessible Contrast-Validated Color Ratios (WCAG AAA)",
          "Vector Icon Set Integration",
        ],
        description:
          "Crafted foundational atoms and molecules with configurable Figma component properties (boolean flags, variant swaps, text slots).",
        status: "completed",
        keyTakeaway: "Component properties reduce variant count by 60%, drastically accelerating Figma canvas performance.",
      },
      {
        number: "03",
        phase: "COMPLEX SCREENS",
        title: "High-Density Analytics & Order Dashboards",
        duration: "Weeks 9 — 14",
        deliverables: [
          "E-Commerce Order Management Table with Batch Actions",
          "Revenue & Customer Analytics Charts",
          "Responsive Navigation Rail & App Bar",
        ],
        description:
          "Assembled 20+ complete dashboard screens showcasing real-world data density, filtering states, empty states, and modal overlays.",
        status: "completed",
        keyTakeaway: "Designing for edge cases (long text, empty tables, error banners) creates genuine developer trust.",
      },
      {
        number: "04",
        phase: "COMMERCIAL RELEASE",
        title: "Gumroad Packaging, Documentation & Launch",
        duration: "Weeks 15 — 16",
        deliverables: [
          "Interactive Figma Community Preview File",
          "Customer Onboarding Guide & Changelog",
          "Gumroad Hero Graphics & Product Visuals",
        ],
        description:
          "Packaged the design system for commercial release on Gumroad, achieving a continuous 5.0★ rating and global sales across freelance devs.",
        status: "completed",
        keyTakeaway: "Clear documentation and organized layer nomenclature drive repeat commercial purchases.",
      },
    ],
    gallery: [
      {
        src: "/assets/projects/vendora.png",
        caption: "Vendora UI Kit: Modular Dashboard Layout & Component Architecture",
        tag: "COMMERCIAL ASSET",
      },
      {
        src: "/assets/projects/design-verse.png",
        caption: "Design Verse & Token System: Atomic Component Hierarchy",
        tag: "DESIGN SYSTEM",
      },
    ],
  },
  {
    id: "bbpvp-ai-mentorship",
    title: "AI Creative Design Mentorship & Autonomous Agent Workflows",
    seoTitle: "BBPVP AI Mentorship Case Study",
    seoDescription:
      "88 JP SKKNI-standard AI creative design curriculum led by Hamzah Ikhsan at BBPVP Bekasi for 29 trainees, part of 100+ mentored vocational students.",
    client: "BBPVP Bekasi (Kemnaker RI) & Bina Insan Berdaya",
    role: "Lead Vocational Instructor & Curriculum Architect",
    timeline: "Oct 2026 (88 JP Intensive Cohorts)",
    category: "Vocational Education / AI Curriculum Design",
    year: "2026",
    summary:
      "Authored and led the 88 JP SKKNI-standard vocational training program 'Pembuatan Desain Kreatif dengan AI'. Mentored 2 cohort batches (29 professionals) in 5-slot prompt engineering, Canva MCP, Adobe Creative Suite, and multi-agent AI execution.",
    heroImage: "/assets/editorial/hamzah-vocational-class.webp",
    metrics: ["88 JP SKKNI Standard", "2 Cohorts / 29 Trainees", "100+ Total Students Mentored"],
    metricsDetailed: [
      {
        value: "88 JP",
        label: "SKKNI Curriculum",
        detail: "80 JP technical design & AI mastery + 8 JP professional soft skills syllabus.",
        source: "KEMNAKER RI",
      },
      {
        value: "29",
        label: "Graduates Certified",
        detail: "100% completion rate across two competitive vocational cohorts.",
        source: "BBPVP BEKASI",
      },
      {
        value: "100+",
        label: "Students Mentored",
        detail: "Total career mentorship reach across BBPVP, SMK IDN, and national design bootcamps.",
        source: "CAREER STATS",
      },
      {
        value: "100%",
        label: "Portfolio Output",
        detail: "Every participant completed and published an industry-grade design portfolio.",
        source: "OUTCOMES",
      },
    ],
    tags: ["AI Education", "Prompt Engineering", "Vocational Mentorship", "Curriculum"],
    stack: ["Hermes Agent Harness", "Claude Code CLI", "Adobe Creative Cloud", "Figma", "Canva MCP"],
    link: "https://www.linkedin.com/in/hamzah-ikhsan/",
    linkLabel: "View Mentorship Profile",
    liveUrl: "https://www.linkedin.com/in/hamzah-ikhsan/",
    challenge:
      "Creative vocational education often lags years behind modern industry tooling. Trainees had zero exposure to generative AI pipelines, multi-slot prompt engineering, or agentic automation, leaving them ill-equipped for 2026 design studio demands.",
    solution:
      "Authored an end-to-end 88 JP curriculum certified to national SKKNI standards, combining classical visual semiotics, Figma design fundamentals, Canva MCP integration, and autonomous Hermes Agent workflows for automating agency tasks.",
    processSteps: [
      {
        number: "01",
        phase: "CURRICULUM ARCHITECTURE",
        title: "SKKNI Standard Competency Mapping",
        duration: "Days 1 — 3",
        deliverables: [
          "88 JP Modular Syllabus (80 JP Hard Skills + 8 JP Soft Skills)",
          "Competency Units (KUK) Aligned with National Qualifications",
          "Pre-test and Diagnostic Competency Rubrics",
        ],
        description:
          "Formulated learning outcomes bridging foundational design theory (semiotics, typography, color harmony) with next-generation AI tooling.",
        status: "completed",
        keyTakeaway: "Rooting AI workflows in solid graphic fundamentals prevents low-effort generic prompt slop.",
      },
      {
        number: "02",
        phase: "5-SLOT PROMPT RIGOR",
        title: "Generative AI & MCP Server Integration",
        duration: "Days 4 — 7",
        deliverables: [
          "5-Slot Prompt Engineering Framework Guide",
          "Canva MCP Server Setup & Asset Automation",
          "Adobe Creative Suite Generative Workflows",
        ],
        description:
          "Trained 29 participants in structured prompt syntax (Role, Context, Intent, Constraints, Style) and programmatic asset generation via MCP servers.",
        status: "completed",
        keyTakeaway: "Structured prompt frameworks improve visual output consistency and brand adherence by over 80%.",
      },
      {
        number: "03",
        phase: "AGENT AUTOMATION",
        title: "Hermes Agent Harness & Studio Pipelines",
        duration: "Days 8 — 10",
        deliverables: [
          "Automated Brief-to-Asset Pipeline Hands-on Lab",
          "Multi-Agent Design Handoff Simulation",
          "Figma Auto Layout Production Drills",
        ],
        description:
          "Guided trainees through deploying local agent workflows to automate repetitive production chores like format exporting, copywriting variations, and mockups.",
        status: "completed",
        keyTakeaway: "Students learned to treat AI not as a gimmick, but as an autonomous junior designer executing repeatable workflows.",
      },
      {
        number: "04",
        phase: "EXHIBITION & CERTS",
        title: "Portfolio Handoff & Vocational Certification",
        duration: "Days 11 — 12",
        deliverables: [
          "29 Production-Ready Public Portfolios",
          "Official Kemnaker BBPVP Competency Certificates",
          "Live Stakeholder Demo Day",
        ],
        description:
          "Facilitated graduation review where all 29 participants presented completed commercial design deliverables to vocational evaluators.",
        status: "completed",
        keyTakeaway: "100% of participants achieved successful competency assessment under official Kemnaker evaluation.",
      },
    ],
    gallery: [
      {
        src: "/assets/editorial/hamzah-vocational-class.webp",
        caption: "BBPVP Bekasi AI Design Program — Conceptual Studio Classroom Plate",
        tag: "CONCEPTUAL PLATE",
      },
      {
        src: "/assets/editorial/hamzah-mentoring-whiteboard.webp",
        caption: "Wireframe & Design System Planning Board — Conceptual Studio Plate",
        tag: "CONCEPTUAL PLATE",
      },
    ],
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