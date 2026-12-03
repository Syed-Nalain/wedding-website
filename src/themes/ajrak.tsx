import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** Ajrak block print: indigo ground, crimson and white star lattice. */
const block = tile(
  72,
  72,
  `<rect width="72" height="72" fill="#101a45"/>
   <g fill="none" stroke="#f4efe6" stroke-width="1.6">
     <polygon points="${star(36, 36, 26, 13, 8)}" fill="#a0152b"/>
     <polygon points="${star(36, 36, 14, 7, 8)}" fill="#f4efe6" stroke="none"/>
     <circle cx="36" cy="36" r="30" stroke-dasharray="2 4"/>
   </g>
   <g fill="#f4efe6"><circle cx="0" cy="0" r="5"/><circle cx="72" cy="0" r="5"/><circle cx="0" cy="72" r="5"/><circle cx="72" cy="72" r="5"/></g>
   <g fill="#a0152b"><circle cx="0" cy="0" r="2.4"/><circle cx="72" cy="0" r="2.4"/><circle cx="0" cy="72" r="2.4"/><circle cx="72" cy="72" r="2.4"/></g>
   <g fill="#f4efe6" fill-opacity=".8"><circle cx="36" cy="6" r="1.6"/><circle cx="36" cy="66" r="1.6"/><circle cx="6" cy="36" r="1.6"/><circle cx="66" cy="36" r="1.6"/></g>`,
);

/** Page texture: faint outline of the same lattice. */
const faint = tile(
  72,
  72,
  `<g fill="none" stroke="#f4efe6" stroke-opacity=".07" stroke-width="1.2"><polygon points="${star(36, 36, 26, 13, 8)}"/><circle cx="36" cy="36" r="30" stroke-dasharray="2 4"/></g>`,
);

const band = tile(
  36,
  36,
  `<rect width="36" height="36" fill="#a0152b"/><g fill="#f4efe6"><polygon points="${star(18, 18, 13, 5, 4, -45)}"/></g><circle cx="18" cy="18" r="3" fill="#101a45"/>`,
);

export const spec: ThemeSpec = {
  slug: 'ajrak',
  group: 'creative',
  name: { en: 'Ajrak Night', ur: 'اجرک کی رات' },
  blurb: { en: 'Sindhi block-print in indigo and crimson. Pull the cloth aside.', ur: 'نیلے اور سرخ رنگ کی سندھی اجرک۔ کپڑا ہٹائیں۔' },
  swatch: { bg: '#101a45', ink: '#f4efe6', accent: '#e0405a', accent2: '#f4efe6' },
  hero: 'frame',
  events: 'ticket',
  entrance: {
    kind: 'drag',
    skin: 'cloth',
    cue: { en: 'Draw the ajrak aside', ur: 'اجرک ہٹائیں' },
    hint: { en: 'Drag the cloth sideways', ur: 'کپڑے کو سیدھا کھینچیں' },
  },
  copy: {
    kicker: { en: 'Sada rahe Sindh, sada rahe saath', ur: 'سدا رہے ساتھ' },
    invite: { en: 'are weaving two families into one cloth', ur: 'دو خاندانوں کو ایک تانے بانے میں پرو رہے ہیں' },
    scratchTitle: { en: 'Print the date', ur: 'تاریخ چھاپیں' },
    scratchHint: { en: 'Scratch the wax resist to show the print.', ur: 'چھاپا دیکھنے کے لیے موم کھرچیں۔' },
    gamesTitle: { en: 'Games on the Charpai', ur: 'چارپائی کے کھیل' },
    gamesLead: { en: 'Sit down, pick a side and play.', ur: 'بیٹھیں، اپنی طرف چنیں اور کھیلیں۔' },
  },
  patterns: { a: block, b: faint, c: band },
  art: {
    entrance: (
      <>
        <div className="aj-under" />
        <div className="aj-cloth">
          <i className="aj-fringe" />
        </div>
      </>
    ),
    hero: <div className="aj-hero-art" />,
    divider: (
      <svg width="180" height="26" viewBox="0 0 180 26" aria-hidden="true">
        <g fill="#a0152b" stroke="#f4efe6" strokeWidth="1.4">
          <polygon points={star(30, 13, 11, 5, 8)} />
          <polygon points={star(90, 13, 11, 5, 8)} />
          <polygon points={star(150, 13, 11, 5, 8)} />
        </g>
      </svg>
    ),
  },
};
