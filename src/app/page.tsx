import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
  },
  description:
    "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
  alternates: {
    canonical: "https://hamzahikhsan.my.id/",
  },
  openGraph: {
    title: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
    description:
      "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
    url: "https://hamzahikhsan.my.id/",
    type: "website",
    images: [
      {
        url: "/assets/editorial/hamzah-life-capsule.webp",
        width: 1280,
        height: 720,
        alt: "Hamzah Ikhsan — Product Designer and Design-to-Code Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
    description:
      "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
    images: ["/assets/editorial/hamzah-life-capsule.webp"],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
