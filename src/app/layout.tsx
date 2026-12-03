import type { Metadata, Viewport } from 'next';
import { Amiri, Cormorant_Garamond, Jost, Noto_Nastaliq_Urdu, Pinyon_Script } from 'next/font/google';
import { invite } from '@/data/invite';
import './globals.css';
import './entrance.css';
import './hero.css';
import './sections.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--f-display',
  display: 'swap',
});
const script = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--f-script', display: 'swap' });
const sans = Jost({ subsets: ['latin'], variable: '--f-sans', display: 'swap' });
const arabic = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--f-arabic', display: 'swap' });
// Large font. Loaded only when Urdu text is on screen.
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ['arabic'], variable: '--f-urdu', display: 'swap', preload: false });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

const title = `${invite.couple.bride.en} & ${invite.couple.groom.en} · Wedding Invitation`;
const description = `You are warmly invited to the wedding celebrations of ${invite.couple.bride.en} and ${invite.couple.groom.en}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#09150f',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/** Runs before first paint: restores the saved language and marks that JavaScript is on. */
const bootScript = `try{var d=document.documentElement;d.classList.add('js');var l=localStorage.getItem('inv_lang');if(l==='ur'||l==='en'){d.dataset.lang=l;d.lang=l;d.dir=l==='ur'?'rtl':'ltr'}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-lang="en"
      className={`${display.variable} ${script.variable} ${sans.variable} ${arabic.variable} ${nastaliq.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.ent{display:none!important}.hx{opacity:1!important;animation:none!important}.name-wipe{clip-path:none!important}.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
