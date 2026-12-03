import { tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

/**
 * Muhrdar (مہردار) — "the one who bears the seal". Dusty powder-blue and
 * silver, a wax seal you crack open, a watercolour garden-ball scene behind
 * the names. Modelled on the "tap the wax seal" + painterly hero pattern
 * seen on Zareqia's Royal Pearlsky demo, redrawn as original art here.
 */

/** Faint fern/frost sprig, scattered like the ice-blue watercolour backdrop. */
const frost = tile(
  120,
  120,
  `<g fill="none" stroke="#9fb3d6" stroke-opacity=".16" stroke-width="1.4" stroke-linecap="round">
    <path d="M20 100C20 70 26 50 34 24"/>
    <path d="M27 86L14 78M27 86L18 94M30 70L18 64M30 70L21 78M33 52L22 48M33 52L25 58"/>
    <path d="M96 94C100 66 96 44 86 18"/>
    <path d="M91 80L104 74M91 80L100 88M88 62L100 58M88 62L97 70"/>
  </g>`,
);

/** Ring of soft watercolour blooms (simple layered ellipses, no photographic art). */
function Bloom({ x, y, s = 1, fill = '#dce6f6' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx={0} cy={0} rx="13" ry="8" fill={fill} fillOpacity=".75" transform={`rotate(${a}) translate(10 0)`} />
      ))}
      <circle r="7" fill="#f3e9c7" fillOpacity=".9" />
    </g>
  );
}

function Garden() {
  return (
    <svg viewBox="0 0 600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="mh-garden">
      <defs>
        <radialGradient id="mh-sky" cx="50%" cy="18%" r="75%">
          <stop offset="0%" stopColor="#eef3fb" />
          <stop offset="55%" stopColor="#cfdcf0" />
          <stop offset="100%" stopColor="#a9c0e2" />
        </radialGradient>
      </defs>
      <rect width="600" height="760" fill="url(#mh-sky)" />
      {/* distant pavilion arches, a nod to a garden pavilion without copying any photo */}
      <g fill="#e9eff9" fillOpacity=".8">
        <path d="M70 430C70 380 110 350 150 350C190 350 230 380 230 430V470H70z" />
        <path d="M400 420C400 370 445 338 490 338C535 338 580 370 580 420V470H400z" />
      </g>
      <g fill="#c9d7ef" fillOpacity=".6">
        <path d="M230 450C230 410 262 388 294 388C326 388 358 410 358 450V480H230z" />
      </g>
      {/* water line */}
      <rect x="0" y="470" width="600" height="290" fill="#c3d4ec" />
      <rect x="0" y="470" width="600" height="6" fill="#eef3fb" fillOpacity=".8" />
      {/* floating blossoms drifting toward the hero text */}
      <Bloom x={90} y={120} s={1.3} />
      <Bloom x={500} y={90} s={1} fill="#f3d9e4" />
      <Bloom x={60} y={620} s={1.1} fill="#f3d9e4" />
      <Bloom x={540} y={640} s={1.4} />
      <Bloom x={300} y={60} s={0.8} fill="#e7d9f3" />
      {/* two small figures at the water's edge, kept abstract/iconic, not photographic */}
      <g transform="translate(300 520)" fill="#5b6f94">
        <path d="M-10 60C-10 34 -4 18 0 18C4 18 10 34 10 60z" />
        <circle cx="0" cy="8" r="7" />
        <path d="M-10 60C-10 34 -22 20 -26 8" stroke="#5b6f94" strokeWidth="3" fill="none" />
      </g>
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'muhrdar',
  group: 'royal',
  name: { en: 'Muhrdar Seal', ur: 'مہردار' },
  blurb: { en: 'Powder blue and silver. Crack the wax seal to step into the garden.', ur: 'میلا نیلا اور چاندی۔ مہر توڑ کر باغ میں قدم رکھیں۔' },
  swatch: { bg: '#243454', ink: '#eef3fb', accent: '#aebfe0', accent2: '#cdb77a' },
  hero: 'center',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Crack the seal', ur: 'مہر توڑیں' },
    hint: { en: 'Tap the wax seal to open the invitation', ur: 'دعوت نامہ کھولنے کے لیے مہر پر ٹیپ کریں' },
    sound: 'win',
  },
  copy: {
    kicker: { en: 'Sealed with our blessing', ur: 'ہماری دعاؤں کے ساتھ مہر بند' },
    invite: { en: 'request the honour of your presence', ur: 'آپ کی شرکت کی خواہش مند ہیں' },
    scratchTitle: { en: 'What does the seal say?', ur: 'مہر میں کیا لکھا ہے؟' },
    scratchHint: { en: 'Scratch the frost from the glass to read it.', ur: 'شیشے کی برف کھرچ کر پڑھیں۔' },
    gamesTitle: { en: 'Garden Games', ur: 'باغ کے کھیل' },
    gamesLead: { en: 'A quiet rivalry by the water, just for fun.', ur: 'پانی کے کنارے ایک ہلکی پھلکی مقابلہ بازی۔' },
  },
  patterns: { a: frost },
  art: {
    entrance: (
      <svg viewBox="0 0 300 300" aria-hidden="true" className="mh-seal">
        <circle cx="150" cy="150" r="128" fill="#aebfe0" />
        <circle cx="150" cy="150" r="128" fill="none" stroke="#8ea0c8" strokeWidth="6" />
        {/* wax wobble: irregular blob instead of a perfect circle */}
        <path
          d="M150 26c70 0 126 56 126 124 0 70-58 126-128 126-68 0-124-58-124-126C24 82 80 26 150 26z"
          fill="none"
          stroke="#7d8fbb"
          strokeOpacity=".5"
          strokeWidth="2"
        />
        <circle cx="150" cy="150" r="96" fill="none" stroke="#cdb77a" strokeWidth="2" />
        <circle cx="150" cy="150" r="84" fill="none" stroke="#cdb77a" strokeWidth="1" />
        <text x="150" y="134" textAnchor="middle" fontFamily="Georgia, serif" fontSize="19" letterSpacing="3" fill="#2d3a5c">
          TAP
        </text>
        <text x="150" y="160" textAnchor="middle" fontFamily="Georgia, serif" fontSize="19" letterSpacing="3" fill="#2d3a5c">
          TO
        </text>
        <text x="150" y="186" textAnchor="middle" fontFamily="Georgia, serif" fontSize="19" letterSpacing="3" fill="#2d3a5c">
          OPEN
        </text>
      </svg>
    ),
    hero: <Garden />,
    divider: (
      <svg width="180" height="22" viewBox="0 0 180 22" aria-hidden="true">
        <g fill="none" stroke="#aebfe0" strokeWidth="1.4">
          <path d="M0 11H66M114 11H180" />
        </g>
        <path d="M90 2c-7 6-7 12 0 18 7-6 7-12 0-18z" fill="#cdb77a" />
      </svg>
    ),
  },
};
