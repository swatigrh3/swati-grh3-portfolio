"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2, Terminal as TerminalIcon, X } from "lucide-react";
import { DOCUMENTARY_EPISODES } from "@/data/documentary";
import {
  EDUCATION_TIMELINE,
  HER_UNFILTERED,
  IDENTITY,
  ROTARACT_TIMELINE,
} from "@/data/profile";
import { OS_ROUTES } from "@/data/routes";
import { CONTACT_EMAIL, VERIFIED_SOCIALS } from "@/data/social";
import { TECH_UNIVERSE } from "@/data/universe";
import { cn } from "@/lib/utils";
import { useOs } from "./os-provider";

interface TermLine {
  id: number;
  kind: "cmd" | "out" | "accent" | "warn" | "err";
  text: string;
}

const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "ls",
  "cd",
  "cat",
  "experience",
  "speaking",
  "leadership",
  "education",
  "universe",
  "tech",
  "docs",
  "connect",
  "social",
  "github",
  "email",
  "audio",
  "fx",
  "ping",
  "date",
  "clear",
  "exit",
];

const INITIAL_LINES: TermLine[] = [
  { id: 1, kind: "accent", text: "SWATI GRH3 // INTERACTIVE SYSTEM SHELL v1.0" },
  {
    id: 2,
    kind: "out",
    text: "Type 'help' to list executable commands. Tab completes. ↑↓ cycles history.",
  },
];

