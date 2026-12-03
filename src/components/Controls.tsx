'use client';

import { useEffect, useState } from 'react';

/** Language switch. The active state is pure CSS from <html data-lang>, so it never re-renders. */
export function LangToggle() {
  const [hidden, setHidden] = useState(false);

  // Slide away while reading downward, return when the guest scrolls up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const set = (lang: 'en' | 'ur') => {
    const root = document.documentElement;
    root.dataset.lang = lang;
    root.lang = lang;
    root.dir = lang === 'ur' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('inv_lang', lang);
    } catch {
      /* private mode */
    }
    if ('vibrate' in navigator && navigator.maxTouchPoints > 0) navigator.vibrate?.(8);
  };
  return (
    <div className={hidden ? 'lang-toggle away' : 'lang-toggle'} role="group" aria-label="Language">
      {/* No lang attribute here: the language switch hides every [lang="en"] element in Urdu mode. */}
      <button type="button" className="lt lt-en" onClick={() => set('en')} translate="no">
        EN
      </button>
      <button type="button" className="lt lt-ur" onClick={() => set('ur')} lang="ar">
        اردو
      </button>
    </div>
  );
}

export function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={playing ? 'music on' : 'music'}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Turn music off' : 'Turn music on'}
    >
      <span className="bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
