import { Bi } from '@/components/Bi';
import { tile, star } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const gold = '#d9b45e';

/** Mughal court lattice: eight-point star in a square, very faint. */
const lattice = tile(
  64,
  64,
  `<g fill="none" stroke="${gold}" stroke-opacity=".16" stroke-width="1">
    <rect x="14" y="14" width="36" height="36"/>
    <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)"/>
    <circle cx="32" cy="32" r="7"/>
    <circle cx="0" cy="0" r="7"/><circle cx="64" cy="0" r="7"/><circle cx="0" cy="64" r="7"/><circle cx="64" cy="64" r="7"/>
  </g>`,
);

const border = tile(
  40,
  14,
  `<g fill="${gold}"><polygon points="${star(10, 7, 6, 2.4, 8)}"/><polygon points="${star(30, 7, 6, 2.4, 8)}"/></g>
   <path d="M0 7h4M16 7h8M36 7h4" stroke="${gold}" stroke-width="1"/>`,
);

export const spec: ThemeSpec = {
  slug: 'farman',
  group: 'royal',
  name: { en: 'Shahi Farman', ur: 'شاہی فرمان' },
  blurb: { en: 'A royal decree unrolls in maroon and gold.', ur: 'شاہی فرمان بھرے ہوئے ارغوانی اور سنہری رنگوں میں کھلتا ہے۔' },
  swatch: { bg: '#3a0b17', ink: '#f4e6c8', accent: '#e0b955', accent2: '#1c5e4b' },
  hero: 'frame',
  events: 'timeline',
  entrance: {
    kind: 'drag',
    skin: 'unroll',
    cue: { en: 'Unroll the farman', ur: 'فرمان کھولیں' },
    hint: { en: 'Pull the scroll downward', ur: 'طومار کو نیچے کی طرف کھینچیں' },
  },
  copy: {
    kicker: { en: 'By royal invitation', ur: 'شاہی دعوت نامہ' },
    invite: { en: 'command the honour of your presence', ur: 'آپ کی تشریف آوری کے طلبگار ہیں' },
    scratchTitle: { en: 'The date is sealed', ur: 'تاریخ سربمہر ہے' },
    scratchHint: { en: 'Scratch the gold leaf to read the decree.', ur: 'فرمان پڑھنے کے لیے سنہری ورق کھرچیں۔' },
    gamesTitle: { en: 'Games of the Court', ur: 'دربار کے کھیل' },
    gamesLead: { en: 'Choose a side and win glory for your family.', ur: 'اپنی طرف چنیں اور خاندان کا نام روشن کریں۔' },
  },
  patterns: { a: lattice, b: border },
  art: {
    entrance: (
      <div className="fm-scroll">
        <i className="fm-roll" />
        <div className="fm-sheet">
          <div className="fm-in">
            <p className="fm-bism" lang="ar">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </p>
            <p className="fm-title">
              <Bi en="Farman-e-Shahi" ur="فرمانِ شاہی" />
            </p>
            <p className="fm-rule" />
            <p className="fm-line">
              <Bi
                en="Let it be known throughout the realm that two noble houses are to be joined in marriage."
                ur="سلطنت بھر میں اعلان کیا جاتا ہے کہ دو معزز خاندان رشتۂ ازدواج میں منسلک ہونے جا رہے ہیں۔"
              />
            </p>
            <p className="fm-star" aria-hidden="true">
              ✦
            </p>
          </div>
        </div>
        <i className="fm-roll" />
      </div>
    ),
    hero: (
      <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke={gold} strokeOpacity=".55" strokeWidth="1.4">
          <path d="M60 700V300C60 190 140 130 200 40 260 130 340 190 340 300V700" />
          <path d="M76 700V304C76 200 148 146 200 68 252 146 324 200 324 304V700" strokeOpacity=".3" />
          <circle cx="200" cy="40" r="9" />
          <circle cx="200" cy="40" r="3" fill={gold} />
        </g>
        <g fill={gold} fillOpacity=".5">
          <polygon points={star(200, 640, 12, 5, 8)} />
        </g>
      </svg>
    ),
    divider: (
      <svg width="220" height="22" viewBox="0 0 220 22" aria-hidden="true">
        <g stroke={gold} strokeWidth="1.2" fill="none">
          <path d="M0 11H88M132 11H220" />
          <polygon points={star(110, 11, 10, 4.4, 8)} fill={gold} />
        </g>
      </svg>
    ),
  },
};
