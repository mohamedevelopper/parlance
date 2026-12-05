'use client';
// Signature section: a pinned stage where one café conversation plays out as you scroll, one
// method step at a time. With reduced motion, every step is shown as a plain list instead.
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { BookMarked, Check, Coffee, Lightbulb, Mic, RotateCcw, Trophy } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';

import { cx } from '@/components/ui/primitives';
import type { Locale } from '@/config/locales';
import { conversation, type ConversationStage } from '@/content/conversation';
import { useReducedMotion } from '@/components/ui/motion';

type Step = { key: string; title: string; text: string; app: string };

const ease = [0.16, 1, 0.3, 1] as const;

function Bubble({ children, side = 'start', tone = 'surface', delay = 0 }: { children: ReactNode; side?: 'start' | 'end'; tone?: 'surface' | 'primary' | 'success' | 'danger' | 'soft'; delay?: number }) {
  const tones = {
    surface: 'bg-surface text-text ring-1 ring-border',
    primary: 'bg-primary text-white',
    success: 'bg-success-soft text-text ring-1 ring-success/30',
    danger: 'bg-danger-soft text-text ring-1 ring-danger/25',
    soft: 'bg-primary-soft text-text',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease }}
      className={cx('max-w-[88%] rounded-[1.4rem] px-4 py-3 shadow-sm', side === 'end' ? 'ms-auto rounded-ee-md' : 'rounded-es-md', tones[tone])}>
      {children}
    </motion.div>
  );
}

function StageView({ stage, locale }: { stage: ConversationStage; locale: Locale }) {
  switch (stage.kind) {
    case 'scene':
      return (
        <>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto flex w-fit items-center gap-2 rounded-md bg-surface-2 px-3 py-1.5 text-xs font-semibold text-muted">
            <Coffee className="size-3.5" aria-hidden /> {stage.place[locale]}
          </motion.p>
          <Bubble delay={0.15}>
            <p className="text-xs font-semibold text-muted">{stage.speaker[locale]}</p>
            <p lang="fr" className="mt-0.5 text-md font-medium">
              {stage.line}
            </p>
            <p className="mt-1 text-sm text-muted">{stage.gloss[locale]}</p>
          </Bubble>
        </>
      );
    case 'rule':
      return (
        <Bubble tone="soft">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary">
            <Lightbulb className="size-3.5" aria-hidden /> PARLANCE
          </p>
          <p lang="fr" className="mt-1 font-display font-extrabold text-2xl text-text">
            {stage.rule}
          </p>
          <p className="mt-1 text-sm text-muted">{stage.gloss[locale]}</p>
        </Bubble>
      );
    case 'build':
      return (
        <div className="space-y-4">
          <div lang="fr" className="flex min-h-14 flex-wrap justify-end gap-1.5 rounded-2xl border border-dashed border-primary/40 bg-primary-soft/40 p-3">
            {stage.words.map((w, i) => (
              <motion.span key={w + i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 * i, duration: 0.45, ease }} className="rounded-lg bg-primary px-2.5 py-1.5 text-sm font-semibold text-white shadow-sm">
                {w}
              </motion.span>
            ))}
          </div>
          <div lang="fr" className="flex flex-wrap gap-1.5 opacity-60">
            {stage.distractors.map((w) => (
              <span key={w} className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-sm font-semibold text-muted line-through">
                {w}
              </span>
            ))}
          </div>
        </div>
      );
    case 'speak':
      return (
        <Bubble side="end" tone="primary">
          <p lang="fr" className="text-md font-medium">
            {stage.line}
          </p>
          <div className="mt-2 flex items-center gap-2" aria-hidden>
            <Mic className="size-4" />
            <span className="flex h-6 items-center gap-[3px]">
              {[8, 16, 24, 12, 20, 26, 14, 9, 18, 22, 10, 16].map((h, i) => (
                <span key={i} className="animate-wave w-[3px] rounded-full bg-white/80" style={{ height: h, animationDelay: `${i * 0.08}s` }} />
              ))}
            </span>
          </div>
        </Bubble>
      );
    case 'correct':
      return (
        <div className="space-y-2.5">
          <Bubble side="end" tone="danger">
            <p lang="fr" className="font-medium line-through decoration-danger/60">
              {stage.wrong}
            </p>
          </Bubble>
          <Bubble side="end" tone="success" delay={0.25}>
            <p lang="fr" className="flex items-center gap-2 font-semibold">
              <Check className="size-4 text-success" aria-hidden /> {stage.right}
            </p>
            <p className="mt-1 text-sm text-muted">{stage.why[locale]}</p>
          </Bubble>
        </div>
      );
    case 'review':
      return (
        <motion.div initial={{ rotateX: 70, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.6, ease }} style={{ transformPerspective: 800 }} className="mx-auto w-full max-w-xs rounded-2xl border border-border bg-surface p-5 text-center shadow-md">
          <BookMarked className="mx-auto size-5 text-primary" aria-hidden />
          <p lang="fr" className="mt-3 font-display font-extrabold text-3xl">
            {stage.card}
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
            <RotateCcw className="size-3.5" aria-hidden /> {stage.when[locale]}
          </p>
        </motion.div>
      );
    case 'master':
      return (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease }} className="mx-auto flex w-fit flex-col items-center gap-3 text-center">
          <span className="relative flex size-28 items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="44" fill="none" stroke="var(--border)" strokeWidth="8" />
              <motion.circle cx="50" cy="50" r="44" fill="none" stroke="var(--success)" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: stage.score / 100 }} transition={{ duration: 1.1, ease }} />
            </svg>
            <span className="tabular font-display font-extrabold text-3xl">{stage.score}%</span>
          </span>
          <p className="flex items-center gap-2 font-semibold text-success">
            <Trophy className="size-4" aria-hidden /> {stage.label[locale]}
          </p>
        </motion.div>
      );
  }
}

