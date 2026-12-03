'use client';

import { useEffect, useRef, useState } from 'react';
import { Bi } from '@/components/Bi';
import type { InviteData } from '@/data/invite';
import { sfx } from '../sfx';

/** Questions come from data.json, so the couple writes their own. */
export function CoupleQuiz({ data, onEnd }: { data: InviteData; onEnd: (score: number) => void }) {
  const quiz = data.games.quiz;
  const [i, setI] = useState(-1);
  const [chosen, setChosen] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const over = i >= quiz.length;
  const q = quiz[i];

  const answer = (n: number) => {
    if (chosen !== null) return;
    setChosen(n);
    const ok = n === q.answer;
    if (ok) {
      setRight((r) => r + 1);
      sfx.good();
    } else sfx.bad();
    timer.current = setTimeout(() => {
      setChosen(null);
      if (i + 1 >= quiz.length) onEnd((right + (ok ? 1 : 0)) * 25);
      setI(i + 1);
    }, 1000);
  };

  return (
    <div className="g-panel cq">
      {i >= 0 && !over && (
        <>
          <div className="g-hud">
            <span>
              <Bi en="Question" ur="سوال" /> <b>{i + 1}/{quiz.length}</b>
            </span>
            <span>
              <Bi en="Score" ur="سکور" /> <b>{right * 25}</b>
            </span>
          </div>
          <p className="cq-q">
            <Bi en={q.q.en} ur={q.q.ur} />
          </p>
          <div className="cq-opts">
            {q.options.map((o, n) => (
              <button
                key={n}
                type="button"
                className="cq-opt"
                data-state={chosen === null ? '' : n === q.answer ? 'right' : n === chosen ? 'wrong' : 'dim'}
                onClick={() => answer(n)}
              >
                <Bi en={o.en} ur={o.ur} />
              </button>
            ))}
          </div>
        </>
      )}
      {(i < 0 || over) && (
        <div className="g-over static">
          <p className="g-title">
            {over ? (
              <Bi en={`${right} of ${quiz.length} right. ${right * 25} points`} ur={`${quiz.length} میں سے ${right} درست۔ ${right * 25} پوائنٹس`} />
            ) : (
              <Bi en="How well do you know us?" ur="آپ ہمیں کتنا جانتے ہیں؟" />
            )}
          </p>
          <p className="g-how">
            <Bi en="Answer a few questions about the couple." ur="جوڑے کے بارے میں چند سوالوں کے جواب دیں۔" />
          </p>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => {
              setRight(0);
              setChosen(null);
              setI(0);
              sfx.tap();
            }}
          >
            {over ? <Bi en="Play again" ur="دوبارہ کھیلیں" /> : <Bi en="Start the quiz" ur="کوئز شروع کریں" />}
          </button>
        </div>
      )}
    </div>
  );
}
