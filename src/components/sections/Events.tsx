import type { InviteData, InviteEvent } from '@/data/invite';
import { dateParts, mapsUrl, timeLabel } from '@/lib/format';
import { Bi } from '../Bi';
import { CalendarButtons } from '../CalendarButtons';
import { Lotus, Marigold, RoseBloom } from '../art/Flowers';
import { Divider, Icon } from '../art/Marks';

const FLOWER = { marigold: Marigold, crimson: RoseBloom, emerald: Lotus } as const;
const DAY = { en: ['First day', 'Second day', 'Third day'], ur: ['پہلا دن', 'دوسرا دن', 'تیسرا دن'] };

function EventCard({ ev, index, data }: { ev: InviteEvent; index: number; data: InviteData }) {
  const Flower = FLOWER[ev.theme];
  const en = dateParts(ev.start, 'en');
  const ur = dateParts(ev.start, 'ur');
  const { bride, groom } = data.couple;
  const coupleLabel = {
    en: `${bride.en} & ${groom.en}`,
    ur: `${bride.ur} اور ${groom.ur}`,
  };

  return (
    <article className={`ev ev--${ev.theme}`} style={{ ['--i' as string]: index }} id={ev.id}>
      <div className="ev-inner">
        <Flower className="ev-flower" />
        <p className="ev-kicker">
          <Bi en={DAY.en[index] ?? ''} ur={DAY.ur[index] ?? ''} />
        </p>
        <h3 className="ev-name">
          <Bi en={ev.name.en} ur={ev.name.ur} />
        </h3>
        <p className="ev-tag">
          <Bi en={ev.tagline.en} ur={ev.tagline.ur} />
        </p>

        <div className="ev-date">
          <span className="ev-day">{en.day}</span>
          <span className="ev-monthyear">
            <span className="ev-month">
              <Bi en={en.month} ur={ur.month} />
            </span>
            <span className="ev-weekday">
              <Bi en={en.weekday} ur={ur.weekday} />
              {' · '}
              {en.year}
            </span>
          </span>
        </div>

        <ul className="ev-meta">
          <li>
            <Icon name="clock" className="ev-icon" />
            <span>
              <Bi en={`${timeLabel(ev.start, 'en')} onwards`} ur={`${timeLabel(ev.start, 'ur')} سے`} />
            </span>
          </li>
          <li>
            <Icon name="pin" className="ev-icon" />
            <span>
              <b>
                <Bi en={ev.venue.name.en} ur={ev.venue.name.ur} />
              </b>
              <small>
                <Bi en={ev.venue.area.en} ur={ev.venue.area.ur} />
              </small>
            </span>
          </li>
          <li>
            <Icon name="hanger" className="ev-icon" />
            <span>
              <Bi en={ev.dress.en} ur={ev.dress.ur} />
            </span>
          </li>
          {ev.note && (
            <li>
              <Icon name="spark" className="ev-icon" />
              <span>
                <Bi en={ev.note.en} ur={ev.note.ur} />
              </span>
            </li>
          )}
        </ul>

        <div className="ev-actions">
          <a className="btn btn-solid" href={mapsUrl(ev.venue.mapQuery)} target="_blank" rel="noopener noreferrer">
            <Bi en="Open map" ur="نقشہ کھولیں" />
          </a>
          <CalendarButtons event={ev} coupleLabel={coupleLabel} />
        </div>
      </div>
    </article>
  );
}

export function Events({ data }: { data: InviteData }) {
  return (
    <section className="sec sec--paper events" id="celebrations" aria-labelledby="ev-title">
      <span className="edge edge--paper" aria-hidden="true" />
      <div className="wrap">
        <header className="sec-head">
          <p className="eyebrow rv">
            <Bi en="Three days of joy" ur="تین دن کی خوشیاں" />
          </p>
          <h2 id="ev-title" className="h2 rv">
            <Bi en="The Celebrations" ur="تقریبات" />
          </h2>
          <Divider className="divider rv" />
        </header>
        <div className="ev-list">
          {data.events.map((ev, i) => (
            <EventCard key={ev.id} ev={ev} index={i} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
}
