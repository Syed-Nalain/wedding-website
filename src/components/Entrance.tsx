'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Bi as BiText } from '@/data/invite';
import { Bi } from './Bi';
import { Glow, LatchArt, Shutter, Wall } from './art/Window';
import { Fanoos } from './art/Sky';

type Phase = 'closed' | 'opening' | 'entering';

interface Props {
  bride: BiText;
  groom: BiText;
  guest: string | null;
  /** Called inside the tap, so audio may start. */
  onStart: () => void;
  /** Hero should start its reveal. */
  onReveal: () => void;
  /** Entrance can be removed. */
  onDone: () => void;
}

export function Entrance({ bride, groom, guest, onStart, onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const phase = useRef<Phase>('closed');
  const [phaseState, setPhaseState] = useState<Phase>('closed');
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const cb = useRef({ onStart, onReveal, onDone });
  cb.current = { onStart, onReveal, onDone };

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const setOpen = (v: number) => root.current?.style.setProperty('--o', String(v));

  const open = useCallback(() => {
    if (phase.current !== 'closed') return;
    phase.current = 'opening';
    setPhaseState('opening');
    setOpen(1);
    cb.current.onStart();
    try {
      if (navigator.maxTouchPoints > 0) navigator.vibrate?.(25);
    } catch {
      /* vibration is optional */
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swing = reduced ? 120 : 1150;
    const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    later(swing, () => {
      phase.current = 'entering';
      setPhaseState('entering');
    });
    later(swing + (reduced ? 100 : 700), () => cb.current.onReveal());
    later(swing + (reduced ? 200 : 1650), () => cb.current.onDone());
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase.current !== 'closed') return;
    drag.current = { x: e.clientX, p: 0, moved: false };
    root.current?.classList.add('drag');
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = Math.abs(e.clientX - d.x);
    if (dx > 6) d.moved = true;
    const w = frame.current?.offsetWidth ?? 320;
    d.p = Math.min(1, dx / (w * 0.5));
    setOpen(d.p * 0.92);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    root.current?.classList.remove('drag');
    if (!d) return;
    if (!d.moved || d.p > 0.3) open();
    else setOpen(0);
  };

  return (
    <div
      ref={root}
      className="ent"
      data-phase={phaseState}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation. Open it to continue."
    >
      <div className="ent-cam">
        <div
          ref={frame}
          className="ent-frame"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="ent-win">
            <Glow />
            <Shutter side="l" />
            <Shutter side="r" />
          </div>
          <Wall />
          <button
            type="button"
            className="latch"
            onClick={open}
            aria-label="Open the invitation"
          >
            <LatchArt />
            <span className="latch-ring" />
          </button>
        </div>
      </div>

      <Fanoos className="lantern lantern-l" />
      <Fanoos className="lantern lantern-r" style={{ animationDelay: '-2.2s' }} />

      <div className="ent-top">
        <p className="ent-kicker">
          <Bi en="You are invited" ur="آپ مدعو ہیں" />
        </p>
        <p className="ent-names">
          <Bi en={`${bride.en} & ${groom.en}`} ur={`${bride.ur} اور ${groom.ur}`} />
        </p>
        {guest && (
          <p className="ent-guest">
            <Bi en="For" ur="بنام" /> <b>{guest}</b>
          </p>
        )}
      </div>

      <p className="ent-hint">
        <Bi en="Touch the latch to open" ur="کھولنے کے لیے کنڈی کو چھوئیں" />
      </p>

      <div className="ent-flood" />
    </div>
  );
}
