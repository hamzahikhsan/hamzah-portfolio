import { image, type CaseStudyItem } from "./types";

const shot = (name: string, width: number, height: number, alt: string) =>
  image(`work/vendora/${name}.webp`, width, height, alt);

export const vendora: CaseStudyItem = {
  id: "vendora",
  title: "Vendora: E-commerce Admin Dashboard UI Kit",
  seoTitle: "Vendora UI Kit Case Study",
  client: "Own product, sold on Gumroad",
  role: "Product Designer & Researcher",
  duration: "3 to 4 months",
  status: "Ready to Develop",
  category: "Product Design",
  summary:
    "A modern and clean E-Commerce Admin Dashboard UI Kit focused on clarity, consistency, and long-term scalability for digital products.",
  cover: shot("cover", 716, 509, "Vendora admin dashboard UI kit"),
  theme: { bg: "#0B1F5C", fg: "#FFFFFF" },
  tags: ["E-commerce", "Dashboard", "UI Kit"],
  tools: ["Figma"],
  link: "https://s.id/gtJj9",
  linkLabel: "View on Gumroad",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "E-commerce admin dashboards play a critical role in supporting daily operational decisions. They must handle large amounts of data while remaining clear, efficient, and scalable as the product grows.",
        "Vendora was designed to address these challenges. It is a modern and clean E-Commerce Admin Dashboard UI Kit focused on clarity, consistency, and long-term scalability for digital products.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("light", 1600, 1209, "Vendora screens in light mode"),
        shot("dark", 1600, 1209, "Vendora screens in dark mode"),
      ],
    },
    {
      kind: "text",
      title: "Project Overview",
      paragraphs: [
        "Vendora is a comprehensive UI kit created to help designers and product teams build professional admin dashboards with confidence and efficiency.",
      ],
    },
    {
      kind: "facts",
      title: "At a glance",
      items: [
        { label: "Product type", value: "E-Commerce Admin Dashboard UI Kit" },
        { label: "Tool", value: "Figma" },
        { label: "Target users", value: "UI/UX Designers, Developers, Product Teams" },
        { label: "Design focus", value: "Clean layout, scalable system, reusable components" },
      ],
    },
    { kind: "images", layout: "tall", images: [shot("full", 1200, 2841, "Vendora full preview sheet")] },
    {
      kind: "text",
      title: "Problem Statement",
      paragraphs: ["Many e-commerce dashboards suffer from similar issues:"],
    },
    { kind: "images", layout: "stack", images: [shot("problem", 1600, 1229, "Dense layouts, inconsistent components, hard-to-maintain systems and limited scalability")] },
    {
      kind: "text",
      paragraphs: [
        "These issues often slow down design iteration and reduce usability for end users.",
        "Vendora was designed to solve these problems by providing a structured and flexible dashboard foundation.",
      ],
    },
    {
      kind: "cards",
      title: "Design Objectives",
      intro: ["The design of Vendora follows several core objectives:"],
      items: [
        { title: "Clarity over decoration", body: "Information hierarchy is prioritized to ensure data is easy to scan and understand." },
        { title: "Scalable layout system", body: "Layouts are designed to adapt as content and data increase." },
        { title: "Reusable components", body: "Components are built to be reused across multiple pages, improving consistency and speed." },
        { title: "Flexible customization", body: "Auto Layout and organized layers allow easy modification without breaking structure." },
      ],
    },
    {
      kind: "list",
      title: "Key Dashboard Screens",
      intro: "Vendora includes essential admin pages commonly used in e-commerce platforms, such as:",
      items: [
        "Dashboard overview with key performance metrics",
        "Best-selling product analysis",
        "Inventory and stock status indicators",
        "Refund and transaction analytics",
        "Settings and configuration pages",
      ],
      outro: "Each screen follows a unified layout and interaction pattern to ensure consistency throughout the product.",
    },
    {
      kind: "images",
      layout: "grid",
      images: [
        shot("screen-overview", 1600, 2292, "Overview screen"),
        shot("screen-report", 1600, 2331, "Report screen"),
        shot("screen-message", 1600, 1138, "Message screen"),
        shot("screen-product", 1600, 1737, "Order detail screen"),
        shot("screen-customers", 1600, 1138, "Customers screen"),
        shot("screen-columns", 1600, 1246, "Product columns screen"),
      ],
    },
    {
      kind: "text",
      title: "Design System & Components",
      paragraphs: [
        "Vendora is built on a structured design system to support long-term product growth.",
        "This system allows teams to scale designs efficiently while maintaining visual consistency.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("components", 1600, 1209, "Vendora component library"),
        shot("styles", 1600, 1209, "Vendora style system"),
      ],
    },
    {
      kind: "text",
      title: "Conclusion",
      paragraphs: [
        "Vendora is designed as a flexible and scalable foundation for e-commerce admin dashboards. It aims to reduce design friction while maintaining a high level of visual and functional quality.",
        "The project will continue to evolve with additional components and improvements over time.",
      ],
    },
  ],
};
