import React from "react";

/**
 * Passive App Router template wrapper.
 * All route-change transitions are orchestrated by PageTransitionOverlay (GSAP)
 * to eliminate double-transition conflicts and layout jitter.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="w-full min-h-screen">{children}</div>;
}
