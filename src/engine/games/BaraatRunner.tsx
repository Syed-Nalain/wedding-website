'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Bi } from '@/components/Bi';
import { sfx } from '../sfx';

const W = 520;
const H = 210;
const GROUND = 168;
const GOAL = 600; // metres to the wedding hall
const PX_PER_M = 12;

interface Thing {
  x: number;
  w: number;
  h: number;
  e: string;
  size: number;
  y?: number;
  kind: 'hazard' | 'cash';
  taken?: boolean;
}

/** One-button runner. The baraat rides to the hall: jump the goats and rickshaws, grab the shagun. */
export function BaraatRunner({ onEnd }: { onEnd: (score: number) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'idle' | 'play' | 'over'>('idle');
  const [result, setResult] = useState({ win: false, score: 0, cash: 0, m: 0 });
  const [hud, setHud] = useState({ lives: 3, m: 0, cash: 0 });
  const g = useRef({
    y: GROUND,
    vy: 0,
    speed: 4.4,
    dist: 0,
    lives: 3,
    cash: 0,
    inv: 0,
    next: 90,
    things: [] as Thing[],
    running: false,
  });
  const raf = useRef(0);

  const jump = useCallback(() => {
    const s = g.current;
    if (!s.running) return;
    if (s.y >= GROUND - 0.5) {
      s.vy = -11.4;
      sfx.jump();
    }
  }, []);

  const colors = () => {
    const css = getComputedStyle(cv.current!);
    const v = (n: string, d: string) => css.getPropertyValue(n).trim() || d;
    return { ink: v('--ink', '#222'), accent: v('--accent', '#c33'), bg2: v('--bg-2', '#eee') };
  };

  const start = () => {
    const s = g.current;
    Object.assign(s, { y: GROUND, vy: 0, speed: 4.4, dist: 0, lives: 3, cash: 0, inv: 0, next: 90, things: [], running: true });
    setHud({ lives: 3, m: 0, cash: 0 });
    setPhase('play');
    sfx.tap();
    const c = cv.current!;
    const ctx = c.getContext('2d')!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const col = colors();
    let last = performance.now();
    let hudT = 0;

    const spawn = () => {
      const r = Math.random();
      if (r < 0.62) {
        const kinds = [
          { e: '🐐', w: 30, h: 30, size: 34 },
          { e: '🛺', w: 40, h: 34, size: 40 },
          { e: '🚧', w: 30, h: 28, size: 32 },
        ];
        const k = kinds[Math.floor(Math.random() * kinds.length)];
        s.things.push({ x: W + 20, ...k, kind: 'hazard' });
      } else {
        s.things.push({ x: W + 20, w: 26, h: 26, e: '💵', size: 28, y: GROUND - 40 - Math.random() * 70, kind: 'cash' });
      }
      s.next = 55 + Math.random() * 70 - Math.min(25, s.dist / 60);
    };

    const end = (win: boolean) => {
      s.running = false;
      cancelAnimationFrame(raf.current);
      const m = Math.min(GOAL, Math.floor(s.dist / PX_PER_M));
      const score = s.cash * 10 + Math.floor(m / 6) + (win ? 100 : 0);
      setResult({ win, score, cash: s.cash, m });
      setHud({ lives: s.lives, m, cash: s.cash });
      setPhase('over');
      if (win) sfx.win();
      onEnd(score);
    };

    const loop = (now: number) => {
      const dt = Math.min(2.2, (now - last) / 16.667);
      last = now;
      s.speed = 4.4 + Math.min(2.4, s.dist / 4200);
      s.dist += s.speed * dt;
      s.vy += 0.62 * dt;
      s.y = Math.min(GROUND, s.y + s.vy * dt);
      if (s.y >= GROUND) s.vy = 0;
      s.next -= s.speed * dt * 0.5;
      if (s.next <= 0 && s.dist / PX_PER_M < GOAL - 30) spawn();
      s.inv = Math.max(0, s.inv - dt);

      const px = 64;
      const pw = 34;
      const ph = 40;
      for (const t of s.things) {
        t.x -= s.speed * dt;
        if (t.taken) continue;
        const ty = t.kind === 'cash' ? (t.y ?? GROUND - 40) : GROUND - t.h;
        const hit = px + pw - 6 > t.x + 4 && px + 6 < t.x + t.w - 4 && s.y - ph + 6 < ty + t.h && s.y > ty + 4;
        if (!hit) continue;
        if (t.kind === 'cash') {
          t.taken = true;
          s.cash++;
          sfx.coin();
        } else if (s.inv <= 0) {
          s.lives--;
          s.inv = 70;
          t.taken = true;
          sfx.bad();
          if ('vibrate' in navigator && navigator.maxTouchPoints > 0) navigator.vibrate?.(60);
        }
      }
      s.things = s.things.filter((t) => t.x > -60);

      // Draw
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = col.ink;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND + 2);
      ctx.lineTo(W, GROUND + 2);
      ctx.stroke();
      // Road dashes
      ctx.globalAlpha = 0.3;
      ctx.setLineDash([16, 18]);
      ctx.lineDashOffset = s.dist % 34;
      ctx.beginPath();
      ctx.moveTo(0, GROUND + 22);
      ctx.lineTo(W, GROUND + 22);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      ctx.textBaseline = 'alphabetic';
      for (const t of s.things) {
        if (t.taken) continue;
        ctx.font = `${t.size}px serif`;
        ctx.fillText(t.e, t.x, t.kind === 'cash' ? (t.y ?? GROUND - 40) + t.h : GROUND + 2);
      }
      // The wedding hall appears near the end.
      const left = (GOAL * PX_PER_M - s.dist);
      if (left < W + 120) {
        ctx.font = '64px serif';
        ctx.fillText('🕌', W - (W + 120 - left), GROUND + 2);
      }
      if (s.inv <= 0 || Math.floor(s.inv / 5) % 2 === 0) {
        ctx.font = '46px serif';
        ctx.fillText('🏇', px - 6, s.y + 4);
      }

      hudT += dt;
      if (hudT > 6) {
        hudT = 0;
        setHud({ lives: s.lives, m: Math.min(GOAL, Math.floor(s.dist / PX_PER_M)), cash: s.cash });
      }
      if (s.lives <= 0) return end(false);
      if (s.dist / PX_PER_M >= GOAL) return end(true);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'ArrowUp') {
        if (g.current.running) {
          e.preventDefault();
          jump();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      g.current.running = false;
      cancelAnimationFrame(raf.current);
    };
  }, [jump]);

  return (
    <div className="g-panel br">
      <div className="g-hud">
        <span>
          <Bi en="Lives" ur="زندگیاں" /> <b>{'♥'.repeat(Math.max(0, hud.lives))}</b>
        </span>
        <span>
          <Bi en="Distance" ur="فاصلہ" /> <b>{hud.m}/{GOAL}m</b>
        </span>
        <span>
          <Bi en="Shagun" ur="شگن" /> <b>{hud.cash}</b>
        </span>
      </div>
      <div className="br-stage">
        <canvas
          ref={cv}
          className="br-cv"
          width={W}
          height={H}
          aria-label="Baraat runner game"
          onPointerDown={(e) => {
            e.preventDefault();
            jump();
          }}
        />
        {phase !== 'play' && (
          <div className="g-over">
            <p className="g-title">
              {phase === 'over' ? (
                result.win ? (
                  <Bi en={`Baraat arrived! ${result.score} points`} ur={`بارات پہنچ گئی! ${result.score} پوائنٹس`} />
                ) : (
                  <Bi en={`Stuck in traffic at ${result.m}m. ${result.score} points`} ur={`${result.m} میٹر پر ٹریفک میں پھنس گئے۔ ${result.score} پوائنٹس`} />
                )
              ) : (
                <Bi en="Baraat Runner" ur="بارات رنر" />
              )}
            </p>
            <p className="g-how">
              <Bi
                en="Tap or press Space to jump over goats, rickshaws and barriers. Grab the shagun and reach the hall in 600 m."
                ur="بکریوں، رکشوں اور رکاوٹوں سے بچنے کے لیے ٹیپ کریں۔ شگن سمیٹیں اور 600 میٹر میں ہال پہنچیں۔"
              />
            </p>
            <button type="button" className="btn btn-gold" onClick={start}>
              {phase === 'over' ? <Bi en="Ride again" ur="دوبارہ چلیں" /> : <Bi en="Start the baraat" ur="بارات چلائیں" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
