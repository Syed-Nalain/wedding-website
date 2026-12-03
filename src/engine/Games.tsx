'use client';

import { useEffect, useState } from 'react';
import { Bi } from '@/components/Bi';
import type { InviteData } from '@/data/invite';
import { BaraatRunner } from './games/BaraatRunner';
import { CoupleQuiz } from './games/CoupleQuiz';
import { DholTaal } from './games/DholTaal';
import { JootaChupai } from './games/JootaChupai';
import { MehndiJodi } from './games/MehndiJodi';
import { sfx } from './sfx';

type Side = 'bride' | 'groom';
type GameId = 'dhol' | 'joota' | 'jodi' | 'runner' | 'quiz';

const LIST: { id: GameId; icon: string; en: string; ur: string; how: { en: string; ur: string } }[] = [
  { id: 'dhol', icon: '🥁', en: 'Dhol Taal', ur: 'ڈھول تال', how: { en: 'Rhythm. Hit the drum on the beat.', ur: 'تال۔ ٹھیک وقت پر ڈھول بجائیں۔' } },
  { id: 'joota', icon: '👞', en: 'Joota Chupai', ur: 'جوتا چھپائی', how: { en: 'Follow the shagun note.', ur: 'شگن کا نوٹ ڈھونڈیں۔' } },
  { id: 'jodi', icon: '🌹', en: 'Mehndi Jodi', ur: 'مہندی جوڑی', how: { en: 'Match the wedding pairs.', ur: 'شادی کے جوڑے ملائیں۔' } },
  { id: 'runner', icon: '🏇', en: 'Baraat Runner', ur: 'بارات رنر', how: { en: 'Jump to reach the hall.', ur: 'چھلانگ لگا کر ہال پہنچیں۔' } },
  { id: 'quiz', icon: '💬', en: 'Know the Couple', ur: 'جوڑے کو جانیں', how: { en: 'A quick quiz about us.', ur: 'ہمارے بارے میں چھوٹا کوئز۔' } },
];

const TEAM_KEY = 'inv_team';
const TALLY_KEY = 'inv_tally';

export function Games({ data }: { data: InviteData }) {
  const [side, setSide] = useState<Side | null>(null);
  const [tally, setTally] = useState({ bride: 0, groom: 0 });
  const [game, setGame] = useState<GameId | null>(null);
  const [lastGain, setLastGain] = useState<number | null>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    try {
      const s = localStorage.getItem(TEAM_KEY);
      if (s === 'bride' || s === 'groom') setSide(s);
      const t = JSON.parse(localStorage.getItem(TALLY_KEY) ?? 'null');
      if (t && typeof t.bride === 'number' && typeof t.groom === 'number') setTally(t);
    } catch {
      /* private mode */
    }
  }, []);

  const choose = (s: Side) => {
    setSide(s);
    sfx.good();
    try {
      localStorage.setItem(TEAM_KEY, s);
    } catch {
      /* ignore */
    }
  };

  const gain = (score: number) => {
    if (!side) return;
    setLastGain(score);
    setTally((t) => {
      const n = { ...t, [side]: t[side] + score };
      try {
        localStorage.setItem(TALLY_KEY, JSON.stringify(n));
      } catch {
        /* ignore */
      }
      return n;
    });
  };

  const names = data.games.teams;
  const total = Math.max(1, tally.bride + tally.groom);
  const lead = tally.bride === tally.groom ? null : tally.bride > tally.groom ? 'bride' : 'groom';

  return (
    <div className="games">
      <div className="teams" role="group" aria-label="Choose your side">
        <p className="teams-q">
          <Bi en="Whose side are you on?" ur="آپ کس طرف سے ہیں؟" />
        </p>
        <div className="teams-row">
          {(['bride', 'groom'] as const).map((s) => (
            <button key={s} type="button" className="team" data-side={s} aria-pressed={side === s} onClick={() => choose(s)}>
              <Bi en={names[s].en} ur={names[s].ur} />
            </button>
          ))}
        </div>
        <div className="tally" aria-live="polite">
          <div className="tally-bar" aria-hidden="true">
            <i data-side="bride" style={{ width: `${(tally.bride / total) * 100}%` }} />
            <i data-side="groom" style={{ width: `${(tally.groom / total) * 100}%` }} />
          </div>
          <p className="tally-txt">
            <Bi en={names.bride.en} ur={names.bride.ur} /> <b>{tally.bride}</b> · <b>{tally.groom}</b> <Bi en={names.groom.en} ur={names.groom.ur} />
          </p>
          <p className="tally-note">
            {lead ? (
              <Bi en={`${names[lead].en} lead on this phone.`} ur={`اس فون پر ${names[lead].ur} آگے ہے۔`} />
            ) : (
              <Bi en="Scores are saved on this phone only." ur="سکور صرف اسی فون پر محفوظ ہوتے ہیں۔" />
            )}
          </p>
        </div>
      </div>

      <div className="game-cards">
        {LIST.map((g) => (
          <button
            key={g.id}
            type="button"
            className="game-card"
            aria-pressed={game === g.id}
            disabled={!side}
            onClick={() => {
              setGame(g.id);
              setLastGain(null);
              setRun((n) => n + 1);
              sfx.tap();
            }}
          >
            <span className="gc-icon" aria-hidden="true">
              {g.icon}
            </span>
            <span className="gc-name">
              <Bi en={g.en} ur={g.ur} />
            </span>
            <span className="gc-how">
              <Bi en={g.how.en} ur={g.how.ur} />
            </span>
          </button>
        ))}
      </div>
      {!side && (
        <p className="games-pick">
          <Bi en="Pick a side above to unlock the games." ur="کھیل کھولنے کے لیے اوپر اپنی طرف چنیں۔" />
        </p>
      )}

      {game && side && (
        <div className="game-stage" key={run}>
          {game === 'dhol' && <DholTaal onEnd={gain} />}
          {game === 'joota' && <JootaChupai onEnd={gain} />}
          {game === 'jodi' && <MehndiJodi onEnd={gain} />}
          {game === 'runner' && <BaraatRunner onEnd={gain} />}
          {game === 'quiz' && <CoupleQuiz data={data} onEnd={gain} />}
          {lastGain !== null && (
            <p className="gain" role="status">
              <Bi en={`+${lastGain} for ${names[side].en}`} ur={`${names[side].ur} کے لیے +${lastGain}`} />
            </p>
          )}
        </div>
      )}
    </div>
  );
}
