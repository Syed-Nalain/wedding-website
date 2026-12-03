'use client';

import type { Bi as BiText, InviteEvent } from '@/data/invite';
import { downloadIcs, googleCalendarUrl } from '@/lib/calendar';
import type { Lang } from '@/lib/format';
import { Bi } from './Bi';

const currentLang = (): Lang => (document.documentElement.dataset.lang === 'ur' ? 'ur' : 'en');

export function CalendarButtons({ event, coupleLabel }: { event: InviteEvent; coupleLabel: BiText }) {
  return (
    <>
      <button
        type="button"
        className="btn btn-solid"
        onClick={() => {
          const lang = currentLang();
          downloadIcs({ event, coupleLabel: coupleLabel[lang], lang });
        }}
      >
        <Bi en="Add to calendar" ur="کیلنڈر میں شامل کریں" />
      </button>
      <button
        type="button"
        className="btn btn-link"
        onClick={() => {
          const lang = currentLang();
          window.open(googleCalendarUrl({ event, coupleLabel: coupleLabel[lang], lang }), '_blank', 'noopener');
        }}
      >
        <Bi en="Google Calendar" ur="گوگل کیلنڈر" />
      </button>
    </>
  );
}
