import Link from 'next/link';
import { Bi } from '@/components/Bi';
import { CalendarButtons } from '@/components/CalendarButtons';
import { Rsvp } from '@/components/Rsvp';
import { getEvent, type InviteData, type InviteEvent } from '@/data/invite';
import { dateParts, longDate, mapsUrl, timeLabel } from '@/lib/format';
import { Games } from './Games';
import { Scratch } from './Scratch';
import { Tick } from './Tick';
import type { ThemeSpec } from './types';

const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ';

export function Hero({ spec, data }: { spec: ThemeSpec; data: InviteData }) {
  const { couple } = data;
  return (
    <header className="hero" id="top">
      <div className="hero-art" aria-hidden="true">
        {spec.art.hero}
      </div>
      <div className="hero-body">
        <p className="hero-bism" lang="ar">
          {BISMILLAH}
        </p>
        <p className="hero-kicker">
          <Bi en={spec.copy.kicker.en} ur={spec.copy.kicker.ur} />
        </p>
        <h1 className="hero-names">
          <span className="n n1">
            <Bi en={couple.bride.en} ur={couple.bride.ur} />
          </span>
          <span className="amp">
            <Bi en="&" ur="اور" />
          </span>
          <span className="n n2">
            <Bi en={couple.groom.en} ur={couple.groom.ur} />
          </span>
        </h1>
        <p className="hero-invite">
          <Bi en={spec.copy.invite.en} ur={spec.copy.invite.ur} />
        </p>
        <p className="hero-city">
          <Bi en={couple.city.en} ur={couple.city.ur} />
        </p>
        <a className="hero-cue" href="#date">
          <Bi en="Scratch to reveal the date" ur="تاریخ دیکھنے کے لیے کھرچیں" />
          <svg className="cue-arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M7 1v11M2 7l5 5 5-5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  );
}

export function About({ spec, data }: { spec: ThemeSpec; data: InviteData }) {
  const { families, verse, story } = data;
  return (
    <section className="sec about rv" id="about">
      <div className="wrap narrow">
        <div className="divider" aria-hidden="true">
          {spec.art.divider}
        </div>
        <blockquote className="verse">
          <p className="verse-ar" lang="ar">
            {verse.arabic}
          </p>
          <p className="verse-tr">
            <Bi en={verse.translation.en} ur={verse.translation.ur} />
          </p>
          <footer className="verse-ref">
            <Bi en={verse.ref.en} ur={verse.ref.ur} />
          </footer>
        </blockquote>
        <div className="families">
          {([families.bride, families.groom] as const).map((f, i) => (
            <div className="family" key={i}>
              <p className="family-label">
                <Bi en={f.label.en} ur={f.label.ur} />
              </p>
              <p className="family-parents">
                <Bi en={f.parents.en} ur={f.parents.ur} />
              </p>
            </div>
          ))}
        </div>
        <div className="story">
          <h2 className="h2">
            <Bi en={story.title.en} ur={story.title.ur} />
          </h2>
          <p>
            <Bi en={story.body.en} ur={story.body.ur} />
          </p>
        </div>
      </div>
    </section>
  );
}

export function ScratchSection({ spec, data }: { spec: ThemeSpec; data: InviteData }) {
  const ev = getEvent(data, data.heroEventId);
  const en = dateParts(ev.start, 'en');
  const ur = dateParts(ev.start, 'ur');
  return (
    <section className="sec scratch-sec rv" id="date">
      <div className="wrap narrow">
        <h2 className="h2">
          <Bi en={spec.copy.scratchTitle.en} ur={spec.copy.scratchTitle.ur} />
        </h2>
        <Scratch label={{ en: 'Reveal it for me', ur: 'مجھے دکھا دیں' }} hint={spec.copy.scratchHint}>
          <div className="date-card">
            <p className="dc-event">
              <Bi en={ev.name.en} ur={ev.name.ur} />
            </p>
            <p className="dc-week">
              <Bi en={en.weekday ?? ''} ur={ur.weekday ?? ''} />
            </p>
            <p className="dc-day">{en.day}</p>
            <p className="dc-month">
              <Bi en={`${en.month} ${en.year}`} ur={`${ur.month} ${ur.year}`} />
            </p>
            <p className="dc-time">
              <Bi en={timeLabel(ev.start, 'en')} ur={timeLabel(ev.start, 'ur')} />
            </p>
            <p className="dc-venue">
              <Bi en={ev.venue.name.en} ur={ev.venue.name.ur} />
            </p>
          </div>
        </Scratch>
      </div>
    </section>
  );
}

export function CountdownSection({ data }: { data: InviteData }) {
  const ev = getEvent(data, data.countdownEventId);
  return (
    <section className="sec count-sec rv" id="countdown">
      <div className="wrap narrow">
        <p className="eyebrow">
          <Bi en="The countdown" ur="الٹی گنتی" />
        </p>
        <h2 className="h2">
          <Bi en={`Until the ${ev.name.en} begins`} ur={`${ev.name.ur} کے آغاز تک`} />
        </h2>
        <Tick target={ev.start} />
      </div>
    </section>
  );
}

function EventCard({ ev, data, n }: { ev: InviteEvent; data: InviteData; n: number }) {
  const d = dateParts(ev.start, 'en');
  const u = dateParts(ev.start, 'ur');
  return (
    <article className="ev" data-fn={ev.id} style={{ '--n': n } as React.CSSProperties}>
      <div className="ev-date">
        <span className="ev-day">{d.day}</span>
        <span className="ev-mon">
          <Bi en={(d.month ?? '').slice(0, 3)} ur={u.month ?? ''} />
        </span>
      </div>
      <div className="ev-main">
        <h3 className="ev-name">
          <Bi en={ev.name.en} ur={ev.name.ur} />
        </h3>
        <p className="ev-tag">
          <Bi en={ev.tagline.en} ur={ev.tagline.ur} />
        </p>
        <dl className="ev-facts">
          <div>
            <dt>
              <Bi en="When" ur="کب" />
            </dt>
            <dd>
              <Bi en={longDate(ev.start, 'en')} ur={longDate(ev.start, 'ur')} />
              <br />
              <Bi
                en={`${timeLabel(ev.start, 'en')} onwards`}
                ur={`${timeLabel(ev.start, 'ur')} سے`}
              />
            </dd>
          </div>
          <div>
            <dt>
              <Bi en="Where" ur="کہاں" />
            </dt>
            <dd>
              <Bi en={ev.venue.name.en} ur={ev.venue.name.ur} />
              <br />
              <Bi en={ev.venue.area.en} ur={ev.venue.area.ur} />
            </dd>
          </div>
          <div>
            <dt>
              <Bi en="Dress" ur="لباس" />
            </dt>
            <dd>
              <Bi en={ev.dress.en} ur={ev.dress.ur} />
            </dd>
          </div>
        </dl>
        {ev.note && (
          <p className="ev-note">
            <Bi en={ev.note.en} ur={ev.note.ur} />
          </p>
        )}
        <div className="ev-actions">
          <a className="btn btn-solid" href={mapsUrl(ev.venue.mapQuery)} target="_blank" rel="noopener noreferrer">
            <Bi en="Open map" ur="نقشہ کھولیں" />
          </a>
          <CalendarButtons event={ev} coupleLabel={{ en: `${data.couple.bride.en} & ${data.couple.groom.en}`, ur: `${data.couple.bride.ur} اور ${data.couple.groom.ur}` }} />
        </div>
      </div>
    </article>
  );
}

export function EventsSection({ data }: { data: InviteData }) {
  return (
    <section className="sec events-sec" id="events">
      <div className="wrap">
        <p className="eyebrow rv">
          <Bi en="The celebrations" ur="تقریبات" />
        </p>
        <h2 className="h2 rv">
          <Bi en="Join us for" ur="ہمارے ساتھ شریک ہوں" />
        </h2>
        <div className="events-list">
          {data.events.map((ev, i) => (
            <div className="rv" key={ev.id}>
              <EventCard ev={ev} data={data} n={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GamesSection({ spec, data }: { spec: ThemeSpec; data: InviteData }) {
  return (
    <section className="sec games-sec rv" id="games">
      <div className="wrap">
        <p className="eyebrow">
          <Bi en="Play while you wait" ur="انتظار کے دوران کھیلیں" />
        </p>
        <h2 className="h2">
          <Bi en={spec.copy.gamesTitle.en} ur={spec.copy.gamesTitle.ur} />
        </h2>
        <p className="lead">
          <Bi en={spec.copy.gamesLead.en} ur={spec.copy.gamesLead.ur} />
        </p>
        <Games data={data} />
      </div>
    </section>
  );
}

export function RsvpSection({ data }: { data: InviteData }) {
  return (
    <section className="sec rsvp-sec rv" id="rsvp">
      <div className="wrap narrow">
        <p className="eyebrow">
          <Bi en="Kindly reply" ur="جواب عنایت فرمائیں" />
        </p>
        <h2 className="h2">
          <Bi en="Will you be there?" ur="کیا آپ تشریف لائیں گے؟" />
        </h2>
        <p className="lead">
          <Bi
            en={`Please reply by ${longDate(data.rsvp.deadline, 'en')}.`}
            ur={`براہِ کرم ${longDate(data.rsvp.deadline, 'ur')} تک جواب دیں۔`}
          />
        </p>
        <div className="rsvp-box">
          <Rsvp data={data} />
        </div>
      </div>
    </section>
  );
}

export function Footer({ data }: { data: InviteData }) {
  return (
    <footer className="foot">
      <div className="wrap narrow">
        <p className="foot-names">
          <Bi en={`${data.couple.bride.en} & ${data.couple.groom.en}`} ur={`${data.couple.bride.ur} اور ${data.couple.groom.ur}`} />
        </p>
        <p className="foot-tag">{data.couple.hashtag}</p>
        <ul className="contacts">
          {data.contacts.map((c, i) => (
            <li key={i}>
              <span className="contact-role">
                <Bi en={c.role.en} ur={c.role.ur} />
              </span>
              <span className="contact-name">
                <Bi en={c.name.en} ur={c.name.ur} />
              </span>
              <a href={`tel:${c.phone}`} dir="ltr">
                {c.phone}
              </a>
            </li>
          ))}
        </ul>
        <p className="foot-dua">
          <Bi
            en="May Allah bless you both and unite you in goodness."
            ur="اللہ آپ دونوں کو برکت دے اور خیر پر جمع رکھے۔"
          />
        </p>
        <Link className="foot-back" href="/">
          <Bi en="See all designs" ur="تمام ڈیزائن دیکھیں" />
        </Link>
      </div>
    </footer>
  );
}
