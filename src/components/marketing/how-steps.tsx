'use client';
// The seven steps of the method as an interactive sequence: choose a step, see what happens
// and the real app screen where it happens.
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { PhoneFrame, cx } from '@/components/ui/primitives';
import { useReducedMotion } from '@/components/ui/motion';

const SHOT: Record<string, string> = {
  observe: '/screenshots/fr-dialogue.webp',
  understand: '/screenshots/fr-verbgroup.webp',
  construct: '/screenshots/fr-exercise.webp',
  speak: '/screenshots/fr-speaking.webp',
  correct: '/screenshots/fr-challenge.webp',
  repeat: '/screenshots/fr-home.webp',
  master: '/screenshots/fr-academy.webp',
};

export function HowSteps({ steps, appLabel }: { steps: { key: string; title: string; text: string; app: string }[]; appLabel: string }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const step = steps[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
      <ol className="space-y-2" aria-label={appLabel}>
        {steps.map((s, i) => (
          <li key={s.key}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-current={i === active ? 'step' : undefined}
              className={cx('flex w-full items-start gap-4 rounded-2xl p-4 text-start transition-colors', i === active ? 'bg-surface shadow-md ring-1 ring-border' : 'hover:bg-surface/70')}>
              <span className={cx('flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold transition-colors', i === active ? 'bg-primary text-white' : 'bg-surface-2 text-muted')}>{i + 1}</span>
              <span className="min-w-0">
                <span className={cx('block font-display text-lg font-bold', i === active ? 'text-text' : 'text-muted')}>{s.title}</span>
                {i === active && (
                  <span className="mt-1 block leading-relaxed text-muted">
                    {s.text}
                    <span className="mt-2 block text-sm font-semibold text-primary">{s.app}</span>
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="relative mx-auto w-[250px] sm:w-[280px]">
        <AnimatePresence mode="wait">
          <motion.div key={step.key} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}>
            <PhoneFrame src={SHOT[step.key]} alt={`${step.title} — ${step.app}`} sizes="280px" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
