import type { LevelView } from '@/components/marketing/level-explorer';
import type { Locale } from '@/config/locales';
import type { Dictionary } from '@/dictionaries/types';

import { localePath } from './i18n';

export const LEVEL_CODES = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const;
export type LevelCode = (typeof LEVEL_CODES)[number];

/** Coverage in PARLANCE Français. Keep in sync with the app (src/config/products.ts facts). */
export const FRENCH_COVERAGE: Record<LevelCode, 'available' | 'planned' | 'none'> = {
  a1: 'available',
  a2: 'available',
  b1: 'available',
  b2: 'available',
  c1: 'planned',
  c2: 'none',
};

export function levelViews(dict: Dictionary, locale: Locale): LevelView[] {
  return LEVEL_CODES.map((code) => {
    const l = dict.pages.levels.list[code];
    const availability = FRENCH_COVERAGE[code];
    return {
      code: code.toUpperCase(),
      name: l.name,
      summary: l.summary,
      can: l.can,
      availability,
      availabilityLabel: dict.pages.levels.availability[availability],
      href: localePath(locale, `/levels/${code}`),
    };
  });
}
