import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** Marble floor: faint diamond inlay. */
const marble = tile(
  56,
  56,
  `<g fill="none" stroke="#7fd8c8" stroke-opacity=".10" stroke-width="1"><path d="M28 2L54 28 28 54 2 28z"/><path d="M28 14L42 28 28 42 14 28z"/></g>`,
);

function Cypress({ x, h = 120 }: { x: number; h?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M0 ${700 - h} C14 ${700 - h * 0.55} 16 700 0 700 C-16 700 -14 ${700 - h * 0.55} 0 ${700 - h}z`} fill="#06241b" />
    </g>
  );
}

export const spec: ThemeSpec = {
  slug: 'shalimar',
  group: 'royal',
  name: { en: 'Shalimar Baagh', ur: 'شالیمار باغ' },
  blurb: { en: 'Marble terraces and cypress. Hold to fill the water channels.', ur: 'سنگِ مرمر کی چھتیں اور سرو۔ نہروں کو بھرنے کے لیے دبائے رکھیں۔' },
  swatch: { bg: '#0b2e24', ink: '#eef3e6', accent: '#7fd8c8', accent2: '#e6c46a' },
  hero: 'center',
  events: 'cards',
  entrance: {
    kind: 'hold',
    skin: 'fill',
    cue: { en: 'Hold to fill the nahr', ur: 'نہر بھرنے کے لیے دبائیں' },
    hint: { en: 'Press and hold, the water is rising', ur: 'دبائے رکھیں، پانی چڑھ رہا ہے' },
  },
  copy: {
    kicker: { en: 'Among the gardens of paradise', ur: 'جنت نظیر باغوں کے بیچ' },
    invite: { en: 'invite you to walk the garden with them', ur: 'آپ کو اپنے ساتھ باغ کی سیر کی دعوت دیتے ہیں' },
    scratchTitle: { en: 'When do the fountains play?', ur: 'فوارے کب چلیں گے؟' },
    scratchHint: { en: 'Brush the moss from the stone to read the date.', ur: 'پتھر سے کائی ہٹا کر تاریخ پڑھیں۔' },
    gamesTitle: { en: 'Games in the Garden', ur: 'باغ کے کھیل' },
    gamesLead: { en: 'A little friendly rivalry between the two families.', ur: 'دونوں خاندانوں کے بیچ ذرا سی دوستانہ چھیڑ چھاڑ۔' },
  },
  patterns: { a: marble },
  art: {
    entrance: (
      <>
        <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="sh-garden">
          <g fill="none" stroke="#e6c46a" strokeOpacity=".5">
            <rect x="30" y="250" width="340" height="1.5" />
            <rect x="60" y="400" width="280" height="1.5" />
            <rect x="90" y="540" width="220" height="1.5" />
          </g>
          <Cypress x={50} h={190} />
          <Cypress x={350} h={190} />
          <Cypress x={95} h={130} />
          <Cypress x={305} h={130} />
        </svg>
        <div className="sh-water" />
      </>
    ),
    hero: (
      <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="none" stroke="#7fd8c8" strokeOpacity=".5">
          <path d="M200 700V380" strokeWidth="26" strokeOpacity=".12" />
          <path d="M200 700V380" strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${-i * 110})`}>
              <ellipse cx="200" cy="640" rx={52 - i * 8} ry="9" />
              <path d={`M200 640C ${180 - i * 6} ${590} ${160 - i * 4} ${610} ${150 - i * 4} ${640}M200 640C ${220 + i * 6} ${590} ${240 + i * 4} ${610} ${250 + i * 4} ${640}`} />
            </g>
          ))}
        </g>
        <g>
          <Cypress x={36} h={300} />
          <Cypress x={364} h={300} />
          <Cypress x={80} h={200} />
          <Cypress x={320} h={200} />
        </g>
      </svg>
    ),
    divider: (
      <svg width="160" height="26" viewBox="0 0 160 26" aria-hidden="true">
        <g stroke="#7fd8c8" fill="none">
          <path d="M0 14H62M98 14H160" />
          <path d="M80 4C70 12 70 20 80 22 90 20 90 12 80 4z" fill="#e6c46a" stroke="#e6c46a" />
        </g>
      </svg>
    ),
  },
};
