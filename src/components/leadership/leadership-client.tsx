"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Camera, Network, ShieldCheck } from "lucide-react";
import { ROTARACT_TIMELINE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function LeadershipClient() {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const current = ROTARACT_TIMELINE[selectedIndex];

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-10 sm:px-6">
      {/* Horizontal Progression Rail */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-text-muted">
          <span>Progression Rail — Click Any Role Stage</span>
          <span className="text-os-amber">Dates await verification</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ROTARACT_TIMELINE.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.order}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "group relative flex flex-col border p-6 text-left transition-all",
                  active
                    ? "border-os-cyan bg-os-cyan/10"
                    : "border-os-border bg-os-surface hover:border-os-border-strong"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className={cn("whitespace-nowrap", active ? "text-os-cyan" : "text-os-text-muted")}>
                    STAGE {item.order}
                  </span>
                  <span className="text-os-amber">{item.yearLabel}</span>
                </div>
                <div className="mt-3 font-sans text-xl font-bold text-os-text">
                  {item.role}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-os-text-dim">
                  {item.focusLine}
                </p>
                {idx < ROTARACT_TIMELINE.length - 1 && (
                  <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 bg-os-bg text-os-cyan md:block" />
                )}
              </button>
            );
          })}
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1 w-full bg-os-border">
          <motion.div
            className="h-full bg-os-cyan"
            animate={{ width: `${((selectedIndex + 1) / ROTARACT_TIMELINE.length) * 100}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </section>

      {/* Detailed Role Dossier */}
      <motion.section
        key={current.order}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]"
      >
        <div className="os-frame space-y-6 p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-os-cyan">
              <Network className="h-4 w-4" />
              <span>STAGE {current.order} {"//"} {current.shortTitle}</span>
            </div>
            <span className="border border-os-amber/40 bg-os-amber/10 px-2.5 py-1 font-mono text-[10px] text-os-amber">
              {current.yearLabel}
            </span>
          </div>

          <h2 className="font-sans text-3xl font-bold text-os-text">{current.role}</h2>
          <p className="text-sm leading-relaxed text-os-text-dim">{current.focusLine}</p>

          <div className="space-y-3 border-t border-os-border pt-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
              Verified Responsibilities (Placeholders — Do Not Invent)
            </div>
            {current.responsibilities.map((r) => (
              <div
                key={r}
                className="border border-dashed border-os-border-strong bg-os-bg px-4 py-3 font-mono text-xs text-os-amber/90"
              >
                {r}
              </div>
            ))}
          </div>

          <div className="border-t border-os-border pt-5">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
              Leadership Growth & Organisational Skills
            </div>
            <div className="flex flex-wrap gap-2">
              {current.growthAreas.map((g) => (
                <span
                  key={g}
                  className="inline-flex items-center gap-1.5 border border-os-cyan/40 bg-os-cyan/10 px-3 py-1.5 font-mono text-xs text-os-cyan"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Photograph Slot */}
        <div className="flex flex-col justify-between border border-os-border bg-os-surface p-6">
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border border-dashed border-os-border-strong bg-[#070a0e] p-6 text-center">
            <Camera className="h-8 w-8 text-os-text-muted" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-os-amber">
              {current.photoSlotLabel}
            </span>
            <span className="font-mono text-[10px] text-os-text-muted">
              Insert verified photograph from this leadership term
            </span>
          </div>

          <div className="mt-5 border-t border-os-border pt-4 font-mono text-[11px] leading-relaxed text-os-text-muted">
            Focused on leadership progression, coordination, communication, and organisational stewardship rather than project catalogs.
          </div>
        </div>
      </motion.section>
    </div>
  );
}
