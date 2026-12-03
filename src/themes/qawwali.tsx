import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const stars = tile(
  80,
  80,
  `<g fill="none" stroke="#f4a024" stroke-opacity=".12" stroke-width="1"><polygon points="${star(40, 40, 28, 15, 8)}"/><polygon points="${star(40, 40, 28, 15, 8, -67.5)}"/><circle cx="40" cy="40" r="6"/></g>`,
);

/** A girih-style star: two 8-point stars overlaid with rings and radial lines. */
function Girih({ className }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true" className={className}>
      <g fill="none" stroke="#f4a024" strokeWidth="1.4">
        <circle r="196" strokeOpacity=".35" />
        <circle r="170" strokeOpacity=".5" />
        <polygon points={star(0, 0, 170, 100, 16)} strokeOpacity=".8" />
        <polygon points={star(0, 0, 130, 70, 8)} stroke="#8a5cff" strokeWidth="2" />
        <polygon points={star(0, 0, 130, 70, 8, -67.5)} stroke="#8a5cff" strokeWidth="2" />
        <polygon points={star(0, 0, 84, 46, 8)} stroke="#f6ecd8" strokeOpacity=".9" />
        <polygon points={star(0, 0, 84, 46, 8, -67.5)} stroke="#f6ecd8" strokeOpacity=".9" />
        <circle r="30" stroke="#1fb6a6" strokeWidth="2" />
        <circle r="8" fill="#f4a024" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d="M0 -30V-170" transform={`rotate(${i * 22.5})`} strokeOpacity=".25" />
        ))}
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'qawwali',
  group: 'creative',
  name: { en: 'Qawwali Night', ur: 'قوالی نائٹ' },
  blurb: { en: 'A whirling star, saffron on indigo. Begin the sama.', ur: 'گھومتا ہوا ستارہ، نیلے پر زعفرانی۔ سماع شروع کریں۔' },
  swatch: { bg: '#170d36', ink: '#f6ecd8', accent: '#f4a024', accent2: '#8a5cff' },
  hero: 'center',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Begin the sama', ur: 'سماع شروع کریں' },
    hint: { en: 'Tap and let the dhol begin', ur: 'ٹیپ کریں اور ڈھول شروع ہو' },
    sound: 'dhol',
  },
  copy: {
    kicker: { en: 'An evening of qawwali and love', ur: 'قوالی اور محبت کی ایک شام' },
    invite: { en: 'invite you to a night of music, light and duas', ur: 'آپ کو موسیقی، روشنی اور دعاؤں کی رات میں مدعو کرتے ہیں' },
    scratchTitle: { en: 'The night is written', ur: 'رات لکھی جا چکی ہے' },
    scratchHint: { en: 'Scratch the gold leaf to read the date.', ur: 'تاریخ پڑھنے کے لیے سنہری ورق کھرچیں۔' },
    gamesTitle: { en: 'Sama Games', ur: 'سماع کے کھیل' },
    gamesLead: { en: 'Choose a side, find the rhythm, make the hall sing.', ur: 'اپنی طرف چنیں، تال پکڑیں اور محفل کو گنگنا دیں۔' },
  },
  patterns: { a: stars },
  art: {
    entrance: <Girih className="qw-whirl" />,
    hero: (
      <div className="qw-hero">
        <Girih className="qw-whirl slow" />
      </div>
    ),
    divider: (
      <svg width="160" height="30" viewBox="0 0 160 30" aria-hidden="true">
        <g fill="none" stroke="#f4a024">
          <path d="M0 15H56M104 15H160" strokeOpacity=".6" />
          <polygon points={star(80, 15, 13, 6, 8)} />
          <polygon points={star(80, 15, 13, 6, 8, -67.5)} stroke="#8a5cff" />
        </g>
      </svg>
    ),
  },
};
