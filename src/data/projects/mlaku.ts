import { image, type CaseStudyItem } from "./types";

const shot = (name: string, width: number, height: number, alt: string) =>
  image(`work/mlaku/${name}.webp`, width, height, alt);

export const mlaku: CaseStudyItem = {
  id: "mlaku",
  title: "MLAKU: Travel & Tourism Website",
  seoTitle: "MLAKU Landing Page",
  client: "Personal concept",
  role: "UI Designer",
  duration: "1 week",
  status: "Ready to Develop",
  category: "UI Design",
  summary:
    "A destination travel website concept designed to help users explore Indonesia more easily.",
  cover: shot("cover", 1600, 1600, "MLAKU travel landing page preview"),
  theme: { bg: "#C02A00", fg: "#FFFFFF" },
  tags: ["Landing Page", "Travel"],
  tools: ["Figma"],
  link: "https://s.id/g832L",
  linkLabel: "View on Dribbble",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "Indonesia is home to thousands of breathtaking destinations, rich cultures, and unforgettable travel experiences. However, finding reliable and inspiring travel information in one place is still a challenge for many travelers.",
        "MLAKU is a destination travel website concept designed to help users explore Indonesia more easily, by discovering destinations, learning local insights, and planning trips through a clean, modern, and user-friendly digital experience. This project focuses on presenting Indonesian tourism in a way that feels fresh, accessible, and visually engaging.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("landing", 1440, 5626, "Full MLAKU landing page"),
        shot("section", 1440, 1615, "Top destination section"),
      ],
    },
    {
      kind: "text",
      title: "Project Overview",
      paragraphs: [
        "MLAKU was created as a conceptual landing page that highlights Indonesian travel destinations with a strong visual approach. The main goal of this project is to deliver inspiration while maintaining clarity and usability.",
      ],
    },
    {
      kind: "facts",
      title: "At a glance",
      items: [
        { label: "Product type", value: "Travel & Tourism Website" },
        { label: "Tool", value: "Figma" },
        { label: "Design focus", value: "Visual storytelling, simplicity, and usability, highlighting Indonesian destinations" },
      ],
    },
    {
      kind: "cards",
      title: "Key Objectives",
      items: [
        { title: "Showcase destinations", body: "Showcase Indonesian destinations in a visually appealing way" },
        { title: "Simple navigation flow", body: "Create a simple and intuitive navigation flow" },
        { title: "Explore effortlessly", body: "Encourage users to explore destinations effortlessly" },
        { title: "Aesthetics", body: "Balance aesthetics with usability" },
      ],
    },
    {
      kind: "text",
      paragraphs: [
        "The landing page is structured to guide users from discovery to exploration, using strong visuals, clear typography, and well-defined call-to-action elements.",
      ],
    },
    {
      kind: "swatches",
      title: "Design System & Components",
      intro: "The design system of MLAKU is built to reflect the spirit of travel: fresh, natural, and inviting.",
      groups: [
        {
          name: "Text",
          colors: [
            { label: "Placeholder", hex: "D5D7DA" },
            { label: "Quaternary", hex: "A3A7AE" },
            { label: "Tertiary", hex: "717680" },
            { label: "Secondary", hex: "414651" },
            { label: "Primary", hex: "181D27" },
            { label: "Display", hex: "0B0D12" },
          ],
        },
        {
          name: "Brand",
          colors: [
            { label: "100", hex: "FFECE8" },
            { label: "200", hex: "FFCBBE" },
            { label: "300", hex: "FFAA95" },
            { label: "400", hex: "FF8A6B" },
            { label: "500", hex: "FF4818" },
            { label: "600", hex: "DC2F02" },
            { label: "700", hex: "B32500" },
            { label: "800", hex: "8A1D00" },
            { label: "900", hex: "621400" },
          ],
        },
      ],
    },
    {
      kind: "note",
      title: "Typography",
      body: "Poppins Sans in Bold, Medium, Regular and Light. Heading sizes: 28, 20, 18, 14 and 12 px.",
    },
    {
      kind: "text",
      paragraphs: [
        "The overall design prioritizes clarity, consistency, and visual storytelling, allowing users to focus on the destinations without feeling overwhelmed.",
      ],
    },
    {
      kind: "text",
      title: "Closing",
      paragraphs: [
        "MLAKU is a personal exploration of how a travel website can inspire users through thoughtful UI design and structured content. This project represents my approach to designing landing pages that combine visual appeal, usability, and storytelling, especially for tourism and lifestyle-based platforms.",
      ],
    },
  ],
};
