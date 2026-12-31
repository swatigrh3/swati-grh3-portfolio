"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { CommandPalette } from "./command-palette";
import { CustomCursor } from "./custom-cursor";
import { MusicDock } from "./music-dock";
import { useOs } from "./os-provider";
import { TerminalOverlay } from "./terminal-console";
import { TopBar } from "./top-bar";
import { GlobalFooter } from "@/components/social/global-footer";

export function OsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { fxEnabled, reducedMotion } = useOs();

  return (
    <div className="relative flex min-h-screen flex-col bg-os-bg text-os-text">
      {/* Subtle tactical grid background */}
      <div
        className="os-grid-bg pointer-events-none fixed inset-0 z-0 opacity-45"
        aria-hidden="true"
      />

      {/* Toggleable ultra-subtle scanlines */}
      {fxEnabled && !reducedMotion && (
        <div
          className="os-scanlines pointer-events-none fixed inset-0 z-[5] opacity-80"
          aria-hidden="true"
        />
      )}

      {/* Custom precision desktop cursor */}
      <CustomCursor />

      {/* Persistent OS Header */}
      <TopBar />

      {/* Route Environment with Animated Transition */}
      <main className="relative z-10 flex-1 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global OS Verified Social Footer */}
      <GlobalFooter />

      {/* Global Overlays */}
      <CommandPalette />
      <TerminalOverlay />
      <MusicDock />
    </div>
  );
}
