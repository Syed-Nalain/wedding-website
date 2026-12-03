import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** Kashi-kari tile: a cobalt ground, a turquoise eight-petal flower, saffron heart. */
function flower() {
  const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-11" rx="4.4" ry="9" transform="rotate(${i * 45})" fill="#1d9aa5" stroke="#f7f0df" stroke-width=".9"/>`).join('');
  return tile(
    60,
    60,
    `<rect width="60" height="60" fill="#1b3f8f"/>
     <g transform="translate(30 30)">${petals}<circle r="5" fill="#f2b632" stroke="#f7f0df" stroke-width=".9"/></g>
     <g fill="#f2b632"><path d="M0 0l4 4-4 4-4-4z"/><path d="M60 0l4 4-4 4-4-4z"/><path d="M0 60l4 4-4 4-4-4z"/><path d="M60 60l4 4-4 4-4-4z"/></g>
     <g fill="#f7f0df" fill-opacity=".85"><circle cx="30" cy="3" r="2"/><circle cx="30" cy="57" r="2"/><circle cx="3" cy="30" r="2"/><circle cx="57" cy="30" r="2"/></g>`,
  );
}

/** Pale version for page texture. */
const pale = tile(
  60,
  60,
  `<g fill="none" stroke="#1b3f8f" stroke-opacity=".10" stroke-width="1.2">
    <circle cx="30" cy="30" r="9"/>
    <path d="M30 6c4 8 8 12 16 12-8 4-12 8-12 16M30 6c-4 8-8 12-16 12 8 4 12 8 12 16"/>
    <path d="M30 54c4-8 8-12 16-12-8-4-12-8-12-16M30 54c-4-8-8-12-16-12 8-4 12-8 12-16"/>
  </g>`,
);

export const spec: ThemeSpec = {
  slug: 'wazir',
  group: 'royal',
  name: { en: 'Wazir Khan', ur: 'وزیر خان' },
  blurb: { en: 'Kashi-kari tiles in cobalt and turquoise. The doors swing open.', ur: 'کاشی کاری کی نیلی اور فیروزی ٹائلیں۔ دروازے کھل جاتے ہیں۔' },
  swatch: { bg: '#f7f0df', ink: '#0e2455', accent: '#1b3f8f', accent2: '#f2b632' },
  hero: 'split',
  events: 'ticket',
  entrance: {
    kind: 'tap',
    skin: 'split',
    cue: { en: 'Open the doors', ur: 'دروازے کھولیں' },
    hint: { en: 'Tap to enter the mosque courtyard', ur: 'صحن میں داخل ہونے کے لیے ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'In the name of Allah, the Most Gracious', ur: 'اللہ کے نام سے جو بڑا مہربان ہے' },
    invite: { en: 'invite you to share in their joy', ur: 'آپ کو اپنی خوشیوں میں شریک ہونے کی دعوت دیتے ہیں' },
    scratchTitle: { en: 'Uncover the date', ur: 'تاریخ سے پردہ اٹھائیں' },
    scratchHint: { en: 'Scratch the glaze to see what is painted beneath.', ur: 'نیچے لکھی تاریخ دیکھنے کے لیے گلیز کھرچیں۔' },
    gamesTitle: { en: 'Courtyard Games', ur: 'صحن کے کھیل' },
    gamesLead: { en: 'Pick a side, play a round, and add to your family tally.', ur: 'اپنی طرف چنیں، ایک بازی کھیلیں اور اپنے خاندان کا سکور بڑھائیں۔' },
  },
  patterns: { a: flower(), b: pale },
  art: {
    entrance: <div className="wk-seam" />,
    hero: (
      <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="none" stroke="#1b3f8f" strokeWidth="2">
          <path d="M40 700V280C40 160 130 110 200 20 270 110 360 160 360 280V700" />
          <path d="M58 700V286C58 176 138 130 200 50 262 130 342 176 342 286V700" stroke="#f2b632" />
          <path d="M76 700V292C76 190 146 150 200 80 254 150 324 190 324 292V700" strokeOpacity=".4" />
        </g>
        <g fill="#f2b632">
          <polygon points={star(200, 16, 12, 5, 8)} />
        </g>
      </svg>
    ),
    divider: (
      <svg width="190" height="26" viewBox="0 0 190 26" aria-hidden="true">
        <g stroke="#1b3f8f" fill="none">
          <path d="M0 13H70M120 13H190" />
        </g>
        <polygon points={star(95, 13, 12, 5, 8)} fill="#f2b632" stroke="#1b3f8f" strokeWidth="1" />
      </svg>
    ),
  },
};
