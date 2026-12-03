'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Bi } from '@/components/Bi';
import { sfx } from './sfx';

/**
 * Scratch-to-reveal card. The foil is painted on a canvas from the theme's CSS variables
 * (--sc-1, --sc-2, --sc-ink, --sc-font), so each design gets its own foil.
 * The hidden content is real DOM underneath, so the "Reveal" button works for keyboard and screen readers.
 */
export function Scratch({
  label,
  hint,
  children,
}: {
  label: { en: string; ur: string };
  hint: { en: string; ur: string };
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const doneRef = useRef(false);
  const moves = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const dims = useRef({ w: 0, h: 0, dpr: 1 });

  const paint = useCallback(() => {
    const c = cv.current;
    const b = box.current;
    if (!c || !b || doneRef.current) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = b.clientWidth;
    const h = b.clientHeight;
    if (!w || !h) return;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    dims.current = { w, h, dpr };
    const g = c.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(b);
    const v = (n: string, d: string) => css.getPropertyValue(n).trim() || d;
    const c1 = v('--sc-1', '#c9a14a');
    const c2 = v('--sc-2', '#f4e3a6');
    const ink = v('--sc-ink', 'rgba(60,40,10,.55)');
    const font = v('--sc-font', 'serif');

    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, c1);
    grad.addColorStop(0.35, c2);
    grad.addColorStop(0.6, c1);
    grad.addColorStop(1, c2);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Foil texture: fine diagonal lines and speckles.
    g.globalAlpha = 0.16;
    g.strokeStyle = '#fff';
    g.lineWidth = 1;
    for (let x = -h; x < w; x += 7) {
      g.beginPath();
      g.moveTo(x, h);
      g.lineTo(x + h, 0);
      g.stroke();
    }
    g.globalAlpha = 0.22;
    for (let i = 0; i < 160; i++) {
      g.fillStyle = i % 2 ? '#fff' : '#000';
      g.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
    }
    g.globalAlpha = 1;

    // Label.
    g.fillStyle = ink;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `600 ${Math.max(16, Math.min(30, w / 12))}px ${font}`;
    g.fillText('✦  SCRATCH HERE  ✦', w / 2, h / 2 - 12);
    g.font = `500 ${Math.max(13, Math.min(19, w / 22))}px 'Noto Nastaliq Urdu', ${font}`;
    g.fillText('اپنی انگلی سے کھرچیں', w / 2, h / 2 + 22);
  }, []);

  useEffect(() => {
    paint();
    const b = box.current;
    if (!b || !('ResizeObserver' in window)) return;
    let w0 = b.clientWidth;
    const ro = new ResizeObserver(() => {
      // Repaint only on a real width change so a half-scratched card is not wiped by scrollbars.
      if (!started && Math.abs(b.clientWidth - w0) > 2) {
        w0 = b.clientWidth;
        paint();
      }
    });
    ro.observe(b);
    // Fonts may load after first paint.
    void document.fonts?.ready.then(() => !started && paint());
    return () => ro.disconnect();
  }, [paint, started]);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    sfx.win();
    if ('vibrate' in navigator && navigator.maxTouchPoints > 0) navigator.vibrate?.([20, 40, 20, 40, 60]);
    burst(box.current);
  }, []);

  const cleared = () => {
    const c = cv.current!;
    const g = c.getContext('2d')!;
    const { data } = g.getImageData(0, 0, c.width, c.height);
    let clear = 0;
    let total = 0;
    const step = 4 * 12; // sample every 12th pixel
    for (let i = 3; i < data.length; i += step) {
      total++;
      if (data[i] < 40) clear++;
    }
    return clear / total;
  };

  const scratchTo = (x: number, y: number) => {
    const c = cv.current;
    if (!c || doneRef.current) return;
    const g = c.getContext('2d')!;
    const r = Math.max(20, dims.current.w / 14);
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = r * 2;
    g.beginPath();
    const l = last.current ?? { x, y };
    g.moveTo(l.x, l.y);
    g.lineTo(x + 0.01, y);
    g.stroke();
    g.restore();
    last.current = { x, y };
    moves.current++;
    if (moves.current % 6 === 0) {
      sfx.scratch();
      if (cleared() > 0.5) finish();
    }
  };

  const pos = (e: React.PointerEvent) => {
    const r = cv.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div className="sc-wrap">
      <div ref={box} className="sc" data-done={done}>
        <div className="sc-under">{children}</div>
        <canvas
          ref={cv}
          className="sc-top"
          aria-hidden="true"
          onPointerDown={(e) => {
            (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
            setStarted(true);
            last.current = null;
            const p = pos(e);
            scratchTo(p.x, p.y);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 0 && e.pointerType === 'mouse') return;
            if (!last.current) return;
            const p = pos(e);
            scratchTo(p.x, p.y);
          }}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      </div>
      <p className="sc-hint">
        {done ? <Bi en="Mubarak! See you there." ur="مبارک ہو! ملاقات وہیں ہوگی۔" /> : <Bi en={hint.en} ur={hint.ur} />}
      </p>
      {!done && (
        <button type="button" className="btn btn-link sc-skip" onClick={finish}>
          <Bi en={label.en} ur={label.ur} />
        </button>
      )}
    </div>
  );
}

/** Small confetti burst made of DOM pieces. Removed after the animation. */
function burst(host: HTMLElement | null) {
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['--accent', '--accent-2', '--accent-3', '--ink'].map((n) => `var(${n})`);
  const layer = document.createElement('div');
  layer.className = 'confetti';
  for (let i = 0; i < 46; i++) {
    const s = document.createElement('i');
    const a = Math.random() * Math.PI * 2;
    const d = 80 + Math.random() * 180;
    s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
    s.style.setProperty('--dy', `${Math.sin(a) * d - 60}px`);
    s.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    s.style.background = cols[i % cols.length];
    s.style.animationDelay = `${Math.random() * 120}ms`;
    layer.appendChild(s);
  }
  host.appendChild(layer);
  setTimeout(() => layer.remove(), 2200);
}
