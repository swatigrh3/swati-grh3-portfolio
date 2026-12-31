export interface SynthTrack {
  id: string;
  code: string;
  title: string;
  artist: string;
  mood: string;
  bpm: number;
  durationSec: number;
  accentHex: string;
  secondaryHex: string;
  baseFreq: number;
  scale: number[]; // semitones relative to root
  filterCutoff: number;
  wave: OscillatorType;
  pattern: number[]; // scale indices
}

/**
 * 100% original procedural ambient/electronic tracks generated live via Web Audio API.
 * Zero unlicensed commercial audio or broken remote MP3 links.
 */
export const SYNTH_TRACKS: SynthTrack[] = [
  {
    id: "obsidian-kernel",
    code: "TRK-01",
    title: "Obsidian Kernel",
    artist: "SWATI GRH3 // SYNTH CORE",
    mood: "Dark Ambient Electronic",
    bpm: 84,
    durationSec: 120,
    accentHex: "#00E5C3",
    secondaryHex: "#0A3A3A",
    baseFreq: 146.83, // D3
    scale: [0, 2, 3, 7, 10, 12, 15],
    filterCutoff: 980,
    wave: "sawtooth",
    pattern: [0, 3, 2, 4, 0, 5, 3, 1],
  },
  {
    id: "signal-protocol",
    code: "TRK-02",
    title: "Signal Protocol",
    artist: "SWATI GRH3 // SYNTH CORE",
    mood: "Minimal Cyber Arpeggio",
    bpm: 108,
    durationSec: 120,
    accentHex: "#F5A623",
    secondaryHex: "#38250A",
    baseFreq: 110.0, // A2
    scale: [0, 3, 5, 7, 10, 12, 14, 17],
    filterCutoff: 1320,
    wave: "triangle",
    pattern: [0, 4, 2, 5, 1, 6, 3, 4],
  },
  {
    id: "orbital-telemetry",
    code: "TRK-03",
    title: "Orbital Telemetry",
    artist: "SWATI GRH3 // SYNTH CORE",
    mood: "Deep Space Drone",
    bpm: 72,
    durationSec: 120,
    accentHex: "#38BDF8",
    secondaryHex: "#0D2436",
    baseFreq: 92.5, // F#2
    scale: [0, 2, 3, 7, 9, 12, 14],
    filterCutoff: 760,
    wave: "sine",
    pattern: [0, 2, 5, 3, 1, 4, 2, 6],
  },
  {
    id: "neural-handshake",
    code: "TRK-04",
    title: "Neural Handshake",
    artist: "SWATI GRH3 // SYNTH CORE",
    mood: "Pulse Sequence",
    bpm: 118,
    durationSec: 120,
    accentHex: "#FF4D5A",
    secondaryHex: "#341016",
    baseFreq: 164.81, // E3
    scale: [0, 1, 3, 7, 8, 12, 15],
    filterCutoff: 1480,
    wave: "sawtooth",
    pattern: [0, 3, 6, 2, 4, 1, 5, 3],
  },
];

function semitoneToFreq(base: number, semitone: number): number {
  return base * Math.pow(2, semitone / 12);
}

