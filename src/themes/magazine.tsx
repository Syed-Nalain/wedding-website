import { Bi } from '@/components/Bi';
import type { ThemeSpec } from '@/engine/types';

function Cover({ big = false }: { big?: boolean }) {
  return (
    <div className={big ? 'mg-cover mg-big' : 'mg-cover'}>
      <p className="mg-issue">
        <Bi en="ISSUE NO. 01 · FEBRUARY 2027 · LAHORE" ur="شمارہ نمبر 01 · فروری 2027 · لاہور" />
      </p>
      <p className="mg-mast">SHAADI</p>
      <p className="mg-mast-ur" lang="ar">
        شادی
      </p>
      <ul className="mg-lines">
        <li>
          <Bi en="The wedding of the year" ur="سال کی سب سے بڑی شادی" />
        </li>
        <li>
          <Bi en="Mehndi · Barat · Walima" ur="مہندی · بارات · ولیمہ" />
        </li>
        <li>
          <Bi en="Plus: the games you must play" ur="اور وہ کھیل جو آپ ضرور کھیلیں" />
        </li>
      </ul>
    </div>
  );
}

export const spec: ThemeSpec = {
  slug: 'magazine',
  group: 'creative',
  name: { en: 'The Shaadi Edit', ur: 'شادی ایڈیشن' },
  blurb: { en: 'A glossy magazine cover. Turn the page to read the issue.', ur: 'چمکدار رسالے کا سرورق۔ ورق پلٹ کر شمارہ پڑھیں۔' },
  swatch: { bg: '#f4f1ea', ink: '#111111', accent: '#e2231a', accent2: '#ff6f91' },
  hero: 'poster',
  events: 'timeline',
  entrance: {
    kind: 'tap',
    skin: 'lift',
    cue: { en: 'Open the issue', ur: 'شمارہ کھولیں' },
    hint: { en: 'Tap to turn the page', ur: 'ورق پلٹنے کے لیے ٹیپ کریں' },
  },
  copy: {
    kicker: { en: 'Cover story', ur: 'سرورق کی کہانی' },
    invite: { en: 'say “I do”. The full story, the dates and the dress code are inside.', ur: 'کا نکاح۔ مکمل کہانی، تاریخیں اور لباس کی ہدایات اندر موجود ہیں۔' },
    scratchTitle: { en: 'Page 3: The Date', ur: 'صفحہ 3: تاریخ' },
    scratchHint: { en: 'Scratch the ink to read the exclusive.', ur: 'خصوصی خبر پڑھنے کے لیے سیاہی کھرچیں۔' },
    gamesTitle: { en: 'The Puzzle Page', ur: 'پہیلی کا صفحہ' },
    gamesLead: { en: 'Pick a side and keep the editors entertained.', ur: 'اپنی طرف چنیں اور مدیروں کو محظوظ رکھیں۔' },
  },
  art: {
    entrance: <Cover big />,
    hero: (
      <div className="mg-side" aria-hidden="true">
        <p className="mg-barcode">▌▌▎▌▎▎▌▌▎▌▌▎</p>
        <p className="mg-vert">SHAADI · FEBRUARY 2027</p>
      </div>
    ),
    divider: <div className="mg-rule" />,
  },
};
