import type { Metadata } from 'next';
import { Abril_Fatface, Alfa_Slab_One, Oswald } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/lollywood';
import './theme.css';

const display = Alfa_Slab_One({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Abril_Fatface({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Oswald({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
