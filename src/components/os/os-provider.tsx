"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { CyberAudioEngine, SYNTH_TRACKS, type SynthTrack } from "@/lib/audio-engine";

interface OsContextValue {
  // Command Palette & Terminal
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  togglePalette: () => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  toggleTerminal: () => void;

  // Visual FX
  fxEnabled: boolean;
  setFxEnabled: (enabled: boolean) => void;
  toggleFx: () => void;
  reducedMotion: boolean;

  // Persistent Audio Player
  tracks: SynthTrack[];
  currentTrackIndex: number;
  currentTrack: SynthTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  audioExpanded: boolean;
  setAudioExpanded: (open: boolean) => void;
  togglePlay: () => void;
  playTrack: (index: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekAudio: (timeSec: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  getAnalyser: () => AnalyserNode | null;
}

const OsContext = createContext<OsContextValue | null>(null);

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServer = () => false;

export function OsProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [fxEnabled, setFxEnabled] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServer
  );

  // Audio state
  const engineRef = useRef<CyberAudioEngine | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);
  const [audioExpanded, setAudioExpanded] = useState(false);

  const currentTrack = SYNTH_TRACKS[currentTrackIndex];
  const duration = currentTrack.durationSec;

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (fxEnabled && !reducedMotion) {
      document.body.classList.add("os-custom-cursor");
    } else {
      document.body.classList.remove("os-custom-cursor");
    }
  }, [fxEnabled, reducedMotion]);

  useEffect(() => {
    engineRef.current = new CyberAudioEngine();
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // Track elapsed playback time smoothly
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= duration) {
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [isPlaying, duration]);

  const togglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
    } else {
      engine.setVolume(volume);
      engine.setMuted(isMuted);
      engine.play(SYNTH_TRACKS[currentTrackIndex]).then(() => setIsPlaying(true));
    }
  }, [isPlaying, volume, isMuted, currentTrackIndex]);

  const playTrack = useCallback(
    (index: number) => {
      const normalized = ((index % SYNTH_TRACKS.length) + SYNTH_TRACKS.length) % SYNTH_TRACKS.length;
      setCurrentTrackIndex(normalized);
      setCurrentTime(0);
      const engine = engineRef.current;
      if (!engine) return;
      engine.setTrack(SYNTH_TRACKS[normalized], false);
      engine.setVolume(volume);
      engine.setMuted(isMuted);
      engine.play(SYNTH_TRACKS[normalized]).then(() => setIsPlaying(true));
    },
    [volume, isMuted]
  );

  const nextTrack = useCallback(() => {
    const nextIdx = (currentTrackIndex + 1) % SYNTH_TRACKS.length;
    if (isPlaying) {
      playTrack(nextIdx);
    } else {
      setCurrentTrackIndex(nextIdx);
      setCurrentTime(0);
      engineRef.current?.setTrack(SYNTH_TRACKS[nextIdx], false);
    }
  }, [currentTrackIndex, isPlaying, playTrack]);

  const prevTrack = useCallback(() => {
    const prevIdx = (currentTrackIndex - 1 + SYNTH_TRACKS.length) % SYNTH_TRACKS.length;
    if (isPlaying) {
      playTrack(prevIdx);
    } else {
      setCurrentTrackIndex(prevIdx);
      setCurrentTime(0);
      engineRef.current?.setTrack(SYNTH_TRACKS[prevIdx], false);
    }
  }, [currentTrackIndex, isPlaying, playTrack]);

  const seekAudio = useCallback(
    (timeSec: number) => {
      const clamped = Math.max(0, Math.min(duration, timeSec));
      setCurrentTime(clamped);
      engineRef.current?.seekToStepRatio(clamped / duration);
    },
    [duration]
  );

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    engineRef.current?.setVolume(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
      engineRef.current?.setMuted(false);
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      engineRef.current?.setMuted(next);
      return next;
    });
  }, []);

  const getAnalyser = useCallback(() => {
    return engineRef.current?.getAnalyser() ?? null;
  }, []);

  // Global keyboard shortcuts (Ctrl/Cmd+K, backtick, Alt+1..7, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        setPaletteOpen(false);
        setTerminalOpen(false);
        setAudioExpanded(false);
        return;
      }

      if (!isInput && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.altKey) {
        const routeMap: Record<string, string> = {
          "1": "/",
          "2": "/experience",
          "3": "/speaking",
          "4": "/leadership",
          "5": "/education",
          "6": "/universe",
          "7": "/documentary",
          "8": "/connect",
        };
        if (routeMap[e.key]) {
          e.preventDefault();
          router.push(routeMap[e.key]);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  const value: OsContextValue = {
    paletteOpen,
    setPaletteOpen,
    togglePalette: () => setPaletteOpen((p) => !p),
    terminalOpen,
    setTerminalOpen,
    toggleTerminal: () => setTerminalOpen((t) => !t),
    fxEnabled,
    setFxEnabled,
    toggleFx: () => setFxEnabled((f) => !f),
    reducedMotion,
    tracks: SYNTH_TRACKS,
    currentTrackIndex,
    currentTrack,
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
  };

  return <OsContext.Provider value={value}>{children}</OsContext.Provider>;
}

export function useOs(): OsContextValue {
  const ctx = useContext(OsContext);
  if (!ctx) {
    throw new Error("useOs must be used within OsProvider");
  }
  return ctx;
}
