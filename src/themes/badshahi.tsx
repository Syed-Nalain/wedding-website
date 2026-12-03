import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** Sandstone courses with white marble inlay lines. */
const sandstone = tile(
  80,
  40,
  `<rect width="80" height="40" fill="#9c3b24"/>
   <g fill="none" stroke="#6e2412" stroke-opacity=".55" stroke-width="1.5"><path d="M0 0H80M0 20H80M0 40H80M40 0V20M0 20V40M80 20V40"/></g>
   <g fill="#c9622f" fill-opacity=".18"><rect x="4" y="4" width="32" height="12"/><rect x="44" y="24" width="32" height="12"/></g>`,
);

const inlay = tile(
  48,
  48,
  `<g fill="none" stroke="#9b3320" stroke-opacity=".12" stroke-width="1.2"><path d="M24 4L44 24 24 44 4 24z"/><circle cx="24" cy="24" r="5"/></g>`,
);

function Dome({ x, w, h, base }: { x: number; w: number; h: number; base: number }) {
  const r = w / 2;
  return (
    <g>
      <path
        d={`M${x - r} ${base} C${x - r} ${base - h * 0.55} ${x - r * 0.35} ${base - h * 0.62} ${x} ${base - h} C${x + r * 0.35} ${base - h * 0.62} ${x + r} ${base - h * 0.55} ${x + r} ${base}z`}
        fill="#fbf4e6"
      />
      <path d={`M${x} ${base - h}V${base - h - 26}`} stroke="#e8b84a" strokeWidth="3" />
      <circle cx={x} cy={base - h - 28} r="4" fill="#e8b84a" />
      <path d={`M${x - r + 6} ${base}C${x - r + 6} ${base - h * 0.4} ${x - r * 0.3} ${base - h * 0.5} ${x} ${base - h * 0.9}`} stroke="#d8c9ac" fill="none" />
    </g>
  );
}

function Minaret({ x, base, h }: { x: number; base: number; h: number }) {
  return (
    <g>
      <rect x={x - 11} y={base - h} width="22" height={h} fill="#a63e25" />
      <rect x={x - 16} y={base - h * 0.55} width="32" height="7" fill="#fbf4e6" />
      <rect x={x - 16} y={base - h} width="32" height="7" fill="#fbf4e6" />
      <path d={`M${x - 12} ${base - h}C${x - 12} ${base - h - 24} ${x + 12} ${base - h - 24} ${x + 12} ${base - h}z`} fill="#fbf4e6" />
      <circle cx={x} cy={base - h - 22} r="3" fill="#e8b84a" />
    </g>
  );
}

function Skyline() {
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="bd-sky">
      <rect x="0" y="236" width="600" height="64" fill="#a63e25" />
      <rect x="0" y="228" width="600" height="10" fill="#fbf4e6" />
      <Minaret x={44} base={228} h={190} />
      <Minaret x={556} base={228} h={190} />
      <Dome x={300} w={170} h={118} base={228} />
      <Dome x={170} w={104} h={76} base={228} />
      <Dome x={430} w={104} h={76} base={228} />
      <g fill="#7a2a18" fillOpacity=".55">
        {[110, 150, 190, 230, 270, 330, 370, 410, 450, 490].map((x) => (
          <path key={x} d={`M${x - 10} 300V262a10 10 0 0 1 20 0V300z`} />
        ))}
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'badshahi',
  group: 'royal',
  name: { en: 'Badshahi Dusk', ur: 'بادشاہی شام' },
  blurb: { en: 'Red sandstone, white marble domes. The great gate rises.', ur: 'سرخ پتھر اور سفید گنبد۔ بڑا دروازہ اوپر اٹھتا ہے۔' },
  swatch: { bg: '#9c3b24', ink: '#fff4e0', accent: '#e8b84a', accent2: '#fbf4e6' },
  hero: 'poster',
  events: 'ticket',
  entrance: {
    kind: 'tap',
    skin: 'lift',
    cue: { en: 'Raise the gate', ur: 'دروازہ اٹھائیں' },
    hint: { en: 'Tap to enter the great courtyard', ur: 'بڑے صحن میں داخل ہونے کے لیے ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'Under the domes of Lahore', ur: 'لاہور کے گنبدوں تلے' },
    invite: { en: 'cordially invite you to their wedding', ur: 'آپ کو اپنی شادی میں شرکت کی دعوت دیتے ہیں' },
    scratchTitle: { en: 'Carved in stone', ur: 'پتھر پر کندہ' },
    scratchHint: { en: 'Scratch away the plaster to read the date.', ur: 'پلستر کھرچ کر تاریخ پڑھیں۔' },
    gamesTitle: { en: 'Games of the Courtyard', ur: 'صحن کے کھیل' },
    gamesLead: { en: 'Choose your family and make it proud.', ur: 'اپنا خاندان چنیں اور اس کا نام اونچا کریں۔' },
  },
  patterns: { a: sandstone, b: inlay },
  art: {
    entrance: (
      <div className="bd-gate">
        <div className="bd-arch" />
        <svg viewBox="0 0 100 20" className="bd-star" aria-hidden="true">
          <polygon points={star(50, 10, 9, 4, 8)} fill="#e8b84a" />
        </svg>
      </div>
    ),
    hero: <Skyline />,
    divider: (
      <svg width="200" height="24" viewBox="0 0 200 24" aria-hidden="true">
        <g stroke="#9b3320" fill="none">
          <path d="M0 12H78M122 12H200" />
        </g>
        <path d="M100 2C90 8 88 14 100 22 112 14 110 8 100 2z" fill="#e8b84a" stroke="#9b3320" />
      </svg>
    ),
  },
};
