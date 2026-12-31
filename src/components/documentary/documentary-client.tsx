"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Captions,
  Film,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  User,
} from "lucide-react";
import {
  DOCUMENTARY_EPISODES,
  PERSONAL_DOCUMENTARY_CHAPTERS,
} from "@/data/documentary";
import { cn } from "@/lib/utils";

export function DocumentaryClient() {
  const searchParams = useSearchParams();
  const initialEp = searchParams.get("ep");

  const [mode, setMode] = useState<"technical" | "personal">("technical");
  const [epIndex, setEpIndex] = useState(() => {
    if (!initialEp) return 0;
    const found = DOCUMENTARY_EPISODES.findIndex((e) => e.id === initialEp);
    return found >= 0 ? found : 0;
  });
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [progress, setProgress] = useState(0); // 0..100 within current chapter

  // Personal timeline mode state
  const [pIndex, setPIndex] = useState(0);
  const [pPlaying, setPPlaying] = useState(false);

  const episode = DOCUMENTARY_EPISODES[epIndex];
  const chapter = episode.chapters[chapterIndex];
  const pChapter = PERSONAL_DOCUMENTARY_CHAPTERS[pIndex];

  const [prevInitialEp, setPrevInitialEp] = useState(initialEp);
  if (initialEp !== prevInitialEp) {
    setPrevInitialEp(initialEp);
    if (initialEp) {
      const found = DOCUMENTARY_EPISODES.findIndex((e) => e.id === initialEp);
      if (found >= 0) {
        setMode("technical");
        setEpIndex(found);
        setChapterIndex(0);
        setProgress(0);
        setPlaying(false);
      }
    }
  }

  // Auto-advance timer for Technical Explainers
  useEffect(() => {
    if (!playing || mode !== "technical") return;
    const tickMs = 100;
    const stepInc = (tickMs / (chapter.durationSec * 1000)) * 100;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + stepInc >= 100) {
          if (chapterIndex < episode.chapters.length - 1) {
            setChapterIndex((c) => c + 1);
            return 0;
          } else {
            setPlaying(false);
            return 100;
          }
        }
        return prev + stepInc;
      });
    }, tickMs);
    return () => window.clearInterval(id);
  }, [playing, mode, chapterIndex, episode.chapters.length, chapter.durationSec]);

  // Auto-advance timer for Personal Journey Documentary
  useEffect(() => {
    if (!pPlaying || mode !== "personal") return;
    const id = window.setInterval(() => {
      setPIndex((prev) => {
        if (prev < PERSONAL_DOCUMENTARY_CHAPTERS.length - 1) {
          return prev + 1;
        }
        setPPlaying(false);
        return prev;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [pPlaying, mode]);

  const selectEpisode = (idx: number) => {
    setEpIndex(idx);
    setChapterIndex(0);
    setProgress(0);
    setPlaying(false);
  };

  const nodeMap = new Map(episode.nodes.map((n) => [n.id, n]));

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-10 sm:px-6">
      {/* Transparency & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-os-border bg-os-surface p-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("technical");
              setPPlaying(false);
            }}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
              mode === "technical"
                ? "border-os-cyan bg-os-cyan text-[#050607] font-semibold"
                : "border-transparent text-os-text-dim hover:border-os-border-strong hover:text-os-text"
            )}
          >
            <Film className="h-4 w-4" />
            <span>Technical Explainers ({DOCUMENTARY_EPISODES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("personal");
              setPlaying(false);
            }}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
              mode === "personal"
                ? "border-os-amber bg-os-amber text-[#050607] font-semibold"
                : "border-transparent text-os-text-dim hover:border-os-border-strong hover:text-os-text"
            )}
          >
            <User className="h-4 w-4" />
            <span>Personal Timeline Documentary</span>
          </button>
        </div>

        <span className="px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-os-text-muted">
          INTERACTIVE MOTION DIAGRAMS — NOT FILMED VIDEO
        </span>
      </div>

      {/* MODE 1: TECHNICAL EXPLAINERS */}
      {mode === "technical" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Screening Stage */}
          <div className="space-y-4">
            <div className="os-frame overflow-hidden bg-[#06080b]">
              {/* Top stage header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-os-border bg-[#090d12] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-os-cyan">
                  {episode.code} {"//"} {episode.title}
                </span>
                <span className="text-os-text-muted">
                  CH 0{chapterIndex + 1} / 0{episode.chapters.length} · {chapter.timestampLabel}
                </span>
              </div>

              {/* Animated SVG Diagram Canvas */}
              <div className="relative p-3 sm:p-5">
                <svg
                  viewBox="0 0 800 340"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`Interactive animated diagram for ${episode.title}`}
                >
                  <defs>
                    <marker
                      id="doc-arrow"
                      markerWidth="8"
                      markerHeight="8"
                      refX="6"
                      refY="4"
                      orient="auto"
                    >
                      <path d="M0,0 L8,4 L0,8 Z" fill="#00e5c3" />
                    </marker>
                  </defs>

                  {/* Tactical background lines */}
                  {[85, 170, 255].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="800"
                      y2={y}
                      stroke="#141c26"
                      strokeWidth="1"
                    />
                  ))}
                  {[200, 400, 600].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="340"
                      stroke="#141c26"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Edges */}
                  {episode.edges.map((edge, idx) => {
                    const from = nodeMap.get(edge.from);
                    const to = nodeMap.get(edge.to);
                    if (!from || !to) return null;
                    const x1 = (from.x / 100) * 800;
                    const y1 = (from.y / 100) * 340;
                    const x2 = (to.x / 100) * 800;
                    const y2 = (to.y / 100) * 340;
                    const active = edge.activeSteps.includes(chapterIndex);
                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2 - 12;

                    return (
                      <g key={`${edge.from}-${edge.to}-${idx}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={active ? "#00e5c3" : "#222c38"}
                          strokeWidth={active ? "2.4" : "1.5"}
                          strokeDasharray={active ? "7 6" : "0"}
                          className={active ? "os-flow-line" : ""}
                          markerEnd={active ? "url(#doc-arrow)" : undefined}
                          opacity={active ? 0.95 : 0.45}
                        />
                        {edge.label && (
                          <text
                            x={mx}
                            y={my}
                            fill={active ? "#00e5c3" : "#5c6875"}
                            fontSize="11"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {edge.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {episode.nodes.map((node) => {
                    const cx = (node.x / 100) * 800;
                    const cy = (node.y / 100) * 340;
                    const active = node.activeSteps.includes(chapterIndex);

                    return (
                      <g key={node.id}>
                        {active && (
                          <rect
                            x={cx - 72}
                            y={cy - 36}
                            width="144"
                            height="72"
                            fill="rgba(0, 229, 195, 0.08)"
                            stroke="#00e5c3"
                            strokeWidth="1"
                            opacity="0.6"
                          />
                        )}
                        <rect
                          x={cx - 64}
                          y={cy - 28}
                          width="128"
                          height="56"
                          fill={active ? "#0e171f" : "#0a0e13"}
                          stroke={active ? "#00e5c3" : "#2a3543"}
                          strokeWidth={active ? "2" : "1.2"}
                        />
                        <text
                          x={cx}
                          y={cy - 2}
                          fill={active ? "#ffffff" : "#9aa5b1"}
                          fontSize="13"
                          fontWeight="600"
                          fontFamily="sans-serif"
                          textAnchor="middle"
                        >
                          {node.label}
                        </text>
                        {node.sublabel && (
                          <text
                            x={cx}
                            y={cy + 16}
                            fill={active ? "#00e5c3" : "#5c6875"}
                            fontSize="10"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {node.sublabel}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Caption Overlay */}
                {showCaptions && (
                  <motion.div
                    key={`${episode.id}-${chapterIndex}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 border border-os-border bg-[#070b10]/95 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="text-os-cyan">{chapter.title}</span>
                      <span className="text-os-amber">KEY: {chapter.keyTakeaway}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-os-text">
                      {chapter.caption}
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Playback Timeline Bar */}
              <div className="h-1 w-full bg-os-border">
                <div
                  className="h-full bg-os-cyan transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Transport Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#090d12] px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setChapterIndex((c) => Math.max(0, c - 1));
                      setProgress(0);
                    }}
                    disabled={chapterIndex === 0}
                    className="flex h-8 w-8 items-center justify-center border border-os-border text-os-text-dim hover:border-os-cyan hover:text-os-cyan disabled:opacity-35"
                    aria-label="Previous chapter"
                  >
                    <SkipBack className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (progress >= 100 && chapterIndex === episode.chapters.length - 1) {
                        setChapterIndex(0);
                        setProgress(0);
                      }
                      setPlaying((p) => !p);
                    }}
                    className="inline-flex h-8 items-center gap-2 border border-os-cyan bg-os-cyan/15 px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-os-cyan hover:bg-os-cyan hover:text-[#050607]"
                  >
                    {playing ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> Play
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setChapterIndex((c) => Math.min(episode.chapters.length - 1, c + 1));
                      setProgress(0);
                    }}
                    disabled={chapterIndex === episode.chapters.length - 1}
                    className="flex h-8 w-8 items-center justify-center border border-os-border text-os-text-dim hover:border-os-cyan hover:text-os-cyan disabled:opacity-35"
                    aria-label="Next chapter"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setChapterIndex(0);
                      setProgress(0);
                    }}
                    className="flex h-8 w-8 items-center justify-center border border-os-border text-os-text-muted hover:text-os-text"
                    aria-label="Restart episode"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCaptions((c) => !c)}
                  className={cn(
                    "inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                    showCaptions
                      ? "border-os-cyan/50 bg-os-cyan/10 text-os-cyan"
                      : "border-os-border text-os-text-muted"
                  )}
                >
                  <Captions className="h-3.5 w-3.5" />
                  <span>Captions {showCaptions ? "ON" : "OFF"}</span>
                </button>
              </div>
            </div>

            {/* Chapter Strip */}
            <div className="grid gap-2 sm:grid-cols-4">
              {episode.chapters.map((ch, idx) => (
                <button
                  key={ch.title}
                  type="button"
                  onClick={() => {
                    setChapterIndex(idx);
                    setProgress(0);
                  }}
                  className={cn(
                    "border p-3 text-left transition-colors",
                    idx === chapterIndex
                      ? "border-os-cyan bg-os-cyan/10"
                      : "border-os-border bg-os-surface hover:border-os-border-strong"
                  )}
                >
                  <div className="font-mono text-[10px] text-os-cyan">
                    {ch.timestampLabel} · CH 0{idx + 1}
                  </div>
                  <div className="mt-1 text-xs font-medium text-os-text">
                    {ch.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Episode Playlist Sidebar */}
          <aside className="space-y-2 border border-os-border bg-os-surface p-3 max-h-[680px] overflow-y-auto">
            <div className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-os-text-muted">
              Explainer Episodes ({DOCUMENTARY_EPISODES.length})
            </div>
            {DOCUMENTARY_EPISODES.map((ep, idx) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => selectEpisode(idx)}
                className={cn(
                  "flex w-full flex-col border px-3 py-2.5 text-left transition-colors",
                  idx === epIndex
                    ? "border-os-cyan bg-os-cyan/10"
                    : "border-os-border/60 bg-os-bg hover:border-os-border-strong"
                )}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className={idx === epIndex ? "text-os-cyan" : "text-os-text-muted"}>
                    {ep.code}
                  </span>
                  <span className="text-os-text-muted">{ep.category}</span>
                </div>
                <div className="mt-1 text-xs font-medium text-os-text">
                  {ep.title}
                </div>
              </button>
            ))}
          </aside>
        </div>
      )}

      {/* MODE 2: PERSONAL TIMELINE DOCUMENTARY */}
      {mode === "personal" && (
        <div className="space-y-6">
          <div className="os-frame overflow-hidden bg-[#06080b] p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-os-amber">{pChapter.phase}</span>
              <span className="text-os-text-muted">
                {pChapter.code} {"//"} 0{pIndex + 1} OF 0{PERSONAL_DOCUMENTARY_CHAPTERS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={pChapter.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28 }}
                className="relative py-12"
              >
                <div className="pointer-events-none select-none font-sans text-6xl font-bold tracking-[-0.05em] text-os-amber/10 sm:text-8xl lg:text-9xl">
                  {pChapter.signalWord}
                </div>
                <div className="-mt-8 space-y-4 sm:-mt-12">
                  <div className="inline-block border border-os-amber/40 bg-os-amber/10 px-2.5 py-1 font-mono text-[10px] text-os-amber">
                    {pChapter.dateLabel}
                  </div>
                  <h2 className="font-sans text-3xl font-bold text-os-text sm:text-5xl">
                    {pChapter.title}
                  </h2>
                  <div className="font-mono text-xs text-os-cyan">
                    {pChapter.locationOrContext}
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-os-text-dim sm:text-base">
                    {pChapter.narration}
                  </p>
                  <Link
                    href={pChapter.routeLink}
                    className="inline-flex items-center gap-1.5 border border-os-border-strong bg-os-panel px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-os-text hover:border-os-cyan hover:text-os-cyan"
                  >
                    <span>Open Full Environment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-os-border pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPIndex((i) => Math.max(0, i - 1))}
                  disabled={pIndex === 0}
                  className="flex h-9 w-9 items-center justify-center border border-os-border text-os-text-dim hover:border-os-amber hover:text-os-amber disabled:opacity-35"
                  aria-label="Previous personal chapter"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPPlaying((p) => !p)}
                  className="inline-flex h-9 items-center gap-2 border border-os-amber bg-os-amber/15 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-os-amber hover:bg-os-amber hover:text-[#050607]"
                >
                  {pPlaying ? (
                    <>
                      <Pause className="h-4 w-4" /> Pause Sequence
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" /> Play Journey
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPIndex((i) =>
                      Math.min(PERSONAL_DOCUMENTARY_CHAPTERS.length - 1, i + 1)
                    )
                  }
                  disabled={pIndex === PERSONAL_DOCUMENTARY_CHAPTERS.length - 1}
                  className="flex h-9 w-9 items-center justify-center border border-os-border text-os-text-dim hover:border-os-amber hover:text-os-amber disabled:opacity-35"
                  aria-label="Next personal chapter"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>
              <span className="font-mono text-[10px] text-os-text-muted">
                All dates awaiting verification remain marked transparently.
              </span>
            </div>
          </div>

          {/* Personal Chapters Rail */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
            {PERSONAL_DOCUMENTARY_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setPIndex(idx);
                  setPPlaying(false);
                }}
                className={cn(
                  "border p-3 text-left transition-colors",
                  idx === pIndex
                    ? "border-os-amber bg-os-amber/10"
                    : "border-os-border bg-os-surface hover:border-os-border-strong"
                )}
              >
                <div className="font-mono text-[9px] text-os-amber">{ch.code}</div>
                <div className="mt-1 text-xs font-medium text-os-text truncate">
                  {ch.signalWord}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
