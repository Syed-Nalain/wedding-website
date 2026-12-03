import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const cloud = tile(
  200,
  120,
  `<g fill="#fff" fill-opacity=".55"><ellipse cx="60" cy="70" rx="46" ry="16"/><ellipse cx="88" cy="58" rx="30" ry="18"/><ellipse cx="40" cy="62" rx="24" ry="14"/>
   <ellipse cx="160" cy="26" rx="28" ry="9"/><ellipse cx="176" cy="20" rx="16" ry="9"/></g>`,
);

function Kite({ c1, c2, size = 120, tail = 5 }: { c1: string; c2: string; size?: number; tail?: number }) {
  return (
    <svg viewBox="0 0 100 160" width={size} aria-hidden="true">
      <g stroke="#12315c" strokeWidth="2.5" strokeLinejoin="round">
        <polygon points="50,2 96,52 50,118 4,52" fill={c1} />
        <polygon points="50,2 96,52 50,52" fill={c2} />
        <polygon points="50,118 4,52 50,52" fill={c2} />
        <path d="M50 2V118M4 52H96" fill="none" />
      </g>
      <path d={`M50 118q-12 14 0 24t0 ${tail * 3}`} fill="none" stroke="#12315c" strokeWidth="2" />
      {Array.from({ length: tail }, (_, i) => (
        <path key={i} d={`M${44 + (i % 2) * 12} ${126 + i * 6}l6 4-6 4z`} fill={i % 2 ? c1 : c2} />
      ))}
    </svg>
  );
}

function Haveli() {
  return (
    <svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="bs-roofs">
      <g fill="#1d4a7a">
        <path d="M0 200V120h70V90h50v30h40V70h90v50h30V100h70v20h60V80h100v40h50V96h40v24h60V200z" />
      </g>
      <g fill="#245c96">
        <path d="M30 200V140h50v-18h40v18h30v60zM250 200V130h60v-22h50v22h30v70zM470 200V138h70v-20h40v20h20v62z" />
      </g>
      <g fill="#ffd166">
        <rect x="46" y="150" width="10" height="16" rx="5" />
        <rect x="270" y="142" width="10" height="16" rx="5" />
        <rect x="290" y="142" width="10" height="16" rx="5" />
        <rect x="490" y="150" width="10" height="16" rx="5" />
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'basant',
  group: 'funky',
  name: { en: 'Basant Patang', ur: 'بسنت پتنگ' },
  blurb: { en: 'Lahore rooftops and a sky full of kites. Pull the string.', ur: 'لاہور کی چھتیں اور پتنگوں بھرا آسمان۔ ڈور کھینچیں۔' },
  swatch: { bg: '#bfe7ff', ink: '#12315c', accent: '#ff4f81', accent2: '#ffb703' },
  hero: 'split',
  events: 'timeline',
  entrance: {
    kind: 'drag',
    skin: 'kite',
    cue: { en: 'Fly the kite', ur: 'پتنگ اڑائیں' },
    hint: { en: 'Drag upward: pench lagao!', ur: 'اوپر کی طرف کھینچیں: پیچ لگاؤ!' },
  },
  copy: {
    kicker: { en: 'Bo Kata! The sky is ours', ur: 'بو کاٹا! آسمان ہمارا ہے' },
    invite: { en: 'are letting their love fly. Join us on the rooftop!', ur: 'اپنی محبت کی پتنگ اڑا رہے ہیں۔ چھت پر ہمارے ساتھ شامل ہوں!' },
    scratchTitle: { en: 'Bo Kata! Cut the cloud', ur: 'بو کاٹا! بادل کاٹیں' },
    scratchHint: { en: 'Scratch the cloud away to find the date.', ur: 'تاریخ دیکھنے کے لیے بادل ہٹائیں۔' },
    gamesTitle: { en: 'Rooftop Games', ur: 'چھت کے کھیل' },
    gamesLead: { en: 'Two teams, one sky. Who wins the pench?', ur: 'دو ٹیمیں، ایک آسمان۔ پیچ کون جیتے گا؟' },
  },
  patterns: { a: cloud },
  art: {
    entrance: (
      <div className="bs-sky">
        <div className="bs-cloud" />
        <svg className="bs-string" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M5 100C5 70 5 30 5 0" stroke="#12315c" strokeWidth="0.6" fill="none" />
        </svg>
        <div className="bs-kite">
          <Kite c1="#ff4f81" c2="#ffd166" size={150} />
        </div>
        <Haveli />
      </div>
    ),
    hero: (
      <div className="bs-field">
        <span className="k1">
          <Kite c1="#ff4f81" c2="#ffd166" size={84} />
        </span>
        <span className="k2">
          <Kite c1="#2a9d8f" c2="#e9f5db" size={70} tail={4} />
        </span>
        <span className="k3">
          <Kite c1="#ffb703" c2="#fb8500" size={96} />
        </span>
        <span className="k4">
          <Kite c1="#7b2cbf" c2="#ffd6ff" size={60} tail={3} />
        </span>
        <Haveli />
      </div>
    ),
    divider: (
      <svg width="140" height="30" viewBox="0 0 140 30" aria-hidden="true">
        <path d="M0 22Q35 2 70 15T140 8" stroke="#12315c" strokeWidth="1.6" fill="none" />
        <polygon points="70,2 80,14 70,28 60,14" fill="#ff4f81" stroke="#12315c" strokeWidth="1.6" />
      </svg>
    ),
  },
};
