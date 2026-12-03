import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** A ring of mirror facets: triangles between two radii, in alternating blues and silvers. */
function Facets({ rings, cx, cy }: { rings: { r0: number; r1: number; n: number; rot: number; fills: string[] }[]; cx: number; cy: number }) {
  const out: React.ReactNode[] = [];
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.n; i++) {
      const a0 = ((ring.rot + (i * 360) / ring.n) * Math.PI) / 180;
      const a1 = ((ring.rot + ((i + 1) * 360) / ring.n) * Math.PI) / 180;
      const am = (a0 + a1) / 2;
      const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      const pts = i % 2 === 0 ? `${p(ring.r0, a0)} ${p(ring.r0, a1)} ${p(ring.r1, am)}` : `${p(ring.r1, a0)} ${p(ring.r1, a1)} ${p(ring.r0, am)}`;
      out.push(<polygon key={`${ri}-${i}`} points={pts} fill={ring.fills[(i + ri) % ring.fills.length]} />);
    }
  });
  return <>{out}</>;
}

const mirror = tile(
  72,
  72,
  `<g fill="none" stroke="#cfd9f0" stroke-opacity=".12" stroke-width="1">
    <polygon points="36,4 68,36 36,68 4,36"/>
    <path d="M36 4V68M4 36H68"/>
  </g>
  <polygon points="36,4 52,20 36,20" fill="#8fa6e0" fill-opacity=".07"/>
  <polygon points="36,68 20,52 36,52" fill="#cfd9f0" fill-opacity=".06"/>`,
);

const fills = ['#cfd9f0', '#8fa6e0', '#2b3f8a', '#5b3a9a', '#e8eefc', '#1d2f66'];

export const spec: ThemeSpec = {
  slug: 'sheesh',
  group: 'royal',
  name: { en: 'Sheesh Mahal', ur: 'شیش محل' },
  blurb: { en: 'Mirror-work midnight. Tap and the glass shatters away.', ur: 'آئینہ کاری کی نیلی رات۔ ٹیپ کریں اور شیشہ بکھر جائے۔' },
  swatch: { bg: '#0a1330', ink: '#e8eefc', accent: '#cfd9f0', accent2: '#8fa6e0' },
  hero: 'center',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'tiles',
    cue: { en: 'Shatter the glass', ur: 'شیشہ توڑیں' },
    hint: { en: 'Tap to step inside the palace', ur: 'محل کے اندر جانے کے لیے ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'The Palace of Mirrors invites you', ur: 'شیش محل آپ کو مدعو کرتا ہے' },
    invite: { en: 'request your company beneath a thousand lights', ur: 'ہزار روشنیوں تلے آپ کی رفاقت کے خواہاں ہیں' },
    scratchTitle: { en: 'Which night shines?', ur: 'کون سی رات چمکے گی؟' },
    scratchHint: { en: 'Scratch the silvering off the glass.', ur: 'شیشے کی چاندی کھرچ دیں۔' },
    gamesTitle: { en: 'A Night of Games', ur: 'کھیلوں کی رات' },
    gamesLead: { en: 'Every point you score is another candle lit.', ur: 'آپ کا ہر پوائنٹ ایک اور شمع روشن کرتا ہے۔' },
  },
  patterns: { a: mirror },
  art: {
    entrance: (
      <svg viewBox="0 0 400 400" aria-hidden="true" className="sh-medal">
        <g fillOpacity=".92">
          <Facets cx={200} cy={200} rings={[{ r0: 40, r1: 190, n: 24, rot: 0, fills }]} />
        </g>
        <circle cx="200" cy="200" r="190" fill="none" stroke="#e8eefc" strokeOpacity=".5" />
      </svg>
    ),
    hero: (
      <svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g opacity=".5">
          <Facets
            cx={300}
            cy={330}
            rings={[
              { r0: 150, r1: 330, n: 32, rot: 0, fills: ['#2b3f8a', '#1d2f66', '#5b3a9a', '#0e1a45'] },
              { r0: 60, r1: 190, n: 16, rot: 11, fills: ['#8fa6e0', '#cfd9f0', '#2b3f8a'] },
            ]}
          />
        </g>
      </svg>
    ),
    divider: (
      <svg width="200" height="24" viewBox="0 0 200 24" aria-hidden="true">
        <g fill="#cfd9f0">
          <polygon points="100,2 110,12 100,22 90,12" />
          <polygon points="70,8 76,12 70,16 64,12" opacity=".7" />
          <polygon points="130,8 136,12 130,16 124,12" opacity=".7" />
        </g>
        <path d="M0 12H56M144 12H200" stroke="#cfd9f0" strokeOpacity=".6" />
      </svg>
    ),
  },
};

