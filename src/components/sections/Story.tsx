import type { InviteData } from '@/data/invite';
import { archPath, ARCH, starPath } from '@/lib/art';
import { Bi } from '../Bi';
import { Divider } from '../art/Marks';

const ARCH_D = archPath(ARCH);

export function Story({ data }: { data: InviteData }) {
  const { story, couple } = data;
  return (
    <section className="sec sec--emerald story" aria-labelledby="story-title">
      <span className="edge edge--emerald" aria-hidden="true" />
      <div className="wrap story-grid">
        <div className="story-art rv" aria-hidden="true">
          <svg viewBox="-6 0 412 640">
            <defs>
              <clipPath id="story-clip">
                <path d={ARCH_D} />
              </clipPath>
              <linearGradient id="story-sky" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#0c2a22" />
                <stop offset=".6" stopColor="#1a5b49" />
                <stop offset="1" stopColor="#e9a23f" />
              </linearGradient>
            </defs>
            <g clipPath="url(#story-clip)">
              <rect width="400" height="620" fill="url(#story-sky)" />
              <rect width="400" height="620" fill="url(#jaali-faint)" />
              <path d={starPath(200, 330, 170, 84, 16)} fill="none" stroke="#f2e2b0" strokeOpacity=".4" strokeWidth="1.2" />
              <path d={starPath(200, 330, 120, 60, 16, -Math.PI / 2 + Math.PI / 16)} fill="none" stroke="#f2e2b0" strokeOpacity=".3" strokeWidth="1" />
              <text x="200" y="352" textAnchor="middle" fontSize="120" fill="#f6ebc3" style={{ fontFamily: 'var(--f-script), cursive' }}>
                {couple.initials[0]}
                <tspan fontSize="54" dx="8" dy="-34">
                  &amp;
                </tspan>
                <tspan dx="10" dy="34">
                  {couple.initials[1]}
                </tspan>
              </text>
            </g>
            <path d={ARCH_D} fill="none" stroke="#d4b062" strokeWidth="3" />
            <rect x="-6" y="620" width="412" height="14" fill="#0a211b" />
            <rect x="-6" y="620" width="412" height="2.4" fill="#d4b062" />
          </svg>
        </div>
        <div className="story-copy">
          <p className="eyebrow rv">
            <Bi en="Our story" ur="ہماری کہانی" />
          </p>
          <h2 id="story-title" className="h2 rv">
            <Bi en={story.title.en} ur={story.title.ur} />
          </h2>
          <Divider className="divider rv" />
          <p className="story-body rv">
            <Bi en={story.body.en} ur={story.body.ur} />
          </p>
        </div>
      </div>
    </section>
  );
}
