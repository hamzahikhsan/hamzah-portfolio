"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import type { Img } from "@/data/portfolio";
import { ZoomImage } from "../ZoomImage";

/** The gallery stays centred on screen while pinned, but never higher than this (the navbar). */
const MIN_STICK = 96;
const PINNED_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(PINNED_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

interface Item {
  image: Img;
  title: string;
  body: string;
}

function Card({ item }: { item: Item }) {
  return (
    <figure className="space-y-3">
      <ZoomImage
        image={item.image}
        className="aspect-[16/10]"
        imgClassName="h-full w-full object-cover object-top"
        sizes="(max-width: 1024px) 85vw, 640px"
      />
      <figcaption className="space-y-1">
        <h3 className="text-lg font-medium">{item.title}</h3>
        <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-main)]/75">{item.body}</p>
      </figcaption>
    </figure>
  );
}

/** Wide screens: the row stays put and moves sideways as the page scrolls. Elsewhere: swipe. */
export function HorizontalScreens({ items }: { items: Item[] }) {
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PINNED_QUERY).matches,
    () => false
  );

  if (pinned) return <Pinned items={items} />;

  return (
    <ul
      data-lenis-prevent-horizontal=""
      className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
    >
      {items.map((item) => (
        <li key={item.title} className="w-[85%] shrink-0 snap-start sm:w-[70%]">
          <Card item={item} />
        </li>
      ))}
    </ul>
  );
}

function Pinned({ items }: { items: Item[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [size, setSize] = useState({ shift: 0, height: 0, stick: MIN_STICK });
  const { scrollTo, refreshScrollTriggers } = useSmoothScroll();

  useEffect(() => {
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!sticky || !track) return;
    const observer = new ResizeObserver(() => {
      const height = sticky.offsetHeight;
      setSize({
        shift: Math.max(0, track.scrollWidth - sticky.clientWidth),
        height,
        stick: Math.max(MIN_STICK, Math.round((window.innerHeight - height) / 2)),
      });
    });
    observer.observe(sticky);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // The wrapper grows once measured, which moves everything below it.
  useEffect(() => {
    refreshScrollTriggers();
  }, [size, refreshScrollTriggers]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: [`start ${size.stick}px`, `end ${size.stick + size.height}px`],
  });
  const x = useTransform(scrollYProgress, (progress) => -progress * size.shift);

  // Keyboard users tab into cards that are off to the side: scroll the page to bring them in.
  const reveal = (card: HTMLElement) => {
    const wrap = wrapRef.current;
    if (!wrap || !card.matches(":focus-within")) return;
    if (!(document.activeElement as HTMLElement | null)?.matches(":focus-visible")) return;
    const start = wrap.getBoundingClientRect().top + window.scrollY - size.stick;
    scrollTo(start + Math.min(size.shift, card.offsetLeft), { immediate: true });
  };

  return (
    <div ref={wrapRef} style={{ height: size.height ? size.height + size.shift : undefined }}>
      <div ref={stickyRef} className="sticky overflow-x-clip" style={{ top: size.stick }}>
        <motion.ul ref={trackRef} style={{ x }} className="relative flex w-max gap-6">
          {items.map((item) => (
            <li
              key={item.title}
              className="w-[min(720px,56vw,calc((100svh-260px)*1.6))] shrink-0"
              onFocus={(event) => reveal(event.currentTarget)}
            >
              <Card item={item} />
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
