import type { ThemeSpec } from '@/engine/types';

function Mountains({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="hz-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d9e6" />
          <stop offset="1" stopColor="#eef4f8" />
        </linearGradient>
        <linearGradient id="hz-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9db6cb" />
          <stop offset="1" stopColor="#e3edf4" />
        </linearGradient>
      </defs>
      <path d="M0 220L70 120 110 160 190 60 260 150 320 100 400 170 470 90 540 160 600 130V320H0z" fill="url(#hz-far)" />
      <path d="M190 60l-22 30 16-6 12 12 10-14 14 10zM470 90l-18 24 14-5 10 9 8-12 10 8z" fill="#fff" />
      <path d="M0 260L90 170 150 210 240 130 330 220 420 160 510 230 600 190V320H0z" fill="url(#hz-mid)" />
      <path d="M0 300L100 240 190 280 300 220 400 280 500 240 600 290V320H0z" fill="#7da0bb" fillOpacity=".55" />
    </svg>
  );
}

/** A blossoming apricot branch. */
function Branch({ flip = false }: { flip?: boolean }) {
  const blossoms = [
    [60, 120], [110, 96], [150, 70], [92, 160], [40, 190], [180, 112], [210, 60], [140, 140], [70, 70],
  ];
  return (
    <svg viewBox="0 0 260 240" width="230" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <g fill="none" stroke="#6b4a3a" strokeWidth="3" strokeLinecap="round">
        <path d="M0 230C60 190 80 130 130 100 170 76 200 70 240 30" />
        <path d="M60 180C70 150 60 130 40 120M120 112C130 140 110 160 90 164M170 82C176 60 190 56 206 56" strokeWidth="2" />
      </g>
      {blossoms.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-6" rx="4.6" ry="7" transform={`rotate(${a})`} fill={i % 3 === 0 ? '#fbd5dc' : '#f7b9c5'} stroke="#e58aa0" strokeWidth=".6" />
          ))}
          <circle r="2.2" fill="#f2a65a" />
        </g>
      ))}
    </svg>
  );
}

export const spec: ThemeSpec = {
  slug: 'hunza',
  group: 'creative',
  name: { en: 'Hunza Blossom', ur: 'ہنزہ کے شگوفے' },
  blurb: { en: 'Snow peaks and apricot blossom. Quiet, airy, modern.', ur: 'برفیلی چوٹیاں اور خوبانی کے شگوفے۔ پرسکون اور ہلکا پھلکا۔' },
  swatch: { bg: '#f6fafc', ink: '#2b3b52', accent: '#d9667a', accent2: '#f2a65a' },
  hero: 'stack',
  events: 'cards',
  entrance: {
    kind: 'tap',
    skin: 'lift',
    cue: { en: 'Part the mist', ur: 'دھند ہٹائیں' },
    hint: { en: 'Tap to step into the valley', ur: 'وادی میں قدم رکھنے کے لیے ٹیپ کریں' },
  },
  copy: {
    kicker: { en: 'In the valley of apricot blossom', ur: 'خوبانی کے شگوفوں کی وادی میں' },
    invite: { en: 'invite you to celebrate their wedding', ur: 'آپ کو اپنی شادی کی خوشیوں میں مدعو کرتے ہیں' },
    scratchTitle: { en: 'Clear the frost', ur: 'پالا ہٹائیں' },
    scratchHint: { en: 'Wipe the frost off the window.', ur: 'کھڑکی سے پالا صاف کریں۔' },
    gamesTitle: { en: 'Valley Games', ur: 'وادی کے کھیل' },
    gamesLead: { en: 'A gentle contest between the two families.', ur: 'دونوں خاندانوں کے بیچ ایک ہلکا سا مقابلہ۔' },
  },
  art: {
    entrance: (
      <div className="hz-mist">
        <Mountains className="hz-peaks" />
        <div className="hz-sun" />
        <span className="hz-br hz-br1">
          <Branch />
        </span>
        <span className="hz-br hz-br2">
          <Branch flip />
        </span>
      </div>
    ),
    hero: (
      <div className="hz-hero">
        <span className="hz-br hz-br1">
          <Branch />
        </span>
        <span className="hz-br hz-br2">
          <Branch flip />
        </span>
        <Mountains className="hz-peaks" />
      </div>
    ),
    divider: (
      <svg width="120" height="20" viewBox="0 0 120 20" aria-hidden="true">
        <path d="M0 10H46M74 10H120" stroke="#9db6cb" />
        <g transform="translate(60 10)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4" rx="3.2" ry="5" transform={`rotate(${a})`} fill="#f7b9c5" />
          ))}
          <circle r="1.6" fill="#f2a65a" />
        </g>
      </svg>
    ),
  },
};
