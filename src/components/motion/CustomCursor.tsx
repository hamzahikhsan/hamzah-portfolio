"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { gsap } from "gsap";

export interface CustomCursorProps {
  accentColor?: string;
  disableMagnetic?: boolean;
}

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, [data-cursor], [data-cursor-hover], [data-cursor-text], [data-cursor-magnetic]";

function subscribeToPointerMedia(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const fineMq = window.matchMedia("(pointer: fine)");
  const coarseMq = window.matchMedia("(pointer: coarse)");
  const hoverMq = window.matchMedia("(hover: hover)");
  fineMq.addEventListener("change", callback);
  coarseMq.addEventListener("change", callback);
  hoverMq.addEventListener("change", callback);
  return () => {
    fineMq.removeEventListener("change", callback);
    coarseMq.removeEventListener("change", callback);
    hoverMq.removeEventListener("change", callback);
  };
}

function getDesktopPointerSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const isFine = window.matchMedia("(pointer: fine)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  return isFine && canHover && !isCoarse;
}

function getServerPointerSnapshot(): boolean {
  return false;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  accentColor = "#F10000",
  disableMagnetic = false,
}) => {
  const isFinePointer = useSyncExternalStore(
    subscribeToPointerMedia,
    getDesktopPointerSnapshot,
    getServerPointerSnapshot
  );

  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isFinePointer) return;

    const cursorEl = cursorRef.current;
    const labelEl = labelRef.current;
    if (!cursorEl || !labelEl) return;

    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.body.classList.add("custom-cursor-active");

    let isVisible = false;
    let isHovered = false;
    let activeLabel = "";
    let magneticTarget: HTMLElement | null = null;

    const ctx = gsap.context(() => {
      gsap.set(cursorEl, {
        x: -100,
        y: -100,
        xPercent: -50,
        yPercent: -50,
        width: 14,
        height: 14,
        opacity: 0,
        scale: 1,
        backgroundColor: "#FFFFFF",
      });
    }, cursorEl);

    const moveDuration = isReducedMotion ? 0.01 : 0.22;
    const quickX = gsap.quickTo(cursorEl, "x", {
      duration: moveDuration,
      ease: "power3.out",
    });
    const quickY = gsap.quickTo(cursorEl, "y", {
      duration: moveDuration,
      ease: "power3.out",
    });

    const applyVisualState = (hovered: boolean, label: string) => {
      if (hovered === isHovered && label === activeLabel) return;
      isHovered = hovered;
      activeLabel = label;

      const hasLabel = hovered && label.length > 0;
      const targetSize = hasLabel ? (label.length > 5 ? 88 : 76) : hovered ? 44 : 14;

      cursorEl.style.mixBlendMode = hovered ? "normal" : "difference";
      labelEl.textContent = hasLabel ? label : "";

      gsap.to(cursorEl, {
        width: targetSize,
        height: targetSize,
        backgroundColor: hovered ? accentColor : "#FFFFFF",
        duration: isReducedMotion ? 0.05 : 0.24,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(labelEl, {
        opacity: hasLabel ? 1 : 0,
        scale: hasLabel ? 1 : 0.75,
        duration: isReducedMotion ? 0.05 : 0.18,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const setVisible = (visible: boolean) => {
      if (visible === isVisible) return;
      isVisible = visible;
      gsap.to(cursorEl, {
        opacity: visible ? 1 : 0,
        duration: 0.18,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;

      if (!isVisible) {
        gsap.set(cursorEl, { x: targetX, y: targetY });
        setVisible(true);
      }

      if (!disableMagnetic && magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX += (centerX - targetX) * 0.32;
        targetY += (centerY - targetY) * 0.32;
      }

      quickX(targetX);
      quickY(targetY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      if (!interactive) {
        magneticTarget = null;
        applyVisualState(false, "");
        return;
      }

      const explicitCursor =
        interactive.getAttribute("data-cursor") ??
        interactive.getAttribute("data-cursor-text") ??
        "";

      if (explicitCursor.toLowerCase() === "none") {
        magneticTarget = null;
        applyVisualState(false, "");
        return;
      }

      magneticTarget = interactive.hasAttribute("data-cursor-magnetic")
        ? interactive
        : null;

      applyVisualState(true, explicitCursor.trim().toUpperCase());
    };

    const handleMouseDown = () => {
      if (!isVisible) return;
      gsap.to(cursorEl, {
        scale: 0.84,
        duration: 0.12,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleMouseUp = () => {
      if (!isVisible) return;
      gsap.to(cursorEl, {
        scale: 1,
        duration: 0.2,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleMouseLeave = () => {
      magneticTarget = null;
      applyVisualState(false, "");
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      ctx.revert();
    };
  }, [accentColor, disableMagnetic, isFinePointer]);

  if (!isFinePointer) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center select-none pointer-events-none will-change-transform"
        style={{ mixBlendMode: "difference" }}
      >
        <span
          ref={labelRef}
          className="font-mono font-bold text-[10px] uppercase tracking-[0.2em] text-white text-center px-1 opacity-0 leading-none"
        />
      </div>
    </div>
  );
};
