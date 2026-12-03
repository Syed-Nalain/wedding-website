'use client';

import { useEffect, useRef, useState } from 'react';
import { Bi } from '@/components/Bi';
import { sfx } from '../sfx';

const ROUNDS = 5;

type Phase = 'idle' | 'show' | 'shuffle' | 'pick' | 'reveal' | 'over';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function Khussa() {
  return (
    <svg viewBox="0 0 130 80" aria-hidden="true" className="jc-shoe-svg">
      <path
        className="jc-sole"
        d="M6 58 C20 66 80 68 112 58 C124 54 126 46 120 40 C128 30 126 18 114 22 C104 26 100 36 92 38 C70 44 40 30 24 34 C12 38 8 48 6 58 Z"
      />
      <path className="jc-body" d="M10 54 C14 40 24 34 40 38 C62 44 86 38 96 30 C104 24 114 24 118 30 C122 40 116 50 106 54 C80 62 38 62 10 54 Z" />
      <path className="jc-trim" d="M30 40 C46 46 70 46 90 36" />
      <circle className="jc-gem" cx="100" cy="36" r="3.2" />
      <circle className="jc-gem" cx="84" cy="42" r="2.6" />
      <circle className="jc-gem" cx="66" cy="45" r="2.6" />
    </svg>
  );
}

/** Joota chupai: the shagun note hides under one of three khussas. Watch, then find it after the shuffle. */
export function JootaChupai({ onEnd }: { onEnd: (score: number) => void }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [round, setRound] = useState(0);
  const [slots, setSlots] = useState([0, 1, 2]); // slots[i] = column of shoe i
  const [prize, setPrize] = useState(1);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const alive = useRef(true);
  const scoreRef = useRef(0);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function play(r: number, cur: number[]) {
    const p = Math.floor(Math.random() * 3);
    setPrize(p);
    setPicked(null);
    setRound(r);
    setPhase('show');
    await wait(1300);
    if (!alive.current) return;
    setPhase('shuffle');
    const swaps = 4 + r * 2;
    const gap = Math.max(300, 520 - r * 45);
    for (let i = 0; i < swaps; i++) {
      const a = Math.floor(Math.random() * 3);
      let b = Math.floor(Math.random() * 3);
      while (b === a) b = Math.floor(Math.random() * 3);
      cur = swapCols(cur, a, b);
      setSlots(cur);
      sfx.flip();
      await wait(gap);
      if (!alive.current) return;
    }
    setPhase('pick');
  }

  function swapCols(c: number[], a: number, b: number) {
    const n = [...c];
    [n[a], n[b]] = [n[b], n[a]];
    return n;
  }

  const pick = async (i: number) => {
    if (phase !== 'pick') return;
    setPicked(i);
    setPhase('reveal');
    if (i === prize) {
      scoreRef.current += 20;
      setScore(scoreRef.current);
      sfx.good();
    } else sfx.bad();
    await wait(1400);
    if (!alive.current) return;
    if (round + 1 >= ROUNDS) {
      setPhase('over');
      onEnd(scoreRef.current);
    } else void play(round + 1, slots);
  };

  const start = () => {
    scoreRef.current = 0;
    setScore(0);
    sfx.tap();
    const fresh = [0, 1, 2];
    setSlots(fresh);
    void play(0, fresh);
  };

  const live = phase === 'show' || phase === 'reveal';

  return (
    <div className="g-panel jc">
      <div className="g-hud">
        <span>
          <Bi en="Round" ur="راؤنڈ" /> <b>{Math.min(round + 1, ROUNDS)}/{ROUNDS}</b>
        </span>
        <span>
          <Bi en="Score" ur="سکور" /> <b>{score}</b>
        </span>
      </div>
      <p className="jc-say" aria-live="polite">
        {phase === 'show' && <Bi en="Watch where the note hides…" ur="دیکھیں نوٹ کہاں چھپا ہے…" />}
        {phase === 'shuffle' && <Bi en="Joota chupai in progress!" ur="جوتا چھپائی جاری ہے!" />}
        {phase === 'pick' && <Bi en="Which khussa hides it?" ur="نوٹ کس کھسّے کے نیچے ہے؟" />}
        {phase === 'reveal' && (picked === prize ? <Bi en="Found it! Shagun is yours." ur="مل گیا! شگن آپ کا۔" /> : <Bi en="Not that one!" ur="وہ نہیں!" />)}
      </p>
      <div className="jc-row">
        {[0, 1, 2].map((i) => {
          const lifted = (phase === 'show' && i === prize) || (phase === 'reveal' && (i === prize || i === picked));
          return (
            <button
              key={i}
              type="button"
              className="jc-slot"
              style={{ left: `${slots[i] * 33.3333}%` }}
              disabled={phase !== 'pick'}
              onClick={() => void pick(i)}
              aria-label={`Khussa ${i + 1}`}
              data-lift={lifted}
              data-hit={phase === 'reveal' && i === picked ? (i === prize ? 'yes' : 'no') : undefined}
            >
              <span className="jc-note" data-show={live && i === prize}>
                <b>Rs</b>
                <i>500</i>
              </span>
              <Khussa />
            </button>
          );
        })}
      </div>
      {(phase === 'idle' || phase === 'over') && (
        <div className="g-over">
          <p className="g-title">
            {phase === 'over' ? <Bi en={`${score} points`} ur={`${score} پوائنٹس`} /> : <Bi en="Joota Chupai" ur="جوتا چھپائی" />}
          </p>
          <p className="g-how">
            <Bi
              en="The shagun note hides under one khussa. Follow it through the shuffle and tap it. Five rounds, faster each time."
              ur="شگن کا نوٹ ایک کھسّے کے نیچے چھپا ہے۔ ادل بدل کے بعد اسے ٹیپ کریں۔ پانچ راؤنڈ، ہر بار تیز۔"
            />
          </p>
          <button type="button" className="btn btn-gold" onClick={start}>
            {phase === 'over' ? <Bi en="Play again" ur="دوبارہ کھیلیں" /> : <Bi en="Start" ur="شروع کریں" />}
          </button>
        </div>
      )}
    </div>
  );
}
