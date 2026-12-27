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
        url: "/assets/hamzah-splash-presenting.webp",
        width: 1536,
        height: 1024,
        alt: "Hamzah Ikhsan presenting at a whiteboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
    description:
      "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
    images: ["/assets/hamzah-splash-presenting.webp"],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
