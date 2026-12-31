"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Compass,
  Grid,
  Orbit,
  Search,
  UserCheck,
} from "lucide-react";
import { MY_TECHNICAL_PROFILE, type ProficiencyStage } from "@/data/profile";
import { TECH_UNIVERSE, UNIVERSE_CLUSTERS } from "@/data/universe";
import { cn } from "@/lib/utils";

const UniverseConstellation3D = dynamic(
  () =>
    import("@/components/three/universe-constellation").then(
      (m) => m.UniverseConstellation3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[#06080b] font-mono text-xs text-os-text-muted">
        Initializing 3D Constellation...
      </div>
    ),
  }
);

const STAGE_STYLE: Record<ProficiencyStage, string> = {
  Learning: "border-os-text-muted/50 bg-os-elevated text-os-text-dim",
  Practising: "border-os-amber/50 bg-os-amber/10 text-os-amber",
  Building: "border-os-cyan/50 bg-os-cyan/10 text-os-cyan",
  Experienced: "border-os-cyan bg-os-cyan/20 text-os-cyan font-semibold",
};

export function UniverseClient() {
  const [systemMode, setSystemMode] = useState<"global" | "personal">("global");
  const [activeCluster, setActiveCluster] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [show3D, setShow3D] = useState(true);

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECH_UNIVERSE.filter((d) => {
      const clusterOk = activeCluster === "ALL" || d.cluster === activeCluster;
      if (!clusterOk) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.examples.some((ex) => ex.toLowerCase().includes(q)) ||
        d.code.toLowerCase().includes(q)
      );
    });
  }, [activeCluster, query]);

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6">
      {/* Dual System Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-os-border bg-os-surface p-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSystemMode("global")}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
              systemMode === "global"
                ? "border-os-cyan bg-os-cyan text-[#050607] font-semibold"
                : "border-transparent text-os-text-dim hover:border-os-border-strong hover:text-os-text"
            )}
          >
            <Compass className="h-4 w-4" />
            <span>Global Technology Universe ({TECH_UNIVERSE.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSystemMode("personal")}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
              systemMode === "personal"
                ? "border-os-amber bg-os-amber text-[#050607] font-semibold"
                : "border-transparent text-os-text-dim hover:border-os-border-strong hover:text-os-text"
            )}
          >
            <UserCheck className="h-4 w-4" />
            <span>My Technical Profile</span>
          </button>
        </div>

        <span className="px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
          TWO STRICTLY SEPARATED SYSTEMS
        </span>
      </div>

      {/* SYSTEM A: MY TECHNICAL PROFILE */}
      {systemMode === "personal" && (
        <section className="space-y-6">
          <div className="flex items-start gap-3 border border-os-amber/40 bg-os-amber/10 px-4 py-3 font-mono text-xs text-os-amber">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              PERSONAL PROFILE — Honest classification only (`Learning`, `Practising`, `Building`, `Experienced`). No fake percentage bars or fabricated stacks. Unconfirmed tools stay marked as editable slots.
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MY_TECHNICAL_PROFILE.map((item) => (
              <div
                key={item.name}
                className={cn(
                  "flex flex-col justify-between border p-5",
                  item.verified
                    ? "border-os-border bg-os-surface"
                    : "border-dashed border-os-amber/50 bg-os-amber/5"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                      {item.domain}
                    </span>
                    <span
                      className={cn(
                        "border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                        STAGE_STYLE[item.stage]
                      )}
                    >
                      {item.stage}
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-lg font-semibold text-os-text">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-os-text-dim">
                    {item.note}
                  </p>
                </div>
                <div className="mt-4 border-t border-os-border/60 pt-2.5 font-mono text-[10px] text-os-text-muted">
                  {item.verified ? "GROUNDED IN CONTEXT" : "EDITABLE PLACEHOLDER"}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SYSTEM B: GLOBAL TECHNOLOGY UNIVERSE */}
      {systemMode === "global" && (
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-os-cyan/35 bg-os-cyan/5 px-4 py-3 font-mono text-xs text-os-cyan">
            <span>
              KNOWLEDGE MAP NOTICE: Exploring {TECH_UNIVERSE.length} global technology domains for curiosity & learning. These are NOT claimed as SWATI&apos;s personal skills.
            </span>
            <button
              type="button"
              onClick={() => setShow3D((v) => !v)}
              className="inline-flex items-center gap-1.5 border border-os-cyan/50 bg-os-bg px-3 py-1 text-[10px] uppercase tracking-[0.14em] hover:bg-os-cyan hover:text-[#050607]"
            >
              {show3D ? <Grid className="h-3.5 w-3.5" /> : <Orbit className="h-3.5 w-3.5" />}
              <span>{show3D ? "Hide 3D Orbit" : "Show 3D Orbit"}</span>
            </button>
          </div>

          {/* 3D Interactive Orbital Constellation */}
          {show3D && (
            <div className="os-frame h-[380px] overflow-hidden bg-[#06080b] sm:h-[440px]">
              <UniverseConstellation3D activeCluster={activeCluster} />
            </div>
          )}

          {/* Filter Bar */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-os-text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 28 domains, examples (e.g. RAG, Rust, Quantum)..."
                  aria-label="Search technology universe"
                  className="w-full border border-os-border bg-os-surface py-2.5 pl-10 pr-4 font-mono text-xs text-os-text placeholder:text-os-text-muted focus:border-os-cyan focus:outline-none"
                />
              </div>
              <span className="font-mono text-[11px] text-os-text-muted">
                Showing {filteredDomains.length} / {TECH_UNIVERSE.length} domains
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {["ALL", ...UNIVERSE_CLUSTERS].map((cluster) => (
                <button
                  key={cluster}
                  type="button"
                  onClick={() => setActiveCluster(cluster)}
                  className={cn(
                    "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                    activeCluster === cluster
                      ? "border-os-cyan bg-os-cyan/15 text-os-cyan"
                      : "border-os-border bg-os-surface text-os-text-muted hover:border-os-border-strong hover:text-os-text"
                  )}
                >
                  {cluster}
                </button>
              ))}
            </div>
          </div>

          {/* 28 Domain Cards Grid */}
          {filteredDomains.length === 0 ? (
            <div className="border border-os-border bg-os-surface py-12 text-center font-mono text-xs text-os-text-muted">
              No domains matched your filter.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDomains.map((domain) => {
                const accentBorder =
                  domain.accent === "amber"
                    ? "hover:border-os-amber/70"
                    : domain.accent === "coral"
                    ? "hover:border-os-coral/70"
                    : "hover:border-os-cyan/70";
                const accentText =
                  domain.accent === "amber"
                    ? "text-os-amber"
                    : domain.accent === "coral"
                    ? "text-os-coral"
                    : "text-os-cyan";

                return (
                  <Link
                    key={domain.slug}
                    href={`/universe/${domain.slug}`}
                    className={cn(
                      "group flex flex-col justify-between border border-os-border bg-os-surface p-5 transition-colors hover:bg-os-panel",
                      accentBorder
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className={accentText}>{domain.code}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-os-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-os-cyan" />
                      </div>
                      <h3 className="mt-3 font-sans text-lg font-semibold leading-snug text-os-text group-hover:text-os-cyan">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-os-text-dim">
                        {domain.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-os-border/60 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-os-text-muted">
                      <span>{domain.cluster}</span>
                      <span className={accentText}>INSPECT →</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
