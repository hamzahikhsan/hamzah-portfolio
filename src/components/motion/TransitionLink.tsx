"use client";

import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import { navigateWithTransition } from "./PageTransitionOverlay";

export interface TransitionLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  /** Optional prefetch on pointer hover for zero-latency static route swaps (default: true) */
  prefetch?: boolean;
}

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  );
}

function isExternalOrSpecialHref(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:")
  );
}

/**
 * Synchronous transition-aware anchor that prevents Next.js <Link> from racing
 * ahead of PageTransitionOverlay (0ms pre-route flash guarantee).
 */
export const TransitionLink = React.forwardRef<
  HTMLAnchorElement,
  TransitionLinkProps
>(function TransitionLink(
  {
    href,
    prefetch = true,
    onClick,
    onMouseEnter,
    target,
    download,
    children,
    ...rest
  },
  ref
) {
  const router = useRouter();

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onMouseEnter?.(e);
      if (
        !prefetch ||
        !href ||
        href.startsWith("#") ||
        isExternalOrSpecialHref(href)
      ) {
        return;
      }
      try {
        router.prefetch(href);
      } catch {
        // Ignore prefetch errors on non-Next routes
      }
    },
    [href, onMouseEnter, prefetch, router]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);

      if (
        e.defaultPrevented ||
        !isPlainLeftClick(e) ||
        target === "_blank" ||
        download !== undefined ||
        !href ||
        isExternalOrSpecialHref(href)
      ) {
        return;
      }

      // Check same-origin before intercepting
      if (typeof window !== "undefined" && !href.startsWith("#")) {
        try {
          const resolved = new URL(href, window.location.href);
          if (resolved.origin !== window.location.origin) {
            return;
          }
        } catch {
          return;
        }
      }

      e.preventDefault();
      e.stopPropagation();

      const handled = navigateWithTransition(href);
      if (!handled && typeof window !== "undefined" && !href.startsWith("#")) {
        // Fallback if overlay controller is somehow not mounted
        router.push(href, { scroll: false });
      }
    },
    [download, href, onClick, router, target]
  );

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      download={download}
      data-transition-link="true"
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
});
