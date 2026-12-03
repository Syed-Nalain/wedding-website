import { Bi } from '@/components/Bi';
import { star, tile } from '@/engine/pat';
import type { ThemeSpec } from '@/engine/types';

const grain = tile(
  60,
  60,
  `<g fill="#1b1b1b" fill-opacity=".07"><circle cx="8" cy="12" r="1.2"/><circle cx="40" cy="6" r="1"/><circle cx="26" cy="34" r="1.4"/><circle cx="52" cy="48" r="1.1"/><circle cx="12" cy="52" r="1"/></g>`,
);

const strip = tile(
  36,
  44,
  `<rect width="36" height="44" fill="#1b1b1b"/><rect x="8" y="6" width="20" height="14" rx="2" fill="#fff0c9"/><rect x="8" y="26" width="20" height="14" rx="2" fill="#fff0c9"/>`,
);

export const spec: ThemeSpec = {
  slug: 'lollywood',
  group: 'funky',
  name: { en: 'Lollywood Poster', ur: 'لالی وڈ پوسٹر' },
  blurb: { en: 'A hand-painted film banner. Clap the board and roll.', ur: 'ہاتھ سے بنے فلمی بینر جیسا۔ تختی بجائیں اور فلم چلائیں۔' },
  swatch: { bg: '#d62828', ink: '#1b1b1b', accent: '#fcbf49', accent2: '#003049' },
  hero: 'poster',
  events: 'ticket',
  entrance: {
    kind: 'tap',
    skin: 'zoom',
    cue: { en: 'Action!', ur: 'ایکشن!' },
    hint: { en: 'Tap to clap the board', ur: 'تختی بجانے کے لیے ٹیپ کریں' },
    sound: 'clap',
  },
  copy: {
    kicker: { en: 'A Family Blockbuster', ur: 'ایک خاندانی بلاک بسٹر' },
    invite: { en: 'in the biggest wedding of the year. Coming soon to a lawn near you!', ur: 'سال کی سب سے بڑی شادی۔ جلد آپ کے قریبی لان میں!' },
    scratchTitle: { en: 'Release date', ur: 'ریلیز کی تاریخ' },
    scratchHint: { en: 'Scratch the poster to see the release date.', ur: 'ریلیز کی تاریخ دیکھنے کے لیے پوسٹر کھرچیں۔' },
    gamesTitle: { en: 'Behind the Scenes', ur: 'پردے کے پیچھے' },
    gamesLead: { en: 'Pick your camp and win the box office.', ur: 'اپنا کیمپ چنیں اور باکس آفس جیتیں۔' },
  },
  patterns: { a: grain, b: strip },
  art: {
    entrance: (
      <div className="lw-clap">
        <div className="lw-arm">
          <i /> <i /> <i /> <i /> <i /> <i />
        </div>
        <div className="lw-board">
          <p>
            <b>
              <Bi en="SCENE" ur="منظر" />
            </b>{' '}
            1 &nbsp; <b>
              <Bi en="TAKE" ur="ٹیک" />
            </b>{' '}
            1
          </p>
          <p>
            <b>
              <Bi en="FILM" ur="فلم" />
            </b>{' '}
            <Bi en="SHAADI MUBARAK" ur="شادی مبارک" />
          </p>
          <p>
            <b>
              <Bi en="DIRECTOR" ur="ہدایت کار" />
            </b>{' '}
            <Bi en="THE FAMILIES" ur="دونوں خاندان" />
          </p>
        </div>
      </div>
    ),
    hero: <div className="lw-rays" />,
    divider: (
      <svg width="200" height="26" viewBox="0 0 200 26" aria-hidden="true">
        <g fill="#1b1b1b">
          <polygon points={star(30, 13, 11, 5, 5)} />
          <polygon points={star(100, 13, 11, 5, 5)} fill="#d62828" />
          <polygon points={star(170, 13, 11, 5, 5)} />
        </g>
      </svg>
    ),
  },
};
