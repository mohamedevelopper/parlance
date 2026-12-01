// Contract shared by every free resource tool (one client component per tool).
import type { Locale } from '@/config/locales';
import type { Dictionary } from '@/dictionaries/types';

export const TOOL_KEYS = [
  'english-irregular-verbs',
  'french-conjugation',
  'english-tenses',
  'daily-vocabulary',
  'sentence-builder',
  'listening',
  'pronunciation',
  'english-grammar',
  'french-grammar',
  'level-quiz',
] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];

/** Which language each tool practises (used for badges and filters). */
export const TOOL_LANGUAGE: Record<ToolKey, 'en' | 'fr' | 'both'> = {
  'english-irregular-verbs': 'en',
  'french-conjugation': 'fr',
  'english-tenses': 'en',
  'daily-vocabulary': 'both',
  'sentence-builder': 'both',
  listening: 'both',
  pronunciation: 'both',
  'english-grammar': 'en',
  'french-grammar': 'fr',
  'level-quiz': 'both',
};

export type ToolProps = {
  /** Interface labels: dict.learn.resources (ui, speechUnsupported, recognitionUnsupported, recognitionPrivacy, english, french…). */
  t: Dictionary['learn']['resources'];
  /** Website language, for explanations written in en / fr / ar. */
  locale: Locale;
};

/** A short text available in the three website languages. */
export type L10n = { en: string; fr: string; ar: string };
