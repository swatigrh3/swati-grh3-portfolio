"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowUpRight,
  Compass,
  Film,
  GraduationCap,
  Layers,
  Mail,
  Mic,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { DOCUMENTARY_EPISODES } from "@/data/documentary";
import { IDENTITY } from "@/data/profile";
import { OS_ROUTES } from "@/data/routes";
import { TECH_UNIVERSE } from "@/data/universe";
import { MagneticButton } from "@/components/os/magnetic-button";
import { useOs } from "@/components/os/os-provider";
import { HeroFallbackSvg } from "@/components/three/hero-core";

const HeroCore3D = dynamic(
  () => import("@/components/three/hero-core").then((m) => m.HeroCore3D),
  {
    ssr: false,
    loading: () => <HeroFallbackSvg />,
  }
);

const BOOT_LOGS = [
  "[SYS] Mounting SWATI_GRH3 digital identity kernel...",
  "[MAP] Indexing 28 global technology universe domains...",
  "[DOC] Loaded 11 interactive motion explainer episodes...",
  "[AUD] Procedural Web Audio synth core standby (user-triggered)...",
  "[SEC] Integrity guard active: zero fabricated claims.",
];

const MODULE_ICONS: Record<string, React.ReactNode> = {
  "/experience": <Layers className="h-4 w-4 text-os-cyan" />,
  "/speaking": <Mic className="h-4 w-4 text-os-amber" />,
  "/leadership": <Network className="h-4 w-4 text-os-cyan" />,
  "/education": <GraduationCap className="h-4 w-4 text-os-cyan" />,
  "/universe": <Compass className="h-4 w-4 text-os-cyan" />,
  "/documentary": <Film className="h-4 w-4 text-os-amber" />,
  "/terminal": <Terminal className="h-4 w-4 text-os-cyan" />,
  "/connect": <Mail className="h-4 w-4 text-os-cyan" />,
};

