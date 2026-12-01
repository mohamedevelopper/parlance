'use client';
// Level practice quiz: 16 questions from A1 to B2. The indicative level is the highest level
// where at least two thirds of the questions were answered correctly. Not an official test.
import { Info, RotateCcw } from 'lucide-react';
import { useState } from 'react';

import { Badge, Button, cx } from '@/components/ui/primitives';
import { QUIZ_LEVELS, levelQuiz, type QuizLevel } from '@/content/resources/level-quiz';
import { fill } from '@/lib/format';

import { GapPrompt, LangToggle, NextButton, ToolCard, lbl, useToolUsage, type Lang } from './shared';
import type { ToolProps } from './types';

type Stage = 'intro' | 'quiz' | 'result';

function estimateLevel(
  questions: { level: QuizLevel }[],
  correct: boolean[],
): {
  level: QuizLevel | null;
  byLevel: Record<QuizLevel, { ok: number; total: number }>;
} {
  const byLevel = Object.fromEntries(QUIZ_LEVELS.map((l) => [l, { ok: 0, total: 0 }])) as Record<QuizLevel, { ok: number; total: number }>;
  questions.forEach((q, i) => {
    byLevel[q.level].total++;
    if (correct[i]) byLevel[q.level].ok++;
  });
  let level: QuizLevel | null = null;
  for (const l of QUIZ_LEVELS) {
    const { ok, total } = byLevel[l];
    if (total && ok * 3 >= total * 2) level = l;
  }
  return { level, byLevel };
}

export default function Tool({ t, locale }: ToolProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [stage, setStage] = useState<Stage>('intro');
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const markUsed = useToolUsage('level-quiz');

  const questions = levelQuiz[lang];
  const q = questions[index];

  const start = () => {
    markUsed();
    setIndex(0);
    setChoice(null);
    setAnswers([]);
    setStage('quiz');
  };
  const next = () => {
    if (choice === null) return;
    const updated = [...answers, choice === q.answer];
    setAnswers(updated);
    setChoice(null);
    if (index + 1 >= questions.length) setStage('result');
    else setIndex(index + 1);
  };

  if (stage === 'intro') {
    return (
      <ToolCard>
        <div className="flex flex-col items-start gap-4">
          <p className="font-display text-xl font-bold">{lbl('chooseLanguage', locale)}</p>
          <LangToggle value={lang} onChange={setLang} t={t} label={t.ui.language} />
          <p className="text-muted">{fill(lbl('quizLength', locale), { n: questions.length })}</p>
          <p className="flex gap-2 rounded-2xl bg-surface-2 px-4 py-3 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            {t.ui.estimateNote}
          </p>
          <Button onClick={start}>{t.ui.startQuiz}</Button>
        </div>
      </ToolCard>
    );
  }

  if (stage === 'result') {
    const { level, byLevel } = estimateLevel(questions, answers);
    return (
      <ToolCard>
        <div className="flex flex-col items-center gap-4 py-6 text-center" aria-live="polite">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted">{lang === 'en' ? t.english : t.french}</p>
          <p className="font-display text-3xl font-bold text-primary">{fill(t.ui.estimate, { level: level ?? lbl('belowA1', locale) })}</p>
          <p className="max-w-md text-sm text-muted">{t.ui.estimateNote}</p>
          <div className="w-full max-w-sm">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{lbl('resultsByLevel', locale)}</p>
            <ul className="space-y-2">
              {QUIZ_LEVELS.map((l) => {
                const { ok, total } = byLevel[l];
                return (
                  <li key={l} className="flex items-center gap-3">
                    <Badge tone={ok * 3 >= total * 2 ? 'success' : 'muted'}>{l}</Badge>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                      <span className="block h-full rounded-full bg-primary" style={{ width: `${total ? (ok / total) * 100 : 0}%` }} />
                    </span>
                    <span className="w-12 text-end text-sm font-semibold">
                      {ok} / {total}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="text-sm font-semibold text-muted">
            {fill(t.ui.score, {
              score: answers.filter(Boolean).length,
              total: questions.length,
            })}
          </p>
          <Button variant="secondary" onClick={() => setStage('intro')}>
            <RotateCcw className="size-4" aria-hidden />
            {t.ui.restart}
          </Button>
        </div>
      </ToolCard>
    );
  }

  return (
    <ToolCard
      header={
        <>
          <span className="flex items-center gap-2 text-sm font-semibold">
            {lang === 'en' ? t.english : t.french}
            <Badge tone="primary">{q.level}</Badge>
          </span>
          <p className="text-sm font-medium text-muted">{fill(t.ui.question, { n: index + 1, total: questions.length })}</p>
        </>
      }>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <GapPrompt prompt={q.prompt} lang={lang} fillWith={choice !== null ? q.options[choice] : undefined} />
      <div className="mt-5 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={lbl('chooseAnswer', locale)}>
        {q.options.map((opt, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={choice === i}
            lang={lang}
            onClick={() => setChoice(i)}
            className={cx(
              'min-h-12 rounded-2xl border px-4 py-2.5 text-start text-base font-semibold transition-colors',
              choice === i ? 'border-primary bg-primary-soft text-primary' : 'border-border-strong bg-surface hover:border-primary',
            )}>
            {opt}
          </button>
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <NextButton onClick={next} label={t.ui.next} disabled={choice === null} />
      </div>
    </ToolCard>
  );
}
