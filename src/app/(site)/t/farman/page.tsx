import type { Metadata } from 'next';
import { Cinzel, Cinzel_Decorative, EB_Garamond } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/farman';
import './theme.css';

const display = Cinzel({ subsets: ['latin'], weight: ['500', '700'], variable: '--tf-d', display: 'swap' });
const names = Cinzel_Decorative({ subsets: ['latin'], weight: ['700'], variable: '--tf-n', display: 'swap' });
const body = EB_Garamond({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
