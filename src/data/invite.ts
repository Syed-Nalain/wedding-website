/**
 * Types for the invitation content. The content itself lives in /data.json at the
 * project root: names, dates, venues, contacts, RSVP number and game questions.
 * Edit that one file and every design updates. Times are ISO strings with the
 * Pakistan offset (+05:00, no daylight saving).
 */
import raw from '../../data.json';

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
  contacts: { name: Bi; role: Bi; phone: string }[];
  games: {
    teams: { bride: Bi; groom: Bi };
    quiz: { q: Bi; options: Bi[]; answer: number }[];
  };
  /** Optional path to a real music file in /public. If empty, soft generated music plays. */
  music: { src?: string };
}

export const invite = raw as unknown as InviteData;

export function getEvent(data: InviteData, id: InviteEvent['id']): InviteEvent {
  const ev = data.events.find((e) => e.id === id);
  if (!ev) throw new Error(`Unknown event: ${id}`);
  return ev;
}
