import type { Metadata } from 'next';
import { Philosopher, Spectral } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/qawwali';
import './theme.css';

const display = Philosopher({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--tf-d', display: 'swap' });
const names = Philosopher({ subsets: ['latin'], weight: '700', style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Spectral({ subsets: ['latin'], weight: ['300', '400', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
