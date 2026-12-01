'use client';
// Daily vocabulary: five words a day (same for everyone, chosen from the UTC date), with audio
// and a multiple-choice quiz (meaning → word).
import { CalendarDays, CheckCircle2, GraduationCap, XCircle } from 'lucide-react';
import { useMemo, useState, useSyncExternalStore } from 'react';

import { Badge, Button, cx } from '@/components/ui/primitives';
import { POS_LABEL, englishWords, frenchWords, type VocabWord } from '@/content/resources/daily-vocabulary';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { fill, formatDate } from '@/lib/format';

import { DoneScreen, Feedback, LangToggle, NextButton, SpeakButton, SpeechNote, ToolCard, lbl, pick, seededShuffle, speakableText, useToolUsage, type Lang } from './shared';
import type { ToolProps } from './types';

const PER_DAY = 5;
const DAY_MS = 86_400_000;
const subscribe = () => () => {};
const utcDay = () => Math.floor(Date.now() / DAY_MS);

const SETS: Record<Lang, VocabWord[]> = { en: englishWords, fr: frenchWords };

function wordsForDay(lang: Lang, day: number): VocabWord[] {
  const list = SETS[lang];
  const order = seededShuffle(
    list.map((_, i) => i),
    `vocabulary-${lang}`,
  );
  const start = (day * PER_DAY) % order.length;
  return Array.from({ length: PER_DAY }, (_, k) => list[order[(start + k) % order.length]]);
}

type QuizItem = { word: VocabWord; options: VocabWord[] };

function randomPick<T>(items: T[], n: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export default function Tool({ t, locale }: ToolProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [quiz, setQuiz] = useState<QuizItem[] | null>(null);
  const day = useSyncExternalStore(subscribe, utcDay, () => null);
  const { supported, speak } = useSpeech();
  const markUsed = useToolUsage('daily-vocabulary');

  const today = useMemo(() => (day === null ? [] : wordsForDay(lang, day)), [lang, day]);

  const say = (text: string) => {
    markUsed();
    speak(speakableText(text), voiceLang(lang));
  };

  const startQuiz = () => {
    markUsed();
    const all = SETS[lang];
    setQuiz(
      today.map((word) => {
        const meaning = pick(word.meaning, locale);
        const others = all.filter((w) => w !== word && pick(w.meaning, locale) !== meaning);
        return {
          word,
          options: randomPick([word, ...randomPick(others, 3)], 4),
        };
      }),
    );
  };

  const changeLang = (l: Lang) => {
    setLang(l);
    setQuiz(null);
  };

  const header = (
    <>
      <LangToggle value={lang} onChange={changeLang} t={t} label={t.ui.language} />
      {day !== null && (
        <p className="flex items-center gap-1.5 text-sm font-medium text-muted">
          <CalendarDays className="size-4" aria-hidden />
          {formatDate(new Date(day * DAY_MS).toISOString().slice(0, 10), locale)}
        </p>
      )}
    </>
  );

  if (day === null) {
    return (
      <ToolCard header={header}>
        <p className="py-10 text-center text-muted">{t.ui.loading}</p>
      </ToolCard>
    );
  }

  if (quiz) {
    return (
      <ToolCard header={header}>
        <Quiz t={t} locale={locale} lang={lang} items={quiz} onRestart={startQuiz} onExit={() => setQuiz(null)} />
      </ToolCard>
    );
  }

  return (
    <ToolCard header={header}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-bold">{t.ui.wordOfDay}</h3>
        <Button type="button" size="sm" onClick={startQuiz}>
          <GraduationCap className="size-4" aria-hidden />
          {t.ui.quizMe}
        </Button>
      </div>
      {!supported && (
        <div className="mt-4">
          <SpeechNote text={t.speechUnsupported} />
        </div>
      )}
      <ol className="mt-4 grid gap-3">
        {today.map((w) => (
          <li key={w.word} className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-2">
                  <span lang={lang} className="font-display text-2xl font-bold">
                    {w.word}
                  </span>
                  <Badge>{pick(POS_LABEL[w.pos], locale)}</Badge>
                </p>
                <p className="mt-1 text-sm2 text-text">
                  <span className="sr-only">{t.ui.meaning}: </span>
                  {pick(w.meaning, locale)}
                </p>
              </div>
              {supported && <SpeakButton onClick={() => say(w.word)} label={`${lbl('listenWord', locale)}: ${w.word}`} />}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-3 py-2">
              <p lang={lang} className="text-sm2 italic">
                <span className="sr-only" lang={locale}>
                  {lbl('example', locale)}:{' '}
                </span>
                {w.example}
              </p>
              {supported && <SpeakButton onClick={() => say(w.example)} label={lbl('listenExample', locale)} className="size-9" />}
            </div>
          </li>
        ))}
      </ol>
    </ToolCard>
  );
}

function Quiz({
  t,
  locale,
  lang,
  items,
  onRestart,
  onExit,
}: Pick<ToolProps, 't' | 'locale'> & {
  lang: Lang;
  items: QuizItem[];
  onRestart: () => void;
  onExit: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<VocabWord | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const item = items[index];

  if (done) {
    return (
      <DoneScreen t={t} locale={locale} score={score} total={items.length} onRestart={onRestart}>
        <Button variant="ghost" onClick={onExit}>
          {lbl('backToList', locale)}
        </Button>
      </DoneScreen>
    );
  }

  const choose = (w: VocabWord) => {
    if (picked) return;
    setPicked(w);
    if (w === item.word) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 >= items.length) setDone(true);
    else {
      setIndex(index + 1);
      setPicked(null);
    }
  };
  const ok = picked === item.word;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <button type="button" onClick={onExit} className="inline-flex min-h-6 items-center font-semibold text-primary hover:underline">
          {lbl('backToList', locale)}
        </button>
        <span className="font-medium text-muted">
          {fill(lbl('wordOf', locale), { n: index + 1, total: items.length })} · {fill(t.ui.score, { score, total: index + (picked ? 1 : 0) })}
        </span>
      </div>
      <p className="text-sm text-muted">{lbl('whichWord', locale)}</p>
      <p className="font-display text-xl font-bold sm:text-2xl">{pick(item.word.meaning, locale)}</p>
      <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label={lbl('whichWord', locale)}>
        {item.options.map((w) => {
          const isAnswer = !!picked && w === item.word;
          const isWrong = !!picked && w === picked && w !== item.word;
          return (
            <button
              key={w.word}
              type="button"
              lang={lang}
              onClick={() => choose(w)}
              aria-disabled={!!picked}
              className={cx(
                'flex min-h-12 items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-start text-base font-semibold transition-colors',
                isAnswer
                  ? 'border-success bg-success-soft'
                  : isWrong
                    ? 'border-danger bg-danger-soft'
                    : picked
                      ? 'border-border text-muted'
                      : 'border-border-strong bg-surface hover:border-primary hover:bg-primary-soft',
              )}>
              {w.word}
              {isAnswer && <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden />}
              {isWrong && <XCircle className="size-5 shrink-0 text-danger" aria-hidden />}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked && (
          <Feedback ok={ok}>
            <p>
              {ok ? t.ui.correct : t.ui.incorrect} {!ok && <strong lang={lang}>{item.word.word}</strong>}
            </p>
            <p lang={lang} className="mt-1 text-sm2 font-normal italic">
              {item.word.example}
            </p>
          </Feedback>
        )}
      </div>
      {picked && (
        <div className="flex justify-end">
          <NextButton onClick={next} label={t.ui.next} />
        </div>
      )}
    </div>
  );
}
