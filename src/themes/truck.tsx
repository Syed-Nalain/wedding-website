import { Bi } from '@/components/Bi';
import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const chevrons = tile(
  48,
  24,
  `<rect width="48" height="24" fill="#111"/>
   <path d="M0 24L12 4 24 24z" fill="#e6195a"/><path d="M24 24L36 4 48 24z" fill="#00a6c7"/>
   <path d="M12 24L24 8 36 24z" fill="#ffd400"/><path d="M-12 24L0 8 12 24z" fill="#1fa34a"/><path d="M36 24L48 8 60 24z" fill="#1fa34a"/>`,
);

const petals = tile(
  44,
  44,
  `<g fill="none" stroke="#111" stroke-opacity=".12" stroke-width="2"><circle cx="22" cy="22" r="6"/>
   ${Array.from({ length: 6 }, (_, i) => `<ellipse cx="22" cy="9" rx="4" ry="7" transform="rotate(${i * 60} 22 22)"/>`).join('')}</g>`,
);

/** A truck-art flower: layered petals in the usual hot colours. */
function Phool({ size = 120 }: { size?: number }) {
  const ring = (n: number, r: number, rx: number, ry: number, fill: string, rot = 0) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse key={`${fill}${i}`} cx="0" cy={-r} rx={rx} ry={ry} transform={`rotate(${rot + (i * 360) / n})`} fill={fill} stroke="#111" strokeWidth="3" />
    ));
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120" aria-hidden="true">
      <g>{ring(12, 40, 9, 18, '#1fa34a', 15)}</g>
      <g>{ring(8, 30, 11, 20, '#e6195a')}</g>
      <g>{ring(8, 20, 7, 13, '#ffd400', 22)}</g>
      <circle r="11" fill="#00a6c7" stroke="#111" strokeWidth="3" />
      <circle r="4" fill="#fff" />
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'truck',
  group: 'funky',
  name: { en: 'Truck Art', ur: 'ٹرک آرٹ' },
  blurb: { en: 'Phool-patti chaos, chevrons and a horn that works.', ur: 'پھول پتی، دھاریاں اور ایک چلتا ہوا ہارن۔' },
  swatch: { bg: '#ffd400', ink: '#111111', accent: '#e6195a', accent2: '#00a6c7' },
  hero: 'frame',
  events: 'ticket',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Horn OK Please', ur: 'ہارن پلیز' },
    hint: { en: 'Press the horn to start the baraat', ur: 'بارات شروع کرنے کے لیے ہارن بجائیں' },
    sound: 'honk',
  },
  copy: {
    kicker: { en: 'Maa ki dua, jannat ki hawa', ur: 'ماں کی دعا، جنت کی ہوا' },
    invite: { en: 'are tying the knot. Your presence is a must!', ur: 'رشتۂ ازدواج میں بندھ رہے ہیں۔ آپ کا آنا لازمی ہے!' },
    scratchTitle: { en: 'Date? Scratch karo!', ur: 'تاریخ؟ کھرچو!' },
    scratchHint: { en: 'Scratch the paint off the number plate.', ur: 'نمبر پلیٹ سے پینٹ کھرچو۔' },
    gamesTitle: { en: 'Baraat Games', ur: 'بارات کے کھیل' },
    gamesLead: { en: 'Pick your side. Dulha party versus Dulhan party. Fight!', ur: 'اپنی پارٹی چنو۔ دولہا پارٹی بمقابلہ دلہن پارٹی۔ لڑو!' },
  },
  patterns: { a: chevrons, b: petals },
  art: {
    entrance: (
      <div className="tk-panel">
        <div className="tk-top">
          <Phool size={96} />
          <p className="tk-big" lang="ar">
            ہارن پلیز
          </p>
          <Phool size={96} />
        </div>
        <p className="tk-line">
          <Bi en="HORN OK PLEASE" ur="ہارن دو راستہ لو" />
        </p>
        <div className="tk-stripe" />
      </div>
    ),
    hero: (
      <div className="tk-corners" aria-hidden="true">
        <span className="c1">
          <Phool size={110} />
        </span>
        <span className="c2">
          <Phool size={110} />
        </span>
        <span className="c3">
          <Phool size={90} />
        </span>
        <span className="c4">
          <Phool size={90} />
        </span>
      </div>
    ),
    divider: (
      <svg width="180" height="26" viewBox="0 0 180 26" aria-hidden="true">
        <g stroke="#111" strokeWidth="3" fill="#e6195a">
          <polygon points={star(30, 13, 11, 5, 8)} />
          <polygon points={star(90, 13, 11, 5, 8)} fill="#ffd400" />
          <polygon points={star(150, 13, 11, 5, 8)} fill="#00a6c7" />
        </g>
      </svg>
    ),
  },
};