export class CyberAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private schedulerTimer: number | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;

  private track: SynthTrack = SYNTH_TRACKS[0];
  private stepIndex = 0;
  private isPlaying = false;
  private volume = 0.45;
  private isMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.value = this.track.filterCutoff;
      this.filterNode.Q.value = 2.4;

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.34;

      // Signal path: filter -> master -> analyser -> speakers
      // Parallel ping-pong-ish delay loop
      this.filterNode.connect(this.masterGain);
      this.filterNode.connect(this.delayNode);
      this.delayNode.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setTrack(track: SynthTrack, restartIfPlaying = true): void {
    this.track = track;
    if (this.filterNode && this.ctx) {
      this.filterNode.frequency.setTargetAtTime(track.filterCutoff, this.ctx.currentTime, 0.15);
    }
    if (this.droneOsc && this.droneOsc2 && this.ctx) {
      this.droneOsc.frequency.setTargetAtTime(track.baseFreq * 0.5, this.ctx.currentTime, 0.2);
      this.droneOsc2.frequency.setTargetAtTime(
        semitoneToFreq(track.baseFreq * 0.5, 7),
        this.ctx.currentTime,
        0.2
      );
    }
    if (this.isPlaying && restartIfPlaying) {
      this.stopScheduler();
      this.startScheduler();
    }
  }

  public seekToStepRatio(ratio: number): void {
    const clamped = Math.max(0, Math.min(1, ratio));
    this.stepIndex = Math.floor(clamped * 32) % this.track.pattern.length;
  }

  public async play(track?: SynthTrack): Promise<void> {
    if (track) this.track = track;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    this.isPlaying = true;
    this.startDrone();
    this.stopScheduler();
    this.startScheduler();
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopScheduler();
    this.stopDrone();
  }

  private startDrone(): void {
    if (!this.ctx || !this.filterNode || this.droneOsc) return;
    const now = this.ctx.currentTime;

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, now);
    this.droneGain.gain.exponentialRampToValueAtTime(0.09, now + 0.8);

    this.droneOsc = this.ctx.createOscillator();
    this.droneOsc.type = "sine";
    this.droneOsc.frequency.value = this.track.baseFreq * 0.5;

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = "triangle";
    this.droneOsc2.frequency.value = semitoneToFreq(this.track.baseFreq * 0.5, 7);

    const subFilter = this.ctx.createBiquadFilter();
    subFilter.type = "lowpass";
    subFilter.frequency.value = 340;

    this.droneOsc.connect(subFilter);
    this.droneOsc2.connect(subFilter);
    subFilter.connect(this.droneGain);
    this.droneGain.connect(this.filterNode);

    this.droneOsc.start(now);
    this.droneOsc2.start(now);
  }

  private stopDrone(): void {
    if (!this.ctx || !this.droneGain) return;
    const now = this.ctx.currentTime;
    try {
      this.droneGain.gain.setTargetAtTime(0.0001, now, 0.08);
      const o1 = this.droneOsc;
      const o2 = this.droneOsc2;
      window.setTimeout(() => {
        try {
          o1?.stop();
          o2?.stop();
        } catch {
          // ignore
        }
      }, 280);
    } catch {
      // ignore
    }
    this.droneOsc = null;
    this.droneOsc2 = null;
    this.droneGain = null;
  }

  private triggerStep(): void {
    if (!this.ctx || !this.filterNode || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const t = this.track;
    const patIdx = t.pattern[this.stepIndex % t.pattern.length];
    const semitone = t.scale[patIdx % t.scale.length];
    const freq = semitoneToFreq(t.baseFreq, semitone);

    // Arpeggio / lead synth voice
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = t.wave;
    osc.frequency.setValueAtTime(freq, now);

    const beatSec = 60 / t.bpm;
    const noteLen = Math.min(0.65, beatSec * 0.72);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.075, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + noteLen);

    osc.connect(env);
    env.connect(this.filterNode);
    osc.start(now);
    osc.stop(now + noteLen + 0.03);

    // Subtle soft cyber kick every 2 steps
    if (this.stepIndex % 4 === 0) {
      const kickOsc = this.ctx.createOscillator();
      const kickEnv = this.ctx.createGain();
      kickOsc.type = "sine";
      kickOsc.frequency.setValueAtTime(118, now);
      kickOsc.frequency.exponentialRampToValueAtTime(38, now + 0.14);

      kickEnv.gain.setValueAtTime(0.16, now);
      kickEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      kickOsc.connect(kickEnv);
      kickEnv.connect(this.masterGain!);
      kickOsc.start(now);
      kickOsc.stop(now + 0.24);
    }

    // Subtle crisp metallic hi-hat pulse
    if (this.stepIndex % 2 === 1 && this.filterNode) {
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.03);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6500;

      const hGain = this.ctx.createGain();
      hGain.gain.value = 0.025;

      noise.connect(hp);
      hp.connect(hGain);
      hGain.connect(this.masterGain!);
      noise.start(now);
    }

    // Gentle filter breathing
    const lfoCutoff =
      t.filterCutoff + Math.sin(this.stepIndex * 0.55) * (t.filterCutoff * 0.35);
    this.filterNode.frequency.setTargetAtTime(Math.max(260, lfoCutoff), now, 0.12);

    this.stepIndex += 1;
  }

  private startScheduler(): void {
    const stepMs = Math.max(180, (60 / this.track.bpm) * 500);
    this.triggerStep();
    this.schedulerTimer = window.setInterval(() => {
      this.triggerStep();
    }, stepMs);
  }

  private stopScheduler(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
