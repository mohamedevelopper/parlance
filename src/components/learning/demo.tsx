'use client';
// The interactive PARLANCE exercise: look at a scene, use the target verb, answer in a full
// sentence. Answers are checked in the browser by lib/answer-check; nothing is sent anywhere.
import { CheckCircle2, ChevronRight, Info, Lightbulb, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Button, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { demoExercises, sceneLabels } from '@/content/demo';
import type { Dictionary } from '@/dictionaries/types';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { track } from '@/lib/analytics';
import { checkAnswer, type CheckResult } from '@/lib/answer-check';
import { fill } from '@/lib/format';

import { Scene } from './scene';

type Filter = 'all' | 'en' | 'fr';

export function Demo({ t, locale, compact }: { t: Dictionary['learn']['demo']; locale: Locale; compact?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(() => demoExercises.filter((e) => filter === 'all' || e.lang === filter), [filter]);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [hint, setHint] = useState(false);
  const [model, setModel] = useState(false);
  const [done, setDone] = useState(false);
  const { supported, speaking, speak, stop } = useSpeech();

  const ex = list[index];
  const reset = () => {
    setValue('');
    setResult(null);
    setHint(false);
    setModel(false);
  };
  const changeFilter = (f: Filter) => {
    setFilter(f);
    setIndex(0);
    setDone(false);
    reset();
  };
  const next = () => {
    stop();
    if (index + 1 >= list.length) {
      setDone(true);
      track('demo_complete', { set: filter });
      return;
    }
    setIndex(index + 1);
    reset();
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = checkAnswer(value, ex);
    setResult(r);
    if (r.kind === 'correct' || r.kind === 'acceptable') setModel(true);
  };

  const ok = result?.kind === 'correct' || result?.kind === 'acceptable';
  const message = (r: CheckResult) => {
    switch (r.kind) {
      case 'correct':
        return t.feedback.correct;
      case 'acceptable':
        return t.feedback.acceptable;
      case 'missingVerb':
        return fill(t.feedback.missingVerb, { verb: ex.verb });
      case 'wrongForm':
        return t.feedback.wrongForm;
      case 'missingWords':
        return fill(t.feedback.missingWords, { words: r.words.join(', ') });
      case 'tooShort':
        return t.feedback.tooShort;
      case 'empty':
        return t.feedback.empty;
    }
  };

  const filters: { f: Filter; label: string }[] = [
    { f: 'all', label: t.filterAll },
    { f: 'en', label: t.filterEn },
    { f: 'fr', label: t.filterFr },
  ];

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <div role="radiogroup" aria-label={t.filterAll} className="inline-flex rounded-full bg-surface-2 p-1">
          {filters.map(({ f, label }) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={filter === f}
              onClick={() => changeFilter(f)}
              className={cx('rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors', filter === f ? 'bg-surface text-text shadow-sm' : 'text-muted hover:text-text')}>
              {label}
            </button>
          ))}
        </div>
        {!done && <p className="text-sm font-medium text-muted">{fill(t.exercise, { n: index + 1, total: list.length })}</p>}
      </div>

      {done ? (
        <div className="flex flex-col items-center gap-5 px-6 py-16 text-center">
          <CheckCircle2 className="size-14 text-success" aria-hidden />
          <p className="font-display text-2xl font-bold">{t.completed}</p>
          <Button
            onClick={() => {
              setIndex(0);
              setDone(false);
              reset();
            }}>
            <RotateCcw className="size-4" aria-hidden />
            {t.restart}
          </Button>
        </div>
      ) : (
        <div className={cx('grid gap-6 p-5 sm:p-6', !compact && 'lg:grid-cols-[1fr_1.15fr] lg:gap-8')}>
          <div>
            <Scene key={ex.id} scene={ex.scene} label={sceneLabels[ex.scene]?.[locale] ?? ex.scene} />
            <p className="mt-2 text-xs text-muted">{t.illustrationNote}</p>
          </div>

          <div lang={ex.lang} className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted" lang={locale}>
                {t.targetVerb}
              </span>
              <span className="rounded-full bg-primary-soft px-3 py-1 font-display text-sm font-bold text-primary">{ex.verb}</span>
              <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold uppercase text-muted">{ex.lang}</span>
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted" lang={locale}>
              {t.question}
            </p>
            <p className="mt-1 font-display text-2xl font-bold leading-snug sm:text-3xl">{ex.question}</p>

            <form onSubmit={submit} className="mt-5">
              <label htmlFor={`answer-${ex.id}`} className="sr-only" lang={locale}>
                {t.yourAnswer}
              </label>
              <input
                id={`answer-${ex.id}`}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (result) setResult(null);
                }}
                placeholder={t.placeholder}
                autoComplete="off"
                autoCapitalize="sentences"
                spellCheck={false}
                aria-describedby={result ? `feedback-${ex.id}` : undefined}
                className="h-13 w-full rounded-2xl border border-border-strong bg-surface px-4 text-lg text-text outline-none transition-colors placeholder:text-muted focus:border-primary"
              />
              <div className="mt-3 flex flex-wrap gap-2" lang={locale}>
                <Button type="submit">{t.check}</Button>
                <Button type="button" variant="secondary" onClick={() => setHint((h) => !h)} aria-expanded={hint}>
                  <Lightbulb className="size-4" aria-hidden />
                  {hint ? t.hideHint : t.hint}
                </Button>
                {supported && (
                  <Button type="button" variant="secondary" onClick={() => (speaking ? stop() : speak(ex.answers[0], voiceLang(ex.lang)))} aria-pressed={speaking}>
                    <Volume2 className="size-4" aria-hidden />
                    {t.listen}
                  </Button>
                )}
                {!model && (
                  <Button type="button" variant="ghost" onClick={() => setModel(true)}>
                    {t.showModel}
                  </Button>
                )}
              </div>
            </form>

            {hint && <p className="mt-4 rounded-2xl bg-warning-soft px-4 py-3 text-sm2 text-text">{ex.hint}</p>}

            <div aria-live="polite" id={`feedback-${ex.id}`} lang={locale}>
              {result && (
                <div className={cx('mt-4 flex gap-3 rounded-2xl px-4 py-3', ok ? 'bg-success-soft' : 'bg-danger-soft')}>
                  {ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> : <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />}
                  <p className="font-medium text-text">{message(result)}</p>
                </div>
              )}
            </div>

            {model && (
              <div className="mt-4 rounded-2xl border border-border bg-surface-2 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-wider text-muted" lang={locale}>
                  {t.modelAnswer}
                </p>
                <p className="mt-1 text-lg font-semibold">{ex.answers[0]}</p>
              </div>
            )}

            <div className="mt-auto flex justify-end pt-5" lang={locale}>
              <Button type="button" variant={ok || model ? 'primary' : 'secondary'} onClick={next}>
                {t.next}
                <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      )}

      <details className="border-t border-border px-5 py-4 text-sm sm:px-6">
        <summary className="flex cursor-pointer items-center gap-2 font-semibold text-text">
          <Info className="size-4 text-primary" aria-hidden />
          {t.limitsTitle}
        </summary>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{t.limits}</p>
      </details>
    </div>
  );
}
