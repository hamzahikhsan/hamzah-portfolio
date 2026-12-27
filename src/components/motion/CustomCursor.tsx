"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

export interface CustomCursorProps {
  disableMagnetic?: boolean;
}

/** Only these add information next to the pointer; a plain link just grows the ring. */
const LABELS: Record<string, string> = { VIEW: "View", PLAY: "Play", DRAG: "Drag" };

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], label, summary, select, .cursor-pointer, [data-cursor], [data-cursor-hover], [data-cursor-text], [data-cursor-magnetic]";

/** Where the native cursor is more useful than the custom one. */
const NATIVE_SELECTOR =
  "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']), textarea, [contenteditable='true'], dialog[open]";

const DESKTOP_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeToPointerMedia(callback: () => void): () => void {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const getDesktopPointerSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;
const getServerPointerSnapshot = () => false;

export const CustomCursor: React.FC<CustomCursorProps> = ({ disableMagnetic = false }) => {
  const isFinePointer = useSyncExternalStore(
    subscribeToPointerMedia,
    getDesktopPointerSnapshot,
    getServerPointerSnapshot
  );
  const pathname = usePathname();

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!isFinePointer) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const pill = pillRef.current;
    if (!ring || !dot || !pill) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = (seconds: number) => (reduced ? 0.001 : seconds);

    document.body.classList.add("custom-cursor-active");
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });
    gsap.set([ring, dot, pill], { opacity: 0 });

    const follow = (element: HTMLElement, duration: number) => ({
      x: gsap.quickTo(element, "x", { duration: speed(duration), ease: "power3.out" }),
      y: gsap.quickTo(element, "y", { duration: speed(duration), ease: "power3.out" }),
    });
    const ringTo = follow(ring, 0.28);
    const pillTo = follow(pill, 0.16);
    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");

    const state = { inside: false, native: false, hovered: false, pressed: false, label: "" };
    let magneticTarget: HTMLElement | null = null;

    const render = () => {
      const visible = state.inside && !state.native;
      const tween = { duration: speed(0.22), ease: "power3.out", overwrite: "auto" as const };

      gsap.to(dot, { ...tween, opacity: visible ? 1 : 0, scale: state.hovered ? 0 : 1 }); // never cover the text
      gsap.to(ring, {
        ...tween,
        opacity: visible ? (state.hovered ? 1 : 0.6) : 0,
        scale: (state.hovered ? 1.45 : 1) * (state.pressed ? 0.8 : 1),
        backgroundColor: state.hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0)",
      });
      if (state.label) pill.textContent = state.label;
      gsap.to(pill, { ...tween, opacity: visible && state.label ? 1 : 0, scale: state.label ? 1 : 0.8 });
    };

    const reset = () => {
      magneticTarget = null;
      Object.assign(state, { native: false, hovered: false, pressed: false, label: "" });
      render();
    };
    resetRef.current = reset;

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX: x, clientY: y } = event;
      let ringX = x;
      let ringY = y;

      if (!disableMagnetic && magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        ringX += (rect.left + rect.width / 2 - x) * 0.32;
        ringY += (rect.top + rect.height / 2 - y) * 0.32;
      }

      // The label sits beside the pointer and flips to the left near the right edge.
      const pillX = x + 18 + pill.offsetWidth > window.innerWidth ? x - 18 - pill.offsetWidth : x + 18;
      const pillY = y + 18;

      setDotX(x);
      setDotY(y);

      if (!state.inside) {
        state.inside = true;
        ringTo.x(ringX, ringX);
        ringTo.y(ringY, ringY);
        pillTo.x(pillX, pillX);
        pillTo.y(pillY, pillY);
        render();
        return;
      }

      ringTo.x(ringX);
      ringTo.y(ringY);
      pillTo.x(pillX);
      pillTo.y(pillY);
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest) return;

      const interactive = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      const name = (
        interactive?.getAttribute("data-cursor") ??
        interactive?.getAttribute("data-cursor-text") ??
        ""
      ).toUpperCase();
      const hovered = Boolean(interactive) && name !== "NONE";

      magneticTarget = hovered && interactive?.hasAttribute("data-cursor-magnetic") ? interactive : null;
      state.native = Boolean(target.closest(NATIVE_SELECTOR));
      state.hovered = hovered;
      state.label = hovered ? (LABELS[name] ?? "") : "";
      render();
    };

    const setPressed = (pressed: boolean) => {
      state.pressed = pressed;
      render();
    };
    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleMouseLeave = () => {
      state.inside = false;
      render();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    // A closing <dialog> does not fire mouseover, so restore the cursor here.
    document.addEventListener("close", reset, true);

    return () => {
      resetRef.current = () => {};
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("close", reset, true);
      gsap.killTweensOf([ring, dot, pill]);
    };
  }, [disableMagnetic, isFinePointer]);

  // The hovered element is gone after navigating, so drop its hover state.
  useEffect(() => {
    resetRef.current();
  }, [pathname]);

  if (!isFinePointer) return null;

  // Each part is its own fixed element: mix-blend-mode only reaches the page from
  // outside a wrapper, which is what keeps the cursor visible on light and dark.
  const layer = "pointer-events-none fixed left-0 top-0 z-[99999] opacity-0 will-change-transform";

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-cursor-part="ring"
        className={`${layer} h-9 w-9 rounded-full border-[1.5px] border-white mix-blend-difference`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        data-cursor-part="dot"
        className={`${layer} h-2 w-2 rounded-full bg-white mix-blend-difference`}
      />
      <div
        ref={pillRef}
        aria-hidden="true"
        data-cursor-part="pill"
        className={`${layer} select-none rounded-full bg-[#F10000] px-3 py-1 text-[13px] font-medium leading-none text-white`}
      />
    </>
  );
};
