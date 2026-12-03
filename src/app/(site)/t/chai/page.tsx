import type { Metadata } from 'next';
import { Caveat_Brush, Fredoka } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/chai';
import './theme.css';

const display = Caveat_Brush({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Caveat_Brush({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Fredoka({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
