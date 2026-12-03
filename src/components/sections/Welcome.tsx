import type { InviteData } from '@/data/invite';
import { Bi } from '../Bi';
import { Divider, Monogram } from '../art/Marks';

export function Welcome({ data }: { data: InviteData }) {
  const { families, verse, couple } = data;
  return (
    <section className="sec sec--paper welcome" id="invitation">
      <span className="edge edge--paper" aria-hidden="true" />
      <div className="wrap narrow">
        <div className="rv">
          <Monogram initials={couple.initials} />
        </div>

        <p className="eyebrow rv">
          <Bi en="With the blessings of Allah" ur="اللہ کے فضل و کرم سے" />
        </p>

        <div className="families">
          <div className="family rv">
            <p className="family-label">
              <Bi en={families.bride.label.en} ur={families.bride.label.ur} />
            </p>
            <p className="family-name">
              <Bi en={families.bride.parents.en} ur={families.bride.parents.ur} />
            </p>
            <p className="family-person">
              <Bi en={couple.bride.en} ur={couple.bride.ur} />
            </p>
          </div>
          <span className="family-and rv" aria-hidden="true">
            <Bi en="&" ur="اور" />
          </span>
          <div className="family rv">
            <p className="family-label">
              <Bi en={families.groom.label.en} ur={families.groom.label.ur} />
            </p>
            <p className="family-name">
              <Bi en={families.groom.parents.en} ur={families.groom.parents.ur} />
            </p>
            <p className="family-person">
              <Bi en={couple.groom.en} ur={couple.groom.ur} />
            </p>
          </div>
        </div>

        <p className="lede rv">
          <Bi
            en="With joyful hearts, we invite you and your family to celebrate the beginning of our life together, and to bless us with your presence and your duas."
            ur="نہایت مسرت کے ساتھ ہم آپ اور آپ کے اہلِ خانہ کو اپنی نئی زندگی کے آغاز کی خوشیوں میں شریک ہونے کی دعوت دیتے ہیں، اور آپ کی موجودگی اور دعاؤں کے طلبگار ہیں۔"
          />
        </p>

        <Divider className="divider rv" />

        <figure className="verse rv">
          <blockquote>
            <p className="verse-ar" lang="ar" dir="rtl">
              {verse.arabic}
            </p>
            <p className="verse-tr">
              <Bi en={verse.translation.en} ur={verse.translation.ur} />
            </p>
          </blockquote>
          <figcaption>
            <Bi en={verse.ref.en} ur={verse.ref.ur} />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
