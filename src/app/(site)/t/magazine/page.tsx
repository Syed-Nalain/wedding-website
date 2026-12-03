import type { Metadata } from 'next';
import { Bodoni_Moda, Inter } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/magazine';
import './theme.css';

const display = Bodoni_Moda({ subsets: ['latin'], weight: ['400', '600', '800'], variable: '--tf-d', display: 'swap' });
const names = Bodoni_Moda({ subsets: ['latin'], weight: ['700', '900'], style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
