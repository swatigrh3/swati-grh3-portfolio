"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useOs } from "./os-provider";

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function ProceduralCover({ accent, secondary, code }: { accent: string; secondary: string; code: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full shrink-0"
      aria-hidden="true"
    >
      <rect width="64" height="64" fill="#07090c" />
      <rect x="4" y="4" width="56" height="56" fill={secondary} opacity="0.55" />
      <circle cx="32" cy="32" r="20" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.85" />
      <circle cx="32" cy="32" r="12" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.65" />
      <line x1="8" y1="32" x2="56" y2="32" stroke={accent} strokeWidth="0.8" opacity="0.45" />
      <line x1="32" y1="8" x2="32" y2="56" stroke={accent} strokeWidth="0.8" opacity="0.45" />
      <circle cx="32" cy="32" r="3" fill={accent} />
      <text
        x="8"
        y="14"
        fill={accent}
        fontSize="7"
        fontFamily="monospace"
        opacity="0.85"
      >
        {code}
      </text>
    </svg>
  );
}

function WaveformCanvas({
  isPlaying,
  accent,
  getAnalyser,
  compact = false,
}: {
  isPlaying: boolean;
  accent: string;
  getAnalyser: () => AnalyserNode | null;
  compact?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let phase = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const analyser = getAnalyser();
      const bars = compact ? 18 : 36;
      const gap = 2;
      const barW = Math.max(2, (w - gap * (bars - 1)) / bars);

      if (isPlaying && analyser) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        for (let i = 0; i < bars; i++) {
          const val = data[i % data.length] / 255;
          const barH = Math.max(3, val * h * 0.92);
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.45 + val * 0.55;
          ctx.fillRect(i * (barW + gap), (h - barH) / 2, barW, barH);
        }
      } else {
        phase += 0.04;
        for (let i = 0; i < bars; i++) {
          const wave = Math.abs(Math.sin(phase * 0.4 + i * 0.38));
          const barH = isPlaying ? 4 + wave * (h * 0.55) : 3 + wave * 4;
          ctx.fillStyle = accent;
          ctx.globalAlpha = isPlaying ? 0.55 : 0.25;
          ctx.fillRect(i * (barW + gap), (h - barH) / 2, barW, barH);
        }
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(raf);
  }, [isPlaying, accent, getAnalyser, compact]);

  return (
    <canvas
      ref={canvasRef}
      width={compact ? 84 : 260}
      height={compact ? 22 : 44}
      className={compact ? "h-[22px] w-[84px]" : "h-[44px] w-full"}
      aria-hidden="true"
    />
  );
}

