export type Lang = 'en' | 'ur';

/** Pakistan has no daylight saving, so a fixed zone keeps the server and every guest's phone in agreement. */
export const TZ = 'Asia/Karachi';

const LOCALE: Record<Lang, string> = { en: 'en-GB', ur: 'ur-PK' };

function parts(iso: string, locale: string, opts: Intl.DateTimeFormatOptions) {
  const out: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).formatToParts(new Date(iso))) {
    out[p.type] = p.value;
  }
  return out;
}

export function dateParts(iso: string, lang: Lang) {
  const p = parts(iso, LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return { weekday: p.weekday, day: p.day, month: p.month, year: p.year };
}

export function longDate(iso: string, lang: Lang) {
  const d = dateParts(iso, lang);
  return lang === 'en'
    ? `${d.weekday}, ${d.day} ${d.month} ${d.year}`
    : `${d.weekday}، ${d.day} ${d.month} ${d.year}`;
}

export function shortDate(iso: string, lang: Lang) {
  const d = dateParts(iso, lang);
  return `${d.day} ${d.month} ${d.year}`;
}

export function timeLabel(iso: string, lang: Lang) {
  const p = parts(iso, 'en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const h = Number(p.hour);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (lang === 'en') return `${h12}:${p.minute} ${h < 12 ? 'AM' : 'PM'}`;
  const period = h < 12 ? 'صبح' : h < 16 ? 'دوپہر' : h < 19 ? 'شام' : 'رات';
  return `${period} ${h12}:${p.minute} بجے`;
}

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
