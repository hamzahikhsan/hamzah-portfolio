import React from "react";
import { WordScrub } from "@/components/motion/WordScrub";

const LINE = "Good design is not only about visuals. It is about clarity, empathy and real impact.";

/** One sentence from the owner, lit word by word while it is read. */
export function QuoteScrub() {
  return (
    <section className="overflow-hidden px-5 py-28 sm:px-12 sm:py-44">
      <div className="mx-auto max-w-[1720px]">
        <WordScrub
          className="max-w-[17em] font-['Right_Grotesk',Impact,sans-serif] text-[13vw] font-bold uppercase leading-[1.04] sm:text-7xl lg:text-[7.2vw] min-[1720px]:text-[124px]"
          highlightWords={["CLARITY", "EMPATHY", "IMPACT"]}
          startTrigger="top 80%"
          endTrigger="bottom 55%"
          inlineAfterIndex={6}
          inlineComponent={
            <span className="block aspect-[546/250] w-[1.9em] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hamzah-home-quote-strip.webp"
                alt="Hamzah sketching in a notebook beside a laptop"
                width={1852}
                height={849}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </span>
          }
        >
          {LINE}
        </WordScrub>
        <p className="mt-8 text-base font-medium text-[#F10000] sm:text-lg">Hamzah Ikhsan</p>
      </div>
    </section>
  );
}
