'use client';

import { useEffect, useRef, useState } from 'react';
import { Bi } from '@/components/Bi';
import { sfx } from '../sfx';

const FACES = [
  { e: '☕', en: 'Chai', ur: 'چائے' },
  { e: '🥁', en: 'Dhol', ur: 'ڈھول' },
  { e: '🌹', en: 'Gajra', ur: 'گجرا' },
  { e: '💍', en: 'Ring', ur: 'انگوٹھی' },
  { e: '🍛', en: 'Biryani', ur: 'بریانی' },
  { e: '🪔', en: 'Diya', ur: 'دیا' },
];

function deal() {
  const a = [...FACES, ...FACES].map((f, i) => ({ id: i, ...f }));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Memory match with wedding things. Fewer moves, higher score. */
export function MehndiJodi({ onEnd }: { onEnd: (score: number) => void }) {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'play' | 'over'>('idle');
  const lock = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    setCards(deal());
    setOpen([]);
    setDone(new Set());
    setMoves(0);
    lock.current = false;
    setPhase('play');
    sfx.tap();
  };

  const flip = (idx: number) => {
    if (phase !== 'play' || lock.current || open.includes(idx) || done.has(cards[idx].e)) return;
    sfx.flip();
    const next = [...open, idx];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    lock.current = true;
    const [a, b] = next;
    if (cards[a].e === cards[b].e) {
      const d = new Set(done).add(cards[a].e);
      timer.current = setTimeout(() => {
        sfx.good();
        setDone(d);
        setOpen([]);
        lock.current = false;
        if (d.size === FACES.length) {
          const score = Math.max(10, 130 - (moves + 1) * 6);
          setPhase('over');
          onEnd(score);
        }
      }, 450);
    } else {
      timer.current = setTimeout(() => {
        setOpen([]);
        lock.current = false;
      }, 800);
    }
  };

  const finalScore = Math.max(10, 130 - moves * 6);

  return (
    <div className="g-panel mj">
      <div className="g-hud">
        <span>
          <Bi en="Moves" ur="چالیں" /> <b>{moves}</b>
        </span>
        <span>
          <Bi en="Pairs" ur="جوڑے" /> <b>{done.size}/{FACES.length}</b>
        </span>
      </div>
      <div className="mj-grid">
        {cards.map((c, i) => {
          const up = open.includes(i) || done.has(c.e);
          return (
            <button
              key={c.id}
              type="button"
              className="mj-card"
              data-up={up}
              data-done={done.has(c.e)}
              onClick={() => flip(i)}
              aria-label={up ? c.en : 'Hidden card'}
              disabled={phase !== 'play'}
            >
              <span className="mj-in">
                <span className="mj-back" aria-hidden="true" />
                <span className="mj-front" aria-hidden="true">
                  {c.e}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {phase !== 'play' && (
        <div className="g-over">
          <p className="g-title">
            {phase === 'over' ? (
              <Bi en={`All matched in ${moves} moves! ${finalScore} points`} ur={`${moves} چالوں میں سب جوڑے! ${finalScore} پوائنٹس`} />
            ) : (
              <Bi en="Mehndi Jodi" ur="مہندی جوڑی" />
            )}
          </p>
          <p className="g-how">
            <Bi
              en="Flip two cards at a time and match all six wedding pairs in as few moves as you can."
              ur="ایک وقت میں دو کارڈ پلٹیں اور کم سے کم چالوں میں چھ جوڑے ملائیں۔"
            />
          </p>
          <button type="button" className="btn btn-gold" onClick={start}>
            {phase === 'over' ? <Bi en="Play again" ur="دوبارہ کھیلیں" /> : <Bi en="Deal the cards" ur="کارڈ بانٹیں" />}
          </button>
        </div>
      )}
    </div>
  );
}
