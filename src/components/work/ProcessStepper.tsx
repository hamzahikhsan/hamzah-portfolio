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
    <div className="w-full border border-[var(--text-main)]/15 bg-[var(--bg-canvas)] font-mono">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--text-main)]/15 bg-[var(--text-main)]/[0.03] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f10000] inline-block" />
          <span className="text-[var(--text-muted)] uppercase tracking-widest text-[11px]">
            METHODOLOGY {"//"} 5-PHASE SPRINT
          </span>
        </div>
        <div className="text-[11px] text-[var(--text-muted)]">
          STEP <span className="text-[var(--text-main)] font-bold">{current.number}</span> OF{" "}
          {String(steps.length).padStart(2, "0")}
        </div>
      </div>

      {/* Horizontal Phase Timeline Track */}
      <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-[var(--text-main)]/15 divide-x divide-[var(--text-main)]/15 bg-[var(--text-main)]/[0.015]">
        {steps.map((s, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={s.number}
              onClick={() => setActiveStep(idx)}
              className={`p-3 text-left transition-all relative ${
                isActive
                  ? "bg-[var(--text-main)]/10 text-[var(--text-main)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/[0.04]"
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#f10000]" />
              )}
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className={isActive ? "text-[#f10000] font-bold" : "text-[var(--text-muted)]"}>
                  {s.number}
                </span>
                <span className="text-[9px] uppercase px-1 py-0.5 border border-[var(--text-main)]/15 text-[var(--text-muted)]">
                  {s.status === "completed" ? "✓" : "●"}
                </span>
              </div>
              <div className="text-[11px] font-bold truncate uppercase tracking-wider">
                {s.phase}
              </div>
              <div className="text-[9px] text-[var(--text-muted)] truncate hidden sm:block mt-0.5">
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Deep Dive Detail Panel */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--text-main)]/15 mb-6">
          <div>
            <div className="text-[#f10000] text-xs font-bold uppercase tracking-widest mb-1">
              PHASE {current.number} {"//"} {current.phase}
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-[var(--text-main)] tracking-tight">
              {current.title}
            </h3>
          </div>
          {current.duration && (
            <div className="inline-flex items-center px-3 py-1 bg-[var(--text-main)]/[0.04] border border-[var(--text-main)]/15 text-xs text-[var(--text-muted)] self-start">
              <span className="mr-2">DURATION:</span>
              <span className="font-bold text-[var(--text-main)]">{current.duration}</span>
            </div>
          )}
        </div>

        {/* Narrative & Takeaway */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">
              {"//"} Execution Narrative
            </div>
            <p className="font-sans text-sm sm:text-base text-[var(--text-main)]/85 leading-relaxed font-light">
              {current.description}
            </p>

            {current.keyTakeaway && (
              <div className="border-l-2 border-[#f10000] pl-4 py-2 bg-[var(--text-main)]/[0.03]">
                <div className="text-[10px] uppercase text-[#f10000] font-bold tracking-wider mb-1">
                  CRITICAL OUTCOME / ARCHITECTURAL DECISION
                </div>
                <div className="font-sans text-xs text-[var(--text-main)] italic">
                  &ldquo;{current.keyTakeaway}&rdquo;
                </div>
              </div>
            )}
          </div>

          {/* Deliverables checklist */}
          <div className="space-y-3">
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">
              {"//"} Tangible Artifacts
            </div>
            <ul className="space-y-2">
              {current.deliverables.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-[var(--text-main)]/80 bg-[var(--text-main)]/[0.03] p-2 border border-[var(--text-main)]/10"
                >
                  <span className="text-[#f10000] font-bold">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation bottom pills */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-[var(--text-main)]/15 text-xs">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
            className="px-3 py-1.5 border border-[var(--text-main)]/25 text-[var(--text-main)]/80 hover:text-[var(--text-main)] hover:border-[var(--text-main)] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            ← PREV PHASE
          </button>
          <span className="text-[var(--text-muted)] text-[11px] hidden sm:inline">
            USE CLICK TO NAVIGATE STEPS
          </span>
          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
            className="px-3 py-1.5 border border-[var(--text-main)]/25 text-[var(--text-main)]/80 hover:text-[var(--text-main)] hover:border-[var(--text-main)] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            NEXT PHASE →
          </button>
        </div>
      </div>
    </div>
  );
};
