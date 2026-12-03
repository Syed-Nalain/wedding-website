import type { Metadata } from 'next';
import { Bungee, Rubik } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/truck';
import './theme.css';

const display = Bungee({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Bungee({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Rubik({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
