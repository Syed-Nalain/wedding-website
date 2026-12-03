import type { ThemeSpec } from '@/engine/types';
import { spec as ajrak } from './ajrak';
import { spec as badshahi } from './badshahi';
import { spec as basant } from './basant';
import { spec as chai } from './chai';
import { spec as farman } from './farman';
import { spec as gulmohar } from './gulmohar';
import { spec as hunza } from './hunza';
import { spec as lollywood } from './lollywood';
import { spec as magazine } from './magazine';
import { spec as muhrdar } from './muhrdar';
import { spec as neon } from './neon';
import { spec as phulkari } from './phulkari';
import { spec as qawwali } from './qawwali';
import { spec as shalimar } from './shalimar';
import { spec as sheesh } from './sheesh';
import { spec as truck } from './truck';
import { spec as wazir } from './wazir';

/** Display order in the gallery: seven royal, five funky, five creative. */
export const themes: ThemeSpec[] = [
  farman, sheesh, wazir, shalimar, badshahi, muhrdar, gulmohar,
  truck, chai, lollywood, neon, basant,
  ajrak, phulkari, hunza, magazine, qawwali,
];

export const groupLabel = {
  royal: { en: 'Royal', ur: 'شاہی' },
  funky: { en: 'Funky', ur: 'شوخ' },
  creative: { en: 'Creative', ur: 'انوکھے' },
} as const;
