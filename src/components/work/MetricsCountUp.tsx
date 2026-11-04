"use client";

import React, { useEffect, useState, useRef } from "react";

interface MetricItemProps {
  value: string; // e.g. "6.1", "140+", "35%", "5.0"
  label: string;
  detail?: string;
  source?: string;
}

interface MetricsCountUpProps {
  metrics: MetricItemProps[];
  title?: string;
}

export const MetricsCountUp: React.FC<MetricsCountUpProps> = ({
  metrics,
  title = "VERIFIED IMPACT // DATA EVIDENCE",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full border border-white/10 bg-[#080808] font-mono"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0c0c0c] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f10000]" />
          <span className="text-white/40 uppercase tracking-widest text-[11px]">
            {title}
          </span>
        </div>
        <span className="text-white/30 text-[10px]">
          [STATUS: BENCHMARK_VERIFIED]
        </span>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-${Math.min(
          metrics.length,
          4
        )} divide-y md:divide-y-0 md:divide-x divide-white/10 bg-[#0a0a0a]`}
      >
        {metrics.map((m, idx) => (
          <div key={idx} className="p-6 sm:p-8 relative group overflow-hidden">
            {/* Subtle red indicator on hover */}
            <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-[#f10000] transition-all duration-300" />

            <div className="text-[10px] text-white/40 uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>METRIC // 0{idx + 1}</span>
              {m.source && (
                <span className="text-[9px] text-[#f10000] border border-[#f10000]/30 px-1">
                  {m.source}
                </span>
              )}
            </div>

            {/* Giant Metric Display */}
            <div className="text-4xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-white my-3 flex items-baseline">
              <span
                className={`transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                {m.value}
              </span>
            </div>

            <div className="text-xs font-bold text-white uppercase tracking-wider mb-1">
              {m.label}
            </div>

            {m.detail && (
              <p className="text-[11px] text-white/50 leading-relaxed font-sans font-light mt-2">
                {m.detail}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
