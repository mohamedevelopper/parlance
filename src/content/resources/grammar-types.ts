// Shared shape of the grammar and level quiz questions.
import type { L10n } from '@/components/learning/tools/types';

export type GrammarTopic = { key: string; label: L10n };

export type GrammarQuestion = {
  id: string;
  topic: string;
  /** The sentence, with "___" for the gap (or a full prompt when options are whole sentences). */
  prompt: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explain: L10n;
};
