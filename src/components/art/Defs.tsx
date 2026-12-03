import { ARCH, archPath, starPath } from '@/lib/art';

/**
 * Shared SVG definitions, rendered once. Other SVGs refer to them by id.
 * The svg is 0 x 0 (not display:none) because some browsers ignore defs inside hidden svgs.
 */
export function Defs() {
  const T = 56; // tile size of the lattice
  const hole = starPath(28, 28, 22, 10.5, 8);
  const corners = [
    [0, 0],
    [T, 0],
    [0, T],
    [T, T],
  ]
    .map(([x, y]) => `M${x} ${y - 10}L${x + 10} ${y}L${x} ${y + 10}L${x - 10} ${y}Z`)
    .join('');
  const holes = hole + corners;

  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        {/* Lattice with real holes: light behind the shutters shows through the stars. */}
        <pattern id="jaali-dark" width={T} height={T} patternUnits="userSpaceOnUse">
          <path fill="#12483b" fillRule="evenodd" d={`M0 0H${T}V${T}H0Z${holes}`} />
          <path fill="none" stroke="#d4b062" strokeWidth="1" d={holes} />
          <circle cx="28" cy="28" r="26" fill="none" stroke="#d4b062" strokeOpacity=".28" strokeWidth=".6" />
          <circle cx="28" cy="28" r="1.4" fill="#d4b062" fillOpacity=".0" />
        </pattern>

        {/* Faint outline lattice used on the stone wall and on dark sections. */}
        <pattern id="jaali-faint" width={T} height={T} patternUnits="userSpaceOnUse">
          <path fill="none" stroke="#d4b062" strokeOpacity=".09" strokeWidth=".8" d={holes} />
          <circle cx="28" cy="28" r="26" fill="none" stroke="#d4b062" strokeOpacity=".05" strokeWidth=".6" />
        </pattern>

        <clipPath id="arch-clip">
          <path d={archPath(ARCH)} />
        </clipPath>

        <radialGradient id="glow-warm" cx="50%" cy="58%" r="70%">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset=".22" stopColor="#ffd98a" />
          <stop offset=".52" stopColor="#e9a23f" />
          <stop offset=".8" stopColor="#a8541a" />
          <stop offset="1" stopColor="#4a1f0b" />
        </radialGradient>

        <radialGradient id="wall-grad" cx="50%" cy="46%" r="60%">
          <stop offset="0" stopColor="#14503f" />
          <stop offset=".45" stopColor="#0c2a22" />
          <stop offset="1" stopColor="#09150f" />
        </radialGradient>

        <linearGradient id="shutter-shade-l" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".38" />
          <stop offset=".35" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>

        <linearGradient id="brass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f6e4a8" />
          <stop offset=".45" stopColor="#c9a14a" />
          <stop offset="1" stopColor="#7e5c1e" />
        </linearGradient>
      </defs>
    </svg>
  );
}
