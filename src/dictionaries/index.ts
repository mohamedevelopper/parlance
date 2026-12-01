// Loads the dictionary of a locale. Server-side only: dictionaries never reach the client bundle
// except for the strings a client component receives as props.
import 'server-only';

import type { Locale } from '@/config/locales';

import type { Dictionary } from './types';

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./en').then((m) => m.en),
  fr: () => import('./fr').then((m) => m.fr),
  ar: () => import('./ar').then((m) => m.ar),
};

export const getDictionary = (locale: Locale): Promise<Dictionary> => loaders[locale]();

export { fill } from '@/lib/format';
export type { Dictionary };
