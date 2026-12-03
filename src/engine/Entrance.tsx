'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import type { Bi as BiText } from '@/data/invite';
import { Bi } from '@/components/Bi';
import { sfx } from './sfx';
import type { ThemeSpec } from './types';

type Phase = 'closed' | 'opening' | 'gone';

const OPEN_MS = 1900;
const HOLD_MS = 1600;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function Entrance({
  spec,
  art,
  bride,
  groom,
  guest,
  onStart,
  onReveal,
  onDone,
}: {
  spec: Pick<ThemeSpec, 'entrance'>;
  art: ReactNode;
  bride: BiText;
  groom: BiText;
  guest: string | null;
  onStart: () => void;
  onReveal: () => void;
  onDone: () => void;
}) {
  const { kind, skin, cue, hint, sound } = spec.entrance;
  const [phase, setPhase] = useState<Phase>('closed');
  const root = useRef<HTMLDivElement>(null);
  const p = useRef(0);
  const raf = useRef(0);
  const drag = useRef<{ x: number; y: number; size: number } | null>(null);
  const holding = useRef(false);
  const phaseRef = useRef<Phase>('closed');

  const setP = useCallback((v: number) => {
    p.current = clamp(v);
    root.current?.style.setProperty('--p', p.current.toFixed(4));
  }, []);

  const open = useCallback(() => {
    if (phaseRef.current !== 'closed') return;
    phaseRef.current = 'opening';
    cancelAnimationFrame(raf.current);
    setPhase('opening');
    onStart();
    if (sound) sfx[sound]();
    if ('vibrate' in navigator && navigator.maxTouchPoints > 0) navigator.vibrate?.([14, 30, 14]);
    // Let the scene play, then show the page behind it.
    window.setTimeout(onReveal, OPEN_MS * 0.45);
    window.setTimeout(() => {
      phaseRef.current = 'gone';
      setPhase('gone');
      onDone();
    }, OPEN_MS);
  }, [onDone, onReveal, onStart, sound]);

  // Tween --p to a target. Used for spring-back and for completing a drag.
  const tween = useCallback(
    (to: number, ms: number, done?: () => void) => {
      cancelAnimationFrame(raf.current);
      const from = p.current;
      const t0 = performance.now();
      const step = (t: number) => {
        const k = clamp((t - t0) / ms);
        setP(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf.current = requestAnimationFrame(step);
        else done?.();
      };
      raf.current = requestAnimationFrame(step);
    },
    [setP],
  );

  // Hold: fill while pressed, drain when released.
  useEffect(() => {
    if (kind !== 'hold') return;
    let last = 0;
    const loop = (t: number) => {
      const dt = last ? t - last : 16;
      last = t;
      if (phaseRef.current === 'closed') {
        const next = p.current + (holding.current ? dt / HOLD_MS : -dt / 900);
        setP(next);
        if (next >= 1) {
          open();
          return;
        }
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [kind, open, setP]);

  const horizontal = skin === 'cloth';

  const down = (e: PointerEvent) => {
    if (phaseRef.current !== 'closed') return;
    if (kind === 'hold') {
      holding.current = true;
      onStart();
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    } else if (kind === 'drag') {
      cancelAnimationFrame(raf.current);
      const r = root.current!.getBoundingClientRect();
      drag.current = { x: e.clientX, y: e.clientY, size: (horizontal ? r.width : r.height) * 0.5 };
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || kind !== 'drag') return;
    const delta = horizontal ? e.clientX - d.x : skin === 'kite' ? d.y - e.clientY : e.clientY - d.y;
    setP(delta / d.size);
  };
  const up = () => {
    holding.current = false;
    if (kind === 'drag' && drag.current) {
      drag.current = null;
      if (p.current > 0.55) tween(1, 380, open);
      else tween(0, 420);
    }
  };

  // Keyboard and screen readers: Enter on the button opens directly.
  const press = (e: React.MouseEvent) => {
    if (kind === 'tap' || e.detail === 0) {
      if (kind === 'tap') open();
      else tween(1, 300, open);
    }
  };

  const dragHandlers =
    kind === 'tap' ? {} : { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up };

  return (
    <div
      ref={root}
      className="ent"
      data-kind={kind}
      data-skin={skin}
      data-phase={phase}
      style={{ '--p': 0, '--open-ms': `${OPEN_MS}ms` } as CSSProperties}
      {...dragHandlers}
    >
      <div className="ent-scene" aria-hidden="true">
        {skin === 'tiles' && (
          <div className="ent-tiles">
            {Array.from({ length: 60 }, (_, i) => (
              <i key={i} style={{ '--d': `${((i * 37) % 60) * 14}ms` } as CSSProperties} />
            ))}
          </div>
        )}
        {(skin === 'split' || skin === 'lift') && (
          <>
            <div className="ent-a" />
            {skin === 'split' && <div className="ent-b" />}
          </>
        )}
        <div className="ent-art">{art}</div>
      </div>

      <div className="ent-ui">
        {guest && (
          <p className="ent-guest">
            <Bi en="Dear " ur="محترم " />
            <b>{guest}</b>
          </p>
        )}
        <p className="ent-names">
          <Bi en={bride.en} ur={bride.ur} />
          <span className="ent-and">
            <Bi en="&" ur="اور" />
          </span>
          <Bi en={groom.en} ur={groom.ur} />
        </p>
        <button type="button" className="ent-btn" onClick={press}>
          <Bi en={cue.en} ur={cue.ur} />
        </button>
        <p className="ent-hint">
          <Bi en={hint.en} ur={hint.ur} />
        </p>
      </div>
    </div>
  );
}
