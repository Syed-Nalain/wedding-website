import { starPath } from '@/lib/art';

/** Line, diamond, star, diamond, line. Uses currentColor. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 28" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M4 14H116M204 14H316" />
        <path d="M122 14l6-6 6 6-6 6zM186 14l6-6 6 6-6 6z" />
        <path d="M0 14h4M316 14h4" strokeLinecap="round" />
      </g>
      <path d={starPath(160, 14, 12, 5.4, 8)} fill="currentColor" />
      <circle cx="160" cy="14" r="2" fill="var(--divider-bg, #f8f0de)" />
    </svg>
  );
}

/** Rotating star medallion with the couple's initials. */
export function Monogram({ initials }: { initials: [string, string] }) {
  return (
    <svg className="monogram" viewBox="-100 -100 200 200" aria-hidden="true">
      <g className="mono-spin">
        <path d={starPath(0, 0, 96, 66, 16)} fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d={starPath(0, 0, 80, 56, 16, -Math.PI / 2 + Math.PI / 16)} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1" />
      </g>
      <circle r="46" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle r="41" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth=".8" />
      <text
        x="-1"
        y="12"
        textAnchor="middle"
        fontSize="36"
        fill="currentColor"
        style={{ fontFamily: 'var(--f-display), serif', fontWeight: 600, letterSpacing: '.02em' }}
      >
        {initials[0]}
        <tspan fontSize="16" dy="-6" dx="3" dominantBaseline="middle">
          &amp;
        </tspan>
        <tspan dy="6" dx="3">
          {initials[1]}
        </tspan>
      </text>
    </svg>
  );
}

type IconName = 'clock' | 'pin' | 'hanger' | 'spark';

const ICONS: Record<IconName, React.ReactNode> = {
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.6-5.5-6.6-11a6.6 6.6 0 0113.2 0C18.6 15.5 12 21 12 21z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  hanger: (
    <>
      <path d="M12 8.2a2.2 2.2 0 10-2.2-2.2" />
      <path d="M12 8.2v2.3L3.6 16a1.2 1.2 0 00.7 2.2h15.4a1.2 1.2 0 00.7-2.2L12 10.5" />
    </>
  ),
  spark: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
