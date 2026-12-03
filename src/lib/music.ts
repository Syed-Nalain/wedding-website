/**
 * Background music. If `src` is given, plays that file on loop.
 * Otherwise plays soft generated music: a low drone with sparse plucked notes
 * from a pentatonic scale (Raag Bhoopali notes). It is a placeholder, with no copyright issues.
 * Browsers only allow sound after a tap, so start() must be called from a tap handler.
 */
export class AmbientMusic {
  private ctx?: AudioContext;
  private master?: GainNode;
  private bus?: GainNode;
  private timer?: ReturnType<typeof setTimeout>;
  private el?: HTMLAudioElement;
  private fadeRaf = 0;
  playing = false;

  constructor(private src?: string) {}

  async start() {
    if (this.playing) return;
    this.playing = true;
    if (this.src) {
      this.el ??= Object.assign(new Audio(this.src), { loop: true, preload: 'auto' });
      this.el.volume = 0;
      try {
        await this.el.play();
        this.fadeTo((v) => (this.el!.volume = v), 0.55);
      } catch {
        this.playing = false;
      }
      return;
    }
    const AC: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) {
      this.playing = false;
      return;
    }
    if (!this.ctx) this.build(new AC());
    await this.ctx!.resume();
    const g = this.master!.gain;
    g.cancelScheduledValues(this.ctx!.currentTime);
    g.setValueAtTime(g.value, this.ctx!.currentTime);
    g.linearRampToValueAtTime(0.5, this.ctx!.currentTime + 2.5);
    this.schedule();
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    clearTimeout(this.timer);
    if (this.el) {
      this.fadeTo((v) => (this.el!.volume = v), 0, () => this.el?.pause());
      return;
    }
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(0, t + 0.8);
      setTimeout(() => !this.playing && this.ctx?.suspend(), 900);
    }
  }

  private fadeTo(set: (v: number) => void, to: number, done?: () => void) {
    cancelAnimationFrame(this.fadeRaf);
    const from = this.el?.volume ?? 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1500);
      set(from + (to - from) * k);
      if (k < 1) this.fadeRaf = requestAnimationFrame(step);
      else done?.();
    };
    this.fadeRaf = requestAnimationFrame(step);
  }

  private build(ctx: AudioContext) {
    this.ctx = ctx;
    const master = (this.master = ctx.createGain());
    master.gain.value = 0;
    master.connect(ctx.destination);

    const bus = (this.bus = ctx.createGain());
    bus.connect(master);

    // Echo for a spacious feel.
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.46;
    const fb = ctx.createGain();
    fb.gain.value = 0.36;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2200;
    bus.connect(delay);
    delay.connect(lp);
    lp.connect(fb);
    fb.connect(delay);
    lp.connect(master);

    // Drone: D2 and A2, very quiet, slow swell.
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.05;
    droneGain.connect(master);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.02;
    lfo.connect(lfoDepth);
    lfoDepth.connect(droneGain.gain);
    lfo.start();
    for (const [f, detune] of [
      [73.42, -4],
      [73.42, 5],
      [110, 0],
    ] as const) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      o.detune.value = detune;
      o.connect(droneGain);
      o.start();
    }
  }

  private pluck(freq: number, vel: number) {
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14 * vel, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.001;
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(this.bus!);
    o1.start(t);
    o2.start(t);
    o1.stop(t + 2.8);
    o2.stop(t + 2.8);
  }

  private schedule() {
    // Sa Re Ga Pa Dha over two octaves, from D4.
    const base = 293.66;
    const ratios = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
    let i = 3;
    const tick = () => {
      if (!this.playing) return;
      i = Math.max(0, Math.min(ratios.length - 1, i + Math.round((Math.random() - 0.5) * 4)));
      this.pluck(base * ratios[i], 0.6 + Math.random() * 0.4);
      this.timer = setTimeout(tick, 900 + Math.random() * 1800);
    };
    tick();
  }
}