export function ConversationTimeline({ steps, locale, labels }: { steps: Step[]; locale: Locale; labels: { title: string; text: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length)))));

  if (reduce) {
    return (
      <section className="container-x py-14">
        <h2 className="h-section text-5xl">{labels.title}</h2>
        <ol className="mt-10 space-y-10">
          {steps.map((s, i) => (
            <li key={s.key} className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="tabular text-sm text-muted">{String(i + 1).padStart(2, '0')} / 07</p>
                <h3 className="h-section mt-1 text-3xl">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
              <div className="space-y-3 rounded-[1.75rem] bg-surface-2 p-5">
                <StageView stage={conversation[i]} locale={locale} />
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  const step = steps[active];
  return (
    <section ref={ref} aria-label={labels.title} style={{ height: `${steps.length * 55}vh` }} className="relative">
      <div className="sticky top-[max(5.5rem,calc(50dvh-17rem))] flex items-center overflow-hidden py-4">
        <div className="container-x grid w-full items-center gap-8 md:grid-cols-[1fr_1.05fr] md:gap-16">
          <div>
            <p className="eyebrow">{labels.text}</p>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="tabular font-display font-extrabold text-7xl text-primary sm:text-8xl">{String(active + 1).padStart(2, '0')}</span>
              <span className="tabular text-lg text-muted">/ {String(steps.length).padStart(2, '0')}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={step.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3, ease }}>
                <h2 className="h-section mt-3 text-4xl sm:text-5xl">{step.title}</h2>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">{step.text}</p>
                <p className="mt-4 text-sm font-medium text-primary">{step.app}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex gap-1.5" aria-hidden>
              {steps.map((s, i) => (
                <span key={s.key} className={cx('h-1 flex-1 rounded-full transition-colors duration-300 ease-out', i <= active ? 'bg-primary' : 'bg-border')} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-border bg-surface-2/70 p-4 shadow-lg backdrop-blur sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span className="size-2 rounded-full bg-success" aria-hidden />
                  PARLANCE Français
                </span>
                <span className="tabular text-xs text-muted">A1 · M05</span>
              </div>
              <div className="flex min-h-[17rem] flex-col justify-end gap-3" aria-live="polite">
                <AnimatePresence mode="popLayout">
                  {conversation.slice(Math.max(0, active - 1), active + 1).map((stage, i, arr) => (
                    <motion.div key={stage.kind} layout initial={{ opacity: 0 }} animate={{ opacity: i === arr.length - 1 ? 1 : 0.35 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease }} className="space-y-3">
                      <StageView stage={stage} locale={locale} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
