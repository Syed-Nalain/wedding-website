import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const doodle = tile(
  90,
  90,
  `<g fill="none" stroke="#3b2314" stroke-opacity=".10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 30h20v12a10 10 0 0 1-20 0z"/><path d="M34 33h4a4 4 0 0 1 0 8h-4"/><path d="M20 22c-2-3 2-4 0-7M28 22c-2-3 2-4 0-7"/>
    <path d="M62 66l8-8 8 8-8 8z"/><circle cx="68" cy="20" r="6"/><path d="M68 10v-4M68 34v-4M58 20h-4M82 20h-4"/>
    <path d="M10 70q6-8 12 0t12 0"/>
  </g>`,
);

function Bunting() {
  const cols = ['#c2571a', '#2f7d6b', '#e8b230', '#1f4e79', '#b83a5a'];
  return (
    <svg viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true" className="ch-bunting">
      <path d="M0 6Q100 40 200 6T400 6" fill="none" stroke="#3b2314" strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 12 + i * 24.5;
        const y = 6 + 17 * Math.sin((i / 15) * Math.PI * 2 + 0.2) * 0.9 + (i % 2 ? 0 : 0);
        return <polygon key={i} points={`${x - 9},${y + 3} ${x + 9},${y + 3} ${x},${y + 28}`} fill={cols[i % cols.length]} />;
      })}
    </svg>
  );
}

function Cup({ big = false }: { big?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" width={big ? 150 : 110} aria-hidden="true">
      <g fill="none" stroke="#3b2314" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 50h66v18a33 33 0 0 1-66 0z" fill="#fffaf0" />
        <path d="M88 56h8a12 12 0 0 1 0 24h-10" />
        <path d="M14 106h82" />
        <path className="ch-steam" d="M42 40c-7-9 7-12 0-22M58 40c-7-9 7-12 0-22M74 40c-7-9 7-12 0-22" />
      </g>
      <path d="M26 56h58v12a29 29 0 0 1-58 0z" fill="#c2571a" />
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'chai',
  group: 'funky',
  name: { en: 'Chai Dhaba', ur: 'چائے ڈھابہ' },
  blurb: { en: 'Roadside chai, bunting and a chalkboard menu. Hold to pour.', ur: 'سڑک کنارے کی چائے، جھنڈیاں اور تختی۔ ڈالنے کے لیے دبائیں۔' },
  swatch: { bg: '#f4e6c9', ink: '#3b2314', accent: '#c2571a', accent2: '#2f7d6b' },
  hero: 'center',
  events: 'cards',
  entrance: {
    kind: 'hold',
    skin: 'fill',
    cue: { en: 'Hold to pour chai', ur: 'چائے ڈالنے کے لیے دبائیں' },
    hint: { en: 'Dum pe chai, press and hold', ur: 'دم پہ چائے، دبائے رکھیں' },
  },
  copy: {
    kicker: { en: 'Ek cup chai, ek zindagi', ur: 'ایک کپ چائے، ایک زندگی' },
    invite: { en: 'are getting married. Come for the chai, stay for the biryani.', ur: 'کی شادی ہے۔ چائے پینے آئیں، بریانی کھا کر جائیں۔' },
    scratchTitle: { en: 'Today’s special: the date', ur: 'آج کا خاص: تاریخ' },
    scratchHint: { en: 'Scratch the steam off the glass.', ur: 'شیشے سے بھاپ ہٹائیں۔' },
    gamesTitle: { en: 'Games at the Dhaba', ur: 'ڈھابے کے کھیل' },
    gamesLead: { en: 'While the chai brews, a little competition between the two sides.', ur: 'چائے بنتے بنتے دونوں طرف کا ہلکا پھلکا مقابلہ۔' },
  },
  patterns: { a: doodle },
  art: {
    entrance: (
      <div className="ch-scene">
        <div className="ch-kettle">
          <svg viewBox="0 0 160 130" width="170" aria-hidden="true">
            <g stroke="#3b2314" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
              <path d="M30 50h90l8 62H22z" fill="#1f4e79" />
              <path d="M120 60c22-4 26-26 36-30l2 8c-8 4-10 22-34 30z" fill="#1f4e79" />
              <path d="M30 56c-24 0-24 40 0 44" fill="none" />
              <ellipse cx="75" cy="50" rx="45" ry="9" fill="#2a6aa6" />
              <circle cx="75" cy="36" r="7" fill="#e8b230" />
            </g>
          </svg>
        </div>
        <div className="ch-glass">
          <Cup big />
        </div>
      </div>
    ),
    hero: (
      <>
        <Bunting />
        <div className="ch-cups">
          <Cup />
        </div>
      </>
    ),
    divider: (
      <svg width="160" height="24" viewBox="0 0 160 24" aria-hidden="true">
        <path d="M2 12q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0" fill="none" stroke="#c2571a" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
};
