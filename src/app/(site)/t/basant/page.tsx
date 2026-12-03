import type { Metadata } from 'next';
import { Baloo_2, Nunito, Pacifico } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/basant';
import './theme.css';

const display = Baloo_2({ subsets: ['latin'], weight: ['500', '700'], variable: '--tf-d', display: 'swap' });
const names = Pacifico({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
