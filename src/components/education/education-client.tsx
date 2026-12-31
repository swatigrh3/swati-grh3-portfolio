"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_TIMELINE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function EducationClient() {
  const [active, setActive] = useState(2);

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6">
      {/* Interactive Vertical Path */}
      <div className="relative space-y-6">
        <div
          className="absolute bottom-4 left-[19px] top-4 w-[1px] bg-os-border md:left-1/2"
          aria-hidden="true"
        />

        {EDUCATION_TIMELINE.map((milestone, idx) => {
          const isSelected = idx === active;
          const isRight = idx % 2 === 1;
          return (
            <motion.div
              key={milestone.code}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.35 }}
              className="relative grid md:grid-cols-2 md:gap-12"
            >
              {/* Node marker */}
              <button
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Focus ${milestone.institution}`}
                className={cn(
                  "absolute left-[11px] top-7 z-10 h-4 w-4 rounded-full border-2 transition-all md:left-1/2 md:-ml-2",
                  isSelected
                    ? "scale-125 border-os-cyan bg-os-cyan shadow-[0_0_16px_rgba(0,229,195,0.8)]"
                    : "border-os-border-strong bg-os-bg hover:border-os-cyan"
                )}
              />

              <div
                onClick={() => setActive(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActive(idx);
                }}
                className={cn(
                  "ml-11 cursor-pointer border p-6 transition-all md:ml-0",
                  isRight ? "md:col-start-2" : "md:col-start-1",
                  isSelected
                    ? "border-os-cyan bg-os-cyan/10"
                    : "border-os-border bg-os-surface hover:border-os-border-strong"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="flex items-center gap-1.5 text-os-cyan">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{milestone.code} {"//"} STAGE {milestone.order}</span>
                  </span>
                  <span className="border border-os-amber/40 bg-os-amber/10 px-2 py-0.5 text-os-amber">
                    {milestone.dateLabel}
                  </span>
                </div>

                <h2 className="mt-3 font-sans text-2xl font-bold text-os-text">
                  {milestone.institution}
                </h2>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-os-text-muted">
                  <MapPin className="h-3.5 w-3.5 text-os-cyan" />
                  <span>{milestone.location}</span>
                  <span>·</span>
                  <span className="text-os-text-dim">{milestone.stage}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-os-text-dim">
                  {milestone.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {milestone.highlights.map((h) => (
                    <span
                      key={h}
                      className="border border-os-border bg-os-bg px-2.5 py-1 font-mono text-[10px] text-os-text-muted"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
