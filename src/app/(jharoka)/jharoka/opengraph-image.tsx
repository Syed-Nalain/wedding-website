import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { invite, getEvent } from '@/data/invite';
import { ARCH, archPath, starPath } from '@/lib/art';
import { dateParts } from '@/lib/format';

export const alt = `${invite.couple.bride.en} & ${invite.couple.groom.en} · Wedding Invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Preview card shown when the link is shared on WhatsApp. Built once at deploy time. */
export default async function Image() {
  const font = await readFile(
    path.join(process.cwd(), 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff'),
  );
  const ev = getEvent(invite, invite.heroEventId);
  const d = dateParts(ev.start, 'en');
  const arch = archPath({ ...ARCH, x0: 24, x1: 376, bottom: 640, spring: 340, lobes: 5 });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(ellipse at 50% 30%, #1b5a49 0%, #0c2a22 45%, #07140f 100%)',
          color: '#f6ebc3',
          fontFamily: 'Cormorant',
          position: 'relative',
        }}
      >
        <svg width="420" height="630" viewBox="0 0 400 620" style={{ position: 'absolute', left: 40, top: 40, opacity: 0.9 }}>
          <path d={arch} fill="none" stroke="#d4b062" strokeWidth="3" />
          <path d={starPath(200, 320, 150, 74, 16)} fill="none" stroke="#d4b062" strokeOpacity="0.5" strokeWidth="2" />
        </svg>
        <svg width="420" height="630" viewBox="0 0 400 620" style={{ position: 'absolute', right: 40, top: 40, opacity: 0.9 }}>
          <path d={arch} fill="none" stroke="#d4b062" strokeWidth="3" />
          <path d={starPath(200, 320, 150, 74, 16)} fill="none" stroke="#d4b062" strokeOpacity="0.5" strokeWidth="2" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: 26, letterSpacing: 10, textTransform: 'uppercase', color: '#d4b062', display: 'flex' }}>
            The wedding of
          </div>
          <div style={{ fontSize: 118, lineHeight: 1.05, marginTop: 14, display: 'flex' }}>{invite.couple.bride.en}</div>
          <div style={{ fontSize: 48, color: '#d4b062', display: 'flex' }}>&amp;</div>
          <div style={{ fontSize: 118, lineHeight: 1.05, display: 'flex' }}>{invite.couple.groom.en}</div>
          <div style={{ fontSize: 34, marginTop: 22, letterSpacing: 4, display: 'flex', color: '#f2e2b0' }}>
            {`${d.day} ${d.month} ${d.year}  ·  Lahore`}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Cormorant', data: font, weight: 600, style: 'normal' }] },
  );
}