export function MusicDock() {
  const {
    tracks,
    currentTrack,
    currentTrackIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    audioExpanded,
    setAudioExpanded,
    togglePlay,
    playTrack,
    nextTrack,
    prevTrack,
    seekAudio,
    setVolume,
    toggleMute,
    getAnalyser,
  } = useOs();

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-os-border bg-[#06080c]/95 backdrop-blur-md">
      {/* Expandable Full Synth Deck */}
      <AnimatePresence>
        {audioExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-os-border bg-[#080b10]"
          >
            <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-5 md:grid-cols-[260px_1fr_280px] lg:px-6">
              {/* Artwork + Meta */}
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden border border-os-border">
                  <ProceduralCover
                    accent={currentTrack.accentHex}
                    secondary={currentTrack.secondaryHex}
                    code={currentTrack.code}
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-cyan">
                    Procedural Web Audio Synth
                  </div>
                  <div className="mt-1 truncate font-sans text-lg font-semibold text-os-text">
                    {currentTrack.title}
                  </div>
                  <div className="truncate font-mono text-[11px] text-os-text-muted">
                    {currentTrack.mood} · {currentTrack.bpm} BPM
                  </div>
                </div>
              </div>

              {/* Waveform + Seek */}
              <div className="flex flex-col justify-center gap-2">
                <div className="border border-os-border bg-[#050608] px-3 py-1.5">
                  <WaveformCanvas
                    isPlaying={isPlaying}
                    accent={currentTrack.accentHex}
                    getAnalyser={getAnalyser}
                  />
                </div>
                <div className="flex items-center gap-3 font-mono text-[10px] text-os-text-muted">
                  <span>{formatSec(currentTime)}</span>
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={1}
                    value={currentTime}
                    onChange={(e) => seekAudio(Number(e.target.value))}
                    aria-label="Seek soundtrack timeline"
                    className="h-1 flex-1 cursor-pointer accent-[#00e5c3]"
                  />
                  <span>{formatSec(duration)}</span>
                </div>
              </div>

              {/* Track selector */}
              <div className="flex flex-col gap-1">
                <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Original Synth Channels (License-Free)
                </div>
                {tracks.map((track, idx) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => playTrack(idx)}
                    className={cn(
                      "flex items-center justify-between border px-2.5 py-1.5 font-mono text-[11px] transition-colors",
                      idx === currentTrackIndex
                        ? "border-os-cyan/60 bg-os-cyan/10 text-os-cyan"
                        : "border-os-border/60 text-os-text-dim hover:border-os-border-strong hover:text-os-text"
                    )}
                  >
                    <span className="truncate">
                      {track.code} {track.title}
                    </span>
                    <span className="text-[9px] text-os-text-muted">{track.bpm} BPM</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thin top seek strip */}
      <div className="h-[2px] w-full bg-os-border">
        <div
          className="h-full transition-[width] duration-200"
          style={{
            width: `${progress}%`,
            backgroundColor: currentTrack.accentHex,
          }}
        />
      </div>

      {/* Compact Persistent Bar */}
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between gap-3 px-4 lg:px-6">
        {/* Track info */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-8 w-8 shrink-0 overflow-hidden border border-os-border">
            <ProceduralCover
              accent={currentTrack.accentHex}
              secondary={currentTrack.secondaryHex}
              code={currentTrack.code}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-mono text-xs font-medium text-os-text">
                {currentTrack.title}
              </span>
              <span className="hidden border border-os-border px-1 font-mono text-[9px] text-os-text-muted sm:inline">
                {isPlaying ? "LIVE SYNTH" : "PAUSED"}
              </span>
            </div>
            <div className="truncate font-mono text-[10px] text-os-text-muted">
              {currentTrack.artist}
            </div>
          </div>
        </div>

        {/* Center transport */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevTrack}
            className="flex h-7 w-7 items-center justify-center border border-transparent text-os-text-dim hover:border-os-border hover:text-os-cyan"
            aria-label="Previous track"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-8 w-8 items-center justify-center border border-os-cyan/60 bg-os-cyan/10 text-os-cyan transition-colors hover:bg-os-cyan hover:text-[#050607]"
            aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 pl-0.5" />}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            className="flex h-7 w-7 items-center justify-center border border-transparent text-os-text-dim hover:border-os-border hover:text-os-cyan"
            aria-label="Next track"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <div className="ml-2 hidden md:block">
            <WaveformCanvas
              isPlaying={isPlaying}
              accent={currentTrack.accentHex}
              getAnalyser={getAnalyser}
              compact
            />
          </div>
          <span className="hidden font-mono text-[10px] text-os-text-muted lg:inline">
            {formatSec(currentTime)} / {formatSec(duration)}
          </span>
        </div>

        {/* Volume & Expand */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-7 w-7 items-center justify-center text-os-text-dim hover:text-os-cyan"
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Audio volume"
            className="hidden h-1 w-20 cursor-pointer accent-[#00e5c3] sm:block"
          />
          <button
            type="button"
            onClick={() => setAudioExpanded(!audioExpanded)}
            className="flex items-center gap-1 border border-os-border px-2 py-1 font-mono text-[10px] text-os-text-dim hover:border-os-cyan/60 hover:text-os-cyan"
            aria-label={audioExpanded ? "Collapse audio deck" : "Expand audio deck"}
          >
            <span className="hidden sm:inline">DECK</span>
            {audioExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronUp className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
