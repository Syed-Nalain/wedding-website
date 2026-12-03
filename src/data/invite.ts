/**
 * All content for one invitation. Everything here is a fictional placeholder.
 * To make a different invitation, copy this file and change the values.
 * Times are ISO strings with the Pakistan offset (+05:00, no daylight saving).
 */

export interface Bi {
  en: string;
  ur: string;
}

export type EventTheme = 'marigold' | 'crimson' | 'emerald';

export interface InviteEvent {
  id: 'mehndi' | 'barat' | 'walima';
  theme: EventTheme;
  name: Bi;
  tagline: Bi;
  start: string;
  end: string;
  venue: { name: Bi; area: Bi; mapQuery: string };
  dress: Bi;
  note?: Bi;
}

export interface InviteData {
  slug: string;
  couple: {
    bride: Bi;
    groom: Bi;
    initials: [string, string];
    hashtag: string;
    city: Bi;
  };
  families: {
    bride: { label: Bi; parents: Bi };
    groom: { label: Bi; parents: Bi };
  };
  verse: { arabic: string; translation: Bi; ref: Bi };
  story: { title: Bi; body: Bi };
  events: InviteEvent[];
  /** Event the countdown runs to, and the date shown in the hero. */
  countdownEventId: InviteEvent['id'];
  heroEventId: InviteEvent['id'];
  rsvp: { whatsapp: string; deadline: string };
  /** Optional path to a real music file in /public. If empty, soft generated music plays. */
  music: { src?: string };
}

export const invite: InviteData = {
  slug: 'maryam-hassan',
  couple: {
    bride: { en: 'Maryam', ur: 'مریم' },
    groom: { en: 'Hassan', ur: 'حسن' },
    initials: ['M', 'H'],
    hashtag: '#MaryamWedsHassan',
    city: { en: 'Lahore, Pakistan', ur: 'لاہور، پاکستان' },
  },
  families: {
    bride: {
      label: { en: 'Daughter of', ur: 'دخترِ' },
      parents: { en: 'Mr. & Mrs. Tariq Mahmood', ur: 'جناب و بیگم طارق محمود' },
    },
    groom: {
      label: { en: 'Son of', ur: 'فرزندِ' },
      parents: { en: 'Mr. & Mrs. Imran Siddiqui', ur: 'جناب و بیگم عمران صدیقی' },
    },
  },
  verse: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation: {
      en: 'And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them, and He placed between you affection and mercy.',
      ur: 'اور اس کی نشانیوں میں سے ہے کہ اس نے تمہارے لیے تم ہی میں سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت رکھ دی۔',
    },
    ref: { en: 'Surah Ar-Rum · 30:21', ur: 'سورۃ الروم · 30:21' },
  },
  story: {
    title: { en: 'How it began', ur: 'یہ کہانی کیسے شروع ہوئی' },
    body: {
      en: 'We met over a shared love of old Urdu poetry and a very late cup of chai. Four years, two families and countless conversations later, we are beginning our forever, and we would be honoured to have you beside us.',
      ur: 'ہماری ملاقات اردو شاعری کے شوق اور رات گئے کی ایک پیالی چائے پر ہوئی۔ چار سال، دو خاندانوں اور بے شمار باتوں کے بعد ہم اپنے نئے سفر کا آغاز کر رہے ہیں، اور آپ کی موجودگی ہمارے لیے باعثِ عزت ہوگی۔',
    },
  },
  events: [
    {
      id: 'mehndi',
      theme: 'marigold',
      name: { en: 'Mehndi', ur: 'مہندی' },
      tagline: {
        en: 'An evening of henna, dholki and marigolds',
        ur: 'مہندی، ڈھولکی اور گیندے کے پھولوں کی ایک شام',
      },
      start: '2027-02-18T19:30:00+05:00',
      end: '2027-02-18T23:30:00+05:00',
      venue: {
        name: { en: 'Gul-e-Rana Farmhouse', ur: 'گلِ رعنا فارم ہاؤس' },
        area: { en: 'Bedian Road, Lahore', ur: 'بیدیاں روڈ، لاہور' },
        mapQuery: 'Bedian Road, Lahore',
      },
      dress: { en: 'Yellow, green or bright eastern wear', ur: 'پیلا، سبز یا شوخ مشرقی لباس' },
      note: { en: 'Dholki begins at 9 PM.', ur: 'ڈھولکی رات 9 بجے شروع ہوگی۔' },
    },
    {
      id: 'barat',
      theme: 'crimson',
      name: { en: 'Barat & Nikah', ur: 'بارات و نکاح' },
      tagline: {
        en: 'The baraat arrives, the nikah is read, the families unite',
        ur: 'بارات کی آمد، نکاح اور دو خاندانوں کا ملاپ',
      },
      start: '2027-02-20T18:30:00+05:00',
      end: '2027-02-20T22:30:00+05:00',
      venue: {
        name: { en: 'Noor Mahal Banquet', ur: 'نور محل بینکوئٹ' },
        area: { en: 'Gulberg III, Lahore', ur: 'گلبرگ تھری، لاہور' },
        mapQuery: 'Gulberg III, Lahore',
      },
      dress: { en: 'Formal eastern, jewel tones', ur: 'رسمی مشرقی لباس، گہرے رنگ' },
      note: { en: 'The baraat arrives at 7 PM.', ur: 'بارات شام 7 بجے پہنچے گی۔' },
    },
    {
      id: 'walima',
      theme: 'emerald',
      name: { en: 'Walima', ur: 'ولیمہ' },
      tagline: {
        en: 'A dinner of gratitude, duas and family',
        ur: 'شکرگزاری، دعاؤں اور خاندان کے ساتھ ایک عشائیہ',
      },
      start: '2027-02-21T19:30:00+05:00',
      end: '2027-02-21T23:00:00+05:00',
      venue: {
        name: { en: 'The Pearl Lawn', ur: 'دی پرل لان' },
        area: { en: 'DHA Phase 5, Lahore', ur: 'ڈی ایچ اے فیز 5، لاہور' },
        mapQuery: 'DHA Phase 5, Lahore',
      },
      dress: { en: 'Pastels, ivory and soft gold', ur: 'ہلکے رنگ، آئیوری اور سنہری' },
    },
  ],
  countdownEventId: 'mehndi',
  heroEventId: 'barat',
  rsvp: { whatsapp: '920000000000', deadline: '2027-02-05T23:59:00+05:00' },
  music: {},
};

export function getEvent(data: InviteData, id: InviteEvent['id']): InviteEvent {
  const ev = data.events.find((e) => e.id === id);
  if (!ev) throw new Error(`Unknown event: ${id}`);
  return ev;
}
