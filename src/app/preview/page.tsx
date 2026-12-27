"use client";

import React, { useState } from "react";
import { CASE_STUDIES_DATA } from "@/data/portfolio";
import { CaseStudyView } from "@/components/work/CaseStudyView";

/** Internal, noindex page for checking the case study layout with each project. */
export default function PreviewSandboxPage() {
  const [selectedId, setSelectedId] = useState(CASE_STUDIES_DATA[0].id);
  const project = CASE_STUDIES_DATA.find((p) => p.id === selectedId) ?? CASE_STUDIES_DATA[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] pb-32 pt-[96px] text-[var(--text-main)]">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <label htmlFor="preview-project" className="block text-sm text-[var(--text-muted)]">
          Preview project
        </label>
        <select
          id="preview-project"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="min-h-11 w-full max-w-sm border border-[var(--text-main)]/25 bg-[var(--bg-canvas)] px-3 text-base"
        >
          {CASE_STUDIES_DATA.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <main>
        <CaseStudyView key={project.id} project={project} />
      </main>
    </div>
  );
}
