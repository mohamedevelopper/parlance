// Tense names for the French conjugation explorer, in the three website languages.
// The French names are those of the engine (TENSE_LABEL in lib/french/conjugate).
import type { L10n } from '@/components/learning/tools/types';
import type { Tense } from '@/lib/french/conjugate';

export const TENSE_NAMES: Record<Tense, L10n> = {
  present: { en: 'Present', fr: 'Présent', ar: 'المضارع (présent)' },
  passeCompose: {
    en: 'Compound past (passé composé)',
    fr: 'Passé composé',
    ar: 'الماضي المركّب (passé composé)',
  },
  imparfait: {
    en: 'Imperfect (imparfait)',
    fr: 'Imparfait',
    ar: 'الماضي الناقص (imparfait)',
  },
  plusQueParfait: {
    en: 'Pluperfect (plus-que-parfait)',
    fr: 'Plus-que-parfait',
    ar: 'الماضي الأسبق (plus-que-parfait)',
  },
  futur: {
    en: 'Simple future (futur simple)',
    fr: 'Futur simple',
    ar: 'المستقبل البسيط (futur simple)',
  },
  futurAnterieur: {
    en: 'Future perfect (futur antérieur)',
    fr: 'Futur antérieur',
    ar: 'المستقبل السابق (futur antérieur)',
  },
  conditionnel: {
    en: 'Present conditional',
    fr: 'Conditionnel présent',
    ar: 'الشرطي الحاضر (conditionnel présent)',
  },
  conditionnelPasse: {
    en: 'Past conditional',
    fr: 'Conditionnel passé',
    ar: 'الشرطي الماضي (conditionnel passé)',
  },
  subjonctif: {
    en: 'Present subjunctive',
    fr: 'Subjonctif présent',
    ar: 'صيغة الاحتمال الحاضرة (subjonctif présent)',
  },
  subjonctifPasse: {
    en: 'Past subjunctive',
    fr: 'Subjonctif passé',
    ar: 'صيغة الاحتمال الماضية (subjonctif passé)',
  },
  imperatif: { en: 'Imperative', fr: 'Impératif', ar: 'الأمر (impératif)' },
};

/** Verb shown before the visitor searches. */
export const DEFAULT_VERB = 'parler';
