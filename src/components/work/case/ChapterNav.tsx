"use client";

import React, { useEffect, useRef, useState } from "react";

interface Item {
  id: string;
  title: string;
}

/** Which chapter is on screen: the last one whose start has passed the upper third. */
function useActiveChapter(items: Item[]) {
  const [state, setState] = useState({ active: items[0]?.id, progress: 0 });

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let active = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) active = item.id;
      }
      const body = document.getElementById("case-body")?.getBoundingClientRect();
      const span = body ? body.height - window.innerHeight : 0;
      const progress = body && span > 0 ? Math.min(1, Math.max(0, -body.top / span)) : 0;
      setState({ active, progress });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return state;
}

/** Sticky chapter index: a column on wide screens, a row of chips under the navbar below that. */
export function ChapterNav({ items }: { items: Item[] }) {
  const { active, progress } = useActiveChapter(items);
  const rowRef = useRef<HTMLOListElement>(null);

  // Keep the active chip in view by scrolling only the chip row, never the page.
  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Chapters"
      className="sticky top-[74px] z-30 -mx-4 mb-4 border-b border-[var(--text-main)]/15 bg-[var(--bg-canvas)] sm:top-[82px] sm:-mx-6 lg:top-28 lg:mx-0 lg:mb-0 lg:self-start lg:border-b-0"
    >
      <ol
        ref={rowRef}
        data-lenis-prevent-horizontal=""
        className="relative flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:px-6 lg:block lg:space-y-1 lg:overflow-visible lg:p-0"
      >
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={`flex min-h-11 items-center whitespace-nowrap px-3 text-sm transition-colors lg:whitespace-normal lg:py-2 lg:leading-snug ${
                  current
                    ? "bg-[var(--band-bg)] font-medium text-[var(--band-fg)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
      <span aria-hidden="true" className="block h-0.5 origin-left bg-[#F10000] lg:hidden" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  );
}
