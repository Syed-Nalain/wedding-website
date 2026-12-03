import type { Metadata } from 'next';
import { Cardo, Forum } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/badshahi';
import './theme.css';

const display = Forum({ subsets: ['latin'], weight: '400', variable: '--tf-d', display: 'swap' });
const names = Forum({ subsets: ['latin'], weight: '400', variable: '--tf-n', display: 'swap' });
const body = Cardo({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
