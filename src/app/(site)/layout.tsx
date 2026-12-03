import type { Metadata, Viewport } from 'next';
import { Amiri, Noto_Nastaliq_Urdu } from 'next/font/google';
import '@/engine/engine.css';
import './gallery.css';

const arabic = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--f-arabic', display: 'swap' });
// Large font. Loaded only when Urdu text is on screen.
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ['arabic'], variable: '--f-urdu', display: 'swap', preload: false });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Shaadi Mubarak · Wedding invitation designs',
  description: 'Sixteen bilingual Pakistani wedding invitation designs with scratch-to-reveal dates and wedding games.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/** Runs before first paint: restores the saved language and marks that JavaScript is on. */
const bootScript = `try{var d=document.documentElement;d.classList.add('js');var l=localStorage.getItem('inv_lang');if(l==='ur'||l==='en'){d.dataset.lang=l;d.lang=l;d.dir=l==='ur'?'rtl':'ltr'}}catch(e){}`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-lang="en" className={`${arabic.variable} ${nastaliq.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.ent{display:none!important}.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
