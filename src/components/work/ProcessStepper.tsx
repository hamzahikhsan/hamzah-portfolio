"use client";

import React, { useState } from "react";

export interface ProcessPhase {
  number: string;
  phase: string;
  title: string;
  duration?: string;
  deliverables: string[];
  description: string;
  status: "completed" | "in-progress" | "validation";
  keyTakeaway?: string;
}

interface ProcessStepperProps {
  steps: ProcessPhase[];
  activeStepInitial?: number;
}

export const ProcessStepper: React.FC<ProcessStepperProps> = ({
  steps,
  activeStepInitial = 0,
}) => {
  const [activeStep, setActiveStep] = useState<number>(activeStepInitial);
  const current = steps[activeStep] || steps[0];

  return (
    <div className="w-full border border-white/10 bg-[#080808] font-mono">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0c0c0c] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f10000] inline-block" />
          <span className="text-white/40 uppercase tracking-widest text-[11px]">
            METHODOLOGY // 5-PHASE SPRINT
          </span>
        </div>
        <div className="text-[11px] text-white/50">
          STEP <span className="text-white font-bold">{current.number}</span> OF{" "}
          {String(steps.length).padStart(2, "0")}
        </div>
      </div>

      {/* Horizontal Phase Timeline Track */}
      <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-white/10 divide-x divide-white/10 bg-[#0a0a0a]">
        {steps.map((s, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={s.number}
              onClick={() => setActiveStep(idx)}
              className={`p-3 text-left transition-all relative ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/80 hover:bg-white/[0.03]"
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#f10000]" />
              )}
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className={isActive ? "text-[#f10000] font-bold" : "text-white/30"}>
                  {s.number}
                </span>
                <span className="text-[9px] uppercase px-1 py-0.5 border border-white/10 text-white/40">
                  {s.status === "completed" ? "✓" : "●"}
                </span>
              </div>
              <div className="text-[11px] font-bold truncate uppercase tracking-wider">
                {s.phase}
              </div>
              <div className="text-[9px] text-white/40 truncate hidden sm:block mt-0.5">
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Deep Dive Detail Panel */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div>
            <div className="text-[#f10000] text-xs font-bold uppercase tracking-widest mb-1">
              PHASE {current.number} // {current.phase}
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white tracking-tight">
              {current.title}
            </h3>
          </div>
          {current.duration && (
            <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 text-xs text-white/70 self-start">
              <span className="text-white/30 mr-2">DURATION:</span>
              <span className="font-bold text-white">{current.duration}</span>
            </div>
          )}
        </div>

        {/* Narrative & Takeaway */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs text-white/40 uppercase tracking-widest">
              // Execution Narrative
            </div>
            <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed font-light">
              {current.description}
            </p>

            {current.keyTakeaway && (
              <div className="border-l-2 border-[#f10000] pl-4 py-2 bg-white/[0.02]">
                <div className="text-[10px] uppercase text-[#f10000] font-bold tracking-wider mb-1">
                  CRITICAL OUTCOME / ARCHITECTURAL DECISION
                </div>
                <div className="font-sans text-xs text-white/90 italic">
                  "{current.keyTakeaway}"
                </div>
              </div>
            )}
          </div>

          {/* Deliverables checklist */}
          <div className="space-y-3">
            <div className="text-xs text-white/40 uppercase tracking-widest">
              // Tangible Artifacts
            </div>
            <ul className="space-y-2">
              {current.deliverables.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-white/70 bg-white/[0.02] p-2 border border-white/5"
                >
                  <span className="text-[#f10000] font-bold">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation bottom pills */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/10 text-xs">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
            className="px-3 py-1.5 border border-white/20 text-white/70 hover:text-white hover:border-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            ← PREV PHASE
          </button>
          <span className="text-white/30 text-[11px]">
            USE CLICK TO NAVIGATE STEPS
          </span>
          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
            className="px-3 py-1.5 border border-white/20 text-white/70 hover:text-white hover:border-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            NEXT PHASE →
          </button>
        </div>
      </div>
    </div>
  );
};
