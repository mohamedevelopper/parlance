'use client';
// English irregular verb explorer: search by any form, listen to the three forms, quick quiz.
import { GraduationCap, Search } from 'lucide-react';
import { useId, useMemo, useState } from 'react';

import { Badge, Button, cx } from '@/components/ui/primitives';
import { IRREGULAR_LEVELS, formsOf, irregularVerbs, type IrregularVerb } from '@/content/resources/english-irregular-verbs';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { fill } from '@/lib/format';

import { DoneScreen, Feedback, NextButton, SpeakButton, SpeechNote, ToolCard, inputClass, lbl, pick, useToolUsage } from './shared';
import type { ToolProps } from './types';

const QUIZ_LENGTH = 10;
const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const allForms = (v: IrregularVerb) => [v.base, ...formsOf(v.past), ...formsOf(v.participle)];
const accepts = (expected: string, typed: string) => formsOf(expected).some((f) => clean(f) === clean(typed));

export default function Tool({ t, locale }: ToolProps) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<string>('all');
  const [quiz, setQuiz] = useState<IrregularVerb[] | null>(null);
  const { supported, speak } = useSpeech();
  const markUsed = useToolUsage('english-irregular-verbs');
  const searchId = useId();

  const filtered = useMemo(() => {
    const q = clean(query);
    return irregularVerbs.filter((v) => (level === 'all' || v.level === level) && (!q || allForms(v).some((f) => f.includes(q)) || clean(pick(v.meaning, locale)).includes(q)));
  }, [query, level, locale]);

  const sayForms = (v: IrregularVerb) => {
    markUsed();
    speak([v.base, ...formsOf(v.past), ...formsOf(v.participle)].join(', '), voiceLang('en'), 0.85);
  };

  const startQuiz = () => {
    markUsed();
    const pool = level === 'all' ? irregularVerbs : irregularVerbs.filter((v) => v.level === level);
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuiz(shuffled.slice(0, QUIZ_LENGTH));
  };

  if (quiz) return <Quiz t={t} locale={locale} verbs={quiz} onExit={() => setQuiz(null)} onRestart={startQuiz} speak={supported ? sayForms : undefined} />;

  return (
    <ToolCard
      header={
        <>
          <div className="relative min-w-0 flex-1">
            <label htmlFor={searchId} className="sr-only">
              {t.ui.search}
            </label>
            <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                markUsed();
              }}
              placeholder={t.ui.searchPlaceholder}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className={cx(inputClass, 'ps-10')}
            />
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <span className="text-muted">{t.ui.level}</span>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="h-10 rounded-full border border-border-strong bg-surface px-3 text-sm text-text outline-none focus:border-primary">
                <option value="all">{t.ui.allLevels}</option>
                {IRREGULAR_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <Button type="button" size="sm" onClick={startQuiz} className="ms-auto">
              <GraduationCap className="size-4" aria-hidden />
              {t.ui.quizMe}
            </Button>
          </div>
        </>
      }>
      {!supported && (
        <div className="mb-4">
          <SpeechNote text={t.speechUnsupported} />
        </div>
      )}
      <p className="mb-3 text-sm font-medium text-muted" aria-live="polite">
        {filtered.length ? fill(t.ui.results, { n: filtered.length }) : t.ui.noResults}
      </p>
      {filtered.length > 0 && (
        <div>
          <div className="hidden grid-cols-[1fr_1fr_1fr_1.6fr_2.5rem] gap-3 border-b border-border px-3 pb-2 text-xs font-bold uppercase tracking-wider text-muted sm:grid" aria-hidden>
            <span>{t.ui.base}</span>
            <span>{t.ui.pastSimple}</span>
            <span>{t.ui.pastParticiple}</span>
            <span>{t.ui.meaning}</span>
            <span />
          </div>
          <ul className="divide-y divide-border">
            {filtered.map((v) => (
              <li key={v.base} className="grid grid-cols-3 items-start gap-x-3 gap-y-1 px-3 py-3 sm:grid-cols-[1fr_1fr_1fr_1.6fr_2.5rem] sm:items-center">
                <Form label={t.ui.base} value={v.base} strong />
                <Form label={t.ui.pastSimple} value={v.past} />
                <Form label={t.ui.pastParticiple} value={v.participle} />
                <div className="col-span-2 flex items-center gap-2 text-sm text-muted sm:col-span-1">
                  <span className="sr-only">{t.ui.meaning}: </span>
                  <span lang={locale}>{pick(v.meaning, locale)}</span>
                  <Badge>{v.level}</Badge>
                </div>
                <div className="flex justify-end">{supported && <SpeakButton onClick={() => sayForms(v)} label={`${lbl('listenForms', locale)}: ${v.base}`} />}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ToolCard>
  );
}

function Form({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="min-w-0">
      <span className="block text-xs font-bold uppercase tracking-wider text-muted sm:sr-only">{label}</span>
      <span lang="en" className={cx('break-words', strong ? 'font-display text-lg font-bold text-text' : 'font-semibold text-text')}>
        {value}
      </span>
    </div>
  );
}

function Quiz({
  t,
  locale,
  verbs,
  onExit,
  onRestart,
  speak,
}: Pick<ToolProps, 't' | 'locale'> & {
  verbs: IrregularVerb[];
  onExit: () => void;
  onRestart: () => void;
  speak?: (v: IrregularVerb) => void;
}) {
  const [index, setIndex] = useState(0);
  const [past, setPast] = useState('');
  const [participle, setParticiple] = useState('');
  const [result, setResult] = useState<{
    past: boolean;
    participle: boolean;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const pastId = useId();
  const ppId = useId();
  const v = verbs[index];

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (result) return;
    const r = {
      past: accepts(v.past, past),
      participle: accepts(v.participle, participle),
    };
    setResult(r);
    if (r.past && r.participle) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 >= verbs.length) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPast('');
    setParticiple('');
    setResult(null);
  };

  const header = (
    <>
      <button type="button" onClick={onExit} className="inline-flex min-h-6 items-center text-sm font-semibold text-primary hover:underline">
        {lbl('backToList', locale)}
      </button>
      {!done && (
        <p className="text-sm font-medium text-muted">
          {fill(lbl('verbOf', locale), { n: index + 1, total: verbs.length })} · {fill(t.ui.score, { score, total: index + (result ? 1 : 0) })}
        </p>
      )}
    </>
  );

  if (done) {
    return (
      <ToolCard header={header}>
        <DoneScreen t={t} locale={locale} score={score} total={verbs.length} onRestart={onRestart} />
      </ToolCard>
    );
  }

  const ok = !!result && result.past && result.participle;
  const fieldClass = (good?: boolean) => cx(inputClass, result && (good ? 'border-success' : 'border-danger'));

  return (
    <ToolCard header={header}>
      <p className="text-sm text-muted">{lbl('quizIntro', locale)}</p>
      <div className="mt-4 flex flex-wrap items-baseline gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-muted">{t.ui.base}</span>
        <span lang="en" className="font-display text-3xl font-bold">
          {v.base}
        </span>
        <span className="text-muted" lang={locale}>
          — {pick(v.meaning, locale)}
        </span>
      </div>
      <form onSubmit={check} className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={pastId} className="mb-1.5 block text-sm font-semibold">
            {t.ui.pastSimple}
          </label>
          <input
            id={pastId}
            lang="en"
            value={past}
            onChange={(e) => setPast(e.target.value)}
            readOnly={!!result}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className={fieldClass(result?.past)}
          />
        </div>
        <div>
          <label htmlFor={ppId} className="mb-1.5 block text-sm font-semibold">
            {t.ui.pastParticiple}
          </label>
          <input
            id={ppId}
            lang="en"
            value={participle}
            onChange={(e) => setParticiple(e.target.value)}
            readOnly={!!result}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className={fieldClass(result?.participle)}
          />
        </div>
        {!result && (
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Button type="submit">{t.ui.check}</Button>
            <Button type="button" variant="ghost" onClick={() => setResult({ past: false, participle: false })}>
              {t.ui.showAnswer}
            </Button>
          </div>
        )}
      </form>
      <div aria-live="polite" className="mt-4">
        {result && (
          <Feedback ok={ok}>
            <p>{ok ? t.ui.correct : t.ui.incorrect}</p>
            <p lang="en" className="mt-1 text-lg font-bold">
              {v.base} – {v.past} – {v.participle}
            </p>
            {v.base !== 'be' && (v.past.includes('/') || v.participle.includes('/')) && <p className="mt-1 text-sm font-normal">{lbl('bothAccepted', locale)}</p>}
          </Feedback>
        )}
      </div>
      {result && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
          {speak && <SpeakButton onClick={() => speak(v)} label={`${lbl('listenForms', locale)}: ${v.base}`} />}
          <NextButton onClick={next} label={t.ui.next} />
        </div>
      )}
    </ToolCard>
  );
}
