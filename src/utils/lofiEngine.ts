export type LofiTrackId = 'midnight-coffee' | 'rainy-library' | 'shrimp-chill';

export interface LofiTrackMeta {
  id: LofiTrackId;
  title: { en: string; ar: string };
  bpm: number;
  chords: number[][]; // MIDI note numbers
  melodyPool: number[];
  defaultRain: boolean;
}

export const LOFI_TRACKS: LofiTrackMeta[] = [
  {
    id: 'midnight-coffee',
    title: { en: 'Midnight Coffee', ar: 'قهوة نص الليل' },
    bpm: 72,
    // Fmaj7 -> Em7 -> Dm7 -> Cmaj7
    chords: [
      [53, 57, 60, 64, 67],
      [52, 55, 59, 62, 67],
      [50, 53, 57, 60, 64],
      [48, 52, 55, 59, 64],
    ],
    // C major pentatonic / dreamy upper extensions
    melodyPool: [72, 74, 76, 79, 81, 84, 79, 76],
    defaultRain: false,
  },
  {
    id: 'rainy-library',
    title: { en: 'Rainy Library', ar: 'مكتبة تحت المطر' },
    bpm: 66,
    // Am9 -> Dm9 -> G13 -> Cmaj7
    chords: [
      [45, 52, 55, 59, 64],
      [50, 57, 60, 64, 69],
      [43, 53, 57, 59, 64],
      [48, 55, 59, 62, 67],
    ],
    melodyPool: [69, 72, 74, 76, 79, 81, 76, 72],
    defaultRain: true,
  },
  {
    id: 'shrimp-chill',
    title: { en: 'Shrimp Chill', ar: 'مزاج الجمبري الهادي' },
    bpm: 76,
    // Dmaj7 -> Bm7 -> Em7 -> A13
    chords: [
      [50, 57, 61, 66, 69],
      [47, 54, 57, 62, 66],
      [52, 55, 59, 62, 67],
      [45, 55, 59, 61, 66],
    ],
    melodyPool: [74, 76, 78, 81, 83, 86, 81, 78],
    defaultRain: false,
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Pure Web Audio API Lo-Fi Chillhop synthesizer.
 * Zero external network calls or audio files required.
 */
class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;

  private schedulerTimer: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0; // 16th-note steps inside 4-bar (64-step) loop
  private track: LofiTrackMeta = LOFI_TRACKS[0];
  private volume = 0.45;
  private rainEnabled = false;
  private running = false;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.25;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.musicFilter = this.ctx.createBiquadFilter();
      this.musicFilter.type = 'lowpass';
      this.musicFilter.frequency.value = 2350;
      this.musicFilter.Q.value = 0.6;

      this.musicFilter.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Pre-build 2-second white/pink-ish noise buffer for snare, hats, and rain/vinyl
      const sampleRate = this.ctx.sampleRate;
      const buffer = this.ctx.createBuffer(1, sampleRate * 2, sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.14;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  public start(track: LofiTrackMeta, volume: number, rainEnabled: boolean): void {
    this.track = track;
    this.volume = volume;
    this.rainEnabled = rainEnabled;

    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.05);
    }

    if (this.running) {
      this.updateRainState();
      return;
    }

    this.running = true;
    this.currentStep = 0;
    this.nextStepTime = ctx.currentTime + 0.08;
    this.updateRainState();

    this.schedulerTimer = window.setInterval(() => {
      this.scheduleAhead();
    }, 80);
  }

  public stop(): void {
    this.running = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.stopRain();
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain && this.running) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setTrack(track: LofiTrackMeta): void {
    this.track = track;
  }

  public setRain(enabled: boolean): void {
    this.rainEnabled = enabled;
    if (this.running) {
      this.updateRainState();
    }
  }

  private updateRainState(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;

    if (this.rainEnabled) {
      if (!this.rainSource) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1100;
        bp.Q.value = 0.55;

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.11, this.ctx.currentTime + 0.6);

        src.connect(bp);
        bp.connect(gain);
        gain.connect(this.masterGain);
        src.start();

        this.rainSource = src;
        this.rainGain = gain;
      }
    } else {
      this.stopRain();
    }
  }

  private stopRain(): void {
    if (this.rainSource && this.ctx && this.rainGain) {
      const now = this.ctx.currentTime;
      try {
        this.rainGain.gain.setTargetAtTime(0.0001, now, 0.08);
        this.rainSource.stop(now + 0.25);
      } catch {
        // ignore if already stopped
      }
      this.rainSource = null;
      this.rainGain = null;
    }
  }

  private scheduleAhead(): void {
    if (!this.ctx || !this.running) return;
    const lookahead = 0.22;
    const sixteenthDur = 60 / this.track.bpm / 4;

    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      // Subtle lo-fi swing on odd 16th notes
      const swingOffset = this.currentStep % 2 === 1 ? sixteenthDur * 0.14 : 0;
      this.triggerStep(this.currentStep, this.nextStepTime + swingOffset, sixteenthDur);
      this.nextStepTime += sixteenthDur;
      this.currentStep = (this.currentStep + 1) % 64;
    }
  }

  private triggerStep(step: number, time: number, sixteenthDur: number): void {
    const bar = Math.floor(step / 16); // 0..3
    const stepInBar = step % 16; // 0..15
    const chord = this.track.chords[bar % this.track.chords.length];

    // 1. Warm Rhodes Chord on beat 1 of each bar (plus gentle syncopation on bar 2 & 4)
    if (stepInBar === 0) {
      this.playChord(chord, time, sixteenthDur * 14.5);
      this.playBass(chord[0] - 12, time, sixteenthDur * 7.5);
    } else if (stepInBar === 10 && bar % 2 === 1) {
      this.playBass(chord[0] - 12, time, sixteenthDur * 4.5);
    }

    // 2. Sparse dreamy melody notes
    if (
      stepInBar === 4 ||
      stepInBar === 11 ||
      (stepInBar === 14 && (bar === 1 || bar === 3))
    ) {
      if (Math.random() < 0.72) {
        const idx = (bar * 2 + Math.floor(stepInBar / 4)) % this.track.melodyPool.length;
        const note = this.track.melodyPool[idx];
        this.playBellNote(note, time, sixteenthDur * 5.2);
      }
    }

    // 3. Soft Dusty Kick (steps 0, 7/8, 10)
    if (stepInBar === 0 || stepInBar === 10 || (bar % 2 === 1 && stepInBar === 7)) {
      this.playKick(time);
    }

    // 4. Mellow Snare / Rimshot (backbeat on steps 4 and 12)
    if (stepInBar === 4 || stepInBar === 12) {
      this.playSnare(time);
    }

    // 5. Gentle Closed Hi-Hat on 8th notes (even steps)
    if (stepInBar % 2 === 0) {
      const accent = stepInBar % 4 === 0 ? 0.045 : 0.025;
      this.playHiHat(time, accent);
    }
  }

  private playChord(notes: number[], time: number, duration: number): void {
    if (!this.ctx || !this.musicFilter) return;

    notes.forEach((midi, idx) => {
      if (!this.ctx || !this.musicFilter) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      // Tiny tape wobble detune in cents
      osc.detune.value = (Math.random() - 0.5) * 9;
      osc.frequency.setValueAtTime(midiToFreq(midi), time);

      const start = time + idx * 0.018; // soft human strum
      const peak = idx === 0 ? 0.095 : 0.055;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.06);
      gain.gain.exponentialRampToValueAtTime(peak * 0.55, start + duration * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(this.musicFilter);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    });
  }

  private playBass(midi: number, time: number, duration: number): void {
    if (!this.ctx || !this.musicFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.musicFilter);
    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private playBellNote(midi: number, time: number, duration: number): void {
    if (!this.ctx || !this.musicFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.detune.value = (Math.random() - 0.5) * 8;
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.055, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.musicFilter);
    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private playKick(time: number): void {
    if (!this.ctx || !this.musicFilter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.32, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);

    osc.connect(gain);
    gain.connect(this.musicFilter);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private playSnare(time: number): void {
    if (!this.ctx || !this.musicFilter || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1450;
    filter.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.14, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicFilter);
    src.start(time);
    src.stop(time + 0.15);
  }

  private playHiHat(time: number, peak: number): void {
    if (!this.ctx || !this.musicFilter || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 4500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicFilter);
    src.start(time);
    src.stop(time + 0.06);
  }
}

export const lofiEngine = new LofiAudioEngine();
