import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Internal Component Preview — Hamzah Ikhsan" },
  description:
    "Internal sandbox route for validating portfolio UI components. Not intended for public search indexing.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
