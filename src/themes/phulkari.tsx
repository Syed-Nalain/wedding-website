import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/** Darning-stitch diamonds in concentric colours, like a phulkari shawl. */
const stitch = tile(
  56,
  56,
  `<g fill="none" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 3.2" stroke-opacity=".5">
    <path d="M28 2L54 28 28 54 2 28z" stroke="#ff8a1f"/>
    <path d="M28 10L46 28 28 46 10 28z" stroke="#ffd23f"/>
    <path d="M28 18L38 28 28 38 18 28z" stroke="#ff5fa2"/>
  </g><circle cx="28" cy="28" r="2.4" fill="#3ddc84" fill-opacity=".6"/>`,
);

const COLORS = ['#ff8a1f', '#ffd23f', '#ff5fa2', '#3ddc84', '#fff3e0'];

/** Layered stitched medallion: dashed circles, petals and a star. */
function Medallion({ draw = false }: { draw?: boolean }) {
  const petals = (n: number, r: number, len: number, color: string, delay: number) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${color}${i}`}
        d={`M0 ${-r}C${len * 0.38} ${-r - len * 0.35} ${len * 0.38} ${-r - len * 0.75} 0 ${-r - len}C${-len * 0.38} ${-r - len * 0.75} ${-len * 0.38} ${-r - len * 0.35} 0 ${-r}z`}
        transform={`rotate(${(i * 360) / n})`}
        stroke={color}
        className={draw ? 'ph-ring' : undefined}
        style={draw ? { animationDelay: `${delay}s` } : undefined}
      />
    ));
  return (
    <svg viewBox="-150 -150 300 300" aria-hidden="true" className="ph-med">
      <g fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 4">
        {petals(16, 96, 46, COLORS[0], 0.1)}
        {petals(12, 62, 40, COLORS[2], 0.6)}
        {petals(8, 30, 30, COLORS[1], 1.1)}
        <circle r="100" stroke={COLORS[3]} className={draw ? 'ph-ring' : undefined} style={draw ? { animationDelay: '1.4s' } : undefined} />
        <circle r="146" stroke={COLORS[1]} strokeWidth="2" />
        <polygon points={star(0, 0, 22, 9, 8)} stroke={COLORS[4]} className={draw ? 'ph-ring' : undefined} style={draw ? { animationDelay: '1.7s' } : undefined} />
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'phulkari',
  group: 'creative',
  name: { en: 'Phulkari Bagh', ur: 'پھلکاری باغ' },
  blurb: { en: 'Punjabi shawl embroidery, stitched in front of you.', ur: 'پنجابی کڑھائی، آپ کی آنکھوں کے سامنے ٹنکتی ہوئی۔' },
  swatch: { bg: '#2a0f2e', ink: '#fff3e0', accent: '#ff8a1f', accent2: '#ffd23f' },
  hero: 'center',
  events: 'timeline',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Open the shawl', ur: 'دوپٹہ کھولیں' },
    hint: { en: 'Watch it stitch, then tap', ur: 'ٹنکتا دیکھیں، پھر ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'Stitched with love, thread by thread', ur: 'محبت سے ٹانکا، دھاگہ دھاگہ' },
    invite: { en: 'are joining two families, one stitch at a time', ur: 'دو خاندانوں کو ایک ایک ٹانکے سے جوڑ رہے ہیں' },
    scratchTitle: { en: 'Unpick the date', ur: 'تاریخ کھولیں' },
    scratchHint: { en: 'Scratch the thread to find the date.', ur: 'تاریخ دیکھنے کے لیے دھاگہ کھرچیں۔' },
    gamesTitle: { en: 'Games in the Courtyard', ur: 'آنگن کے کھیل' },
    gamesLead: { en: 'The aunties are watching. Pick a side and make them proud.', ur: 'خالائیں دیکھ رہی ہیں۔ اپنی طرف چنیں اور ان کا مان رکھیں۔' },
  },
  patterns: { a: stitch },
  art: {
    entrance: <Medallion draw />,
    hero: (
      <div className="ph-hero">
        <Medallion />
      </div>
    ),
    divider: (
      <svg width="200" height="20" viewBox="0 0 200 20" aria-hidden="true">
        <g fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5">
          <path d="M0 10H80" stroke="#ff8a1f" />
          <path d="M120 10H200" stroke="#ffd23f" />
          <polygon points={star(100, 10, 9, 4, 8)} stroke="#ff5fa2" strokeDasharray="none" />
        </g>
      </svg>
    ),
  },
};
