"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "./SmoothScroll";

export const ROUTE_TRANSITION_EVENT = "portfolio:route-reveal";

interface RouteTransitionConfig {
  label: string;
  points: readonly [string, string, string, string];
}

/**
 * 1:1 Route Loader Points from 03-INFORMATION-ARCHITECTURE-REV2.md §1
 */
const ROUTE_CONFIGS: Record<string, RouteTransitionConfig> = {
  "/": {
    label: "HAMZAH IKHSAN",
    points: ["Rebel", "Entrepreneur", "Disruptor", "Designer"],
  },
  "/life": {
    label: "MY LIFE",
    points: ["DKV Roots", "Vocational Mentor", "100+ Talent", "Design-to-Code"],
  },
  "/loves": {
    label: "MY LOVES",
    points: [
      "Cinema & Sci-Fi",
      "Analog Turntable",
      "Kinetic AMV",
      "Mechanical Speed",
    ],
  },
  "/work": {
    label: "SELECTED WORKS",
    points: [
      "UX Architecture",
      "Design Systems",
      "Next.js Sprints",
      "Shipped Products",
    ],
  },
  "/thoughts": {
    label: "THOUGHTS & ESSAYS",
    points: [
      "Product Craft",
      "Systems Thinking",
      "AI Velocity",
      "Design Rigor",
    ],
  },
  "/contact": {
    label: "GET IN TOUCH",
    points: [
      "Jakarta / WIB",
      "Sprint Booking",
      "Direct Dispatch",
      "Collaborations",
    ],
  },
  "/about": {
    label: "ABOUT ME",
    points: [
      "Product Designer",
      "Swiss Brutalist",
      "UI/UX Trainer",
      "MVP Engineer",
    ],
  },
  "/preview": {
    label: "PREVIEW SANDBOX",
    points: ["Internal Sandbox", "UI Primitives", "Motion Lab", "Noindex"],
  },
};

const WORK_SLUG_LABELS: Record<string, string> = {
  "faza-rent-car": "FAZA RENT CAR",
  "euphoric-disorder": "EUPHORIC DISORDER",
  maioffice: "MAIOFFICE",
  "laju-pos": "LAJU POS",
  vendora: "VENDORA UI KIT",
  "bbpvp-ai-mentorship": "BBPVP AI MENTORSHIP",
};

const CASE_STUDY_POINTS: readonly [string, string, string, string] = [
  "Case Study",
  "Verified Metrics",
  "System Craft",
  "Deep Dive",
];

// 2-column mechanical odometer strips (00% -> 100%)
const TENS_STRIP = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const ONES_STRIP = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

// Locked ~1.0s choreography timings
const LEAVE_DURATION_S = 0.26;
const COUNTER_DURATION_S = 0.62;
const REVEAL_TRIGGER_PROGRESS = 0.85;
const REVEAL_FADEOUT_DURATION_S = 0.3;
const SAFETY_TIMEOUT_MS = 1400;

const HASH_NAVBAR_OFFSET = -88;
const MAX_HASH_RETRY_ATTEMPTS = 16;
const HASH_RETRY_DELAY_MS = 50;

/**
 * Exact 2-segment cubic Bezier evaluator matching the custom loader curve:
 * M0,0 C0.126,0.382 0.454,0.191 0.454,0.408 C0.454,0.938 0.818,1.001 1,1
 */
function cubicBezierCoord(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number {
  const u = 1 - t;
  return (
    u * u * u * p0 +
    3 * u * u * t * p1 +
    3 * u * t * t * p2 +
    t * t * t * p3
  );
}

function solveSegmentY(
  targetX: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number
): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) * 0.5;
    const x = cubicBezierCoord(mid, x0, x1, x2, x3);
    if (x < targetX) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const t = (lo + hi) * 0.5;
  return cubicBezierCoord(t, y0, y1, y2, y3);
}

function editorialLoaderEase(progress: number): number {
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;

  const y =
    progress <= 0.454
      ? solveSegmentY(progress, 0, 0, 0.126, 0.382, 0.454, 0.191, 0.454, 0.408)
      : solveSegmentY(
          progress,
          0.454,
          0.408,
          0.454,
          0.938,
          0.818,
          1.001,
          1,
          1
        );
  return Math.max(0, Math.min(1, y));
}

