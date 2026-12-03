import type { Metadata } from 'next';
import { Outfit, Righteous, Tilt_Neon } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/neon';
import './theme.css';

const display = Righteous({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Tilt_Neon({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Outfit({ subsets: ['latin'], weight: ['300', '400', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
