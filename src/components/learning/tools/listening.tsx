'use client';
// Listening (dictation): play a sentence at normal or slow speed, type it, compare word by word.
import { Eye, Play, Snail } from 'lucide-react';
import { useId, useState } from 'react';

import { Badge, Button } from '@/components/ui/primitives';
import { listeningSentences } from '@/content/resources/listening';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { fill } from '@/lib/format';

import { DoneScreen, Feedback, LangToggle, MarkedSentence, NextButton, ToolCard, compareText, inputClass, lbl, useHydrated, useToolUsage, type Comparison, type Lang } from './shared';
import type { ToolProps } from './types';

export default function Tool({ t, locale }: ToolProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState<Comparison | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const { supported, speaking, speak, stop } = useSpeech();
  const markUsed = useToolUsage('listening');
  const inputId = useId();
  const hydrated = useHydrated();

  const list = listeningSentences[lang];
  const sentence = list[index];

  const resetSentence = () => {
    setValue('');
    setResult(null);
    setRevealed(false);
  };
  const restart = () => {
    stop();
    setIndex(0);
    setScore(0);
    setDone(false);
    resetSentence();
  };
  const changeLang = (l: Lang) => {
    setLang(l);
    restart();
  };
  const play = (rate: number) => {
    markUsed();
    speak(sentence.text, voiceLang(lang), rate);
  };
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (result || !value.trim()) return;
    const r = compareText(sentence.text, value, lang);
    setResult(r);
    if (r.kind !== 'different') setScore((s) => s + 1);
  };
  const next = () => {
    stop();
    if (index + 1 >= list.length) setDone(true);
    else {
      setIndex(index + 1);
      resetSentence();
    }
  };

  const answered = !!result || revealed;
  const header = (
    <>
      <LangToggle value={lang} onChange={changeLang} t={t} label={t.ui.language} />
      {!done && supported && (
        <p className="text-sm font-medium text-muted">
          {fill(lbl('sentenceOf', locale), {
            n: index + 1,
            total: list.length,
          })}{' '}
          · {fill(t.ui.score, { score, total: index + (answered ? 1 : 0) })}
        </p>
      )}
    </>
  );

  if (!hydrated) {
    return (
      <ToolCard header={header}>
        <p className="py-10 text-center text-muted">{t.ui.loading}</p>
      </ToolCard>
    );
  }

  if (!supported) {
    return (
      <ToolCard header={header}>
        <div className="space-y-3">
          <p className="rounded-2xl bg-warning-soft px-4 py-3 text-text">{lbl('needsAudio', locale)}</p>
          <p className="text-sm text-muted">{t.speechUnsupported}</p>
        </div>
      </ToolCard>
    );
  }

  if (done) {
    return (
      <ToolCard header={header}>
        <DoneScreen t={t} locale={locale} score={score} total={list.length} onRestart={restart} />
      </ToolCard>
    );
  }

  return (
    <ToolCard header={header}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="primary">{sentence.level}</Badge>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="button" onClick={() => play(0.95)} aria-pressed={speaking}>
          <Play className="size-4" aria-hidden />
          {t.ui.play} · {t.ui.normal}
        </Button>
        <Button type="button" variant="secondary" onClick={() => play(0.6)}>
          <Snail className="size-4" aria-hidden />
          {t.ui.slow}
        </Button>
      </div>

      <form onSubmit={check} className="mt-5">
        <label htmlFor={inputId} className="sr-only">
          {t.ui.typeWhatYouHear}
        </label>
        <input
          id={inputId}
          lang={lang}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={answered}
          placeholder={t.ui.typeWhatYouHear}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
          className={inputClass}
        />
        {!answered && (
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="submit" disabled={!value.trim()}>
              {t.ui.check}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setRevealed(true)}>
              <Eye className="size-4" aria-hidden />
              {t.ui.showAnswer}
            </Button>
          </div>
        )}
      </form>

      <div aria-live="polite" className="mt-4">
        {result?.kind === 'exact' && (
          <Feedback ok>
            <p>{t.ui.correct}</p>
            <p lang={lang} className="mt-1 text-lg font-bold">
              {sentence.text}
            </p>
          </Feedback>
        )}
        {result?.kind === 'nearly' && (
          <Feedback ok>
            <p>{lbl('nearly', locale)}</p>
            <p lang={lang} className="mt-1 text-lg font-bold">
              {sentence.text}
            </p>
          </Feedback>
        )}
        {result?.kind === 'different' && (
          <Feedback ok={false}>
            <p>{t.ui.incorrect}</p>
            <div className="mt-1">
              <MarkedSentence words={result.words} lang={lang} />
            </div>
            <p className="mt-2 text-sm font-normal">{lbl('wordsToCheck', locale)}</p>
            {result.extras.length > 0 && (
              <p className="mt-1 text-sm font-normal">
                {lbl('extraWords', locale)}{' '}
                <span lang={lang} className="font-semibold line-through">
                  {result.extras.join(' ')}
                </span>
              </p>
            )}
          </Feedback>
        )}
        {revealed && !result && (
          <div className="rounded-2xl border border-border bg-surface-2 px-4 py-3">
            <p className="text-sm text-muted">{lbl('correctSentence', locale)}</p>
            <p lang={lang} className="mt-1 text-lg font-bold">
              {sentence.text}
            </p>
          </div>
        )}
      </div>

      {answered && (
        <div className="mt-4 flex justify-end">
          <NextButton onClick={next} label={t.ui.next} />
        </div>
      )}
    </ToolCard>
  );
}
