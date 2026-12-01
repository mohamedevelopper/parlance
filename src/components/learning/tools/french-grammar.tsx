'use client';
// French grammar exercises: multiple choice by topic, with explanations in the site language.
import { frenchGrammarQuestions, frenchGrammarTopics } from '@/content/resources/french-grammar';

import { GrammarQuiz } from './shared';
import type { ToolProps } from './types';

export default function Tool({ t, locale }: ToolProps) {
  return <GrammarQuiz t={t} locale={locale} lang="fr" tool="french-grammar" topics={frenchGrammarTopics} questions={frenchGrammarQuestions} />;
}
