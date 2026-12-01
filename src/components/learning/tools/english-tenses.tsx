'use client';
// English tense explorer: the twelve tense-aspect forms, chosen from a 3 × 4 grid.
import { useId, useState } from 'react';

import { cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { ASPECTS, TIMES, englishTenses, type EnglishTense, type TimelineMark } from '@/content/resources/english-tenses';
import { useSpeech, voiceLang } from '@/hooks/use-speech';
import { fill } from '@/lib/format';

import { SpeakButton, SpeechNote, ToolCard, lbl, pick, useToolUsage } from './shared';
import type { ToolProps } from './types';

export default function Tool({ t, locale }: ToolProps) {
  const [current, setCurrent] = useState<EnglishTense>(englishTenses[0]);
  const { supported, speak } = useSpeech();
  const markUsed = useToolUsage('english-tenses');
  const headingId = useId();
  const aspectLabel = (k: string) => pick(ASPECTS.find((a) => a.key === k)!.label, locale);
  const timeLabel = (k: string) => pick(TIMES.find((x) => x.key === k)!.label, locale);

  return (
    <ToolCard
      header={
        <div className="w-full">
          <div className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] gap-1.5 sm:gap-2" role="group" aria-label={t.ui.tense}>
            {TIMES.map((time) => (
              <Row key={time.key}>
                <span className="flex items-center pe-1 text-xs font-bold uppercase tracking-wide text-muted sm:text-sm">{pick(time.label, locale)}</span>
                {ASPECTS.map((a) => {
                  const tense = englishTenses.find((x) => x.time === time.key && x.aspect === a.key)!;
                  const active = tense === current;
                  return (
                    <button
                      key={a.key}
                      type="button"
                      aria-pressed={active}
                      aria-label={tense.name}
                      onClick={() => {
                        markUsed();
                        setCurrent(tense);
                      }}
                      className={cx(
                        'flex min-h-11 items-center justify-center rounded-xl border px-1 py-1.5 text-center text-xs font-semibold leading-tight transition-colors sm:text-sm',
                        active ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface hover:border-primary hover:bg-primary-soft',
                      )}>
                      {pick(a.label, locale)}
                    </button>
                  );
                })}
              </Row>
            ))}
          </div>
        </div>
      }>
      <div aria-live="polite">
        <h3 lang="en" className="font-display text-2xl font-bold sm:text-3xl">
          {current.name}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {timeLabel(current.time)} · {aspectLabel(current.aspect)}
        </p>
      </div>

      <section className="mt-5" aria-labelledby={`${headingId}-tl`}>
        <h4 id={`${headingId}-tl`} className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
          {t.ui.timeline}
        </h4>
        <Timeline tense={current} locale={locale} />
      </section>

      <section className="mt-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{t.ui.use}</h4>
        <p className="leading-relaxed">{pick(current.use, locale)}</p>
      </section>

      <section className="mt-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{t.ui.structure}</h4>
        <div className="grid gap-3 sm:grid-cols-3">
          <Structure title={lbl('affirmative', locale)} lines={current.affirmative} tone="bg-success-soft" />
          <Structure title={t.ui.negative} lines={current.negative} tone="bg-danger-soft" />
          <Structure title={t.ui.questionForm} lines={current.question} tone="bg-primary-soft" />
        </div>
      </section>

      <section className="mt-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{t.ui.examples}</h4>
        {!supported && (
          <div className="mb-3">
            <SpeechNote text={t.speechUnsupported} />
          </div>
        )}
        <ul className="space-y-2">
          {current.examples.map((ex) => (
            <li key={ex} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-2.5">
              <span lang="en" className="text-base font-medium">
                {ex}
              </span>
              {supported && (
                <SpeakButton
                  onClick={() => {
                    markUsed();
                    speak(ex, voiceLang('en'));
                  }}
                  label={`${lbl('listenExample', locale)}: ${ex}`}
                />
              )}
            </li>
          ))}
        </ul>
      </section>
    </ToolCard>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function Structure({ title, lines, tone }: { title: string; lines: string[]; tone: string }) {
  return (
    <div className={cx('rounded-2xl px-4 py-3', tone)}>
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{title}</p>
      <ul className="mt-1.5 space-y-1">
        {lines.map((l) => (
          <li key={l} lang="en" className="text-sm2 font-medium text-text">
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Timeline: past on the left, future on the right (drawn left to right in every language).
const X0 = 16;
const X1 = 304;
const x = (pos: number) => X0 + ((X1 - X0) * pos) / 100;
const AXIS_Y = 52;

function wave(from: number, to: number) {
  const a = x(from);
  const b = x(to);
  const steps = Math.max(2, Math.round((b - a) / 10));
  const w = (b - a) / steps;
  let d = `M ${a} ${AXIS_Y - 16}`;
  for (let i = 0; i < steps; i++) d += ` q ${w / 2} ${i % 2 ? 8 : -8} ${w} 0`;
  return d;
}

function Mark({ m }: { m: TimelineMark }) {
  switch (m.type) {
    case 'point':
      return <circle cx={x(m.at)} cy={AXIS_Y} r={7} fill="var(--primary)" />;
    case 'repeat': {
      const n = 7;
      return (
        <g fill="var(--primary)">
          {Array.from({ length: n }, (_, i) => (
            <circle key={i} cx={x(m.from + ((m.to - m.from) * i) / (n - 1))} cy={AXIS_Y} r={5} />
          ))}
        </g>
      );
    }
    case 'progress':
      return (
        <g>
          <rect x={x(m.from)} y={AXIS_Y - 5} width={x(m.to) - x(m.from)} height={10} rx={5} fill="var(--primary)" opacity={0.25} />
          <path d={wave(m.from, m.to)} fill="none" stroke="var(--primary)" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      );
    case 'link':
      return (
        <g stroke="var(--accent)" strokeWidth={2.5} fill="none" strokeLinecap="round">
          <path d={`M ${x(m.from)} ${AXIS_Y - 4} Q ${(x(m.from) + x(m.to)) / 2} ${AXIS_Y - 34} ${x(m.to)} ${AXIS_Y - 6}`} />
          <path d={`M ${x(m.to) - 7} ${AXIS_Y - 12} L ${x(m.to)} ${AXIS_Y - 6} L ${x(m.to) - 9} ${AXIS_Y - 3}`} />
        </g>
      );
  }
}

function Timeline({ tense, locale }: { tense: EnglishTense; locale: Locale }) {
  const nowX = x(50);
  return (
    <div dir="ltr" className="rounded-2xl border border-border bg-surface-2 px-2 py-3">
      <svg viewBox="0 0 320 92" className="h-auto w-full" role="img" aria-label={fill(lbl('timelineAlt', locale), { name: tense.name })}>
        <line x1={X0} y1={AXIS_Y} x2={X1} y2={AXIS_Y} stroke="var(--muted)" strokeWidth={2} />
        <path d={`M ${X1 - 8} ${AXIS_Y - 5} L ${X1} ${AXIS_Y} L ${X1 - 8} ${AXIS_Y + 5}`} fill="none" stroke="var(--muted)" strokeWidth={2} />
        <line x1={nowX} y1={AXIS_Y - 26} x2={nowX} y2={AXIS_Y + 12} stroke="var(--text)" strokeWidth={2} />
        {tense.reference !== undefined && (
          <g>
            <line x1={x(tense.reference)} y1={AXIS_Y - 26} x2={x(tense.reference)} y2={AXIS_Y + 12} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="4 3" />
            <text x={x(tense.reference)} y={AXIS_Y - 30} textAnchor="middle" fontSize={9} fill="var(--muted)">
              {lbl('reference', locale)}
            </text>
          </g>
        )}
        {tense.marks.map((m, i) => (
          <Mark key={i} m={m} />
        ))}
        <text x={X0} y={AXIS_Y + 30} fontSize={11} fill="var(--muted)">
          {lbl('past', locale)}
        </text>
        <text x={nowX} y={AXIS_Y + 30} fontSize={11} fontWeight={700} textAnchor="middle" fill="var(--text)">
          {lbl('now', locale)}
        </text>
        <text x={X1} y={AXIS_Y + 30} fontSize={11} textAnchor="end" fill="var(--muted)">
          {lbl('future', locale)}
        </text>
      </svg>
    </div>
  );
}
