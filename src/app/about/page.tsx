import type { Metadata } from "next";
import React from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";

export const metadata: Metadata = {
  title: { absolute: "My Life — Hamzah Ikhsan" },
  alternates: {
    canonical: "https://hamzahikhsan.my.id/life/",
  },
};

/** About was merged into My Life. A static export has no server redirect, so the old address forwards itself. */
export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <meta httpEquiv="refresh" content="0; url=/life/" />
      <h1 className="text-2xl font-medium">About is now part of My Life</h1>
      <TransitionLink
        href="/life/"
        className="btn-fill inline-flex min-h-11 items-center border border-[var(--text-main)] px-6 text-sm font-medium"
      >
        Go to My Life
      </TransitionLink>
    </main>
  );
}
