import { ARCH, archOffset, archPath, starPath } from '@/lib/art';

const ARCH_D = archPath(ARCH);

/** Warm light behind the shutters. */
export function Glow() {
  return (
    <svg className="ent-glow" viewBox="0 0 400 620" aria-hidden="true" preserveAspectRatio="none">
      <path d={ARCH_D} fill="url(#glow-warm)" />
      <g className="glow-star">
        <path d={starPath(200, 360, 150, 74, 16)} fill="none" stroke="#fff2c4" strokeOpacity=".5" strokeWidth="1.4" />
        <path d={starPath(200, 360, 96, 48, 16)} fill="none" stroke="#fff2c4" strokeOpacity=".4" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** One half of the lattice shutters. The left and right halves share one drawing and a different viewBox. */
export function Shutter({ side }: { side: 'l' | 'r' }) {
  const vb = side === 'l' ? '0 0 200 620' : '200 0 200 620';
  return (
    <svg className={`shutter shutter-${side}`} viewBox={vb} aria-hidden="true" preserveAspectRatio="none">
      <g clipPath="url(#arch-clip)">
        <rect x="0" y="0" width="400" height="620" fill="url(#jaali-dark)" />
        <rect x="0" y="0" width="400" height="620" fill="url(#shutter-shade-l)" />
        {/* centre seam */}
        <rect x="197.5" y="0" width="5" height="620" fill="#c9a14a" />
        <rect x="199.4" y="0" width="1.2" height="620" fill="#7e5c1e" />
      </g>
    </svg>
  );
}

/** Stone wall around the window with gold rims. The window opening is a real hole in it. */
export function Wall() {
  const hole = ARCH_D;
  return (
    <svg className="ent-wall" viewBox="-440 -300 1280 1220" aria-hidden="true">
      <defs>
        <radialGradient id="wall-fade-grad" gradientUnits="userSpaceOnUse" cx="200" cy="310" r="640">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="wall-fade" maskUnits="userSpaceOnUse" x="-440" y="-300" width="1280" height="1220">
          <rect x="-440" y="-300" width="1280" height="1220" fill="url(#wall-fade-grad)" />
        </mask>
        <mask id="wall-hole" maskUnits="userSpaceOnUse" x="-440" y="-300" width="1280" height="1220">
          <rect x="-440" y="-300" width="1280" height="1220" fill="#fff" />
          <path d={hole} fill="#000" />
        </mask>
      </defs>
      <g mask="url(#wall-hole)">
        {/* Fades to nothing at the svg edges so it blends into the flat colour behind it. */}
        <g mask="url(#wall-fade)">
          <rect x="-440" y="-300" width="1280" height="1220" fill="url(#wall-grad)" />
          <rect x="-440" y="-300" width="1280" height="1220" fill="url(#jaali-faint)" />
        </g>
      </g>
      {/* rims */}
      <path d={archPath(archOffset(8))} fill="none" stroke="#d4b062" strokeWidth="3" />
      <path d={archPath(archOffset(22))} fill="none" stroke="#d4b062" strokeOpacity=".55" strokeWidth="1.2" />
      <path d={archPath(archOffset(42))} fill="none" stroke="#d4b062" strokeOpacity=".28" strokeWidth="1" />
      {/* keystone star above the apex */}
      <path d={starPath(200, -20, 16, 7.5, 8)} fill="#d4b062" />
      <circle cx="200" cy="-20" r="3" fill="#0c2a22" />
      {/* sill */}
      <rect x="-30" y="620" width="460" height="14" fill="#0b211b" />
      <rect x="-30" y="620" width="460" height="2" fill="#d4b062" />
      <rect x="-50" y="634" width="500" height="10" fill="#08170f" />
      <rect x="-50" y="634" width="500" height="1.2" fill="#d4b062" fillOpacity=".5" />
    </svg>
  );
}

/** Brass latch that the guest taps. */
export function LatchArt() {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className="latch-art">
      <circle r="46" fill="#071410" stroke="url(#brass)" strokeWidth="3" />
      <circle r="38" fill="none" stroke="#d4b062" strokeOpacity=".5" strokeWidth="1" />
      <path d={starPath(0, 0, 32, 15, 8)} fill="url(#brass)" />
      <path d={starPath(0, 0, 18, 9, 8, -Math.PI / 8)} fill="#0c2a22" />
      <circle r="5.5" fill="url(#brass)" />
    </svg>
  );
}
