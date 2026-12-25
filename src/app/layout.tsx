import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { SplashScreen } from "@/components/motion/SplashScreen";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PageTransitionOverlay } from "@/components/motion/PageTransitionOverlay";
import { SmoothScrollProvider } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamzahikhsan.my.id"),
  title: {
    default: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
    template: "%s — Hamzah Ikhsan",
  },
  description:
    "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
  keywords: [
    "Hamzah Ikhsan",
    "Product Designer",
    "Design-to-Code",
    "MVP Engineer",
    "UI/UX Designer Indonesia",
    "Design Systems",
    "Next.js",
  ],
  authors: [{ name: "Hamzah Ikhsan", url: "https://hamzahikhsan.my.id/" }],
  creator: "Hamzah Ikhsan",
  openGraph: {
    siteName: "Hamzah Ikhsan",
    title: "Hamzah Ikhsan — Rebel • Disruptor • Product Designer",
    description:
      "Portfolio of Hamzah Ikhsan, Product Designer & Design-to-Code Engineer in Indonesia shipping Next.js MVPs, Figma systems, and 3D web experiences.",
    url: "https://hamzahikhsan.my.id/",
    type: "website",
    locale: "en_US",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] font-sans-clean transition-colors duration-300">
        <ThemeProvider>
          <SmoothScrollProvider>
            <SplashScreen />
            <CustomCursor />
            <PageTransitionOverlay />
            <Navbar />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
