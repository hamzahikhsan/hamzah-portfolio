import React from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Reveal } from "@/components/motion/Reveal";
import type { Experience } from "@/data/experience";

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="border-t border-[var(--text-main)]/20">
      {items.map((item) => (
        <li key={`${item.place}-${item.when}`} className="border-b border-[var(--text-main)]/20">
          <Reveal y={28}>
            <div className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8 md:py-10">
              <p className="text-sm text-[var(--text-muted)] md:col-span-2 md:pt-2">{item.when}</p>
              <div className="md:col-span-6">
                <h3 className="font-['Right_Grotesk',Impact,sans-serif] text-3xl font-bold uppercase leading-[1.05] sm:text-4xl lg:text-5xl">
                  {item.href ? (
                    <TransitionLink href={item.href} className="line-grow hover:text-[#F10000]">
                      {item.place}
                    </TransitionLink>
                  ) : (
                    item.place
                  )}
                </h3>
              </div>
              <div className="md:col-span-4 md:pt-2">
                <p className="font-medium">{item.role}</p>
                {item.detail && (
                  <p className="mt-1 leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
                )}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
