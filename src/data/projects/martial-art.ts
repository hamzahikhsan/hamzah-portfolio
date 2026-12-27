import { image, type CaseStudyItem } from "./types";

const shot = (name: string, width: number, height: number, alt: string) =>
  image(`work/martial-art-3d/${name}.webp`, width, height, alt);

const icon = (name: string, alt: string, size = 1600) => shot(name, size, size, alt);

export const martialArt: CaseStudyItem = {
  id: "martial-art-3d",
  title: "Martial Art 3D Icon Pack",
  seoTitle: "Martial Art 3D Icon Pack",
  client: "Own product, sold on Gumroad",
  role: "3D Designer",
  duration: "2 months",
  status: "Ready to use",
  category: "3D Design",
  summary:
    "A 3D icon pack that translates the strength, focus, and intensity of martial arts into functional design assets.",
  cover: shot("cover", 1600, 1519, "Martial Art 3D icon pack"),
  theme: { bg: "#B81242", fg: "#FFFFFF" },
  tags: ["3D Icons", "Blender"],
  tools: ["Blender"],
  link: "https://s.id/g5daB",
  linkLabel: "View on Gumroad",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "In today’s digital landscape, visuals are no longer just decorative elements. They are a core part of how users perceive quality, credibility, and intention. Flat icons often fail to communicate energy, emotion, and realism, especially for industries rooted in physical movement and discipline.",
        "Designed for modern creators, this icon pack aims to provide not just visual appeal, but also flexibility and creative control across different digital use cases.",
        "Martial Art 3D Icon Pack was created to address that gap. This product explores how three-dimensional visuals can elevate digital interfaces by translating the strength, focus, and intensity of martial arts into functional design assets.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [icon("punching-bag", "Punching bag icon"), icon("wooden-dummy", "Wooden dummy icon", 1080)],
    },
    {
      kind: "cards",
      title: "What’s Inside This Package",
      intro: ["This pack is fully loaded to give you complete creative control:"],
      items: [
        { title: "11 Unique 3D Icons", body: "A carefully curated collection of martial arts gear and combat equipment, including boxing gloves, nunchaku, punching bag, weights, swords, and more." },
        { title: "Original Blender File (.blend)", body: "Access the source file to freely adjust materials, lighting, angles, and geometry to match your brand or project style." },
        { title: "Blender Textures Included", body: "All required texture files are included for a smooth and ready-to-render workflow." },
        { title: "Figma Ready", body: "Easily import the rendered icons into your UI/UX design workflow without friction." },
      ],
    },
    {
      kind: "facts",
      title: "Project Overview",
      items: [
        { label: "Product type", value: "3D Icon" },
        { label: "Tool", value: "Blender" },
        { label: "Target users", value: "UI/UX Designers, Product Designers, Content Creators & Streamers, Digital Creators" },
        { label: "Design focus", value: "Realistic yet stylized 3D iconography" },
      ],
    },
    {
      kind: "images",
      layout: "grid",
      images: [
        icon("staff", "Staff"),
        icon("three-section-staff", "Three-section staff"),
        icon("tonfa", "Tonfa"),
        icon("wooden-dummy", "Wooden dummy", 1080),
        icon("boxing-gloves", "Boxing gloves"),
        icon("dumbbell", "Dumbbell"),
        icon("kendo-sword", "Kendo sword"),
        icon("knuckles-1", "Knuckles"),
        icon("knuckles-2", "Knuckles, second angle"),
        icon("nunchaku", "Nunchaku"),
        icon("sai", "Sai"),
        icon("punching-bag", "Punching bag"),
      ],
    },
    {
      kind: "swatches",
      title: "Design System & Components",
      intro: "Material-Based Color System: to create a cohesive and realistic look, the color system is structured around material representation rather than random color usage.",
      groups: [
        {
          name: "Material color",
          colors: [
            { label: "Rubber", hex: "484848" },
            { label: "Metal/Iron", hex: "B5B5B5" },
            { label: "Metal/Iron", hex: "8B8B8B" },
            { label: "Wood", hex: "925A23" },
            { label: "Brand", hex: "B42426" },
            { label: "Brand", hex: "E74258" },
            { label: "Brand", hex: "9F9553" },
          ],
        },
      ],
      notes: [
        "Rubber material: used for grips and rubber-based elements to convey durability and softness.",
        "Wood and metal materials: applied to traditional martial arts equipment to represent natural strength and heritage.",
        "These colors bring intensity and emotion into the icons, reinforcing themes of power, motion, and discipline without overpowering the core material palette.",
      ],
    },
    {
      kind: "text",
      title: "Closing",
      paragraphs: [
        "Martial Art 3D Icon Pack is more than a collection of assets. It is a design exploration of how physical discipline and strength can be translated into digital form.",
        "By combining realistic materials, a structured color system, and full customization through Blender, this project aims to support designers who want to move beyond flat visuals and create interfaces with stronger character and depth.",
        "Whether used in a fitness app, a self-defense platform, or a digital presentation, this icon pack is built to adapt, scale, and elevate the overall design experience.",
      ],
    },
  ],
};
