"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, Sparkles, Terminal, X } from "lucide-react";
import { OS_ROUTES } from "@/data/routes";
import { cn } from "@/lib/utils";
import { useOs } from "./os-provider";

export function TopBar() {
  const pathname = usePathname();
  const { togglePalette, toggleTerminal, fxEnabled, toggleFx, terminalOpen } = useOs();
  const [clock, setClock] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const navItems = OS_ROUTES.filter((r) => r.path !== "/terminal");

  return (
    <header className="sticky top-0 z-50 border-b border-os-border bg-[#050607]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 lg:px-6">
        {/* Identity Wordmark */}
        <Link
          href="/"
          className="os-glitch-hover group relative flex items-center gap-2.5 focus:outline-none"
          aria-label="SWATI GRH3 Home"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-os-cyan/50 bg-os-cyan/10 font-mono text-xs font-bold text-os-cyan">
            SG
          </span>
          <div className="relative flex flex-col leading-none">
            <span className="font-mono text-sm font-bold tracking-[0.18em] text-os-text">
              SWATI GRH3
            </span>
            <span
              className="os-glitch-layer pointer-events-none absolute inset-0 font-mono text-sm font-bold tracking-[0.18em] text-os-cyan opacity-0"
              aria-hidden="true"
            >
              SWATI GRH3
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-os-text-muted">
              OS // NODE-IN-GDG
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary OS Navigation"
        >
          {navItems.map((item) => {
            const active =
              item.path === "/"
                ? pathname === "/"
                : pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "group relative flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "border-os-cyan/60 bg-os-cyan/10 text-os-cyan"
                    : "border-transparent text-os-text-dim hover:border-os-border-strong hover:text-os-text"
                )}
              >
                <span className="text-[9px] text-os-text-muted group-hover:text-os-cyan">
                  {item.code}
                </span>
                <span>{item.shortLabel}</span>
                {active && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-os-cyan" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 border border-os-border px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-os-text-muted md:flex">
            <span className="os-live-dot h-1.5 w-1.5 rounded-full bg-os-cyan" />
            {clock}
          </span>

          <button
            type="button"
            onClick={togglePalette}
            className="flex items-center gap-1.5 border border-os-border bg-os-panel px-2.5 py-1.5 font-mono text-[11px] text-os-text-dim transition-colors hover:border-os-cyan/60 hover:text-os-cyan"
            aria-label="Open Command Palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="hidden border border-os-border-strong px-1 text-[9px] text-os-text-muted sm:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTerminal}
            className={cn(
              "flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] transition-colors",
              terminalOpen
                ? "border-os-cyan bg-os-cyan/15 text-os-cyan"
                : "border-os-border bg-os-panel text-os-text-dim hover:border-os-cyan/60 hover:text-os-cyan"
            )}
            aria-label="Toggle Floating Terminal"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">CLI</span>
          </button>

          <button
            type="button"
            onClick={toggleFx}
            className={cn(
              "hidden items-center gap-1 border px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors sm:flex",
              fxEnabled
                ? "border-os-cyan/40 text-os-cyan"
                : "border-os-border text-os-text-muted hover:text-os-text"
            )}
            title="Toggle visual FX, scanlines, and custom cursor"
            aria-label="Toggle visual effects"
          >
            <Sparkles className="h-3 w-3" />
            <span>{fxEnabled ? "FX" : "LITE"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-8 w-8 items-center justify-center border border-os-border bg-os-panel text-os-text xl:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-os-border bg-[#07090d] px-4 py-3 xl:hidden"
          aria-label="Mobile OS Navigation"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {OS_ROUTES.map((item) => {
              const active =
                item.path === "/"
                  ? pathname === "/"
                  : pathname === item.path || pathname.startsWith(item.path + "/");
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex flex-col gap-0.5 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em]",
                    active
                      ? "border-os-cyan bg-os-cyan/10 text-os-cyan"
                      : "border-os-border bg-os-surface text-os-text-dim hover:border-os-border-strong hover:text-os-text"
                  )}
                >
                  <span className="text-[9px] text-os-text-muted">{item.code}</span>
                  <span>{item.shortLabel}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
