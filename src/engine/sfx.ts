/**
 * Tiny synthesized sound effects for the scratch card and the games. No audio files.
 * The AudioContext is created on the first call, which always happens inside a tap or key handler.
 */
let ctx: AudioContext | null = null;
let muted = false;

function ac(): AudioContext | null {
  if (typeof window === 'undefined' || muted) return null;
  if (!ctx) {
    const AC: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, to?: number, at = 0) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(dur: number, vol: number, hp = 2000) {
  const c = ac();
  if (!c) return;
  const n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = c.createBufferSource();
  s.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = hp;
  const g = c.createGain();
  g.gain.value = vol;
  s.connect(f).connect(g).connect(c.destination);
  s.start();
}

export const sfx = {
  setMuted(m: boolean) {
    muted = m;
  },
  /** Dhol head: a quick low thump. */
  dhol(high = false) {
    tone(high ? 220 : 130, 0.22, 'sine', 0.9, high ? 110 : 55);
    noise(0.04, 0.18, 800);
  },
  tap() {
    tone(660, 0.07, 'triangle', 0.25);
  },
  good() {
    tone(523, 0.12, 'triangle', 0.3);
    tone(784, 0.16, 'triangle', 0.3, undefined, 0.08);
  },
  bad() {
    tone(180, 0.22, 'sawtooth', 0.18, 90);
  },
  scratch() {
    noise(0.05, 0.12, 3500);
  },
  flip() {
    tone(420, 0.06, 'square', 0.1, 600);
  },
  jump() {
    tone(300, 0.14, 'square', 0.12, 620);
  },
  coin() {
    tone(988, 0.07, 'square', 0.12);
    tone(1319, 0.14, 'square', 0.12, undefined, 0.06);
  },
  honk() {
    tone(392, 0.35, 'sawtooth', 0.22);
    tone(494, 0.35, 'sawtooth', 0.18);
  },
  clap() {
    noise(0.09, 0.5, 600);
    tone(180, 0.08, 'square', 0.2, 90);
  },
  switch() {
    tone(90, 0.05, 'square', 0.3);
    noise(0.03, 0.2, 1500);
    tone(1800, 0.3, 'sawtooth', 0.04, 3000, 0.1);
  },
  /** Small rising fanfare in Raag Bhoopali notes. */
  win() {
    [392, 440, 494, 587, 659, 784].forEach((f, i) => tone(f, 0.28, 'triangle', 0.22, undefined, i * 0.09));
  },
};