export function HomeClient() {
  const { togglePalette, toggleTerminal, reducedMotion } = useOs();
  const rootRef = useRef<HTMLDivElement>(null);
  const [logCount, setLogCount] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLogCount((prev) => {
        if (prev >= BOOT_LOGS.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 340);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".home-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const moduleRoutes = OS_ROUTES.filter((r) => r.path !== "/");

  return (
    <div ref={rootRef} className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:py-12">
      {/* HERO COMMAND SECTOR */}
      <section className="grid items-center gap-8 border-b border-os-border pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="space-y-6">
          <div className="home-reveal inline-flex items-center gap-2.5 border border-os-cyan/35 bg-os-cyan/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
            <span className="os-live-dot h-2 w-2 rounded-full bg-os-cyan" />
            <span>DIGITAL COMMAND CENTRE // ONLINE</span>
          </div>

          <div className="home-reveal">
            <div className="font-mono text-xs uppercase tracking-[0.26em] text-os-text-muted">
              {IDENTITY.currentEducation}
            </div>
            <h1 className="os-glitch-hover relative mt-2 font-sans text-5xl font-bold tracking-[-0.04em] text-os-text sm:text-6xl lg:text-7xl">
              {IDENTITY.brand}
              <span
                className="os-glitch-layer pointer-events-none absolute inset-0 text-os-cyan opacity-0"
                aria-hidden="true"
              >
                {IDENTITY.brand}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-os-cyan sm:text-base">
              &ldquo;{IDENTITY.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-os-text-dim sm:text-base">
              {IDENTITY.summary}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="home-reveal flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton>
              <Link
                href="/universe"
                className="inline-flex items-center gap-2 border border-os-cyan bg-os-cyan px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#050607] transition-colors hover:bg-[#33f0d3]"
              >
                <Compass className="h-4 w-4" />
                <span>Explore Tech Universe</span>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/documentary"
                className="inline-flex items-center gap-2 border border-os-border-strong bg-os-panel px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-os-text transition-colors hover:border-os-cyan hover:text-os-cyan"
              >
                <Film className="h-4 w-4 text-os-amber" />
                <span>Documentary Studio</span>
              </Link>
            </MagneticButton>
            <button
              type="button"
              onClick={toggleTerminal}
              className="inline-flex items-center gap-2 border border-os-border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-os-text-dim transition-colors hover:border-os-cyan/60 hover:text-os-cyan"
            >
              <Terminal className="h-4 w-4" />
              <span>Launch CLI (`)</span>
            </button>
          </div>

          {/* Live System Log Strip */}
          <div className="home-reveal border border-os-border bg-[#070a0e]/90 p-3.5 font-mono text-[11px] leading-relaxed">
            <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
              <span>BOOT TELEMETRY</span>
              <button
                type="button"
                onClick={togglePalette}
                className="text-os-cyan hover:underline"
              >
                Ctrl+K Search →
              </button>
            </div>
            <div className="space-y-0.5 text-os-text-dim">
              {BOOT_LOGS.slice(0, logCount).map((line, i) => (
                <div key={line} className={i === BOOT_LOGS.length - 1 ? "text-os-cyan" : ""}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3D Orbital Core Stage */}
        <div className="home-reveal os-frame relative h-[340px] overflow-hidden bg-[#06080b]/80 sm:h-[420px] lg:h-[470px]">
          <div className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
            CORE.GLSL // INTERACTIVE ORBIT
          </div>
          <div className="pointer-events-none absolute right-3 top-3 z-10 border border-os-cyan/40 bg-os-cyan/10 px-2 py-0.5 font-mono text-[9px] text-os-cyan">
            R3F + SHADER
          </div>
          <HeroCore3D />
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between font-mono text-[10px] text-os-text-muted">
            <span>POINTER PARALLAX ACTIVE</span>
            <span>GDG // BLR</span>
          </div>
        </div>
      </section>

      {/* HONEST SYSTEM METRICS BAR */}
      <section className="home-reveal grid grid-cols-2 gap-3 border-b border-os-border py-8 md:grid-cols-4">
        <div className="border border-os-border bg-os-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
            OS Environments
          </div>
          <div className="mt-1 font-sans text-3xl font-bold text-os-text">
            0{OS_ROUTES.length}
          </div>
          <div className="mt-1 font-mono text-[10px] text-os-cyan">Dedicated App Routes</div>
        </div>
        <div className="border border-os-border bg-os-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
            Knowledge Domains
          </div>
          <div className="mt-1 font-sans text-3xl font-bold text-os-text">
            {TECH_UNIVERSE.length}
          </div>
          <div className="mt-1 font-mono text-[10px] text-os-cyan">Interactive Universe Map</div>
        </div>
        <div className="border border-os-border bg-os-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
            Explainer Episodes
          </div>
          <div className="mt-1 font-sans text-3xl font-bold text-os-text">
            {DOCUMENTARY_EPISODES.length}+1
          </div>
          <div className="mt-1 font-mono text-[10px] text-os-amber">Tech + Personal Timeline</div>
        </div>
        <div className="border border-os-border bg-os-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
            Data Integrity
          </div>
          <div className="mt-1 flex items-center gap-2 font-sans text-3xl font-bold text-os-cyan">
            <ShieldCheck className="h-7 w-7" />
            <span>ZERO</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-os-amber">Fabricated Claims</div>
        </div>
      </section>

      {/* ENVIRONMENT LAUNCHER MATRIX */}
      <section className="py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-cyan">
              SYSTEM DIRECTORY
            </div>
            <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-os-text sm:text-3xl">
              Navigate Independent Environments
            </h2>
          </div>
          <div className="font-mono text-[11px] text-os-text-muted">
            Use Alt+1..7 or Ctrl+K to jump instantly
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {moduleRoutes.map((route) => (
            <Link
              key={route.path}
              href={route.path}
              className="home-reveal group relative flex flex-col justify-between border border-os-border bg-os-surface p-5 transition-colors hover:border-os-cyan/70 hover:bg-os-panel"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono text-[11px] text-os-text-muted">
                    {MODULE_ICONS[route.path]}
                    <span>NODE {route.code}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-os-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-os-cyan" />
                </div>
                <h3 className="mt-4 font-sans text-xl font-semibold text-os-text group-hover:text-os-cyan">
                  {route.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-os-text-dim">
                  {route.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-os-border/60 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-os-text-muted">
                <span>{route.path}</span>
                <span className="text-os-cyan/80">{route.shortcut ?? "OPEN"}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOCUS AREAS / INTERESTS */}
      <section className="border-t border-os-border pt-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-amber">
              EXPLORATION RADAR
            </div>
            <h2 className="mt-1 font-sans text-2xl font-bold text-os-text">
              Active Interests
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-os-text-dim">
              Areas of curiosity driving ongoing learning, experimentation, and design thinking. Listed as interests rather than claims of mastery.
            </p>
          </div>
          <div className="flex flex-wrap content-start gap-2.5">
            {IDENTITY.interests.map((interest, idx) => (
              <span
                key={interest}
                className="flex items-center gap-2 border border-os-border bg-os-surface px-3.5 py-2 font-mono text-xs text-os-text-dim transition-colors hover:border-os-cyan/50 hover:text-os-text"
              >
                <span className="text-[10px] text-os-cyan">0{idx + 1}</span>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
