"use client";

import React, { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const ROUTE_LABELS: Record<string, string> = {
  "/": "HAMZAH IKHSAN",
  "/life": "MY LIFE",
  "/loves": "MY LOVES",
  "/work": "SELECTED WORKS",
  "/thoughts": "THOUGHTS & ESSAYS",
  "/contact": "GET IN TOUCH",
  "/about": "ABOUT ME",
};

export const PageTransitionOverlay: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  // Animation states: 'idle' | 'covering' | 'uncovering'
  const [transitionState, setTransitionState] = useState<"idle" | "covering" | "uncovering">("idle");
  const [targetLabel, setTargetLabel] = useState<string>("LOADING");
  const [targetHref, setTargetHref] = useState<string | null>(null);

  // Intercept click on internal links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      // Don't intercept if modifier keys were pressed
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;

      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      // Skip external, anchors, mailto, tel
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#") ||
        target.getAttribute("target") === "_blank" ||
        target.getAttribute("download") !== null
      ) {
        return;
      }

      // Skip if clicking the current page
      const currentPath = window.location.pathname;
      if (href === currentPath || (href === "/" && currentPath === "")) {
        return;
      }

      // Intercept and run custom shutter transition
      e.preventDefault();

      const label = ROUTE_LABELS[href] || href.replace("/", "").toUpperCase() || "HAMZAH IKHSAN";
      setTargetLabel(label);
      setTargetHref(href);
      setTransitionState("covering");
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, []);

  // When 'covering' completes, trigger Next.js route change
  const handleCoverComplete = () => {
    if (transitionState === "covering" && targetHref) {
      startTransition(() => {
        router.push(targetHref);
      });
    }
  };

  // When pathname actually changes to targetHref, kick off 'uncovering'
  useEffect(() => {
    if (transitionState === "covering" && targetHref) {
      const normalizedPath = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
      const normalizedTarget = targetHref.endsWith("/") && targetHref.length > 1 ? targetHref.slice(0, -1) : targetHref;

      if (normalizedPath === normalizedTarget) {
        // Hold slightly for micro-readability, then uncover
        const timer = setTimeout(() => {
          setTransitionState("uncovering");
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [pathname, transitionState, targetHref]);

  // Fallback safety timer so overlay never gets permanently stuck
  useEffect(() => {
    if (transitionState === "covering") {
      const safetyTimer = setTimeout(() => {
        setTransitionState("uncovering");
      }, 1600);
      return () => clearTimeout(safetyTimer);
    }
  }, [transitionState]);

  // When uncover animation finishes, return to idle
  const handleUncoverComplete = () => {
    if (transitionState === "uncovering") {
      setTransitionState("idle");
      setTargetHref(null);
    }
  };

  if (transitionState === "idle") return null;

  return (
    <div className="fixed inset-0 z-[99999] pointer-events-auto overflow-hidden">
      <motion.div
        key="shutter-curtain"
        initial={{ y: transitionState === "covering" ? "100%" : "0%" }}
        animate={{
          y: transitionState === "covering" ? "0%" : "-100%",
        }}
        transition={{
          duration: 0.52,
          ease: [0.76, 0, 0.24, 1],
        }}
        onAnimationComplete={() => {
          if (transitionState === "covering") {
            handleCoverComplete();
          } else if (transitionState === "uncovering") {
            handleUncoverComplete();
          }
        }}
        className="w-full h-full bg-[#0A0A0A] text-white flex flex-col justify-between p-8 sm:p-14 select-none border-b-2 border-[#F10000]"
      >
        {/* Top Header Strip */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.25em] text-[#888]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-[#F10000] rounded-full animate-ping" />
            <span className="text-white font-bold">SYSTEM // ROUTING</span>
          </div>
          <span>[ HAMZAH IKHSAN — 2026 ]</span>
        </div>

        {/* Center Display Route Destination */}
        <div className="max-w-[1720px] mx-auto w-full text-center my-auto py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-[#F10000] font-bold">
              DESTINATION
            </div>
            <h1 className="font-['Right_Grotesk',Impact,sans-serif] text-5xl sm:text-7xl md:text-9xl font-bold uppercase tracking-tight text-white leading-none">
              {targetLabel}
            </h1>
          </motion.div>
        </div>

        {/* Bottom Shutter Wipe Status Bar */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#666] pt-4 border-t border-white/10">
          <span>PRECISION TRANSITION</span>
          <span className="text-[#F10000] font-bold">SHUTTER: ACTIVE</span>
        </div>
      </motion.div>
    </div>
  );
};
