'use client';
// English grammar exercises: multiple choice by topic, with explanations in the site language.
import { englishGrammarQuestions, englishGrammarTopics } from '@/content/resources/english-grammar';

import { GrammarQuiz } from './shared';
import type { ToolProps } from './types';

export default function Tool({ t, locale }: ToolProps) {
  return <GrammarQuiz t={t} locale={locale} lang="en" tool="english-grammar" topics={englishGrammarTopics} questions={englishGrammarQuestions} />;
}
