import type { Metadata } from 'next';
import { DM_Serif_Display, Work_Sans } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/ajrak';
import './theme.css';

const display = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--tf-d', display: 'swap' });
const names = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Work_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
