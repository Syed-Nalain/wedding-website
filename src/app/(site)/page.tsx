import Link from 'next/link';
import { Fraunces } from 'next/font/google';
import { Bi } from '@/components/Bi';
import { LangToggle } from '@/components/Controls';
import { groupLabel, themes } from '@/themes';

const GROUPS = ['royal', 'funky', 'creative'] as const;
const gal = Fraunces({ subsets: ['latin'], weight: ['600', '800'], variable: '--f-gal-d', display: 'swap' });

/** Jharoka is the first design and lives in its own route group, so it is listed here by hand. */
const jharoka = {
  slug: 'jharoka',
  href: '/jharoka',
  group: 'royal' as const,
  name: { en: 'Jharoka', ur: 'جھروکا' },
  blurb: { en: 'The original: a lit lattice window whose shutters you drag open.', ur: 'پہلا ڈیزائن: روشن جالی دار کھڑکی جس کے پٹ آپ کھینچ کر کھولتے ہیں۔' },
  swatch: { bg: '#09150f', ink: '#f8f0de', accent: '#d4b062', accent2: '#14503f' },
};
const entries = [jharoka, ...themes.map((t) => ({ ...t, href: `/t/${t.slug}` }))];

export default function Gallery() {
  return (
    <div className={`tw gal ${gal.variable}`}>
      <LangToggle />
      <header className="gal-head">
        <p className="eyebrow">
          <Bi en="Wedding invitation designs" ur="شادی کے دعوت نامے کے ڈیزائن" />
        </p>
        <h1 className="gal-title">
          <Bi en="Shaadi Mubarak" ur="شادی مبارک" />
        </h1>
        <p className="lead">
          <Bi
            en="Every design is a full invitation with a scratch-to-reveal date, wedding games, a countdown and a WhatsApp RSVP. Open one and tap through."
            ur="ہر ڈیزائن مکمل دعوت نامہ ہے: تاریخ کھرچ کر دیکھیں، شادی کے کھیل، الٹی گنتی اور واٹس ایپ جواب۔ کوئی بھی کھول کر دیکھیں۔"
          />
        </p>
      </header>
      {GROUPS.map((g) => {
        const list = entries.filter((t) => t.group === g);
        if (!list.length) return null;
        return (
          <section className="gal-group" key={g} id={g}>
            <h2 className="gal-h2">
              <Bi en={groupLabel[g].en} ur={groupLabel[g].ur} />
            </h2>
            <ul className="gal-grid">
              {list.map((t) => (
                <li key={t.slug}>
                  <Link href={t.href} className="gal-card" style={{ '--c-bg': t.swatch.bg, '--c-ink': t.swatch.ink, '--c-a': t.swatch.accent, '--c-b': t.swatch.accent2 } as React.CSSProperties}>
                    <span
                      className="gal-shot"
                      style={{ backgroundImage: `url(/previews/${t.slug}.jpg)` }}
                      aria-hidden="true"
                    />
                    <span className="gal-meta">
                      <span className="gal-name">
                        <Bi en={t.name.en} ur={t.name.ur} />
                      </span>
                      <span className="gal-blurb">
                        <Bi en={t.blurb.en} ur={t.blurb.ur} />
                      </span>
                      <span className="gal-dots" aria-hidden="true">
                        <i style={{ background: t.swatch.bg }} />
                        <i style={{ background: t.swatch.accent }} />
                        <i style={{ background: t.swatch.accent2 }} />
                        <i style={{ background: t.swatch.ink }} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <footer className="gal-foot">
        <p>
          <Bi en="Names, dates and contacts for every design come from one file: data.json." ur="ہر ڈیزائن کے نام، تاریخیں اور رابطے ایک ہی فائل data.json سے آتے ہیں۔" />
        </p>
      </footer>
    </div>
  );
}
