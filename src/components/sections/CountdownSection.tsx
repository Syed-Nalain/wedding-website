import { getEvent, type InviteData } from '@/data/invite';
import { Bi } from '../Bi';
import { Countdown } from '../Countdown';
import { Divider } from '../art/Marks';

export function CountdownSection({ data }: { data: InviteData }) {
  const ev = getEvent(data, data.countdownEventId);
  return (
    <section className="sec sec--dark countdown" aria-labelledby="cd-title">
      <span className="edge edge--dark" aria-hidden="true" />
      <div className="wrap narrow">
        <p className="eyebrow rv">
          <Bi en="Counting the days" ur="دن گنے جا رہے ہیں" />
        </p>
        <h2 id="cd-title" className="h2 rv">
          <Bi en={`Until the ${ev.name.en}`} ur={`${ev.name.ur} تک`} as="span" />
        </h2>
        <Divider className="divider rv" />
        <div className="rv">
          <Countdown target={ev.start} />
        </div>
      </div>
    </section>
  );
}
