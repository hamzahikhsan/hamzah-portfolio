import { image, type CaseStudyItem } from "./types";

const shot = (name: string, width: number, height: number, alt: string) =>
  image(`work/laju-pos/${name}.webp`, width, height, alt);

export const laju: CaseStudyItem = {
  id: "laju-pos",
  title: "LAJU: POS App for F&B",
  seoTitle: "LAJU POS Case Study",
  client: "UJIKOM study case, MAIA Digital Network",
  role: "Product Designer & Researcher",
  duration: "7 days",
  status: "Ready to Develop",
  category: "Product Design",
  year: "2026",
  summary: "A point-of-sale app built for cafes and restaurants that move fast.",
  cover: shot("cover", 1600, 1209, "LAJU point-of-sale app on tablet and desktop"),
  theme: { bg: "#F7931E", fg: "#1A0E00" },
  tags: ["POS", "Tablet & Web", "UI Kit"],
  tools: ["Figma"],
  link: "https://s.id/kJ8TX",
  linkLabel: "View on Figma",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "F&B businesses run on speed. A cashier at a busy café doesn't have time to navigate three screens just to close one order and when they mess up, the queue doesn't wait. Most POS apps on the market try to do everything, which means they end up doing most things poorly.",
        "LAJU started as a dummy project during our UJIKOM program at MAIA Digital Network. The brief was straightforward: design a POS app for F&B that's fast, accurate, and doesn't overwhelm the people using it. No dummy client, no pressure - just a week to figure out what a cashier actually needs.",
        "I handled the research side. What I found was that the existing tools (Moka, Majoo, iReap) weren't bad because of one big flaw. They were bad because of dozens of small ones that compound under pressure.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("light", 1600, 1209, "LAJU screens in light mode"),
        shot("dark", 1600, 1209, "LAJU screens in dark mode"),
      ],
    },
    {
      kind: "facts",
      title: "Project Overview",
      items: [
        { label: "Product type", value: "Dummy / study case, UJIKOM program at MAIA Digital Network" },
        { label: "Tool", value: "Figma" },
        { label: "Target users", value: "Cashiers (tablet) and store managers (web) at small-to-mid F&B businesses - cafes, restaurants, casual dining." },
        { label: "Design focus", value: "Speed, error prevention, and role-based clarity. One screen per task. Nothing the user doesn't need right now." },
      ],
    },
    {
      kind: "cards",
      title: "Problem Statement",
      intro: [
        "I spent time going through reviews on the App Store and Google Play for the top POS apps in Indonesia. The complaints weren't random, they clustered around the same four issues every time.",
      ],
      items: [
        { title: "Too many steps to complete a transaction", body: "Cashiers had to navigate multiple screens to do one basic thing. At peak hours, that adds up fast." },
        { title: "Menu items look too similar", body: "No visual differentiation between items led to wrong orders. High-stakes when there's a queue of 10 people." },
        { title: "Editing orders is painful", body: "Changing a quantity or variant meant going back and starting over. Customers customise constantly, the app didn't accommodate it." },
        { title: "Managers want quick answers, not reports", body: "Existing dashboards showed too much detail. What managers actually wanted: revenue, peak hour, and best seller. Done." },
      ],
    },
    {
      kind: "note",
      title: "Research scope",
      body: "Given the 7-day timeline, the research was desk-based competitor app analysis (Moka, Majoo, iReap, Square, Luna POS) plus deep-read of App Store and Google Play reviews. No primary user interviews this time, which is something I'd want to fix in a longer engagement.",
    },
    {
      kind: "cards",
      title: "Design Objectives",
      numbered: true,
      items: [
        { body: "Make a full transaction completable in under 30 seconds from choosing items to confirming payment." },
        { body: "Reduce the chance of wrong orders through visual differentiation and clear category structure." },
        { body: "Allow order editing (add items, change variants, custom notes) without leaving the main screen." },
        { body: "Give managers a single-glance dashboard showing revenue, peak hour, top menu, and transaction count." },
        { body: "Separate the cashier and manager experiences entirely, no shared screens, no shared confusion." },
      ],
    },
    {
      kind: "screens",
      title: "Key Dashboard Screens",
      intro: "24 screens total across two platforms, cashier on tablet, manager on web. Here are the ones that matter most:",
      items: [
        { image: shot("cashier", 1600, 1000, "Cashier transaction screen"), title: "Main Transaction Screen (Tablet)", body: "Make a full transaction completable in under 30 seconds from choosing items to confirming payment." },
        { image: shot("payment", 1600, 1000, "Order detail and QRIS payment"), title: "Order Detail & Payment", body: "Subtotal always visible. Edit items inline. Payment method selection before confirming, all on one screen." },
        { image: shot("dashboard", 1440, 1024, "Manager dashboard"), title: "Dashboard (Web, Manager)", body: "Revenue, transaction count, peak hour, and top-selling item, no scrolling required." },
        { image: shot("stock", 1440, 1024, "Stock control table"), title: "Stock Control Management", body: "Inventory tracking with status flags. Table view separated from cashier flow entirely." },
      ],
    },
    {
      kind: "cards",
      title: "Design System & Components",
      intro: ["The design system was built from the ground up to prioritise legibility under pressure - large touch targets, high contrast, clear status feedback."],
      items: [
        { title: "Typography: Figtree", body: "Rounded, friendly, readable at all sizes. Display through Caption, 10 type styles defined." },
        { title: "Colors: Orange Brand", body: "Full scale from 950–50. Secondary golden scale. Status colors for Error, Success, Warning, Info." },
        { title: "Components: Full UI Kit", body: "Light & dark mode. Full auto-layout. Reusable component library: buttons, cards, inputs, badges, navigation." },
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("components", 1600, 1209, "LAJU component library"),
        shot("styles", 1600, 1209, "LAJU style system"),
      ],
    },
    {
      kind: "note",
      title: "Deliverable",
      body: "Complete UI Kit with Design System documentation, interactive prototype, and study case, all in Figma. Light and dark mode ready. The project was marked as production-feasible but about 80% dev-ready due to some flow gaps.",
    },
    {
      kind: "steps",
      title: "Design Process & Learnings",
      intro: "Throughout the design process, the focus was not only on visual aesthetics, but also on usability and structure. Designing LAJU reinforced the importance of:",
      items: [
        { marker: "1", title: "Research: competitor analysis + user review mining", body: "Went through Moka, Majoo, iReap, Square, and Luna POS. Cross-referenced App Store reviews with actual interaction patterns. Found 6 recurring failure modes that informed every major design decision." },
        { marker: "2", title: "Define: personas, user journey, IA", body: "Two personas: Sari (24, cashier under constant time pressure) and Budi (35, store manager who's rarely on-site). Built information architecture around their completely different needs and contexts." },
        { marker: "3", title: "Design: wireframe to high-fidelity", body: "Three wireframe rounds to nail the layout, then moved to high-fidelity. The constraint of one screen per task was the hardest thing to maintain, there's always a temptation to add \"just one more thing.\"" },
        { marker: "4", title: "Deliver: full UI kit, prototype, case study", body: "Handed off to the mentor with complete Figma file. The feedback was positive: fast, clean, visually consistent. The only note was about end-to-end flow completeness, which fair enough for 7 days." },
      ],
    },
    {
      kind: "cards",
      items: [
        { title: "Speed is a design constraint", body: "Every screen decision has to survive the question: \"does this slow the cashier down?\" If yes, cut it or redesign it." },
        { title: "Role separation is underrated", body: "Cashier and manager live in completely different mental states. Merging their UX into one app was the root cause of most competitor failures." },
        { title: "Review mining is valid research", body: "With no time for user interviews, App Store reviews gave surprisingly structured data, the complaints were consistent, specific, and reproducible." },
        { title: "Design systems are worth the setup cost", body: "Building the component library early meant the last 3 days of high-fidelity design were fast. Without it, 24 screens in a week wouldn't have been possible." },
      ],
    },
    {
      kind: "text",
      title: "Conclusion",
      paragraphs: [
        "LAJU taught me that speed as a design constraint is different from speed as a project constraint. One is creative fuel, the other is just pressure.",
        "The product still isn't end-to-end complete, and I'm honest about that. Some edge-case flows were left unresolved in 7 days. But the core experience, the thing a cashier touches 200 times a day, that part works. And it works fast.",
        "If I came back to this project with more time, the first thing I'd do is primary user research. Everything I built is grounded in competitor analysis, but real cashier interviews would sharpen the flow in ways that review-mining can't.",
      ],
    },
  ],
};
