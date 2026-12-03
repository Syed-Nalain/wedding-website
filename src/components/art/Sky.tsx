import { useId } from 'react';
import { mulberry32, r2 } from '@/lib/art';

/** Star field made of positioned dots, so shapes stay round at any screen size. */
export function Stars({ count = 80, seed = 11 }: { count?: number; seed?: number }) {
  const rnd = mulberry32(seed);
  const stars = Array.from({ length: count }, () => {
    const size = r2(1 + rnd() * 1.8);
    return {
      x: r2(rnd() * 100),
      y: r2(rnd() * 68),
      size,
      twinkle: rnd() < 0.4,
      delay: r2(rnd() * 6),
      dur: r2(3 + rnd() * 4),
      o: r2(0.35 + rnd() * 0.55),
    };
  });
  return (
    <div className="stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className={s.twinkle ? 'star tw' : 'star'}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.o,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Moon({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#f2e2b0" stopOpacity=".32" />
          <stop offset=".5" stopColor="#f2e2b0" stopOpacity=".09" />
          <stop offset="1" stopColor="#f2e2b0" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-cut`}>
          <rect width="120" height="120" fill="#fff" />
          <circle cx="74" cy="48" r="30" fill="#000" />
        </mask>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${id}-halo)`} />
      <circle cx="56" cy="62" r="34" fill="#f6ebc3" mask={`url(#${id}-cut)`} />
    </svg>
  );
}

/** Hanging lantern (fanoos). */
export function Fanoos({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const id = useId();
  return (
    <svg className={className} style={style} viewBox="0 0 100 240" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-flame`} cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".45" stopColor="#ffd37a" />
          <stop offset="1" stopColor="#d9822a" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="fanoos-halo" cx="50" cy="118" r="62" fill={`url(#${id}-halo)`} />
      <line x1="50" y1="0" x2="50" y2="26" stroke="#d4b062" strokeWidth="1.4" />
      <circle cx="50" cy="28" r="3.2" fill="none" stroke="#d4b062" strokeWidth="1.4" />
      <path d="M36 52Q50 24 64 52Z" fill="#0c2a22" stroke="#d4b062" strokeWidth="1.6" />
      <rect x="34" y="52" width="32" height="5" rx="1.5" fill="#d4b062" />
      <path
        d="M36 57C20 74 14 98 14 120C14 146 26 168 50 182C74 168 86 146 86 120C86 98 80 74 64 57Z"
        fill="#0c2a22"
        stroke="#d4b062"
        strokeWidth="1.8"
      />
      <path
        className="fanoos-flame"
        d="M50 70C70 84 72 108 72 122C72 146 62 160 50 170C38 160 28 146 28 122C28 108 30 84 50 70Z"
        fill={`url(#${id}-flame)`}
      />
      <path d="M50 70C44 100 44 140 50 170M50 70C56 100 56 140 50 170" fill="none" stroke="#0c2a22" strokeWidth="1.6" />
      <path d="M32 96C44 100 56 100 68 96M28 126C42 131 58 131 72 126M32 150C44 155 56 155 68 150" fill="none" stroke="#0c2a22" strokeWidth="1.4" />
      <path d="M44 182h12l-6 10z" fill="#d4b062" />
      <line x1="50" y1="192" x2="50" y2="214" stroke="#d4b062" strokeWidth="1.4" />
      <path d="M50 212l5 8-5 8-5-8z" fill="#d4b062" />
    </svg>
  );
}
