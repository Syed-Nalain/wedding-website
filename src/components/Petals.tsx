'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#e58ea1', '#cd5c78', '#f0c3cc', '#d4b062', '#f2e2b0'];

interface Petal {
  x: number;
  y: number;
  size: number;
  vy: number;
  sway: number;
  phase: number;
  rot: number;
  vr: number;
  color: string;
  flutter: number;
}

/**
 * Drifting rose petals and gold flecks on one canvas.
 * Low counts, DPR 1, paused when the hero is off-screen or the tab is hidden.
 */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
    };
    resize();
    addEventListener('resize', resize);

    const count = innerWidth < 720 ? 14 : 24;
    const make = (initial: boolean): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -20,
      size: 6 + Math.random() * 6,
      vy: 0.35 + Math.random() * 0.6,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      flutter: 0.8 + Math.random() * 1.4,
    });
    const petals = Array.from({ length: count }, () => make(true));

    let raf = 0;
    let running = false;
    let t = 0;

    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.y += p.vy;
        p.rot += p.vr;
        const x = p.x + Math.sin(t * 0.9 + p.phase) * p.sway;
        if (p.y > h + 20) Object.assign(p, make(false));
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(t * p.flutter + p.phase), 1);
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = p.color;
        const s = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.8, s * 0.7, 0, s);
        ctx.bezierCurveTo(-s * 0.8, s * 0.7, -s * 0.9, -s * 0.6, 0, -s);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      canvas.style.opacity = '1';
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      canvas.style.opacity = '0';
      cancelAnimationFrame(raf);
    };
    const onScroll = () => (scrollY > innerHeight * 0.55 ? stop() : start());
    const onVisibility = () => (document.hidden ? stop() : onScroll());

    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      removeEventListener('resize', resize);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
