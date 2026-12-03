import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/**
 * Gulmohar Gate — blush, cream and antique gold. Two floral panels swing
 * open like garden doors, revealing an arched "jharokha" frame around the
 * names. Modelled on the "floral double door" + arch pattern seen on
 * Zareqia's Rose Gold Blush Royal demo, redrawn as original line art here.
 */

/** A single stylised peony-like bloom, built from layered petal arcs. */
function Peony({ x, y, s = 1, fill = '#e7a9b8' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={fill} fillOpacity=".85">
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
          <ellipse key={a} cx={0} cy={0} rx="10" ry="6" transform={`rotate(${a}) translate(7 0)`} />
        ))}
      </g>
      <circle r="5.5" fill="#f6e3b0" />
    </g>
  );
}

function Sprig({ x, y, rot = 0, flip = false }: { x: number; y: number; rot?: number; flip?: boolean }) {
  const sx = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)`}>
      <path d="M0 0C6 -30 2 -58 -8 -84" fill="none" stroke="#8a9a6f" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#8a9a6f" fillOpacity=".9">
        <ellipse cx="4" cy="-20" rx="7" ry="3.4" transform="rotate(-30 4 -20)" />
        <ellipse cx="-2" cy="-42" rx="7" ry="3.4" transform="rotate(20 -2 -42)" />
        <ellipse cx="2" cy="-66" rx="7" ry="3.4" transform="rotate(-20 2 -66)" />
      </g>
      <Peony x={-6} y={-6} s={0.9} />
      <Peony x={0} y={-48} s={0.72} fill="#f3c6cf" />
      <Peony x={-6} y={-80} s={0.6} fill="#e7a9b8" />
    </g>
  );
}

/** One leaf of the double door: a column of sprigs climbing the inside edge. */
function DoorPanel({ side }: { side: 'l' | 'r' }) {
  const flip = side === 'r';
  return (
    <svg viewBox="0 0 200 700" preserveAspectRatio="none" aria-hidden="true" className={`gh-panel gh-panel-${side}`}>
      <rect width="200" height="700" fill="#f6ecdf" />
      <rect width="200" height="700" fill="none" stroke="#c9a05a" strokeWidth="3" />
      <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
        <Sprig x={150} y={150} rot={6} />
        <Sprig x={160} y={340} rot={-8} />
        <Sprig x={148} y={540} rot={10} />
        <Sprig x={150} y={700} rot={0} />
      </g>
    </svg>
  );
}

/** Pointed cusped arch (a "mehrab") drawn as a reusable frame, echoing the hero reference. */
function ArchFrame() {
  return (
    <svg viewBox="0 0 600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="gh-arch-art">
      <defs>
        <linearGradient id="gh-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf4e8" />
          <stop offset="100%" stopColor="#f3e3d3" />
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#gh-ivory)" />
      <Peony x={70} y={90} s={1.3} />
      <Peony x={530} y={110} s={1.1} fill="#f3c6cf" />
      <Peony x={60} y={660} s={1.2} fill="#f3c6cf" />
      <Peony x={540} y={640} s={1.4} />
      <Peony x={300} y={50} s={0.7} fill="#e7a9b8" />
      {/* a few drifting petals */}
      <g fill="#f3c6cf" fillOpacity=".8">
        <ellipse cx="180" cy="300" rx="7" ry="4" transform="rotate(30 180 300)" />
        <ellipse cx="420" cy="380" rx="7" ry="4" transform="rotate(-20 420 380)" />
        <ellipse cx="260" cy="520" rx="6" ry="3.5" transform="rotate(50 260 520)" />
      </g>
    </svg>
  );
}

const lace = tile(
  90,
  90,
  `<g fill="none" stroke="#c9a05a" stroke-opacity=".14" stroke-width="1.2">
    <path d="M45 6C60 20 60 40 45 45C30 40 30 20 45 6z"/>
    <circle cx="45" cy="45" r="30"/>
  </g>`,
);

export const spec: ThemeSpec = {
  slug: 'gulmohar',
  group: 'royal',
  name: { en: 'Gulmohar Gate', ur: 'گلمہر دروازہ' },
  blurb: { en: 'Blush peonies on garden doors that swing open to an arch of flowers.', ur: 'پھولوں سے سجے دروازے، جو کھل کر گلابی محراب میں جا کھلیں۔' },
  swatch: { bg: '#f6ecdf', ink: '#5c3a3f', accent: '#c9798f', accent2: '#c9a05a' },
  hero: 'frame',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'split',
    cue: { en: 'Open the garden doors', ur: 'باغ کے دروازے کھولیں' },
    hint: { en: 'Tap to let the doors swing open', ur: 'دروازے کھولنے کے لیے ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'With flowers at the gate', ur: 'دروازے پر پھولوں کے ساتھ' },
    invite: { en: 'joyfully invite you to their wedding', ur: 'خوشی سے آپ کو اپنی شادی میں مدعو کرتے ہیں' },
    scratchTitle: { en: 'What blooms on this day?', ur: 'اس دن کیا کھلے گا؟' },
    scratchHint: { en: 'Scratch the petals away to see the date.', ur: 'پنکھڑیاں ہٹا کر تاریخ دیکھیں۔' },
    gamesTitle: { en: 'Games at the Garden Gate', ur: 'دروازے کے کھیل' },
    gamesLead: { en: 'A little play before the petals settle.', ur: 'پنکھڑیوں کے تھمنے سے پہلے ذرا کھیل لیں۔' },
  },
  patterns: { a: lace },
  art: {
    entrance: (
      <>
        <DoorPanel side="l" />
        <DoorPanel side="r" />
        <svg viewBox="0 0 120 160" aria-hidden="true" className="gh-plaque">
          <ellipse cx="60" cy="80" rx="54" ry="70" fill="#f6ecdf" stroke="#c9a05a" strokeWidth="4" />
          <ellipse cx="60" cy="80" rx="44" ry="60" fill="none" stroke="#c9a05a" strokeWidth="1.5" />
          <text x="60" y="76" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="17" fill="#5c3a3f">
            Tap to
          </text>
          <text x="60" y="98" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="17" fill="#5c3a3f">
            Open
          </text>
        </svg>
      </>
    ),
    hero: <ArchFrame />,
    divider: (
      <svg width="180" height="26" viewBox="0 0 180 26" aria-hidden="true">
        <g fill="none" stroke="#c9798f" strokeWidth="1.4">
          <path d="M0 13H64M116 13H180" />
        </g>
        <path d="M90 2c-9 7-9 15 0 22 9-7 9-15 0-22z" fill="#c9798f" fillOpacity=".85" />
      </svg>
    ),
  },
};
