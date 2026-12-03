import type { InviteData } from '@/data/invite';
import { shortDate } from '@/lib/format';
import { Bi } from '../Bi';
import { Rsvp } from '../Rsvp';
import { Divider } from '../art/Marks';

export function RsvpSection({ data }: { data: InviteData }) {
  return (
    <section className="sec sec--paper rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <span className="edge edge--paper" aria-hidden="true" />
      <div className="wrap narrow">
        <p className="eyebrow rv">
          <Bi en="R.S.V.P." ur="جواب دیجیے" />
        </p>
        <h2 id="rsvp-title" className="h2 rv">
          <Bi en="Will you join us?" ur="کیا آپ تشریف لائیں گے؟" />
        </h2>
        <Divider className="divider rv" />
        <p className="rsvp-by rv">
          <Bi
            en={`Kindly reply by ${shortDate(data.rsvp.deadline, 'en')}`}
            ur={`براہِ کرم ${shortDate(data.rsvp.deadline, 'ur')} تک جواب دیجیے`}
          />
        </p>
        <div className="rsvp-card rv">
          <Rsvp data={data} />
        </div>
      </div>
    </section>
  );
}
