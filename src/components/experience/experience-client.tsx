"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckSquare,
  Globe,
  Image as ImageIcon,
  Layers,
  Square,
  Wrench,
} from "lucide-react";
import { LOCAL_WEB_DEV, UIUX_EXPERIENCE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function ExperienceClient() {
  const [activePhase, setActivePhase] = useState(0);
  const [confirmedPhases, setConfirmedPhases] = useState<string[]>([
    "planning",
    "interface",
    "responsive",
    "frontend",
  ]);

  const toggleCapability = (id: string) => {
    setConfirmedPhases((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-10 sm:px-6">
      {/* Integrity Alert */}
      <div className="flex items-start gap-3 border border-os-amber/40 bg-os-amber/10 px-4 py-3 font-mono text-xs text-os-amber">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          HONEST RECORD PROTOCOL: Missing company names, verified dates, tools, screenshots, business names, and live URLs are marked as editable placeholders. Nothing is fabricated.
        </span>
      </div>

      {/* 01 // UI/UX DESIGN EXPERIENCE */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-os-border pb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-cyan">
              EXP-01 // EARLY PROFESSIONAL EXPERIENCE
            </div>
            <h2 className="mt-1 flex items-center gap-2.5 font-sans text-2xl font-bold text-os-text sm:text-3xl">
              <Layers className="h-6 w-6 text-os-cyan" />
              <span>{UIUX_EXPERIENCE.roleTitle}</span>
            </h2>
            <p className="mt-1 font-mono text-xs text-os-text-muted">
              {UIUX_EXPERIENCE.context}
            </p>
          </div>
          <span className="border border-os-amber/40 bg-os-amber/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-os-amber">
            {UIUX_EXPERIENCE.datePlaceholder}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Metadata Dossier */}
          <div className="os-frame space-y-5 p-6">
            <p className="text-sm leading-relaxed text-os-text-dim">
              {UIUX_EXPERIENCE.summary}
            </p>

            <div className="grid gap-3 border-t border-os-border pt-4 font-mono text-xs">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Company / Startup
                </div>
                <div className="mt-1 text-os-amber">
                  {UIUX_EXPERIENCE.companyPlaceholder}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Project Scope
                </div>
                <div className="mt-1 text-os-amber">
                  {UIUX_EXPERIENCE.projectPlaceholder}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Design Tools (Confirm Actual Usage)
                </div>
                <div className="mt-1 text-os-text-dim">
                  {UIUX_EXPERIENCE.toolsNote}
                </div>
              </div>
            </div>

            <div className="border-t border-os-border pt-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                Verified Deliverables Slots
              </div>
              <ul className="space-y-2 font-mono text-xs text-os-text-dim">
                {UIUX_EXPERIENCE.deliverablesPlaceholder.map((item) => (
                  <li
                    key={item}
                    className="border border-dashed border-os-border-strong bg-os-bg/60 px-3 py-2 text-os-amber/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Design Workflow Inspector */}
          <div className="border border-os-border bg-os-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
                Design Workflow Inspector
              </span>
              <span className="font-mono text-[10px] text-os-text-muted">
                SELECT A PHASE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {UIUX_EXPERIENCE.workflow.map((step, idx) => (
                <button
                  key={step.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={cn(
                    "flex flex-col border px-2.5 py-2.5 text-left font-mono transition-colors",
                    activePhase === idx
                      ? "border-os-cyan bg-os-cyan/15 text-os-cyan"
                      : "border-os-border bg-os-bg text-os-text-muted hover:border-os-border-strong hover:text-os-text"
                  )}
                >
                  <span className="text-[10px] opacity-75">{step.phase}</span>
                  <span className="mt-1 text-[11px] font-medium leading-tight">
                    {step.title}
                  </span>
                </button>
              ))}
            </div>

            <motion.div
              key={activePhase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-6 border border-os-border bg-[#070a0e] p-5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                <span>PHASE {UIUX_EXPERIENCE.workflow[activePhase].phase}</span>
                <span className="text-os-amber">PLACEHOLDER DETAIL</span>
              </div>
              <h3 className="mt-2 font-sans text-xl font-semibold text-os-text">
                {UIUX_EXPERIENCE.workflow[activePhase].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-os-text-dim">
                {UIUX_EXPERIENCE.workflow[activePhase].summary}
              </p>

              {/* Progress visual bar */}
              <div className="mt-6 flex items-center gap-1.5">
                {UIUX_EXPERIENCE.workflow.map((w, idx) => (
                  <div
                    key={w.phase}
                    className={cn(
                      "h-1.5 flex-1 transition-colors",
                      idx <= activePhase ? "bg-os-cyan" : "bg-os-border"
                    )}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02 // LOCAL BUSINESS WEBSITE DEVELOPMENT */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-os-border pb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-cyan">
              EXP-02 // PRACTICAL DEVELOPMENT EXPERIENCE
            </div>
            <h2 className="mt-1 flex items-center gap-2.5 font-sans text-2xl font-bold text-os-text sm:text-3xl">
              <Globe className="h-6 w-6 text-os-cyan" />
              <span>{LOCAL_WEB_DEV.title}</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-os-text-dim">
              {LOCAL_WEB_DEV.summary}
            </p>
          </div>
        </div>

        {/* Interactive Capability Scope Toggles */}
        <div className="border border-os-border bg-os-surface p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
              <Wrench className="h-3.5 w-3.5" />
              <span>Interactive Build Scope Checklist</span>
            </div>
            <span className="font-mono text-[10px] text-os-text-muted">
              {confirmedPhases.length}/{LOCAL_WEB_DEV.phases.length} selected for preview — {LOCAL_WEB_DEV.capabilitiesNote}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOCAL_WEB_DEV.phases.map((phase) => {
              const checked = confirmedPhases.includes(phase.id);
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => toggleCapability(phase.id)}
                  className={cn(
                    "flex items-start gap-3 border p-4 text-left transition-colors",
                    checked
                      ? "border-os-cyan/60 bg-os-cyan/10"
                      : "border-os-border bg-os-bg hover:border-os-border-strong"
                  )}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-os-cyan" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-os-text-muted" />
                  )}
                  <div>
                    <div className="font-mono text-xs font-medium text-os-text">
                      {phase.label}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-os-text-muted">
                      {phase.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Project Screenshot & Live Link Slots */}
        <div className="grid gap-6 md:grid-cols-2">
          {LOCAL_WEB_DEV.projectSlots.map((slot) => (
            <div key={slot.id} className="os-frame flex flex-col overflow-hidden">
              {/* Screenshot Dropzone Preview */}
              <div className="flex aspect-video flex-col items-center justify-center gap-2 border-b border-dashed border-os-border-strong bg-[#070a0e] p-6 text-center">
                <ImageIcon className="h-8 w-8 text-os-text-muted" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-os-amber">
                  {slot.screenshotLabel}
                </span>
                <span className="font-mono text-[10px] text-os-text-muted">
                  Attach actual captured screenshot of deployed business site
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                      {slot.category}
                    </span>
                    <span className="border border-os-amber/40 bg-os-amber/10 px-2 py-0.5 font-mono text-[9px] text-os-amber">
                      {slot.statusLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-xl font-semibold text-os-text">
                    {slot.businessName}
                  </h3>
                  <p className="mt-2 text-sm text-os-text-dim">{slot.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {slot.stackPlaceholders.map((s) => (
                      <span
                        key={s}
                        className="border border-os-border bg-os-bg px-2 py-1 font-mono text-[10px] text-os-text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-os-border pt-3 font-mono text-[11px]">
                  <span className="text-os-amber">{slot.liveUrlPlaceholder}</span>
                  <span className="text-os-text-muted">SLOT {slot.id.toUpperCase()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
