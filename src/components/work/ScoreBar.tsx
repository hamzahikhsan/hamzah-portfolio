"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/** A score out of `max`, drawn as a bar that fills when it scrolls into view. */
export function ScoreBar({ value, max, low }: { value: number; max: number; low?: boolean }) {
  const reduced = useReducedMotion();
  const scaleX = value / max;

  return (
    <span aria-hidden="true" className="my-2 block h-1.5 bg-[var(--text-main)]/15">
      <motion.span
        className={`block h-full origin-left ${low ? "bg-[#F10000]" : "bg-[var(--text-main)]"}`}
        initial={{ scaleX: reduced ? scaleX : 0 }}
        whileInView={{ scaleX }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}
