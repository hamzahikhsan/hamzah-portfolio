/** Work and teaching history, taken from the owner's Framer portfolio and project records. Newest first. */
export interface Experience {
  role: string;
  place: string;
  when: string;
  detail?: string;
  href?: string;
}

export const EXPERIENCE: Experience[] = [
  {
    role: "Lead instructor, AI creative design",
    place: "BBPVP Bekasi",
    when: "Oct 2026",
    detail: "29 trainees in 2 cohorts, 88 lesson hours.",
    href: "/work/bbpvp-ai-mentorship/",
  },
  {
    role: "UI/UX design intern",
    place: "MAIA Digital Network",
    when: "Jan to Apr 2026",
    detail: "UX research and the AI Project Manager feature for MAIOFFICE, with Ismail on the core module.",
    href: "/work/maioffice/",
  },
  {
    role: "CEO",
    place: "Ruangrupa.design",
    when: "2025 to now",
  },
  {
    role: "Bootcamp trainer",
    place: "SMK Islamic Village, Tangerang",
    when: "Jul 2025",
    detail: "Five-day intensive on UI/UX basics and Figma.",
  },
  {
    role: "IT trainer",
    place: "At-Taubah Islamic Boarding School, Karawang",
    when: "May 2025",
    detail: "Problem solving through digital design.",
  },
  {
    role: "IT trainer",
    place: "Pondok Media Islam, Bekasi",
    when: "Oct 2024",
    detail: "Graphic design and UI/UX basics, taught through projects.",
  },
  {
    role: "Digital seller",
    place: "Gumroad",
    when: "Now",
    detail: "3D icons and Blender models.",
  },
];
