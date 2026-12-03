'use client';

import { useEffect, useRef, useState } from 'react';
import { Bi } from '@/components/Bi';
import { sfx } from '../sfx';

const TRAVEL = 1500; // ms for a note to fall from the top to the drum
const HIT = 230; // ms window either side of the beat
const PERFECT = 95;
const COUNT = 26;

interface Note {
  t: number;
  lane: 0 | 1;
  hit: boolean;
  gone: boolean;
}

function makeNotes(): Note[] {
  const out: Note[] = [];
  let t = 1800;
  let lane: 0 | 1 = 0;
  for (let i = 0; i < COUNT; i++) {
    out.push({ t, lane, hit: false, gone: false });
    // Keharwa feel: mostly even beats with an occasional quick pair.
    t += i % 4 === 2 ? 300 : 560;
    lane = Math.random() < 0.62 ? ((1 - lane) as 0 | 1) : lane;
  }
  return out;
}

/** Rhythm game. Two drum heads, notes fall, tap the head when the note reaches the ring. */
export function DholTaal({ onEnd }: { onEnd: (score: number) => void }) {
  const [phase, setPhase] = useState<'idle' | 'play' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [flash, setFlash] = useState<{ lane: number; text: string; key: number } | null>(null);
  const notes = useRef<Note[]>([]);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const area = useRef<HTMLDivElement>(null);
  const t0 = useRef(0);
  const raf = useRef(0);
  const st = useRef({ score: 0, combo: 0, done: false });

  const finish = () => {
    if (st.current.done) return;
    st.current.done = true;
    cancelAnimationFrame(raf.current);
    setPhase('over');
    onEnd(st.current.score);
  };

  const start = () => {
    notes.current = makeNotes();
    st.current = { score: 0, combo: 0, done: false };
    setScore(0);
    setCombo(0);
    setFlash(null);
    setPhase('play');
    sfx.tap();
    t0.current = performance.now();
    const loop = (nowAbs: number) => {
      const now = nowAbs - t0.current;
      const h = area.current?.clientHeight ?? 300;
      const ringY = h - 76;
      let open = 0;
      notes.current.forEach((n, i) => {
        const el = els.current[i];
        if (!n.gone && !n.hit && now - n.t > HIT) {
          n.gone = true;
          st.current.combo = 0;
          setCombo(0);
        }
        if (!el) return;
        if (n.hit || n.gone) {
          if (!el.dataset.off) {
            el.dataset.off = '1';
            el.style.opacity = '0';
          }
          return;
        }
        open++;
        const y = ringY - ((n.t - now) / TRAVEL) * ringY;
        el.style.transform = `translate3d(0, ${y}px, 0)`;
        el.style.opacity = y < -40 ? '0' : '1';
      });
      if (open === 0 && now > notes.current[notes.current.length - 1].t + 400) {
        finish();
        return;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const strike = (lane: 0 | 1) => {
    if (phase !== 'play') return;
    const now = performance.now() - t0.current;
    sfx.dhol(lane === 1);
    let best = -1;
    let bestD = Infinity;
    notes.current.forEach((n, i) => {
      if (n.lane !== lane || n.hit || n.gone) return;
      const d = Math.abs(n.t - now);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    if (best >= 0 && bestD <= HIT) {
      notes.current[best].hit = true;
      const perfect = bestD <= PERFECT;
      st.current.combo += 1;
      st.current.score += (perfect ? 3 : 1) + Math.floor(st.current.combo / 5);
      setScore(st.current.score);
      setCombo(st.current.combo);
      setFlash({ lane, text: perfect ? 'Wah!' : 'Good', key: Math.random() });
    } else {
      st.current.combo = 0;
      setCombo(0);
      setFlash({ lane, text: '…', key: Math.random() });
    }
  };

  // Keyboard: A / Left for the left head, L / Right for the right head.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'arrowleft') strike(0);
      else if (k === 'l' || k === 'arrowright') strike(1);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="g-panel dg">
      <div className="g-hud">
        <span>
          <Bi en="Score" ur="سکور" /> <b>{score}</b>
        </span>
        <span>
          <Bi en="Streak" ur="لڑی" /> <b>{combo}</b>
        </span>
      </div>
      <div className="dg-area" ref={area}>
        {[0, 1].map((lane) => (
          <div className="dg-lane" data-lane={lane} key={lane}>
            <div className="dg-ring" />
          </div>
        ))}
        {notes.current.map((n, i) => (
          <div
            key={`${phase}-${i}`}
            ref={(el) => {
              els.current[i] = el;
            }}
            className="dg-note"
            data-lane={n.lane}
            style={{ opacity: 0 }}
          />
        ))}
        {flash && (
          <span key={flash.key} className="dg-flash" data-lane={flash.lane}>
            {flash.text}
          </span>
        )}
      </div>
      <div className="dg-pads">
        {([0, 1] as const).map((lane) => (
          <button
            key={lane}
            type="button"
            className="dg-pad"
            data-lane={lane}
            disabled={phase !== 'play'}
            onPointerDown={(e) => {
              e.preventDefault();
              strike(lane);
            }}
            aria-label={lane === 0 ? 'Left drum head' : 'Right drum head'}
          >
            <span aria-hidden="true">{lane === 0 ? 'Dha' : 'Tin'}</span>
          </button>
        ))}
      </div>
      {phase !== 'play' && (
        <div className="g-over">
          <p className="g-title">
            {phase === 'over' ? <Bi en={`Shabash! ${score} points`} ur={`شاباش! ${score} پوائنٹس`} /> : <Bi en="Dhol Taal" ur="ڈھول تال" />}
          </p>
          <p className="g-how">
            <Bi
              en="Tap the left or right drum head as each note reaches the ring. Keys: A and L."
              ur="جب سُر دائرے تک پہنچے تو بائیں یا دائیں ڈھول پر ٹیپ کریں۔"
            />
          </p>
          <button type="button" className="btn btn-gold" onClick={start}>
            {phase === 'over' ? <Bi en="Play again" ur="دوبارہ کھیلیں" /> : <Bi en="Start the dhol" ur="ڈھول شروع کریں" />}
          </button>
        </div>
      )}
    </div>
  );
}
