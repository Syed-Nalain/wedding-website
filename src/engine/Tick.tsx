'use client';

import { useEffect, useState } from 'react';
import { Bi } from '@/components/Bi';

const UNITS = [
  { key: 'days', en: 'Days', ur: 'دن' },
  { key: 'hours', en: 'Hours', ur: 'گھنٹے' },
  { key: 'minutes', en: 'Minutes', ur: 'منٹ' },
  { key: 'seconds', en: 'Seconds', ur: 'سیکنڈ' },
] as const;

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

/** Countdown. Markup is plain (.tick > .tick-u > .tick-n + .tick-l) so every theme can style it its own way. */
export function Tick({ target }: { target: string }) {
  const [left, setLeft] = useState<ReturnType<typeof split> | null>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const run = () => setLeft(split(t - Date.now()));
    run();
    const id = setInterval(run, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (left?.over) {
    return (
      <p className="tick-over">
        <Bi en="Alhamdulillah, the celebrations have begun." ur="الحمدللہ، تقریبات کا آغاز ہو چکا ہے۔" />
      </p>
    );
  }

  return (
    <div className="tick" role="timer" aria-live="off">
      {UNITS.map((u) => (
        <div className="tick-u" key={u.key}>
          <span className="tick-n">{left ? String(left[u.key]).padStart(2, '0') : '--'}</span>
          <span className="tick-l">
            <Bi en={u.en} ur={u.ur} />
          </span>
        </div>
      ))}
    </div>
  );
}
