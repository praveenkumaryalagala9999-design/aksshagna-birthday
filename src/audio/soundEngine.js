// Soft, royalty-free original Web Audio synthesizer for MadeForYou — Aksshagna Birthday
// Starts strictly after the first user interaction and respects mute state globally.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.muted = false;
    this.started = false;
    this.musicTimer = null;
    this.musicMode = 'waltz'; // 'waltz' | 'celebration' | 'lullaby'
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.19;
      this.musicGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockAndStart() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.started) {
      this.started = true;
      this.startMusicLoop();
    }
  }

  setMuted(mute) {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.72, now, 0.06);
    }
  }

  setMusicMode(mode) {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    this.stepIndex = 0;
  }

  // Play a warm music-box / celesta note
  playTone(freq, { duration = 0.9, gain = 0.16, type = 'sine', delay = 0, target = null, vibrato = false } = {}) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    // Subtle bell harmonic overtone
    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(freq * 2, start);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, start);
    overGain.gain.exponentialRampToValueAtTime(0.001, start + duration * 0.45);

    if (vibrato) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 2.5;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(start);
      lfo.stop(start + duration + 0.05);
    }

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(env);
    oscOver.connect(overGain);
    overGain.connect(env);
    env.connect(target || this.masterGain);

    osc.start(start);
    oscOver.start(start);
    osc.stop(start + duration + 0.06);
    oscOver.stop(start + duration + 0.06);
  }

  startMusicLoop() {
    if (this.musicTimer) return;

    // Frequencies (Hz)
    const N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33, C6: 1046.5,
      R: 0,
    };

    const waltzMelody = [
      N.E5, N.G5, N.C6, N.G5, N.E5, N.D5,
      N.F5, N.A5, N.C6, N.A5, N.F5, N.E5,
      N.D5, N.F5, N.B4, N.D5, N.G5, N.F5,
      N.E5, N.G5, N.C5, N.E5, N.G5, N.R,
    ];

    const birthdayMelody = [
      N.C5, N.C5, N.D5, N.C5, N.F5, N.E5, N.R,
      N.C5, N.C5, N.D5, N.C5, N.G5, N.F5, N.R,
      N.C5, N.C5, N.C6, N.A5, N.F5, N.E5, N.D5, N.R,
      N.Bb5, N.Bb5, N.A5, N.F5, N.G5, N.F5, N.R,
    ];

    const lullabyMelody = [
      N.G5, N.R, N.E5, N.G5, N.C6, N.R, N.A5, N.G5,
      N.F5, N.R, N.D5, N.F5, N.A5, N.R, N.G5, N.E5,
      N.D5, N.R, N.G5, N.F5, N.E5, N.R, N.D5, N.C5,
    ];

    const tick = () => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      let melody = waltzMelody;
      if (this.musicMode === 'celebration') melody = birthdayMelody;
      else if (this.musicMode === 'lullaby') melody = lullabyMelody;

      const note = melody[this.stepIndex % melody.length];
      if (note > 0 && !this.muted) {
        this.playTone(note, {
          duration: this.musicMode === 'lullaby' ? 1.5 : 1.05,
          gain: 0.24,
          type: 'sine',
          target: this.musicGain,
        });
        // Add delicate soft bass harmony every 6 steps
        if (this.stepIndex % 6 === 0) {
          this.playTone(note / 2, {
            duration: 1.8,
            gain: 0.14,
            type: 'sine',
            target: this.musicGain,
          });
        }
      }
      this.stepIndex += 1;
    };

    tick();
    this.musicTimer = setInterval(tick, 460);
  }

  playGiftOpen() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, i) => {
      this.playTone(f, { delay: i * 0.065, duration: 1.15, gain: 0.15, type: 'sine' });
    });
    // Soft ribbon sparkle shimmer
    [2093, 2349, 2637].forEach((f, i) => {
      this.playTone(f, { delay: 0.42 + i * 0.08, duration: 0.65, gain: 0.06, type: 'triangle' });
    });
  }

  playFairyChime() {
    const notes = [1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((f, i) => {
      this.playTone(f, { delay: i * 0.055, duration: 0.72, gain: 0.11, type: 'sine', vibrato: i === 3 });
    });
  }

  playStarCollect(count = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5];
    const base = scale[Math.min(count - 1, scale.length - 1)] || 659.25;
    this.playTone(base, { duration: 0.55, gain: 0.17, type: 'sine' });
    this.playTone(base * 1.5, { delay: 0.07, duration: 0.75, gain: 0.13, type: 'triangle' });
    this.playTone(base * 2, { delay: 0.14, duration: 0.9, gain: 0.09, type: 'sine' });
  }

  playChestOpen() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093.0];
    chord.forEach((f, i) => {
      this.playTone(f, { delay: i * 0.07, duration: 1.4, gain: 0.14, type: 'sine' });
    });
  }

  playBalloonPop() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;

    // Cute soft pop pitch drop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const startFreq = 420 + Math.random() * 190;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.085);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.11);

    // Tiny filtered air burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.055);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 700;
    filter.Q.value = 1.4;

    const nGain = ctx.createGain();
    nGain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);

    // Happy sparkle ping right after pop
    this.playTone(1174 + Math.random() * 420, { delay: 0.04, duration: 0.35, gain: 0.07, type: 'triangle' });
  }

  playPlaceDecoration() {
    const f = 560 + Math.random() * 140;
    this.playTone(f, { duration: 0.28, gain: 0.15, type: 'sine' });
    this.playTone(f * 1.5, { delay: 0.05, duration: 0.42, gain: 0.1, type: 'triangle' });
  }

  playLightCandle() {
    this.playTone(880, { duration: 0.36, gain: 0.12, type: 'sine' });
    this.playTone(1318.5, { delay: 0.06, duration: 0.55, gain: 0.1, type: 'triangle' });
  }

  playBlowCandles() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.55);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.55);

    const g = ctx.createGain();
    g.gain.value = 0.2;

    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);

    this.playTone(659.25, { delay: 0.25, duration: 0.7, gain: 0.1, type: 'sine' });
    this.playTone(783.99, { delay: 0.38, duration: 0.9, gain: 0.1, type: 'sine' });
  }

  playCakeCelebration() {
    const fanfare = [
      { f: 523.25, d: 0.0 },
      { f: 659.25, d: 0.1 },
      { f: 783.99, d: 0.2 },
      { f: 1046.5, d: 0.34 },
      { f: 1318.5, d: 0.46 },
      { f: 1567.98, d: 0.58 },
      { f: 1046.5, d: 0.78 },
      { f: 1318.5, d: 0.9 },
      { f: 2093.0, d: 1.05 },
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, { delay: n.d, duration: 1.25, gain: 0.15, type: 'sine' });
    });
  }

  playEnvelopeOpen() {
    const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, { delay: i * 0.08, duration: 1.5, gain: 0.13, type: 'sine', vibrato: i >= 4 });
    });
  }

  playFirework() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.32);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.38);

    // Sparkling pastel shimmer
    [1396, 1760, 2093, 2637].forEach((f, i) => {
      this.playTone(f + Math.random() * 140, {
        delay: 0.05 + i * 0.045,
        duration: 0.45,
        gain: 0.045,
        type: 'triangle',
      });
    });
  }
}

export const soundEngine = new SoundEngine();

// Optional gentle fairy speech narration using Web Speech API
export function speakFairy(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.pitch = 1.38;
    utter.rate = 0.96;
    utter.volume = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        /female|samantha|victoria|karen|zira|google uk english female|aria|jenny|sara/i.test(
          v.name
        ) && v.lang.startsWith('en')
    );
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopFairySpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}