function normalizePath(rawPath: string): string {
  const withoutQueryOrHash = rawPath.split(/[?#]/)[0] || "/";
  const withLeadingSlash = withoutQueryOrHash.startsWith("/")
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`;
  const trimmed = withLeadingSlash.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function findHashTarget(rawHash: string): HTMLElement | null {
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

function resolveRouteConfig(normalizedPath: string): RouteTransitionConfig {
  const exact = ROUTE_CONFIGS[normalizedPath];
  if (exact) return exact;

  if (normalizedPath.startsWith("/work/")) {
    const slug = decodeURIComponent(normalizedPath.slice("/work/".length))
      .split("/")[0]
      .toLowerCase();
    const label =
      WORK_SLUG_LABELS[slug] ||
      slug.replace(/[-_]+/g, " ").trim().toUpperCase() ||
      "CASE STUDY";
    return { label, points: CASE_STUDY_POINTS };
  }

  const fallbackLabel = normalizedPath
    .slice(1)
    .replace(/\//g, " / ")
    .replace(/[-_]+/g, " ")
    .toUpperCase();

  return {
    label: fallbackLabel || "HAMZAH IKHSAN",
    points: ROUTE_CONFIGS["/"].points,
  };
}

// --- Singleton navigation controller (works seamlessly without modifying RootLayout) ---
type NavigateHandler = (href: string) => boolean;
let activeNavigateHandler: NavigateHandler | null = null;

export function navigateWithTransition(href: string): boolean {
  if (activeNavigateHandler) {
    return activeNavigateHandler(href);
  }
  return false;
}

export interface PageTransitionContextValue {
  navigateTo: (href: string) => boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateTo: navigateWithTransition,
});

export const PageTransitionProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const value = useMemo<PageTransitionContextValue>(
    () => ({ navigateTo: navigateWithTransition }),
    []
  );
  return (
    <PageTransitionContext.Provider value={value}>
      {children}
    </PageTransitionContext.Provider>
  );
};

export function usePageTransition(): PageTransitionContextValue {
  return useContext(PageTransitionContext);
}

type TransitionPhase =
  | "idle"
  | "leaving"
  | "navigating"
  | "counting"
  | "revealing";

interface PendingNavigation {
  normalizedPath: string;
  fullHref: string;
  hash: string;
}

export const PageTransitionOverlay: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const smoothScroll = useSmoothScroll();
  const [, startTransition] = useTransition();

  const [isVisible, setIsVisible] = useState(false);
  const [routeMeta, setRouteMeta] = useState<RouteTransitionConfig>(
    ROUTE_CONFIGS["/"]
  );

  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const pointRefs = useRef<Array<HTMLDivElement | null>>([]);
  const loadingFillRef = useRef<HTMLDivElement>(null);
  const tensReelRef = useRef<HTMLDivElement>(null);
  const onesReelRef = useRef<HTMLDivElement>(null);

  const phaseRef = useRef<TransitionPhase>("idle");
  const pendingRef = useRef<PendingNavigation | null>(null);
  // Kept separate so cross-route #hash survives until after reveal & Lenis unlock
  const targetHashRef = useRef<string>("");
  const routeArrivedRef = useRef(false);
  const counterReachedThresholdRef = useRef(false);
  const revealTriggeredRef = useRef(false);

  const leaveTweenRef = useRef<gsap.core.Timeline | null>(null);
  const counterTweenRef = useRef<gsap.core.Tween | null>(null);
  const revealTweenRef = useRef<gsap.core.Tween | null>(null);

  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hashRetryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hashSettleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelUserScrollWatchRef = useRef<(() => void) | null>(null);
  const prevPathnameRef = useRef<string>(pathname);
  const isScrollLockedRef = useRef(false);

  const clearHashSchedulers = useCallback(() => {
    if (hashRetryTimerRef.current) {
      clearTimeout(hashRetryTimerRef.current);
      hashRetryTimerRef.current = null;
    }
    if (hashSettleTimerRef.current) {
      clearTimeout(hashSettleTimerRef.current);
      hashSettleTimerRef.current = null;
    }
    if (cancelUserScrollWatchRef.current) {
      cancelUserScrollWatchRef.current();
      cancelUserScrollWatchRef.current = null;
    }
  }, []);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const killAnimations = useCallback(() => {
    leaveTweenRef.current?.kill();
    leaveTweenRef.current = null;
    counterTweenRef.current?.kill();
    counterTweenRef.current = null;
    revealTweenRef.current?.kill();
    revealTweenRef.current = null;
  }, []);

  const unlockScrollIfNeeded = useCallback(() => {
    if (isScrollLockedRef.current) {
      isScrollLockedRef.current = false;
      smoothScroll.start();
    }
  }, [smoothScroll]);

  const dispatchRouteReveal = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(ROUTE_TRANSITION_EVENT));
    }
  }, []);

  /**
   * Align viewport precisely to cross-route #hash AFTER Lenis is unlocked and
   * ScrollTrigger has refreshed (0px drift on / -> /work/#services).
   */
  const alignToCrossRouteHash = useCallback(
    (hash: string) => {
      if (!hash) return;
      clearHashSchedulers();

      let attempts = 0;

      const tryScroll = () => {
        const el = findHashTarget(hash);
        if (!el) {
          attempts += 1;
          if (attempts < MAX_HASH_RETRY_ATTEMPTS) {
            hashRetryTimerRef.current = setTimeout(
              tryScroll,
              HASH_RETRY_DELAY_MS
            );
          } else {
            targetHashRef.current = "";
          }
          return;
        }

        if (typeof window !== "undefined" && window.location.hash !== hash) {
          window.history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${hash}`
          );
        }

        ScrollTrigger.refresh();
        smoothScroll.scrollToHash(hash, {
          offset: HASH_NAVBAR_OFFSET,
          immediate: true,
        });
        targetHashRef.current = "";

        // Single post-layout stability guard (cancelled immediately on user interaction)
        let userInteracted = false;
        const cleanupWatch = () => {
          window.removeEventListener("wheel", onUserInput);
          window.removeEventListener("touchstart", onUserInput);
          window.removeEventListener("keydown", onUserInput);
          cancelUserScrollWatchRef.current = null;
        };
        const onUserInput = () => {
          userInteracted = true;
          if (hashSettleTimerRef.current) {
            clearTimeout(hashSettleTimerRef.current);
            hashSettleTimerRef.current = null;
          }
          cleanupWatch();
        };

        window.addEventListener("wheel", onUserInput, { passive: true });
        window.addEventListener("touchstart", onUserInput, { passive: true });
        window.addEventListener("keydown", onUserInput, { passive: true });
        cancelUserScrollWatchRef.current = cleanupWatch;

        hashSettleTimerRef.current = setTimeout(() => {
          cleanupWatch();
          if (userInteracted || phaseRef.current !== "idle") return;
          const settledEl = findHashTarget(hash);
          if (!settledEl) return;
          const expectedTop = Math.abs(HASH_NAVBAR_OFFSET);
          const actualTop = settledEl.getBoundingClientRect().top;
          if (Math.abs(actualTop - expectedTop) > 12) {
            ScrollTrigger.refresh();
            smoothScroll.scrollToHash(hash, {
              offset: HASH_NAVBAR_OFFSET,
              immediate: true,
            });
          }
        }, 140);
      };

      // Attempt 0 runs synchronously right after Lenis unlock so there is zero frame gap
      tryScroll();
    },
    [clearHashSchedulers, smoothScroll]
  );

  /**
   * Pure DOM visual update for _Counter phase (0 React setState calls per frame):
   * - Red clip-path sweep on giant "loading" wordmark
   * - 2-column rolling odometer (00% -> 100%)
   * - 4 sequential destination points (1-by-1 highlight 0.25 -> 1 -> 0.25)
   */
  const renderCounterVisuals = useCallback((rawProgress: number) => {
    const clampedRaw = Math.max(0, Math.min(1, rawProgress));
    const eased = editorialLoaderEase(clampedRaw);
    const val = eased * 100;

    // 1. Bottom-left giant red "loading" clip-path left-to-right fill
    if (loadingFillRef.current) {
      const rightInset = Math.max(0, (1 - eased) * 100);
      loadingFillRef.current.style.clipPath = `inset(0 ${rightInset.toFixed(2)}% 0 0)`;
    }

    // 2. Bottom-right 2-column mechanical rolling odometer (00% -> 100%)
    const onesPos = val >= 100 ? 10 : val % 10;
    const tensInt = Math.floor(val / 10);
    const tensCarry = Math.max(0, (val % 10) - 9);
    const tensPos = val >= 100 ? 10 : Math.min(10, tensInt + tensCarry);

    if (tensReelRef.current) {
      gsap.set(tensReelRef.current, {
        yPercent: -(tensPos / TENS_STRIP.length) * 100,
      });
    }
    if (onesReelRef.current) {
      gsap.set(onesReelRef.current, {
        yPercent: -(onesPos / ONES_STRIP.length) * 100,
      });
    }

    // 3. 4 loaderPoints lighting up 1-by-1 sequentially across the counter phase
    const activeQuarter = Math.min(3, Math.floor(clampedRaw * 4));
    for (let i = 0; i < 4; i++) {
      const pointEl = pointRefs.current[i];
      if (!pointEl) continue;
      const isLit = i === activeQuarter;
      pointEl.style.opacity = isLit ? "1" : "0.25";
    }
  }, []);

  const finalizePostReveal = useCallback(
    (capturedHash: string) => {
      clearSafetyTimer();
      counterTweenRef.current?.kill();
      counterTweenRef.current = null;
      revealTweenRef.current = null;

      const overlay = overlayRef.current;
      if (overlay) {
        gsap.set(overlay, {
          opacity: 0,
          visibility: "hidden",
          pointerEvents: "none",
        });
      }

      phaseRef.current = "idle";
      pendingRef.current = null;
      routeArrivedRef.current = false;
      counterReachedThresholdRef.current = false;
      revealTriggeredRef.current = false;
      setIsVisible(false);

      // Re-enable Lenis first so scroll alignment & ScrollTrigger operate on live instance
      unlockScrollIfNeeded();
      ScrollTrigger.refresh();

      if (capturedHash) {
        alignToCrossRouteHash(capturedHash);
      } else {
        smoothScroll.scrollToTop(true);
        smoothScroll.refreshScrollTriggers();
      }
    },
    [
      alignToCrossRouteHash,
      clearSafetyTimer,
      smoothScroll,
      unlockScrollIfNeeded,
    ]
  );

  const triggerReveal = useCallback(() => {
    if (revealTriggeredRef.current || phaseRef.current === "idle") return;
    revealTriggeredRef.current = true;
    clearSafetyTimer();
    phaseRef.current = "revealing";

    const capturedHash = targetHashRef.current || pendingRef.current?.hash || "";
    const overlay = overlayRef.current;

    // Position viewport before fade-out so new page emerges already aligned (never overwriting #hash)
    if (capturedHash) {
      const preEl = findHashTarget(capturedHash);
      if (preEl && typeof window !== "undefined") {
        const preTop = Math.max(
          0,
          Math.round(
            preEl.getBoundingClientRect().top +
              window.scrollY +
              HASH_NAVBAR_OFFSET
          )
        );
        window.scrollTo({ top: preTop, behavior: "auto" });
      }
      ScrollTrigger.refresh();
    } else {
      smoothScroll.scrollToTop(true);
      ScrollTrigger.refresh();
    }

    // Notify Hero / PageHero to run subtle entrance animation as overlay dissolves
    dispatchRouteReveal();

    if (!overlay) {
      finalizePostReveal(capturedHash);
      return;
    }

    // Release pointer events as overlay fades out so new page feels immediately responsive
    overlay.style.pointerEvents = "none";

    revealTweenRef.current?.kill();
    revealTweenRef.current = gsap.to(overlay, {
      opacity: 0,
      duration: REVEAL_FADEOUT_DURATION_S,
      ease: "power2.inOut",
      onComplete: () => {
        finalizePostReveal(capturedHash);
      },
    });
  }, [
    clearSafetyTimer,
    dispatchRouteReveal,
    finalizePostReveal,
    smoothScroll,
  ]);

  const startCounterPhase = useCallback(() => {
    phaseRef.current = "counting";
    counterReachedThresholdRef.current = false;

    const progressState = { p: 0 };
    renderCounterVisuals(0);

    counterTweenRef.current?.kill();
    counterTweenRef.current = gsap.to(progressState, {
      p: 1,
      duration: COUNTER_DURATION_S,
      ease: "none",
      onUpdate: () => {
        renderCounterVisuals(progressState.p);
        if (
          !counterReachedThresholdRef.current &&
          progressState.p >= REVEAL_TRIGGER_PROGRESS
        ) {
          counterReachedThresholdRef.current = true;
          if (routeArrivedRef.current) {
            triggerReveal();
          }
        }
      },
      onComplete: () => {
        renderCounterVisuals(1);
        counterReachedThresholdRef.current = true;
        if (routeArrivedRef.current && !revealTriggeredRef.current) {
          triggerReveal();
        }
      },
    });
  }, [renderCounterVisuals, triggerReveal]);

  const startTransitionFlow = useCallback(
    (nextNav: PendingNavigation) => {
      clearHashSchedulers();
      targetHashRef.current = nextNav.hash;

      // Honor prefers-reduced-motion: skip overlay animation, navigate cleanly
      if (smoothScroll.isReducedMotion) {
        pendingRef.current = nextNav;
        startTransition(() => {
          router.push(nextNav.fullHref, { scroll: false });
        });
        return;
      }

      if (phaseRef.current !== "idle") return;

      const config = resolveRouteConfig(nextNav.normalizedPath);
      setRouteMeta(config);
      setIsVisible(true);

      phaseRef.current = "leaving";
      pendingRef.current = nextNav;
      routeArrivedRef.current = false;
      counterReachedThresholdRef.current = false;
      revealTriggeredRef.current = false;

      if (!isScrollLockedRef.current) {
        isScrollLockedRef.current = true;
        smoothScroll.stop();
      }

      clearSafetyTimer();
      killAnimations();

      // Safety fallback: guarantee overlay never traps user
      safetyTimerRef.current = setTimeout(() => {
        routeArrivedRef.current = true;
        counterReachedThresholdRef.current = true;
        renderCounterVisuals(1);
        triggerReveal();
      }, SAFETY_TIMEOUT_MS);

      const overlay = overlayRef.current;
      const logo = logoRef.current;

      if (!overlay) {
        phaseRef.current = "navigating";
        startTransition(() => {
          router.push(nextNav.fullHref, { scroll: false });
        });
        return;
      }

      // Synchronous visibility & initial frame setup -> ZERO frame flash of next page!
      gsap.set(overlay, {
        opacity: 0,
        visibility: "visible",
        pointerEvents: "auto",
      });
      if (logo) {
        gsap.set(logo, { opacity: 0, y: 10 });
      }
      renderCounterVisuals(0);

      // Phase 1 (_Leave): fade overlay to 100% opaque BEFORE calling router.push
      const leaveTl = gsap.timeline({
        onComplete: () => {
          // Overlay is now strictly opacity === 1. Safe to swap Next.js route underneath!
          phaseRef.current = "navigating";
          startTransition(() => {
            router.push(nextNav.fullHref, { scroll: false });
          });
          // Kick off _Counter immediately so total perceived duration stays ~1.0s
          startCounterPhase();
        },
      });
      leaveTweenRef.current = leaveTl;

      leaveTl.to(overlay, {
        opacity: 1,
        duration: LEAVE_DURATION_S,
        ease: "power3.out",
      });
      if (logo) {
        leaveTl.to(
          logo,
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: "power2.out",
          },
          0.04
        );
      }
    },
    [
      clearHashSchedulers,
      clearSafetyTimer,
      killAnimations,
      renderCounterVisuals,
      router,
      smoothScroll,
      startCounterPhase,
      startTransition,
      triggerReveal,
    ]
  );

  // Unified programmatic entry point used by <TransitionLink> & global fallback interceptor
  const handleNavigateRequest = useCallback(
    (rawHref: string): boolean => {
      if (typeof window === "undefined" || !rawHref) return false;

      if (
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return false;
      }

      // Same-page hash link (e.g. href="#services") -> Lenis smooth scroll, no loader overlay
      if (rawHref.startsWith("#")) {
        if (rawHref === "#") {
          smoothScroll.scrollToTop(false);
          return true;
        }
        window.history.pushState(null, "", rawHref);
        smoothScroll.scrollToHash(rawHref);
        return true;
      }

      let resolvedUrl: URL;
      try {
        resolvedUrl = new URL(rawHref, window.location.href);
      } catch {
        return false;
      }

      if (resolvedUrl.origin !== window.location.origin) {
        return false;
      }

      const currentNormalized = normalizePath(window.location.pathname);
      const targetNormalized = normalizePath(resolvedUrl.pathname);

      // Same route: scroll to hash if present, otherwise no-op
      if (targetNormalized === currentNormalized) {
        if (resolvedUrl.hash) {
          window.history.pushState(null, "", resolvedUrl.hash);
          smoothScroll.scrollToHash(resolvedUrl.hash);
        }
        return true;
      }

      const fullHref = `${resolvedUrl.pathname}${resolvedUrl.search}${resolvedUrl.hash}`;
      startTransitionFlow({
        normalizedPath: targetNormalized,
        fullHref,
        hash: resolvedUrl.hash,
      });
      return true;
    },
    [smoothScroll, startTransitionFlow]
  );

  // Register singleton controller
  useEffect(() => {
    activeNavigateHandler = handleNavigateRequest;
    return () => {
      if (activeNavigateHandler === handleNavigateRequest) {
        activeNavigateHandler = null;
      }
    };
  }, [handleNavigateRequest]);

  // Global window capture safety-net for any non-TransitionLink internal <a>/<Link>
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const handleWindowCaptureClick = (e: MouseEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0 ||
        e.defaultPrevented
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      // Let <TransitionLink> handle itself synchronously (preserves its consumer onClick callbacks)
      if (anchor.hasAttribute("data-transition-link")) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      if (
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:") ||
        anchor.getAttribute("target") === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      if (!rawHref.startsWith("#")) {
        try {
          const resolvedUrl = new URL(rawHref, window.location.href);
          if (resolvedUrl.origin !== window.location.origin) {
            return;
          }
        } catch {
          return;
        }
      }

      // Stop propagation BEFORE React root receives click so Next.js <Link> cannot race ahead!
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      handleNavigateRequest(rawHref);
    };

    window.addEventListener("click", handleWindowCaptureClick, {
      capture: true,
    });
    return () => {
      window.removeEventListener("click", handleWindowCaptureClick, {
        capture: true,
      });
    };
  }, [handleNavigateRequest]);

  // Synchronize route completion -> trigger reveal once counter >= 85% (or handle reduced-motion / Back-Forward)
  useEffect(() => {
    const normalizedCurrent = normalizePath(pathname);
    const pending = pendingRef.current;

    if (pending && normalizedCurrent === pending.normalizedPath) {
      prevPathnameRef.current = pathname;
      routeArrivedRef.current = true;

      if (
        phaseRef.current === "navigating" ||
        phaseRef.current === "counting"
      ) {
        if (counterReachedThresholdRef.current && !revealTriggeredRef.current) {
          triggerReveal();
        }
        return;
      }

      if (phaseRef.current === "leaving" || phaseRef.current === "revealing") {
        return;
      }

      // Reduced-motion direct navigation completion
      const capturedHash = targetHashRef.current || pending.hash;
      pendingRef.current = null;
      if (capturedHash) {
        alignToCrossRouteHash(capturedHash);
      } else {
        requestAnimationFrame(() => {
          smoothScroll.scrollToTop(true);
          ScrollTrigger.refresh();
        });
      }
      dispatchRouteReveal();
      return;
    }

    // Browser Back/Forward or external navigation outside overlay
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      const browserHash =
        typeof window !== "undefined" ? window.location.hash : "";
      if (browserHash) {
        alignToCrossRouteHash(browserHash);
      } else {
        requestAnimationFrame(() => {
          smoothScroll.scrollToTop(true);
          ScrollTrigger.refresh();
        });
      }
      dispatchRouteReveal();
    }
  }, [
    alignToCrossRouteHash,
    dispatchRouteReveal,
    pathname,
    smoothScroll,
    triggerReveal,
  ]);

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      clearSafetyTimer();
      clearHashSchedulers();
      killAnimations();
      unlockScrollIfNeeded();
    };
  }, [clearHashSchedulers, clearSafetyTimer, killAnimations, unlockScrollIfNeeded]);

  return (
    <div
      ref={overlayRef}
      data-page-transition-overlay="true"
      aria-hidden={!isVisible}
      className={`fixed inset-0 z-[99998] overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-main)] select-none will-change-[opacity] ${
        isVisible ? "" : "invisible pointer-events-none opacity-0"
      }`}
    >
      <div className="w-full h-full max-w-[1920px] mx-auto px-6 sm:px-12 py-6 sm:py-10 flex flex-col justify-between">
        {/* Top Row: Geometric Monogram [H] (.loader__logo) + Subtle Route Marker */}
        <div
          ref={logoRef}
          className="flex items-center justify-between will-change-transform"
        >
          <div className="flex items-center gap-3">
            <svg
              width="34"
              height="34"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="text-[var(--text-main)]"
            >
              <rect
                x="2"
                y="2"
                width="36"
                height="36"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M12 10V30M28 10V30M12 20H28"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <span
            aria-hidden="true"
            className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]"
          >
            {routeMeta.label}
          </span>
        </div>

        {/* Center: 4 Sequential Destination Points (.loader__points) */}
        <div
          aria-hidden="true"
          className="my-auto py-8 flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-6 sm:gap-x-10 text-center">
            {routeMeta.points.map((point, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  pointRefs.current[idx] = el;
                }}
                className="flex flex-col items-center gap-2 opacity-25 transition-opacity duration-150"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#F10000] font-bold tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-sans text-sm sm:text-base md:text-lg font-medium tracking-tight text-[var(--text-main)]">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Giant 2-Layer "loading" Clip-Path (Left) + Rolling 00%->100% Odometer (Right) */}
        <div
          aria-hidden="true"
          className="flex items-end justify-between gap-4 pt-4 border-t border-[var(--text-main)]/10"
        >
          {/* Bottom Left: 2-layer giant wordmark "loading" (wireframe stroke + solid red clipPath reveal) */}
          <div className="relative inline-block shrink min-w-0 leading-[0.82]">
            <div
              className="font-['Right_Grotesk',Impact,sans-serif] text-[16vw] sm:text-[13vw] lg:text-[10.5vw] font-bold tracking-tight lowercase leading-[0.82] whitespace-nowrap"
              style={{
                WebkitTextStroke: "1.5px var(--text-main)",
                color: "transparent",
              }}
            >
              loading
            </div>
            <div
              ref={loadingFillRef}
              className="absolute inset-0 font-['Right_Grotesk',Impact,sans-serif] text-[16vw] sm:text-[13vw] lg:text-[10.5vw] font-bold tracking-tight lowercase leading-[0.82] whitespace-nowrap text-[#F10000] [clip-path:inset(0_100%_0_0)]"
            >
              loading
            </div>
          </div>

          {/* Bottom Right: 2-column rolling mechanical odometer with top fade mask */}
          <div
            className="shrink-0 flex items-baseline gap-0.5 font-['Right_Grotesk',Impact,sans-serif] font-bold text-[#F10000] tracking-tighter tabular-nums"
            style={{
              maskImage: "linear-gradient(to top, black 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to top, black 82%, transparent 100%)",
            }}
          >
            <div className="flex items-start text-5xl sm:text-7xl md:text-8xl leading-none">
              {/* Tens + 100 Column */}
              <div className="h-[1em] overflow-hidden">
                <div
                  ref={tensReelRef}
                  className="flex flex-col text-right will-change-transform"
                >
                  {TENS_STRIP.map((digit, i) => (
                    <span
                      key={`tr-t-${i}`}
                      className="h-[1em] leading-none block"
                    >
                      {digit}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ones Column */}
              <div className="h-[1em] overflow-hidden">
                <div
                  ref={onesReelRef}
                  className="flex flex-col will-change-transform"
                >
                  {ONES_STRIP.map((digit, i) => (
                    <span
                      key={`tr-o-${i}`}
                      className="h-[1em] leading-none block"
                    >
                      {digit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <span className="text-2xl sm:text-4xl md:text-5xl leading-none">
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