export function TerminalConsole({
  fullScreen = false,
  onClose,
}: {
  fullScreen?: boolean;
  onClose?: () => void;
}) {
  const router = useRouter();
  const {
    togglePlay,
    isPlaying,
    nextTrack,
    prevTrack,
    currentTrack,
    fxEnabled,
    setFxEnabled,
  } = useOs();

  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const idCounter = useRef(3);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const pushLines = (entries: Array<{ kind: TermLine["kind"]; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: idCounter.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((h) => [trimmed, ...h.slice(0, 39)]);
    setHistIdx(-1);
    pushLines([{ kind: "cmd", text: `swati@grh3:~$ ${trimmed}` }]);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const argStr = args.join(" ").toLowerCase();

    switch (cmd) {
      case "help":
        pushLines([
          { kind: "accent", text: "AVAILABLE COMMANDS" },
          { kind: "out", text: "  whoami                Identity brief & tagline" },
          { kind: "out", text: "  neofetch              System summary & verified route index" },
          { kind: "out", text: "  ls                    List navigable OS environments" },
          { kind: "out", text: "  cd <route>            Navigate (e.g. cd universe, cd /speaking)" },
          { kind: "out", text: "  cat identity.txt      Inspect profile integrity notice" },
          { kind: "out", text: "  experience            Summarize UI/UX & local web dev" },
          { kind: "out", text: "  speaking              Her Unfiltered guest speaking summary" },
          { kind: "out", text: "  leadership            Rotaract progression timeline" },
          { kind: "out", text: "  education             Academic milestones" },
          { kind: "out", text: "  universe [query]      List or filter all 28 tech domains" },
          { kind: "out", text: "  tech <slug>           Open a domain deep dive (e.g. tech agentic-ai)" },
          { kind: "out", text: "  docs [id]             List or open interactive documentaries" },
          { kind: "out", text: "  social                Show verified GitHub, LinkedIn, Instagram & email" },
          { kind: "out", text: "  connect               Open the /connect hub & contact form" },
          { kind: "out", text: "  audio <play|pause|next|prev|status>" },
          { kind: "out", text: "  fx <on|off>           Toggle scanlines, cursor, & shader FX" },
          { kind: "out", text: "  ping                  Simulated latency handshake to OS core" },
          { kind: "out", text: "  date                  Show current local timestamp" },
          { kind: "out", text: "  clear                 Clear terminal buffer" },
          ...(onClose ? [{ kind: "out" as const, text: "  exit                  Close terminal overlay" }] : []),
        ]);
        break;

      case "whoami":
        pushLines([
          { kind: "accent", text: `${IDENTITY.brand} (${IDENTITY.handle})` },
          { kind: "out", text: `Tagline: ${IDENTITY.tagline}` },
          { kind: "out", text: `Education: ${IDENTITY.currentEducation}` },
          { kind: "out", text: `Interests: ${IDENTITY.interests.join(" · ")}` },
        ]);
        break;

      case "neofetch":
        pushLines([
          { kind: "accent", text: "  ██████  ██████     swati@grh3" },
          { kind: "accent", text: " ██      ██          -------------------" },
          { kind: "out", text:    "  █████  ██  ███     OS: SWATI GRH3 Digital Command Centre" },
          { kind: "out", text:    "      ██ ██   ██     Framework: Next.js App Router + React 19" },
          { kind: "out", text:    " ██████   ██████     3D Engine: Three.js + React Three Fiber" },
          { kind: "out", text:    "                     Audio: Web Audio Procedural Synth Engine" },
          { kind: "out", text:    `                     Environments: ${OS_ROUTES.length} routes` },
          { kind: "out", text:    `                     Tech Universe: ${TECH_UNIVERSE.length} domains` },
          { kind: "out", text:    `                     Documentaries: ${DOCUMENTARY_EPISODES.length} explainers + Personal` },
          { kind: "warn", text:    "                     Integrity: Zero fabricated data policy ON" },
        ]);
        break;

      case "ls":
        pushLines(
          OS_ROUTES.map((r) => ({
            kind: "out",
            text: `  [${r.code}] ${r.path.padEnd(14)} ${r.label} — ${r.description}`,
          }))
        );
        break;

      case "cd": {
        if (!argStr || argStr === "~" || argStr === "home") {
          router.push("/");
          pushLines([{ kind: "accent", text: "Navigating to / (Command Centre)" }]);
          break;
        }
        const normalized = argStr.startsWith("/") ? argStr : `/${argStr}`;
        const found = OS_ROUTES.find(
          (r) =>
            r.path === normalized ||
            r.shortLabel.toLowerCase() === argStr ||
            r.label.toLowerCase().includes(argStr)
        );
        if (found) {
          router.push(found.path);
          pushLines([{ kind: "accent", text: `Navigating to ${found.path} (${found.label})` }]);
        } else {
          pushLines([
            { kind: "err", text: `Route not found: '${argStr}'. Type 'ls' to inspect valid paths.` },
          ]);
        }
        break;
      }

      case "cat":
        if (argStr.includes("identity")) {
          pushLines([
            { kind: "accent", text: "cat identity.txt" },
            { kind: "out", text: IDENTITY.summary },
            { kind: "warn", text: IDENTITY.integrityNotice },
          ]);
        } else {
          pushLines([{ kind: "warn", text: "Try: cat identity.txt" }]);
        }
        break;

      case "experience":
        pushLines([
          { kind: "accent", text: "EXPERIENCE DOSSIER" },
          { kind: "out", text: "  01. UI/UX Design Role — Startup (1st year of BCA)" },
          { kind: "warn", text: "      [Company name, dates & deliverables marked as placeholders]" },
          { kind: "out", text: "  02. Website Development for Local Businesses" },
          { kind: "warn", text: "      [Business names, stacks, screenshots & live URLs awaiting confirmation]" },
          { kind: "out", text: "  Run 'cd experience' to open full dossier." },
        ]);
        break;

      case "speaking":
        pushLines([
          { kind: "accent", text: `${HER_UNFILTERED.eventTitle} — ${HER_UNFILTERED.role}` },
          { kind: "out", text: `  Venue: ${HER_UNFILTERED.venue}` },
          { kind: "out", text: `  Theme: ${HER_UNFILTERED.theme}` },
          { kind: "out", text: `  Note: ${HER_UNFILTERED.classification}` },
          { kind: "out", text: "  Run 'cd speaking' to view full engagement page." },
        ]);
        break;

      case "leadership":
        pushLines([
          { kind: "accent", text: "ROTARACT LEADERSHIP PROGRESSION" },
          ...ROTARACT_TIMELINE.map((r) => ({
            kind: "out" as const,
            text: `  ${r.order}. ${r.role} — ${r.yearLabel}`,
          })),
          { kind: "out", text: "  Run 'cd leadership' to view full timeline." },
        ]);
        break;

      case "education":
        pushLines([
          { kind: "accent", text: "EDUCATION MATRIX" },
          ...EDUCATION_TIMELINE.map((e) => ({
            kind: "out" as const,
            text: `  ${e.order}. ${e.institution}, ${e.location} — ${e.stage} (${e.dateLabel})`,
          })),
          { kind: "out", text: "  Run 'cd education' to open matrix." },
        ]);
        break;

      case "universe": {
        const matches = argStr
          ? TECH_UNIVERSE.filter(
              (d) =>
                d.title.toLowerCase().includes(argStr) ||
                d.slug.includes(argStr) ||
                d.cluster.toLowerCase().includes(argStr)
            )
          : TECH_UNIVERSE;
        if (matches.length === 0) {
          pushLines([{ kind: "warn", text: `No tech domain matches '${argStr}'.` }]);
        } else {
          pushLines([
            {
              kind: "accent",
              text: `GLOBAL TECHNOLOGY UNIVERSE (${matches.length}/${TECH_UNIVERSE.length}) — not personal skill claims`,
            },
            ...matches.map((d) => ({
              kind: "out" as const,
              text: `  [${d.code}] ${d.slug.padEnd(24)} ${d.title}`,
            })),
          ]);
        }
        break;
      }

      case "tech": {
        if (!argStr) {
          pushLines([{ kind: "warn", text: "Usage: tech <slug>  (e.g. tech agentic-ai)" }]);
          break;
        }
        const match = TECH_UNIVERSE.find(
          (d) => d.slug === argStr || d.slug.includes(argStr) || d.title.toLowerCase().includes(argStr)
        );
        if (match) {
          router.push(`/universe/${match.slug}`);
          pushLines([{ kind: "accent", text: `Opening /universe/${match.slug} (${match.title})` }]);
        } else {
          pushLines([{ kind: "err", text: `Unknown domain '${argStr}'. Run 'universe' to list slugs.` }]);
        }
        break;
      }

      case "docs": {
        if (!argStr) {
          pushLines([
            { kind: "accent", text: `INTERACTIVE DOCUMENTARY STUDIO (${DOCUMENTARY_EPISODES.length} episodes)` },
            ...DOCUMENTARY_EPISODES.map((ep) => ({
              kind: "out" as const,
              text: `  [${ep.code}] ${ep.id.padEnd(18)} ${ep.title}`,
            })),
          ]);
          break;
        }
        const ep = DOCUMENTARY_EPISODES.find((e) => e.id.includes(argStr) || e.title.toLowerCase().includes(argStr));
        if (ep) {
          router.push(`/documentary?ep=${ep.id}`);
          pushLines([{ kind: "accent", text: `Launching explainer: ${ep.title}` }]);
        } else {
          pushLines([{ kind: "err", text: `Episode '${argStr}' not found.` }]);
        }
        break;
      }

      case "social":
      case "github":
      case "email":
        pushLines([
          { kind: "accent", text: "VERIFIED DIGITAL CHANNELS" },
          ...VERIFIED_SOCIALS.map((s) => ({
            kind: "out" as const,
            text: `  [${s.code}] ${s.platform.padEnd(10)} ${s.url}`,
          })),
          { kind: "out", text: `  Direct Email: ${CONTACT_EMAIL}` },
          { kind: "accent", text: "  Run 'connect' to open the contact form & live GitHub repos." },
        ]);
        break;

      case "connect":
        router.push("/connect");
        pushLines([{ kind: "accent", text: "Navigating to /connect (Digital Connection Hub)" }]);
        break;

      case "audio": {
        if (argStr === "play") {
          if (!isPlaying) togglePlay();
          pushLines([{ kind: "accent", text: `Audio playing: ${currentTrack.title}` }]);
        } else if (argStr === "pause" || argStr === "stop") {
          if (isPlaying) togglePlay();
          pushLines([{ kind: "out", text: "Audio paused." }]);
        } else if (argStr === "next") {
          nextTrack();
          pushLines([{ kind: "accent", text: "Switched to next synth track." }]);
        } else if (argStr === "prev") {
          prevTrack();
          pushLines([{ kind: "accent", text: "Switched to previous synth track." }]);
        } else {
          pushLines([
            {
              kind: "out",
              text: `Synth deck: ${isPlaying ? "PLAYING" : "STOPPED"} | Track: ${currentTrack.title} (${currentTrack.bpm} BPM)`,
            },
          ]);
        }
        break;
      }

      case "fx":
        if (argStr === "on") {
          setFxEnabled(true);
          pushLines([{ kind: "accent", text: "Visual FX enabled." }]);
        } else if (argStr === "off") {
          setFxEnabled(false);
          pushLines([{ kind: "warn", text: "Lite FX mode enabled (reduced scanlines & cursor)." }]);
        } else {
          pushLines([{ kind: "out", text: `FX status: ${fxEnabled ? "ON" : "LITE"}. Usage: fx on|off` }]);
        }
        break;

      case "ping":
        pushLines([
          { kind: "out", text: "PING swati-grh3.local (local browser runtime)" },
          { kind: "accent", text: "64 bytes: seq=0 time=0.4ms — OS core responsive" },
          { kind: "accent", text: "64 bytes: seq=1 time=0.3ms — audio synth ready" },
        ]);
        break;

      case "date":
        pushLines([{ kind: "out", text: new Date().toString() }]);
        break;

      case "clear":
        setLines(INITIAL_LINES);
        break;

      case "exit":
        if (onClose) {
          onClose();
        } else {
          router.push("/");
        }
        break;

      default:
        pushLines([
          {
            kind: "err",
            text: `Command not recognized: '${cmd}'. Type 'help' for valid commands.`,
          },
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, histIdx + 1);
      if (nextIdx >= 0 && history[nextIdx]) {
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = histIdx - 1;
      if (nextIdx < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match + " ");
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col border border-os-border bg-[#06080b] font-mono text-xs",
        fullScreen ? "min-h-[68vh] w-full" : "h-[400px] w-full"
      )}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Header chrome */}
      <div className="flex items-center justify-between border-b border-os-border bg-[#0b0f14] px-3.5 py-2">
        <div className="flex items-center gap-2 text-[11px] text-os-cyan">
          <TerminalIcon className="h-3.5 w-3.5" />
          <span>swati@grh3 // shell</span>
        </div>
        <div className="flex items-center gap-2">
          {!fullScreen && (
            <button
              type="button"
              onClick={() => {
                onClose?.();
                router.push("/terminal");
              }}
              className="flex items-center gap-1 border border-os-border px-1.5 py-0.5 text-[10px] text-os-text-muted hover:border-os-cyan/50 hover:text-os-cyan"
              title="Open full-screen terminal"
            >
              <Maximize2 className="h-3 w-3" />
              <span>FULL</span>
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="border border-os-border p-0.5 text-os-text-muted hover:text-os-text"
              aria-label="Close terminal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable log */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={cn(
              "whitespace-pre-wrap break-words font-mono leading-relaxed",
              line.kind === "cmd" && "text-os-text font-semibold mt-1.5",
              line.kind === "accent" && "text-os-cyan",
              line.kind === "out" && "text-os-text-dim",
              line.kind === "warn" && "text-os-amber",
              line.kind === "err" && "text-os-coral"
            )}
          >
            {line.text}
          </pre>
        ))}
      </div>

      {/* Quick chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-os-border/60 bg-[#080b0f] px-3 py-1.5">
        {["help", "neofetch", "universe", "speaking", "leadership", "audio play"].map(
          (chip) => (
            <button
              key={chip}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(chip);
              }}
              className="border border-os-border px-2 py-0.5 text-[10px] text-os-text-muted transition-colors hover:border-os-cyan/60 hover:text-os-cyan"
            >
              {chip}
            </button>
          )
        )}
      </div>

      {/* Input line */}
      <div className="flex items-center gap-2 border-t border-os-border bg-[#070a0e] px-4 py-2.5">
        <span className="shrink-0 text-os-cyan">swati@grh3:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal command input"
          placeholder="type 'help'..."
          className="w-full bg-transparent text-os-text placeholder:text-os-text-muted/60 focus:outline-none"
        />
      </div>
    </div>
  );
}

export function TerminalOverlay() {
  const { terminalOpen, setTerminalOpen } = useOs();

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          className="fixed bottom-16 right-4 z-[70] w-[calc(100vw-2rem)] max-w-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.18 }}
        >
          <TerminalConsole onClose={() => setTerminalOpen(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
