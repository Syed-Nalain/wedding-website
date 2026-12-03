import type { Metadata } from 'next';
import { Italiana, Jost } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/gulmohar';
import './theme.css';

const display = Italiana({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Italiana({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Jost({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
