'use client';

import { useEffect, useState } from 'react';
import { Bi } from './Bi';

const UNITS = [
  { key: 'days', max: 100, en: 'Days', ur: 'دن' },
  { key: 'hours', max: 24, en: 'Hours', ur: 'گھنٹے' },
  { key: 'minutes', max: 60, en: 'Minutes', ur: 'منٹ' },
  { key: 'seconds', max: 60, en: 'Seconds', ur: 'سیکنڈ' },
] as const;

const C = 2 * Math.PI * 44;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    over: ms <= 0,
  };
}

export function Countdown({ target }: { target: string }) {
  // Start empty so the server HTML and the first client render match.
  const [left, setLeft] = useState<ReturnType<typeof split> | null>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setLeft(split(t - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (left?.over) {
    return (
      <p className="cd-over">
        <Bi en="Alhamdulillah, the celebrations have begun." ur="الحمدللہ، تقریبات کا آغاز ہو چکا ہے۔" />
      </p>
    );
  }

  return (
    <div className="cd" role="timer" aria-live="off">
      {UNITS.map((u) => {
        const value = left ? left[u.key] : 0;
        const frac = left ? Math.min(1, value / u.max) : 0;
        return (
          <div className="cd-dial" key={u.key}>
            <div className="cd-face">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle className="cd-track" cx="50" cy="50" r="44" />
                <circle
                  className="cd-ring"
                  cx="50"
                  cy="50"
                  r="44"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - frac)}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span className="cd-num">{String(value).padStart(2, '0')}</span>
            </div>
            <span className="cd-label">
              <Bi en={u.en} ur={u.ur} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
