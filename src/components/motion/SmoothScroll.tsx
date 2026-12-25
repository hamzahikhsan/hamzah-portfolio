"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface SmoothScrollToOptions {
  immediate?: boolean;
  offset?: number;
  duration?: number;
  force?: boolean;
  lock?: boolean;
}

export interface SmoothScrollController {
  getLenis: () => Lenis | null;
  stop: () => void;
  start: () => void;
  scrollTo: (
    target: number | string | HTMLElement,
    options?: SmoothScrollToOptions
  ) => void;
  scrollToTop: (immediate?: boolean) => void;
  scrollToHash: (
    hash: string,
    options?: Omit<SmoothScrollToOptions, "lock">
  ) => boolean;
  refreshScrollTriggers: () => void;
  isReducedMotion: boolean;
}

declare global {
  interface Window {
    __lenis?: Lenis | null;
    __smoothScroll?: SmoothScrollController;
  }
}

const DEFAULT_HASH_OFFSET = -88;

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function resolveHashElement(rawHash: string): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const trimmed = rawHash.trim();
  if (!trimmed) return null;
  const id = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
  if (!id) return null;

  const byId = document.getElementById(id);
  if (byId) return byId;

  try {
    return document.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  } catch {
    return null;
  }
}

const fallbackController: SmoothScrollController = {
  getLenis: () =>
    typeof window !== "undefined" ? (window.__lenis ?? null) : null,
  stop: () => {
    if (typeof window !== "undefined" && window.__lenis) {
      window.__lenis.stop();
    }
  },
  start: () => {
    if (typeof window !== "undefined" && window.__lenis) {
      window.__lenis.start();
    }
  },
  scrollTo: (target, options) => {
    if (typeof window === "undefined") return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, {
        immediate: options?.immediate ?? false,
        offset: options?.offset ?? 0,
        duration: options?.duration,
        force: options?.force ?? true,
        lock: options?.lock ?? false,
      });
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({
        top: target,
        behavior: options?.immediate ? "auto" : "smooth",
      });
    } else if (typeof target === "string") {
      const el = resolveHashElement(target);
      if (el) {
        const top =
          el.getBoundingClientRect().top +
          window.scrollY +
          (options?.offset ?? DEFAULT_HASH_OFFSET);
        window.scrollTo({
          top: Math.max(0, top),
          behavior: options?.immediate ? "auto" : "smooth",
        });
      }
    } else if (target instanceof HTMLElement) {
      const top =
        target.getBoundingClientRect().top +
        window.scrollY +
        (options?.offset ?? 0);
      window.scrollTo({
        top: Math.max(0, top),
        behavior: options?.immediate ? "auto" : "smooth",
      });
    }
  },
  scrollToTop: (immediate = true) => {
    fallbackController.scrollTo(0, { immediate, force: true });
    if (immediate && typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  },
  scrollToHash: (hash, options) => {
    const el = resolveHashElement(hash);
    if (!el) return false;
    fallbackController.scrollTo(el, {
      offset: options?.offset ?? DEFAULT_HASH_OFFSET,
      immediate: options?.immediate ?? false,
      duration: options?.duration ?? 1.05,
      force: true,
    });
    return true;
  },
  refreshScrollTriggers: () => {
    if (typeof window === "undefined") return;
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  },
  isReducedMotion: false,
};

const SmoothScrollContext =
  createContext<SmoothScrollController>(fallbackController);

export function useSmoothScroll(): SmoothScrollController {
  return useContext(SmoothScrollContext);
}

export function useLenis(): Lenis | null {
  const { getLenis } = useSmoothScroll();
  return getLenis();
}

