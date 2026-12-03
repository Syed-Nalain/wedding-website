'use client';

import { useEffect, useState } from 'react';
import type { InviteData } from '@/data/invite';
import type { Lang } from '@/lib/format';
import { Bi } from './Bi';
import { useGuest } from './InviteShell';

type Answer = 'yes' | 'no' | null;

const lang = (): Lang => (document.documentElement.dataset.lang === 'ur' ? 'ur' : 'en');

export function Rsvp({ data }: { data: InviteData }) {
  const guest = useGuest();
  const [name, setName] = useState('');
  const [answer, setAnswer] = useState<Answer>(null);
  const [seats, setSeats] = useState(1);
  const [fns, setFns] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.events.map((e) => [e.id, true])),
  );
  const [note, setNote] = useState('');
  const [error, setError] = useState<'name' | 'answer' | 'fn' | null>(null);
  const [waUrl, setWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (guest) {
      setName((n) => n || guest.name);
      if (guest.seats) setSeats(guest.seats);
    }
  }, [guest]);

  const maxSeats = guest?.seats ?? 10;

  function buildMessage() {
    const l = lang();
    const couple = `${data.couple.bride[l]} ${l === 'en' ? '&' : 'اور'} ${data.couple.groom[l]}`;
    const chosen = data.events.filter((e) => fns[e.id]).map((e) => e.name[l]);
    const list = chosen.join(l === 'en' ? ', ' : '، ');
    if (l === 'ur') {
      const head = `السلام علیکم! میں ${name.trim()} ہوں۔ ${couple} کے دعوت نامے کا جواب:`;
      const body =
        answer === 'yes'
          ? `ان شاء اللہ ہم ${list} میں شریک ہوں گے۔ مہمانوں کی تعداد: ${seats}۔`
          : 'افسوس، ہم شریک نہیں ہو سکیں گے۔ آپ کے لیے دعائیں۔';
      return [head, body, note.trim() && `پیغام: ${note.trim()}`].filter(Boolean).join('\n');
    }
    const head = `Assalam o Alaikum! This is ${name.trim()}, replying to the invitation for ${couple}.`;
    const body =
      answer === 'yes'
        ? `InshaAllah we will attend: ${list}. Number of guests: ${seats}.`
        : 'Sadly we will not be able to make it. Duas for you both.';
    return [head, body, note.trim() && `Message: ${note.trim()}`].filter(Boolean).join('\n');
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError('name');
    if (!answer) return setError('answer');
    if (answer === 'yes' && !data.events.some((ev) => fns[ev.id])) return setError('fn');
    setError(null);
    const url = `https://wa.me/${data.rsvp.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
    setWaUrl(url);
    window.open(url, '_blank', 'noopener');
  }

  if (waUrl) {
    return (
      <div className="rsvp-done" role="status">
        <p className="rsvp-done-title">
          <Bi en="Shukriya, " ur="شکریہ، " />
          <b>{name.trim()}</b>
        </p>
        <p>
          <Bi
            en="WhatsApp should have opened with your reply. Press send to confirm it."
            ur="آپ کے جواب کے ساتھ واٹس ایپ کھل گیا ہوگا۔ تصدیق کے لیے بھیجیں دبائیں۔"
          />
        </p>
        <a className="btn btn-solid" href={waUrl} target="_blank" rel="noopener noreferrer">
          <Bi en="Open WhatsApp again" ur="واٹس ایپ دوبارہ کھولیں" />
        </a>
        <button type="button" className="btn btn-link" onClick={() => setWaUrl(null)}>
          <Bi en="Change my reply" ur="جواب تبدیل کریں" />
        </button>
      </div>
    );
  }

  return (
    <form className="rsvp-form" onSubmit={submit} noValidate>
      <label className="field">
        <span className="field-label">
          <Bi en="Your name" ur="آپ کا نام" />
        </span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          autoComplete="name"
          aria-invalid={error === 'name'}
        />
      </label>

      <fieldset className="field">
        <legend className="field-label">
          <Bi en="Will you join us?" ur="کیا آپ تشریف لائیں گے؟" />
        </legend>
        <div className="choice-row">
          <label className={answer === 'yes' ? 'choice on' : 'choice'}>
            <input type="radio" name="answer" checked={answer === 'yes'} onChange={() => setAnswer('yes')} />
            <Bi en="Yes, InshaAllah" ur="جی، ان شاء اللہ" />
          </label>
          <label className={answer === 'no' ? 'choice on' : 'choice'}>
            <input type="radio" name="answer" checked={answer === 'no'} onChange={() => setAnswer('no')} />
            <Bi en="With regret, no" ur="معذرت" />
          </label>
        </div>
      </fieldset>

      {answer === 'yes' && (
        <>
          <fieldset className="field">
            <legend className="field-label">
              <Bi en="Which celebrations?" ur="کن تقریبات میں؟" />
            </legend>
            <div className="choice-row">
              {data.events.map((ev) => (
                <label key={ev.id} className={fns[ev.id] ? 'choice on' : 'choice'}>
                  <input
                    type="checkbox"
                    checked={!!fns[ev.id]}
                    onChange={(e) => setFns((f) => ({ ...f, [ev.id]: e.target.checked }))}
                  />
                  <Bi en={ev.name.en} ur={ev.name.ur} />
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span className="field-label">
              <Bi en="Number of guests" ur="مہمانوں کی تعداد" />
              {guest?.seats ? (
                <em>
                  {' '}
                  <Bi en={`(${guest.seats} reserved)`} ur={`(${guest.seats} مخصوص)`} />
                </em>
              ) : null}
            </span>
            <select value={seats} onChange={(e) => setSeats(Number(e.target.value))}>
              {Array.from({ length: maxSeats }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </>
      )}

      <label className="field">
        <span className="field-label">
          <Bi en="A message or dua (optional)" ur="پیغام یا دعا (اختیاری)" />
        </span>
        <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} />
      </label>

      <p className="form-error" role="alert" aria-live="assertive">
        {error === 'name' && <Bi en="Please add your name." ur="براہِ کرم اپنا نام لکھیں۔" />}
        {error === 'answer' && <Bi en="Please tell us if you can come." ur="براہِ کرم بتائیں کہ آپ آ سکیں گے یا نہیں۔" />}
        {error === 'fn' && <Bi en="Please choose at least one celebration." ur="براہِ کرم کم از کم ایک تقریب منتخب کریں۔" />}
      </p>

      <button type="submit" className="btn btn-gold">
        <Bi en="Send reply on WhatsApp" ur="واٹس ایپ پر جواب بھیجیں" />
      </button>
    </form>
  );
}
