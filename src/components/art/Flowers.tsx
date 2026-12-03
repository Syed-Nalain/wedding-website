import { petalPath, starPath } from '@/lib/art';

interface Ring {
  n: number;
  len: number;
  wid: number;
  fill: string;
  rot?: number;
  stroke?: string;
}

function Bloom({ rings, center, className }: { rings: Ring[]; center: React.ReactNode; className?: string }) {
  return (
    <svg className={className} viewBox="-60 -60 120 120" aria-hidden="true">
      {rings.map((ring, ri) => {
        const d = petalPath(ring.len, ring.wid);
        return (
          <g key={ri}>
            {Array.from({ length: ring.n }, (_, i) => (
              <path
                key={i}
                d={d}
                fill={ring.fill}
                stroke={ring.stroke ?? 'rgba(0,0,0,.18)'}
                strokeWidth=".6"
                transform={`rotate(${(360 / ring.n) * i + (ring.rot ?? 0)})`}
              />
            ))}
          </g>
        );
      })}
      {center}
    </svg>
  );
}

export function Marigold({ className }: { className?: string }) {
  return (
    <Bloom
      className={className}
      rings={[
        { n: 20, len: 54, wid: 9, fill: '#d97a14' },
        { n: 16, len: 46, wid: 10, fill: '#e8951f', rot: 9 },
        { n: 13, len: 37, wid: 10, fill: '#f2ae38', rot: 0 },
        { n: 10, len: 27, wid: 9, fill: '#f7c75e', rot: 14 },
        { n: 7, len: 17, wid: 7, fill: '#c25f10', rot: 5 },
      ]}
      center={<circle r="4.5" fill="#6d3208" />}
    />
  );
}

export function RoseBloom({ className }: { className?: string }) {
  return (
    <Bloom
      className={className}
      rings={[
        { n: 8, len: 54, wid: 21, fill: '#7a1c33' },
        { n: 7, len: 46, wid: 20, fill: '#97294a', rot: 20 },
        { n: 6, len: 37, wid: 18, fill: '#b53b5a', rot: 8 },
        { n: 5, len: 27, wid: 15, fill: '#cd5c78', rot: 30 },
        { n: 4, len: 16, wid: 11, fill: '#e58ea1', rot: 12 },
      ]}
      center={<path d={starPath(0, 0, 7, 3.2, 6)} fill="#f2d28a" />}
    />
  );
}

export function Lotus({ className }: { className?: string }) {
  return (
    <Bloom
      className={className}
      rings={[
        { n: 8, len: 54, wid: 14, fill: '#f6efd9', stroke: '#c19a45' },
        { n: 8, len: 44, wid: 13, fill: '#fbf6e8', stroke: '#c19a45', rot: 22.5 },
        { n: 8, len: 32, wid: 11, fill: '#ecdcaa', stroke: '#c19a45', rot: 0 },
        { n: 8, len: 20, wid: 8, fill: '#d9bd78', stroke: '#a77f2e', rot: 22.5 },
      ]}
      center={<path d={starPath(0, 0, 8, 3.6, 8)} fill="#8a6a26" />}
    />
  );
}