export function getSmoothScrollController(): SmoothScrollController {
  if (typeof window !== "undefined" && window.__smoothScroll) {
    return window.__smoothScroll;
  }
  return fallbackController;
}

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const stopDepthRef = useRef(0);
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const getLenis = useCallback(() => lenisRef.current, []);

  const stop = useCallback(() => {
    stopDepthRef.current += 1;
    if (lenisRef.current) {
      lenisRef.current.stop();
    } else if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  const start = useCallback(() => {
    stopDepthRef.current = Math.max(0, stopDepthRef.current - 1);
    if (stopDepthRef.current > 0) return;

    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.start();
    } else if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
    }
  }, []);

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, options?: SmoothScrollToOptions) => {
      if (typeof window === "undefined") return;
      const immediate = options?.immediate ?? isReducedMotion;
      const offset = options?.offset ?? 0;
      const lenis = lenisRef.current;

      if (lenis && !isReducedMotion) {
        lenis.resize();

        if (immediate && typeof target !== "number") {
          const el =
            typeof target === "string" ? resolveHashElement(target) : target;
          if (el) {
            const top = Math.max(
              0,
              Math.round(
                el.getBoundingClientRect().top + window.scrollY + offset
              )
            );
            lenis.scrollTo(top, { immediate: true, force: true });
            window.scrollTo({ top, behavior: "auto" });
            return;
          }
        }

        lenis.scrollTo(target, {
          immediate,
          offset,
          duration: immediate ? 0 : options?.duration,
          force: options?.force ?? true,
          lock: options?.lock ?? false,
        });
        if (immediate && target === 0) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        return;
      }

      const behavior: ScrollBehavior = immediate ? "auto" : "smooth";

      if (typeof target === "number") {
        window.scrollTo({ top: Math.max(0, target + offset), behavior });
        return;
      }

      const el =
        typeof target === "string" ? resolveHashElement(target) : target;
      if (el) {
        const top = Math.max(
          0,
          Math.round(el.getBoundingClientRect().top + window.scrollY + offset)
        );
        window.scrollTo({ top, behavior });
      }
    },
    [isReducedMotion]
  );

  const scrollToTop = useCallback(
    (immediate = true) => {
      scrollTo(0, { immediate, force: true });
    },
    [scrollTo]
  );

  const scrollToHash = useCallback(
    (hash: string, options?: Omit<SmoothScrollToOptions, "lock">) => {
      const el = resolveHashElement(hash);
      if (!el) return false;
      scrollTo(el, {
        offset: options?.offset ?? DEFAULT_HASH_OFFSET,
        immediate: options?.immediate ?? isReducedMotion,
        duration: options?.duration ?? 1.05,
        force: true,
      });
      return true;
    },
    [scrollTo, isReducedMotion]
  );

  const refreshScrollTriggers = useCallback(() => {
    if (typeof window === "undefined") return;
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const controller = useMemo<SmoothScrollController>(
    () => ({
      getLenis,
      stop,
      start,
      scrollTo,
      scrollToTop,
      scrollToHash,
      refreshScrollTriggers,
      isReducedMotion,
    }),
    [
      getLenis,
      stop,
      start,
      scrollTo,
      scrollToTop,
      scrollToHash,
      refreshScrollTriggers,
      isReducedMotion,
    ]
  );

  useEffect(() => {
    window.__smoothScroll = controller;
    return () => {
      if (window.__smoothScroll === controller) {
        delete window.__smoothScroll;
      }
    };
  }, [controller]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Honor prefers-reduced-motion: skip Lenis inertial smoothing
    if (isReducedMotion) {
      lenisRef.current = null;
      window.__lenis = null;
      const ctx = gsap.context(() => {
        ScrollTrigger.refresh();
      });
      return () => {
        ctx.revert();
        document.documentElement.style.overflow = "";
      };
    }

    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    if (stopDepthRef.current > 0) {
      lenis.stop();
    }

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };

    const ctx = gsap.context(() => {
      gsap.ticker.add(tickerUpdate);
      gsap.ticker.lagSmoothing(0);
    });

    // If page loaded directly with a hash (e.g. /work/#services), scroll once layout settles
    let hashRafId: number | null = null;
    if (window.location.hash) {
      const initialHash = window.location.hash;
      hashRafId = requestAnimationFrame(() => {
        lenis.resize();
        const el = resolveHashElement(initialHash);
        if (el) {
          lenis.scrollTo(el, {
            offset: DEFAULT_HASH_OFFSET,
            duration: 0.9,
            force: true,
          });
        }
        ScrollTrigger.refresh();
      });
    } else {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      if (hashRafId !== null) {
        cancelAnimationFrame(hashRafId);
      }
      gsap.ticker.remove(tickerUpdate);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      window.__lenis = null;
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      document.documentElement.style.overflow = "";
      ctx.revert();
    };
  }, [isReducedMotion]);

  return (
    <SmoothScrollContext.Provider value={controller}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
