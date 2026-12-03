import { getEvent, type InviteData } from '@/data/invite';
import { dateParts } from '@/lib/format';
import { Bi } from '../Bi';
import { Fanoos, Moon, Stars } from '../art/Sky';
import { Skyline } from '../art/Skyline';
import { GuestTag } from '../GuestTag';

export function Hero({ data }: { data: InviteData }) {
  const { bride, groom, city } = data.couple;
  const ev = getEvent(data, data.heroEventId);
  const en = dateParts(ev.start, 'en');
  const ur = dateParts(ev.start, 'ur');
  const d = (n: number) => ({ ['--d' as string]: n }) as React.CSSProperties;

  return (
    <header className="hero" id="top">
      <div className="hero-sky" aria-hidden="true" />
      <Stars />
      <Moon className="hero-moon" />
      <Fanoos className="lantern lantern-l" />
      <Fanoos className="lantern lantern-r" style={{ animationDelay: '-2.2s' }} />
      <Skyline className="hero-skyline" />

      <div className="hero-content">
        <p className="bismillah hx" lang="ar" dir="rtl" style={d(0.1)}>
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        <p className="eyebrow hx" style={d(0.35)}>
          <Bi en="Together with their families" ur="اپنے اہلِ خانہ کے ساتھ" />
        </p>

        <h1 className="names">
          <span className="name-wrap hx" style={d(0.6)}>
            <span className="name name-wipe" lang="en">
              {bride.en}
            </span>
            <span className="name name-wipe" lang="ur" dir="rtl">
              {bride.ur}
            </span>
          </span>
          <span className="amp hx" style={d(1.0)} aria-hidden="true">
            <Bi en="&" ur="اور" />
          </span>
          <span className="name-wrap hx" style={d(1.15)}>
            <span className="name name-wipe" lang="en">
              {groom.en}
            </span>
            <span className="name name-wipe" lang="ur" dir="rtl">
              {groom.ur}
            </span>
          </span>
        </h1>

        <p className="invite-line hx" style={d(1.5)}>
          <Bi en="request the honour of your presence" ur="آپ کی آمد کے منتظر ہیں" />
        </p>

        <div className="hero-date hx" style={d(1.7)}>
          <span className="hd-weekday">
            <Bi en={en.weekday} ur={ur.weekday} />
          </span>
          <span className="hd-main">
            <span className="hd-day">{en.day}</span>
            <span className="hd-month">
              <Bi en={en.month} ur={ur.month} />
              <span className="hd-year">{en.year}</span>
            </span>
          </span>
          <span className="hd-city">
            <Bi en={city.en} ur={city.ur} />
          </span>
        </div>

        <GuestTag />
      </div>

      <a className="scroll-cue hx" href="#invitation" style={d(2.1)} aria-label="Scroll to the invitation">
        <span />
      </a>
    </header>
  );
}
