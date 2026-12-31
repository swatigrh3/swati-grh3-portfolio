"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Compass,
  Film,
  Music,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { DOCUMENTARY_EPISODES } from "@/data/documentary";
import { OS_ROUTES } from "@/data/routes";
import { TECH_UNIVERSE } from "@/data/universe";
import { cn } from "@/lib/utils";
import { useOs } from "./os-provider";

interface CommandItem {
  id: string;
  group: "Navigation" | "Technology Universe (28)" | "Documentary Studio" | "OS Actions";
  title: string;
  subtitle: string;
  code: string;
  action: () => void;
  icon: "route" | "tech" | "doc" | "cli" | "audio" | "fx";
}

export function CommandPalette() {
  const router = useRouter();
  const {
    paletteOpen,
    setPaletteOpen,
    toggleTerminal,
    togglePlay,
    isPlaying,
    toggleFx,
    fxEnabled,
  } = useOs();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const routeItems: CommandItem[] = OS_ROUTES.map((r) => ({
      id: `route-${r.path}`,
      group: "Navigation",
      title: r.label,
      subtitle: r.description,
      code: r.code,
      icon: r.path === "/terminal" ? "cli" : "route",
      action: () => router.push(r.path),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-cli",
        group: "OS Actions",
        title: "Toggle Floating Terminal",
        subtitle: "Open or close the overlay command shell (`)",
        code: "CLI",
        icon: "cli",
        action: () => toggleTerminal(),
      },
      {
        id: "act-audio",
        group: "OS Actions",
        title: isPlaying ? "Pause Synth Audio" : "Play Synth Audio",
        subtitle: "Control persistent Web Audio ambient soundtrack",
        code: "AUD",
        icon: "audio",
        action: () => togglePlay(),
      },
      {
        id: "act-fx",
        group: "OS Actions",
        title: fxEnabled ? "Switch to Lite FX Mode" : "Enable Full Visual FX",
        subtitle: "Toggle scanlines, custom cursor, and intensive shaders",
        code: "FX",
        icon: "fx",
        action: () => toggleFx(),
      },
    ];

    const techItems: CommandItem[] = TECH_UNIVERSE.map((d) => ({
      id: `tech-${d.slug}`,
      group: "Technology Universe (28)",
      title: d.title,
      subtitle: `${d.cluster} — ${d.summary}`,
      code: d.code,
      icon: "tech",
      action: () => router.push(`/universe/${d.slug}`),
    }));

    const docItems: CommandItem[] = DOCUMENTARY_EPISODES.map((ep) => ({
      id: `doc-${ep.id}`,
      group: "Documentary Studio",
      title: ep.title,
      subtitle: ep.summary,
      code: ep.code,
      icon: "doc",
      action: () => router.push(`/documentary?ep=${ep.id}`),
    }));

    return [...routeItems, ...actionItems, ...techItems, ...docItems];
  }, [router, toggleTerminal, togglePlay, isPlaying, toggleFx, fxEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 18);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  const [prevOpen, setPrevOpen] = useState(paletteOpen);
  if (paletteOpen !== prevOpen) {
    setPrevOpen(paletteOpen);
    if (paletteOpen) {
      setQuery("");
      setActiveIndex(0);
    }
  }

  useEffect(() => {
    if (paletteOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
  }, [paletteOpen]);

  const execute = (item?: CommandItem) => {
    if (!item) return;
    setPaletteOpen(false);
    item.action();
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "tech":
        return <Compass className="h-3.5 w-3.5 text-os-cyan" />;
      case "doc":
        return <Film className="h-3.5 w-3.5 text-os-amber" />;
      case "cli":
        return <Terminal className="h-3.5 w-3.5 text-os-cyan" />;
      case "audio":
        return <Music className="h-3.5 w-3.5 text-os-cyan" />;
      case "fx":
        return <Sparkles className="h-3.5 w-3.5 text-os-amber" />;
      default:
        return <ArrowRight className="h-3.5 w-3.5 text-os-text-muted" />;
    }
  };

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Global Command Palette"
        >
          <motion.div
            className="os-frame w-full max-w-2xl overflow-hidden bg-[#0a0d12] shadow-2xl"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-os-border px-4 py-3.5">
              <Search className="h-4 w-4 text-os-cyan" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    execute(filtered[activeIndex]);
                  }
                }}
                placeholder="Jump to route, 28 tech domains, 11 documentaries, or OS action..."
                className="w-full bg-transparent font-mono text-sm text-os-text placeholder:text-os-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="border border-os-border p-1 text-os-text-muted hover:text-os-text"
                aria-label="Close palette"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-os-text-muted">
                  NO MATCHING NODE FOR &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
                  const showHeader = prevGroup !== item.group;
                  const selected = idx === activeIndex;
                  return (
                    <div key={item.id}>
                      {showHeader && (
                        <div className="px-2.5 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => execute(item)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 border px-3 py-2 text-left transition-colors",
                          selected
                            ? "border-os-cyan/50 bg-os-cyan/10"
                            : "border-transparent hover:bg-os-panel"
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {renderIcon(item.icon)}
                          <div className="min-w-0">
                            <div className="truncate font-mono text-xs font-medium text-os-text">
                              {item.title}
                            </div>
                            <div className="truncate text-[11px] text-os-text-muted">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 border border-os-border px-1.5 py-0.5 font-mono text-[9px] text-os-text-muted">
                          {item.code}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-os-border bg-[#07090c] px-4 py-2 font-mono text-[10px] text-os-text-muted">
              <span>↑↓ navigate · ↵ launch · esc close</span>
              <span>{filtered.length} nodes indexed</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
