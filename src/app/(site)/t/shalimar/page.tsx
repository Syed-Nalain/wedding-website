import type { Metadata } from 'next';
import { Great_Vibes, Marcellus, Mulish } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/shalimar';
import './theme.css';

const display = Marcellus({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Mulish({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
