'use client';
// Small building blocks shared by the free resource tools (not a tool itself).
import { CheckCircle2, ChevronRight, RotateCcw, Trophy, Volume2, XCircle } from 'lucide-react';
import { useCallback, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

import { Button, cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import type { GrammarQuestion, GrammarTopic } from '@/content/resources/grammar-types';
import { labels } from '@/content/resources/labels';
import { track } from '@/lib/analytics';
import { normalize as normalizeAnswer, stripAccents } from '@/lib/answer-check';
import { fill } from '@/lib/format';

import type { L10n, ToolKey, ToolProps } from './types';

export type Lang = 'en' | 'fr';
export type T = ToolProps['t'];

export const pick = (l: L10n, locale: Locale) => l[locale] ?? l.en;
export const colon = (locale: Locale) => (locale === 'fr' ? ' : ' : ': ');
export const lbl = (key: keyof typeof labels, locale: Locale) => pick(labels[key], locale);

const noopSubscribe = () => () => {};
/** False during server rendering and hydration, true afterwards. */
export const useHydrated = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

/** Returns a function that sends `resource_use` once per browser session for this tool. */
export function useToolUsage(tool: ToolKey) {
  const sent = useRef(false);
  return useCallback(() => {
    if (sent.current) return;
    sent.current = true;
    const key = `parlance-tool-${tool}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {}
    track('resource_use', { tool });
  }, [tool]);
}

function hash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic shuffle (same seed, same order). Never returns the input order when avoidable. */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const out = [...items];
  let state = hash(seed) || 1;
  const next = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((v, i) => v === items[i])) out.push(out.shift() as T);
  return out;
}

/** Removes notes in brackets before speaking: "l’addition (f.)" → "l’addition". */
export const speakableText = (s: string) =>
  s
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// ---------------------------------------------------------------------------------------------
// Text comparison (listening, pronunciation)

export type WordMark = { text: string; ok: boolean };
export type Comparison = {
  kind: 'exact' | 'nearly' | 'different';
  words: WordMark[];
  extras: string[];
  pct: number;
};

const words = (s: string) => s.split(' ').filter(Boolean);

/** Longest common subsequence: which indices of a and b are matched. */
function lcs(a: string[], b: string[]): { inA: Set<number>; inB: Set<number> } {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const inA = new Set<number>();
  const inB = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      inA.add(i);
      inB.add(j);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { inA, inB };
}

/**
 * Compares a typed or recognised sentence with the target, ignoring case and punctuation.
 * "nearly" = identical except for accents. Words are marked on the target as written.
 */
export function compareText(target: string, given: string, lang: Lang): Comparison {
  const display = target.split(/\s+/).filter(Boolean);
  const parts: { norm: string; owner: number }[] = [];
  display.forEach((w, i) => words(normalizeAnswer(w, lang)).forEach((norm) => parts.push({ norm, owner: i })));
  const typed = words(normalizeAnswer(given, lang));
  const a = parts.map((p) => p.norm);
  const exact = a.join(' ') === typed.join(' ');
  const looseA = a.map(stripAccents);
  const looseB = typed.map(stripAccents);
  const nearly = !exact && looseA.join(' ') === looseB.join(' ');
  const strict = lcs(a, typed);
  const loose = lcs(looseA, looseB);
  const marks = display.map((text, i) => ({
    text,
    ok: parts.every((p, k) => p.owner !== i || (nearly ? loose.inA.has(k) : strict.inA.has(k))),
  }));
  const extras = typed.filter((_, k) => !strict.inB.has(k) && !loose.inB.has(k));
  const pct = a.length ? Math.round((loose.inA.size / Math.max(a.length, typed.length)) * 100) : 0;
  return {
    kind: exact ? 'exact' : nearly ? 'nearly' : 'different',
    words: marks,
    extras,
    pct: exact ? 100 : pct,
  };
}

/** The target sentence with missed words highlighted. */
export function MarkedSentence({ words: marks, lang }: { words: WordMark[]; lang: Lang }) {
  return (
    <p lang={lang} className="text-lg font-semibold leading-relaxed">
      {marks.map((w, i) => (
        <span key={i}>
          {i > 0 && ' '}
          {w.ok ? w.text : <mark className="rounded bg-warning-soft px-1 text-warning underline decoration-2 underline-offset-4">{w.text}</mark>}
        </span>
      ))}
    </p>
  );
}

// ---------------------------------------------------------------------------------------------
// UI pieces

export function LangToggle({ value, onChange, t, label }: { value: Lang; onChange: (l: Lang) => void; t: T; label: string }) {
  const options: { v: Lang; text: string }[] = [
    { v: 'en', text: t.english },
    { v: 'fr', text: t.french },
  ];
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-surface-2 p-1">
      {options.map(({ v, text }) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={cx('rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors', value === v ? 'bg-surface text-text shadow-sm' : 'text-muted hover:text-text')}>
          {text}
        </button>
      ))}
    </div>
  );
}

export function SpeakButton({ onClick, label, className }: { onClick: () => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cx(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:border-primary hover:bg-primary-soft',
        className,
      )}>
      <Volume2 className="size-4.5" aria-hidden />
    </button>
  );
}

export function SpeechNote({ text }: { text: string }) {
  return <p className="rounded-2xl bg-surface-2 px-4 py-3 text-sm text-muted">{text}</p>;
}

export function Feedback({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className={cx('flex gap-3 rounded-2xl px-4 py-3', ok ? 'bg-success-soft' : 'bg-danger-soft')}>
      {ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> : <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />}
      <div className="min-w-0 font-medium text-text">{children}</div>
    </div>
  );
}

export function ToolCard({ header, children, className }: { header?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx('card overflow-hidden', className)}>
      {header && <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">{header}</div>}
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function DoneScreen({ t, locale, score, total, onRestart, children }: { t: T; locale: Locale; score: number; total: number; onRestart: () => void; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 py-10 text-center" aria-live="polite">
      <Trophy className="size-12 text-primary" aria-hidden />
      <p className="font-display text-2xl font-bold">{lbl('finished', locale)}</p>
      <p className="text-lg font-semibold text-muted">{fill(t.ui.score, { score, total })}</p>
      {children}
      <Button onClick={onRestart}>
        <RotateCcw className="size-4" aria-hidden />
        {t.ui.restart}
      </Button>
    </div>
  );
}

export function NextButton({ onClick, label, primary = true, disabled }: { onClick: () => void; label: string; primary?: boolean; disabled?: boolean }) {
  return (
    <Button type="button" variant={primary ? 'primary' : 'secondary'} onClick={onClick} disabled={disabled}>
      {label}
      <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
    </Button>
  );
}

export const inputClass = 'h-12 w-full rounded-2xl border border-border-strong bg-surface px-4 text-base text-text outline-none transition-colors placeholder:text-muted focus:border-primary';

/** A prompt with "___" shown as a visible gap (filled with the chosen answer once answered). */
export function GapPrompt({ prompt, fillWith, lang, state }: { prompt: string; fillWith?: string; lang: Lang; state?: 'ok' | 'ko' }) {
  const [before, after] = prompt.includes('___') ? prompt.split('___') : [prompt, undefined];
  return (
    <p lang={lang} className="font-display text-xl font-bold leading-snug sm:text-2xl">
      {before}
      {after !== undefined && (
        <>
          <span
            className={cx(
              'mx-0.5 inline-block min-w-16 rounded-lg border-b-2 px-2 text-center',
              state === 'ok' ? 'border-success bg-success-soft text-success' : state === 'ko' ? 'border-danger bg-danger-soft text-danger' : 'border-primary bg-primary-soft text-primary',
            )}>
            {fillWith ?? ' '}
          </span>
          {after}
        </>
      )}
    </p>
  );
}

// ---------------------------------------------------------------------------------------------
// Grammar quiz (english-grammar, french-grammar)

export function GrammarQuiz({
  t,
  locale,
  lang,
  tool,
  topics,
  questions,
}: ToolProps & {
  lang: Lang;
  tool: ToolKey;
  topics: GrammarTopic[];
  questions: GrammarQuestion[];
}) {
  const [topic, setTopic] = useState('all');
  const list = useMemo(() => questions.filter((q) => topic === 'all' || q.topic === topic), [questions, topic]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const markUsed = useToolUsage(tool);

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };
  const changeTopic = (v: string) => {
    setTopic(v);
    restart();
  };
  const q = list[index];
  const choose = (i: number) => {
    if (picked !== null) return;
    markUsed();
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 >= list.length) setDone(true);
    else {
      setIndex(index + 1);
      setPicked(null);
    }
  };
  const topicLabel = (key: string) => {
    const found = topics.find((x) => x.key === key);
    return found ? pick(found.label, locale) : key;
  };
  const answered = picked !== null;
  const ok = picked === q?.answer;

  return (
    <ToolCard
      header={
        <>
          <label className="flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold sm:flex-none">
            <span className="shrink-0 text-muted">{lbl('topic', locale)}</span>
            <select
              value={topic}
              onChange={(e) => changeTopic(e.target.value)}
              className="h-10 min-w-0 flex-1 rounded-full border border-border-strong bg-surface px-3 text-sm text-text outline-none focus:border-primary sm:max-w-xs">
              <option value="all">{lbl('allTopics', locale)}</option>
              {topics.map((tp) => (
                <option key={tp.key} value={tp.key}>
                  {pick(tp.label, locale)}
                </option>
              ))}
            </select>
          </label>
          {!done && (
            <p className="text-sm font-medium text-muted">
              {fill(t.ui.question, { n: index + 1, total: list.length })} · {fill(t.ui.score, { score, total: index + (answered ? 1 : 0) })}
            </p>
          )}
        </>
      }>
      {done || !q ? (
        <DoneScreen t={t} locale={locale} score={score} total={list.length} onRestart={restart} />
      ) : (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">{topicLabel(q.topic)}</span>
            <span className="text-sm text-muted">{lbl('chooseAnswer', locale)}</span>
          </div>
          <GapPrompt prompt={q.prompt} lang={lang} fillWith={answered ? q.options[q.answer] : undefined} state={answered ? (ok ? 'ok' : 'ko') : undefined} />
          <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label={lbl('chooseAnswer', locale)}>
            {q.options.map((opt, i) => {
              const isAnswer = answered && i === q.answer;
              const isWrongPick = answered && i === picked && i !== q.answer;
              return (
                <button
                  key={i}
                  type="button"
                  lang={lang}
                  onClick={() => choose(i)}
                  aria-disabled={answered}
                  className={cx(
                    'flex min-h-12 items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-start text-base font-semibold transition-colors',
                    isAnswer
                      ? 'border-success bg-success-soft text-text'
                      : isWrongPick
                        ? 'border-danger bg-danger-soft text-text'
                        : answered
                          ? 'border-border bg-surface text-muted'
                          : 'border-border-strong bg-surface hover:border-primary hover:bg-primary-soft',
                  )}>
                  <span>{opt}</span>
                  {isAnswer && <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />}
                  {isWrongPick && <XCircle className="size-5 shrink-0 text-danger" aria-hidden />}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {answered && (
              <Feedback ok={ok}>
                <p>
                  {ok ? t.ui.correct : t.ui.incorrect}{' '}
                  {!ok && (
                    <strong lang={lang} className="font-bold">
                      {q.options[q.answer]}
                    </strong>
                  )}
                </p>
                <p className="mt-2 text-sm2 font-normal leading-relaxed">
                  <span className="font-semibold">
                    {t.ui.explanation}
                    {colon(locale)}
                  </span>
                  {pick(q.explain, locale)}
                </p>
              </Feedback>
            )}
          </div>
          {answered && (
            <div className="flex justify-end">
              <NextButton onClick={next} label={t.ui.next} />
            </div>
          )}
        </div>
      )}
    </ToolCard>
  );
}
