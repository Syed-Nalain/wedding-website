import type { Metadata } from 'next';
import { Fraunces, Karla } from 'next/font/google';
import { ThemePage } from '@/engine/ThemePage';
import { spec } from '@/themes/phulkari';
import './theme.css';

const display = Fraunces({ subsets: ['latin'], weight: ['500', '700'], style: ['normal', 'italic'], variable: '--tf-d', display: 'swap' });
const names = Fraunces({ subsets: ['latin'], weight: ['700', '900'], style: ['normal', 'italic'], variable: '--tf-n', display: 'swap' });
const body = Karla({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--tf-b', display: 'swap' });

export const metadata: Metadata = { title: `${spec.name.en} · Wedding invitation` };

export default function Page() {
  return <ThemePage spec={spec} fontClass={`${display.variable} ${names.variable} ${body.variable}`} />;
}
