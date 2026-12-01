'use client';
// Sentence builder: tap the word tiles in the right order (tiles are buttons, so it also works
// with the keyboard). Tiles are shuffled deterministically for each sentence.
import { Eye, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Badge, Button, cx } from '@/components/ui/primitives';
import { builderSentences } from '@/content/resources/sentence-builder';
import { fill } from '@/lib/format';

import { DoneScreen, Feedback, LangToggle, NextButton, ToolCard, lbl, seededShuffle, useToolUsage, type Lang } from './shared';
import type { ToolProps } from './types';

/** Splits on spaces; a lone « ? », « ! », « : » or « ; » (French spacing) joins the word before it. */
function tokenize(text: string): string[] {
  const out: string[] = [];
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (/^[?!:;»]+$/.test(w) && out.length) out[out.length - 1] += ` ${w}`;
    else out.push(w);
  }
  return out;
}

export default function Tool({ t, locale }: ToolProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<'ok' | 'ko' | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [tried, setTried] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const markUsed = useToolUsage('sentence-builder');

  const list = builderSentences[lang];
  const sentence = list[index];
  const tokens = useMemo(() => tokenize(sentence.text), [sentence]);
  const order = useMemo(
    () =>
      seededShuffle(
        tokens.map((_, i) => i),
        sentence.id,
      ),
    [tokens, sentence.id],
  );
  const accepted = useMemo(() => [sentence.text, ...(sentence.alt ?? [])].map((s) => tokenize(s).join(' ')), [sentence]);

  const resetSentence = () => {
    setPicked([]);
    setResult(null);
    setRevealed(false);
    setTried(false);
  };
  const restart = () => {
    setIndex(0);
    setScore(0);
    setDone(false);
    resetSentence();
  };
  const changeLang = (l: Lang) => {
    setLang(l);
    restart();
  };

  const add = (i: number) => {
    if (revealed) return;
    markUsed();
    setPicked((p) => [...p, i]);
  };
  const remove = (pos: number) => {
    if (revealed) return;
    setPicked((p) => p.filter((_, k) => k !== pos));
  };
  const check = () => {
    const built = picked.map((i) => tokens[i]).join(' ');
    const ok = accepted.includes(built);
    setResult(ok ? 'ok' : 'ko');
    if (ok && !tried) setScore((s) => s + 1);
    setTried(true);
  };
  const reveal = () => {
    setRevealed(true);
    setTried(true);
  };
  const next = () => {
    if (index + 1 >= list.length) setDone(true);
    else {
      setIndex(index + 1);
      resetSentence();
    }
  };

  const header = (
    <>
      <LangToggle value={lang} onChange={changeLang} t={t} label={t.ui.language} />
      {!done && (
        <p className="text-sm font-medium text-muted">
          {fill(lbl('sentenceOf', locale), {
            n: index + 1,
            total: list.length,
          })}{' '}
          · {fill(t.ui.score, { score, total: index + (tried ? 1 : 0) })}
        </p>
      )}
    </>
  );

  if (done) {
    return (
      <ToolCard header={header}>
        <DoneScreen t={t} locale={locale} score={score} total={list.length} onRestart={restart} />
      </ToolCard>
    );
  }

  const complete = picked.length === tokens.length;
  const finished = result !== null || revealed;

  return (
    <ToolCard header={header}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="primary">{sentence.level}</Badge>
        <p className="text-sm text-muted">{t.ui.tapWords}</p>
      </div>

      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">{lbl('yourSentence', locale)}</p>
      <div
        lang={lang}
        className={cx(
          'mt-2 flex min-h-16 flex-wrap items-start gap-2 rounded-2xl border-2 border-dashed p-3 transition-colors',
          result === 'ok' ? 'border-success bg-success-soft' : result === 'ko' ? 'border-danger bg-danger-soft' : 'border-border-strong bg-surface-2',
        )}>
        {picked.map((tokenIndex, pos) => (
          <button
            key={`${tokenIndex}-${pos}`}
            type="button"
            onClick={() => remove(pos)}
            disabled={finished}
            aria-label={fill(lbl('removeWord', locale), {
              word: tokens[tokenIndex],
            })}
            className="h-11 rounded-xl border border-primary bg-surface px-3.5 text-base font-semibold text-text shadow-sm transition-transform active:scale-95 disabled:opacity-100">
            {tokens[tokenIndex]}
          </button>
        ))}
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted">{lbl('availableWords', locale)}</p>
      <div lang={lang} className="mt-2 flex min-h-12 flex-wrap gap-2">
        {order
          .filter((i) => !picked.includes(i))
          .map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => add(i)}
              disabled={finished}
              aria-label={fill(lbl('addWord', locale), { word: tokens[i] })}
              className="h-11 rounded-xl border border-border-strong bg-surface px-3.5 text-base font-semibold text-text transition-[transform,background-color,border-color] duration-200 hover:border-primary hover:bg-primary-soft active:scale-95">
              {tokens[i]}
            </button>
          ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {!finished && (
          <>
            <Button type="button" onClick={check} disabled={!complete}>
              {t.ui.check}
            </Button>
            <Button type="button" variant="secondary" onClick={resetSentence} disabled={!picked.length}>
              <RotateCcw className="size-4" aria-hidden />
              {t.ui.reset}
            </Button>
            <Button type="button" variant="ghost" onClick={reveal}>
              <Eye className="size-4" aria-hidden />
              {t.ui.showAnswer}
            </Button>
          </>
        )}
      </div>

      <div aria-live="polite" className="mt-4">
        {(result || revealed) && (
          <Feedback ok={result === 'ok'}>
            <p>{result === 'ok' ? t.ui.correct : result === 'ko' ? t.ui.incorrect : lbl('correctSentence', locale)}</p>
            {result !== 'ok' && (
              <p lang={lang} className="mt-1 text-lg font-bold">
                {sentence.text}
              </p>
            )}
          </Feedback>
        )}
      </div>

      {finished && (
        <div className="mt-4 flex justify-end">
          <NextButton onClick={next} label={t.ui.next} />
        </div>
      )}
    </ToolCard>
  );
}
