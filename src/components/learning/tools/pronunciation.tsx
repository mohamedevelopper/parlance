'use client';
// Pronunciation practice: listen to a phrase, then say it. Recognition uses the browser's Web
// Speech API and starts only when the visitor presses the button. The transcript stays in this
// component's state: it is never stored or sent by PARLANCE.
import { Mic, MicOff, Play, Snail, Target } from 'lucide-react';
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';

import { Button } from '@/components/ui/primitives';
import { pronunciationPhrases } from '@/content/resources/pronunciation';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { fill } from '@/lib/format';

import { LangToggle, MarkedSentence, NextButton, SpeechNote, ToolCard, compareText, inputClass, lbl, pick, useToolUsage, type Comparison, type Lang } from './shared';
import type { ToolProps } from './types';

// Minimal typing for the Web Speech API recognition (not in the TypeScript DOM library).
type RecognitionResultList = ArrayLike<ArrayLike<{ transcript: string }>>;
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: RecognitionResultList }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
const subscribe = () => () => {};

type Heard = { text: string; result: Comparison; typed: boolean };
type ErrorKind = 'denied' | 'noSpeech' | 'other';

export default function Tool({ t, locale }: ToolProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<Heard | null>(null);
  const [error, setError] = useState<ErrorKind | null>(null);
  const [typed, setTyped] = useState('');
  const recRef = useRef<Recognition | null>(null);
  const canRecognize = useSyncExternalStore(
    subscribe,
    () => !!recognitionCtor(),
    () => false,
  );
  const { supported, speak, stop } = useSpeech();
  const markUsed = useToolUsage('pronunciation');
  const typedId = useId();
  const privacyId = useId();

  const list = pronunciationPhrases[lang];
  const phrase = list[index];

  const abortRecognition = () => {
    const rec = recRef.current;
    recRef.current = null;
    if (rec) {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try {
        rec.abort();
      } catch {}
    }
    setListening(false);
  };

  useEffect(
    () => () => {
      const rec = recRef.current;
      recRef.current = null;
      if (rec) {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        try {
          rec.abort();
        } catch {}
      }
    },
    [],
  );

  const resetPhrase = () => {
    abortRecognition();
    stop();
    setHeard(null);
    setError(null);
    setTyped('');
  };
  const changeLang = (l: Lang) => {
    resetPhrase();
    setLang(l);
    setIndex(0);
  };
  const next = () => {
    resetPhrase();
    setIndex((i) => (i + 1) % list.length);
  };

  const listen = (rate: number) => {
    markUsed();
    speak(phrase.text, voiceLang(lang), rate);
  };

  const startRecognition = () => {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    markUsed();
    stop();
    abortRecognition();
    setError(null);
    setHeard(null);
    let rec: Recognition;
    try {
      rec = new Ctor();
    } catch {
      setError('other');
      return;
    }
    rec.lang = voiceLang(lang);
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 3;
    const target = phrase.text;
    const targetLang = lang;
    rec.onresult = (e) => {
      const first = e.results[0];
      if (!first) return;
      let best: Heard | null = null;
      for (let i = 0; i < first.length; i++) {
        const text = first[i]?.transcript ?? '';
        if (!text.trim()) continue;
        const result = compareText(target, text, targetLang);
        if (!best || result.pct > best.result.pct) best = { text, result, typed: false };
      }
      if (best) setHeard(best);
      else setError('noSpeech');
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setError('denied');
      else if (e.error === 'no-speech') setError('noSpeech');
      else if (e.error !== 'aborted') setError('other');
    };
    rec.onend = () => {
      recRef.current = null;
      setListening(false);
    };
    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      recRef.current = null;
      setError('other');
    }
  };

  const stopRecognition = () => {
    try {
      recRef.current?.stop();
    } catch {
      abortRecognition();
    }
  };

  const compareTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typed.trim()) return;
    markUsed();
    setHeard({
      text: typed,
      result: compareText(phrase.text, typed, lang),
      typed: true,
    });
  };

  const errorText = error === 'denied' ? lbl('permissionDenied', locale) : error === 'noSpeech' ? lbl('noSpeech', locale) : error ? lbl('recognitionError', locale) : null;

  return (
    <ToolCard
      header={
        <>
          <LangToggle value={lang} onChange={changeLang} t={t} label={t.ui.language} />
          <p className="text-sm font-medium text-muted">
            {fill(lbl('phraseOf', locale), {
              n: index + 1,
              total: list.length,
            })}
          </p>
        </>
      }>
      <p lang={lang} className="font-display text-2xl font-bold leading-snug sm:text-3xl">
        {phrase.text}
      </p>
      <div className="mt-4 flex gap-3 rounded-2xl bg-primary-soft px-4 py-3">
        <Target className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <p className="text-sm2 leading-relaxed text-text">
          <span className="font-semibold">{lbl('focus', locale)}: </span>
          {pick(phrase.focus, locale)}
        </p>
      </div>

      <div className="mt-5">
        {supported ? (
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => listen(0.9)}>
              <Play className="size-4" aria-hidden />
              {t.ui.play} · {t.ui.normal}
            </Button>
            <Button type="button" variant="secondary" onClick={() => listen(0.6)}>
              <Snail className="size-4" aria-hidden />
              {t.ui.slow}
            </Button>
          </div>
        ) : (
          <SpeechNote text={t.speechUnsupported} />
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-border p-4">
        {canRecognize ? (
          <>
            <Button type="button" size="lg" onClick={listening ? stopRecognition : startRecognition} aria-pressed={listening} aria-describedby={privacyId}>
              {listening ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
              {listening ? `${t.ui.listening} ${lbl('stop', locale)}` : t.ui.record}
            </Button>
            <p id={privacyId} className="mt-3 text-xs leading-relaxed text-muted">
              {t.recognitionPrivacy}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{lbl('recognitionLimit', locale)}</p>
          </>
        ) : (
          <SpeechNote text={t.recognitionUnsupported} />
        )}

        <form onSubmit={compareTyped} className="mt-4">
          <label htmlFor={typedId} className="mb-1.5 block text-sm font-semibold">
            {t.ui.typeInstead}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input id={typedId} lang={lang} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" spellCheck={false} className={inputClass} />
            <Button type="submit" variant="secondary" disabled={!typed.trim()} className="shrink-0">
              {lbl('checkTyped', locale)}
            </Button>
          </div>
        </form>
      </div>

      <div aria-live="polite" className="mt-4 space-y-3">
        {listening && <p className="text-sm font-semibold text-primary">{t.ui.listening}</p>}
        {errorText && <p className="rounded-2xl bg-warning-soft px-4 py-3 text-sm text-text">{errorText}</p>}
        {heard && (
          <div className="rounded-2xl border border-border bg-surface-2 px-4 py-3">
            {!heard.typed && (
              <p className="text-sm text-muted">
                {t.ui.youSaid}{' '}
                <span lang={lang} className="font-semibold text-text">
                  “{heard.text}”
                </span>
              </p>
            )}
            <p className={heard.result.pct >= 80 ? 'mt-1 font-display text-2xl font-bold text-success' : 'mt-1 font-display text-2xl font-bold text-warning'}>
              {fill(t.ui.match, { pct: heard.result.pct })}
            </p>
            <div className="mt-2">
              <MarkedSentence words={heard.result.words} lang={lang} />
            </div>
            {heard.result.pct < 100 && <p className="mt-1 text-sm text-muted">{lbl('wordsToCheck', locale)}</p>}
          </div>
        )}
      </div>

      <div className="mt-5 flex justify-end">
        <NextButton onClick={next} label={t.ui.next} primary={!!heard} />
      </div>
    </ToolCard>
  );
}
