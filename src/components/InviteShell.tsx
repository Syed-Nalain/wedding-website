'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Bi } from '@/data/invite';
import { AmbientMusic } from '@/lib/music';
import { Entrance } from './Entrance';
import { LangToggle, MusicToggle } from './Controls';
import { Petals } from './Petals';

export interface Guest {
  name: string;
  seats?: number;
}

export const GuestContext = createContext<Guest | null>(null);
export const useGuest = () => useContext(GuestContext);

type Stage = 'intro' | 'revealed' | 'done';

/** Reads ?to=Name&seats=4 from the link. Text is trimmed, stripped of control characters and length-limited. */
function readGuest(): Guest | null {
  const q = new URLSearchParams(window.location.search);
  // eslint-disable-next-line no-control-regex
  const name = (q.get('to') ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 60);
  if (!name) return null;
  const n = parseInt(q.get('seats') ?? '', 10);
  return { name, seats: Number.isFinite(n) && n > 0 ? Math.min(n, 20) : undefined };
}

export function InviteShell({
  bride,
  groom,
  musicSrc,
  children,
}: {
  bride: Bi;
  groom: Bi;
  musicSrc?: string;
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState<Stage>('intro');
  const [guest, setGuest] = useState<Guest | null>(null);
  const [playing, setPlaying] = useState(false);
  const music = useRef<AmbientMusic | null>(null);

  useEffect(() => {
    setGuest(readGuest());
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  // No scrolling behind the entrance.
  useEffect(() => {
    document.documentElement.style.overflow = stage === 'intro' ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [stage]);

  // Fade sections in as they enter the screen.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.rv');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const startMusic = useCallback(() => {
    music.current ??= new AmbientMusic(musicSrc);
    void music.current.start().then(() => setPlaying(music.current?.playing ?? false));
  }, [musicSrc]);

  const toggleMusic = useCallback(() => {
    const m = (music.current ??= new AmbientMusic(musicSrc));
    if (m.playing) {
      m.stop();
      setPlaying(false);
    } else {
      void m.start().then(() => setPlaying(m.playing));
    }
  }, [musicSrc]);

  // Stop sound when the guest leaves the tab.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden && music.current?.playing) {
        music.current.stop();
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, []);

  return (
    <GuestContext.Provider value={guest}>
      <div className="invite" data-stage={stage}>
        {stage !== 'done' && (
          <Entrance
            bride={bride}
            groom={groom}
            guest={guest?.name ?? null}
            onStart={startMusic}
            onReveal={() => setStage('revealed')}
            onDone={() => setStage('done')}
          />
        )}
        <main inert={stage === 'intro'}>{children}</main>
        {stage !== 'intro' && (
          <>
            <LangToggle />
            <MusicToggle playing={playing} onToggle={toggleMusic} />
            <Petals />
          </>
        )}
      </div>
    </GuestContext.Provider>
  );
}
