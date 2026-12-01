'use client';
// French conjugation explorer, powered by the same engine as the PARLANCE Français app.
// The verb list (≈185 KB) is fetched from /data/french-verbs.json so it stays out of the bundle.
import { Info, Search } from 'lucide-react';
import { useEffect, useId, useMemo, useState } from 'react';

import { Badge, cx } from '@/components/ui/primitives';
import { DEFAULT_VERB, TENSE_NAMES } from '@/content/resources/french-conjugation';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { stripAccents } from '@/lib/answer-check';
import {
  TENSES,
  TENSE_LABEL,
  baseInfinitive,
  conjugate,
  conjugateVariant,
  isCompound,
  isPronominal,
  participePresent,
  personsOf,
  speakable,
  withQue,
  withSubject,
  type Tense,
  type Verb,
  type VerbsFile,
} from '@/lib/french/conjugate';

import { SpeakButton, SpeechNote, ToolCard, colon, inputClass, lbl, pick, useToolUsage } from './shared';
import type { ToolProps } from './types';

const key = (s: string) => stripAccents(s.toLowerCase().replace(/[’‘]/g, "'").trim());
const MAX_SUGGESTIONS = 8;

type Row = { person: string; text: string; variant?: string };

export default function Tool({ t, locale }: ToolProps) {
  const [verbs, setVerbs] = useState<Verb[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(DEFAULT_VERB);
  const [tense, setTense] = useState<Tense>('present');
  const { supported, speak } = useSpeech();
  const markUsed = useToolUsage('french-conjugation');
  const searchId = useId();
  const tenseId = useId();
  const listId = useId();

  useEffect(() => {
    let alive = true;
    fetch('/data/french-verbs.json')
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<VerbsFile>;
      })
      .then((data) => {
        if (alive) setVerbs(data.verbs);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const verb = useMemo(() => verbs?.find((v) => v.inf === selected) ?? verbs?.[0], [verbs, selected]);

  const suggestions = useMemo(() => {
    const q = key(query);
    if (!verbs || !q) return [];
    const starts: Verb[] = [];
    const contains: Verb[] = [];
    for (const v of verbs) {
      const inf = key(v.inf);
      const base = key(baseInfinitive(v));
      if (inf.startsWith(q) || base.startsWith(q)) starts.push(v);
      else if (inf.includes(q) || key(v.en).includes(q)) contains.push(v);
    }
    return [...starts, ...contains].slice(0, MAX_SUGGESTIONS);
  }, [verbs, query]);

  const choose = (v: Verb) => {
    markUsed();
    setSelected(v.inf);
    setQuery('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verbs) return;
    const exact = verbs.find((v) => key(v.inf) === key(query) || key(baseInfinitive(v)) === key(query));
    const target = exact ?? suggestions[0];
    if (target) choose(target);
  };

  const table = useMemo((): Row[] | null => {
    if (!verb) return null;
    try {
      const forms = conjugate(verb, tense);
      const variant = conjugateVariant(verb, tense);
      if (tense === 'imperatif') {
        const persons = ['tu', 'nous', 'vous'];
        return forms.map((f, i) => ({
          person: persons[i],
          text: f,
          variant: variant?.[i] && variant[i] !== f ? variant[i] : undefined,
        }));
      }
      const subj = tense === 'subjonctif' || tense === 'subjonctifPasse';
      const phrase = (form: string, p: number) => {
        const s = withSubject(form, p);
        return subj ? withQue(s) : s;
      };
      const labels = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
      return personsOf(verb).map((p) => ({
        person: verb.impersonal ? 'il' : labels[p],
        text: phrase(forms[p], p),
        variant: variant && variant[p] !== forms[p] ? phrase(variant[p], p) : undefined,
      }));
    } catch {
      return null;
    }
  }, [verb, tense]);

  const presentParticiple = useMemo(() => {
    if (!verb) return null;
    try {
      return participePresent(verb);
    } catch {
      return null;
    }
  }, [verb]);

  if (error) {
    return (
      <ToolCard>
        <p role="alert" className="text-danger">
          {lbl('loadError', locale)}
        </p>
      </ToolCard>
    );
  }
  if (!verbs || !verb) {
    return (
      <ToolCard>
        <p className="py-10 text-center text-muted" aria-live="polite">
          {t.ui.loading}
        </p>
      </ToolCard>
    );
  }

  const etre = verb.aux === 'être' || isPronominal(verb);
  const irregular = !!verb.irregular?.present;
  const showNotFound = key(query).length > 0 && suggestions.length === 0;

  return (
    <ToolCard
      header={
        <div className="grid w-full gap-3 sm:grid-cols-[1fr_auto]">
          <form onSubmit={submit} role="search" className="relative min-w-0">
            <label htmlFor={searchId} className="sr-only">
              {t.ui.search}
            </label>
            <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id={searchId}
              type="search"
              lang="fr"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.ui.searchPlaceholder}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-controls={suggestions.length ? listId : undefined}
              className={cx(inputClass, 'ps-10')}
            />
          </form>
          <label htmlFor={tenseId} className="flex items-center gap-2 text-sm font-semibold">
            <span className="shrink-0 text-muted">{t.ui.tenseLabel}</span>
            <select
              id={tenseId}
              value={tense}
              onChange={(e) => {
                markUsed();
                setTense(e.target.value as Tense);
              }}
              className="h-12 min-w-0 flex-1 rounded-2xl border border-border-strong bg-surface px-3 text-sm text-text outline-none focus:border-primary">
              {TENSES.map((tn) => (
                <option key={tn} value={tn}>
                  {TENSE_LABEL[tn]}
                  {locale !== 'fr' ? ` — ${pick(TENSE_NAMES[tn], locale)}` : ''}
                </option>
              ))}
            </select>
          </label>
        </div>
      }>
      <div aria-live="polite">
        {suggestions.length > 0 && (
          <div className="mb-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{lbl('suggestions', locale)}</p>
            <ul id={listId} className="flex flex-wrap gap-2">
              {suggestions.map((v) => (
                <li key={v.inf}>
                  <button
                    type="button"
                    onClick={() => choose(v)}
                    className="rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary-soft">
                    <span lang="fr">{v.inf}</span>
                    <span lang="en" className="ms-1.5 font-normal text-muted">
                      {v.en}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {showNotFound && <p className="mb-5 rounded-2xl bg-warning-soft px-4 py-3 text-sm text-text">{t.ui.verbNotFound}</p>}
      </div>

      {!supported && (
        <div className="mb-4">
          <SpeechNote text={t.speechUnsupported} />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 lang="fr" className="font-display text-3xl font-bold">
          {verb.inf}
        </h3>
        <span lang="en" className="text-muted">
          {verb.en}
        </span>
        <Badge>{verb.level}</Badge>
        {irregular && <Badge tone="warning">{t.ui.irregular}</Badge>}
        {etre && <Badge tone="secondary">{t.ui.auxEtre}</Badge>}
      </div>
      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div className="flex gap-1.5">
          <dt className="text-muted">
            {lbl('pastParticiple', locale)}
            {colon(locale).trimEnd()}
          </dt>
          <dd lang="fr" className="font-semibold">
            {verb.pp}
          </dd>
        </div>
        {presentParticiple && (
          <div className="flex gap-1.5">
            <dt className="text-muted">
              {lbl('presentParticiple', locale)}
              {colon(locale).trimEnd()}
            </dt>
            <dd lang="fr" className="font-semibold">
              {presentParticiple}
            </dd>
          </div>
        )}
      </dl>

      <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-muted">
        <span lang="fr">{TENSE_LABEL[tense]}</span>
        {locale !== 'fr' && <span className="ms-2 font-semibold normal-case tracking-normal">{pick(TENSE_NAMES[tense], locale)}</span>}
      </h4>

      {table && table.length > 0 ? (
        <table className="mt-2 w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border">
          <thead className="sr-only">
            <tr>
              <th scope="col">{t.ui.person}</th>
              <th scope="col">{t.ui.tense}</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {table.map((row, i) => (
              <tr key={row.person} className={i % 2 ? 'bg-surface-2' : 'bg-surface'}>
                <th scope="row" lang="fr" className="w-24 px-4 py-2.5 text-start text-sm font-medium text-muted sm:w-32">
                  {row.person}
                </th>
                <td lang="fr" className="px-2 py-2.5 text-lg font-semibold">
                  {row.text}
                  {row.variant && (
                    <span className="block text-sm font-normal text-muted">
                      <span lang={locale}>{lbl('variantSpelling', locale)}</span>
                      {colon(locale)}
                      {row.variant}
                    </span>
                  )}
                </td>
                <td className="w-14 px-2 py-1.5 text-end">
                  {supported && (
                    <SpeakButton
                      onClick={() => {
                        markUsed();
                        speak(speakable(row.text), voiceLang('fr'), 0.9);
                      }}
                      label={`${lbl('listenForm', locale)}: ${row.text}`}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-2 rounded-2xl bg-surface-2 px-4 py-3 text-sm text-muted">{lbl('noImperative', locale)}</p>
      )}

      <ul className="mt-5 space-y-2 text-sm text-muted">
        {irregular && <Note text={lbl('irregularNote', locale)} />}
        {verb.impersonal && <Note text={lbl('impersonalNote', locale)} />}
        {isPronominal(verb) && <Note text={lbl('pronominalNote', locale)} />}
        {etre && isCompound(tense) && <Note text={lbl('agreementNote', locale)} />}
      </ul>

      {(verb.construction || verb.example.fr) && (
        <div className="mt-5 rounded-2xl border border-border bg-surface-2 px-4 py-3">
          {verb.construction && (
            <p lang="fr" className="text-sm font-semibold">
              {verb.construction}
            </p>
          )}
          {verb.example.fr && (
            <div className="mt-1 flex items-start justify-between gap-3">
              <div>
                <p lang="fr" className="text-base">
                  {verb.example.fr}
                </p>
                <p lang="en" className="text-sm text-muted">
                  {verb.example.en}
                </p>
              </div>
              {supported && <SpeakButton onClick={() => speak(verb.example.fr, voiceLang('fr'))} label={lbl('listenExample', locale)} />}
            </div>
          )}
        </div>
      )}
    </ToolCard>
  );
}

function Note({ text }: { text: string }) {
  return (
    <li className="flex gap-2">
      <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <span>{text}</span>
    </li>
  );
}
