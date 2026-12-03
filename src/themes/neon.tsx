import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const grid = tile(
  60,
  60,
  `<g fill="none" stroke="#ff3ea5" stroke-opacity=".10" stroke-width="1"><path d="M0 .5H60M.5 0V60"/></g>
   <g fill="#29f3ff" fill-opacity=".35"><circle cx="30" cy="30" r="1.2"/></g>`,
);

/** Neon dhol outline. */
function Dhol() {
  return (
    <svg viewBox="0 0 200 140" width="180" aria-hidden="true" className="nn-dhol">
      <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="22" cy="70" rx="12" ry="46" stroke="#29f3ff" />
        <ellipse cx="178" cy="70" rx="12" ry="46" stroke="#29f3ff" />
        <path d="M22 24C70 40 130 40 178 24M22 116C70 100 130 100 178 116" stroke="#ff3ea5" />
        <path d="M44 38l22 62M72 44l14 52M100 46v52M128 44l-14 52M156 38l-22 62" stroke="#c6ff3a" strokeWidth="3" />
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'neon',
  group: 'funky',
  name: { en: 'Neon Dholki', ur: 'نیون ڈھولکی' },
  blurb: { en: 'A midnight dholki in glowing pink and cyan. Flip the switch.', ur: 'گلابی اور فیروزی روشنیوں میں آدھی رات کی ڈھولکی۔ سوئچ دبائیں۔' },
  swatch: { bg: '#0c0614', ink: '#f5eaff', accent: '#ff3ea5', accent2: '#29f3ff' },
  hero: 'stack',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Switch on', ur: 'سوئچ آن کریں' },
    hint: { en: 'Tap to light up the night', ur: 'رات روشن کرنے کے لیے ٹیپ کریں' },
    sound: 'switch',
  },
  copy: {
    kicker: { en: 'Raat ko dholki, din ko shaadi', ur: 'رات کو ڈھولکی، دن کو شادی' },
    invite: { en: 'are turning the night up. Wear something that glows.', ur: 'رات کو روشن کر رہے ہیں۔ کچھ چمکتا ہوا پہن کر آئیں۔' },
    scratchTitle: { en: 'When does the party start?', ur: 'پارٹی کب شروع ہوگی؟' },
    scratchHint: { en: 'Scratch the glass to wake up the sign.', ur: 'بورڈ جگانے کے لیے شیشہ کھرچیں۔' },
    gamesTitle: { en: 'Arcade Night', ur: 'آرکیڈ نائٹ' },
    gamesLead: { en: 'Dulha side versus Dulhan side. Highest score owns the dance floor.', ur: 'دولہا سائیڈ بمقابلہ دلہن سائیڈ۔ سب سے بڑا سکور ڈانس فلور کا مالک۔' },
  },
  patterns: { a: grid },
  art: {
    entrance: (
      <div className="nn-sign">
        <Dhol />
        <p className="nn-word nn-w1">DHOLKI</p>
        <p className="nn-word nn-w2">NIGHT</p>
        <p className="nn-ur" lang="ar">
          ڈھولکی نائٹ
        </p>
      </div>
    ),
    hero: <div className="nn-floor" />,
    divider: (
      <svg width="200" height="20" viewBox="0 0 200 20" aria-hidden="true">
        <path d="M0 10H200" stroke="#ff3ea5" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 6px #ff3ea5)' }} />
        <circle cx="100" cy="10" r="6" fill="#29f3ff" style={{ filter: 'drop-shadow(0 0 8px #29f3ff)' }} />
      </svg>
    ),
  },
};
