import type { Metadata } from 'next';
import { Amiri, Nunito_Sans } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/wazir';
import './theme.css';

const display = Amiri({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--tf-d', display: 'swap' });
const names = Amiri({ subsets: ['latin'], weight: '700', style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Nunito_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
