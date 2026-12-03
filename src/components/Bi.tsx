import type { ElementType } from 'react';

/**
 * Renders both languages. CSS shows the one matching <html data-lang>.
 * Both stay in the HTML, so switching language needs no JavaScript render.
 */
export function Bi({
  en,
  ur,
  as: Tag = 'span',
  className,
}: {
  en: string;
  ur: string;
  as?: ElementType;
  className?: string;
}) {
  return (
    <>
      <Tag lang="en" className={className}>
        {en}
      </Tag>
      <Tag lang="ur" dir="rtl" className={className}>
        {ur}
      </Tag>
    </>
  );
}
