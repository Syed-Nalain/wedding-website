import type { Metadata } from 'next';
import { Playfair_Display, Raleway } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/sheesh';
import './theme.css';

const display = Playfair_Display({ subsets: ['latin'], weight: ['500', '700'], style: ['normal', 'italic'], variable: '--tf-d', display: 'swap' });
const names = Playfair_Display({ subsets: ['latin'], weight: ['600', '700'], style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Raleway({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
