import type { InviteEvent } from '@/data/invite';
import type { Lang } from './format';

interface CalContext {
  event: InviteEvent;
  coupleLabel: string;
  lang: Lang;
}

const utcStamp = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const escapeIcs = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** RFC 5545 asks for lines of at most 75 octets. Fold on characters, which is safe for our short fields. */
const fold = (line: string) => {
  const chunks: string[] = [];
  let rest = line;
  while (rest.length > 70) {
    chunks.push(rest.slice(0, 70));
    rest = ' ' + rest.slice(70);
  }
  chunks.push(rest);
  return chunks.join('\r\n');
};

function describe({ event, coupleLabel, lang }: CalContext) {
  const venue = `${event.venue.name[lang]}, ${event.venue.area[lang]}`;
  const lines = [`${event.name[lang]} · ${coupleLabel}`, venue, `${event.dress[lang]}`];
  if (event.note) lines.push(event.note[lang]);
  return { title: `${event.name[lang]} · ${coupleLabel}`, venue, details: lines.join('\n') };
}

export function googleCalendarUrl(ctx: CalContext) {
  const { title, venue, details } = describe(ctx);
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${utcStamp(ctx.event.start)}/${utcStamp(ctx.event.end)}`,
    location: venue,
    details,
    ctz: 'Asia/Karachi',
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function buildIcs(ctx: CalContext) {
  const { title, venue, details } = describe(ctx);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ctx.event.id}-${utcStamp(ctx.event.start)}@wedding-invite`,
    `DTSTAMP:${utcStamp(new Date().toISOString())}`,
    `DTSTART:${utcStamp(ctx.event.start)}`,
    `DTEND:${utcStamp(ctx.event.end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `LOCATION:${escapeIcs(venue)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

export function downloadIcs(ctx: CalContext) {
  const blob = new Blob([buildIcs(ctx)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ctx.event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
