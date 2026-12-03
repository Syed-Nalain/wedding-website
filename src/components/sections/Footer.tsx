import type { InviteData } from '@/data/invite';
import { Bi } from '../Bi';
import { Fanoos } from '../art/Sky';
import { Skyline } from '../art/Skyline';

export function Footer({ data }: { data: InviteData }) {
  const { bride, groom, hashtag } = data.couple;
  return (
    <footer className="foot">
      <span className="edge edge--night" aria-hidden="true" />
      <Fanoos className="foot-lantern foot-lantern-l" />
      <Fanoos className="foot-lantern foot-lantern-r" style={{ animationDelay: '-1.4s' }} />
      <div className="wrap narrow foot-copy">
        <p className="foot-dua rv">
          <Bi
            en="May Allah bless you, shower His blessings upon you, and keep you united in goodness."
            ur="اللہ تم دونوں کو برکت دے، تم پر برکت نازل فرمائے اور تم دونوں کو خیر پر جمع رکھے۔"
          />
        </p>
        <p className="foot-names rv">
          <Bi en={`${bride.en} & ${groom.en}`} ur={`${bride.ur} اور ${groom.ur}`} />
        </p>
        <p className="foot-tag rv">{hashtag}</p>
        <p className="foot-wassalam rv">
          <Bi en="Wassalam, with love and duas" ur="والسلام، محبت اور دعاؤں کے ساتھ" />
        </p>
        <a className="foot-top" href="#top">
          <Bi en="Back to the window" ur="واپس کھڑکی پر" />
        </a>
      </div>
      <Skyline className="foot-skyline" />
    </footer>
  );
}
