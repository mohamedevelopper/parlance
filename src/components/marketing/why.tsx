// "Stop memorizing. Start communicating." — passive vs active learning, then a bento grid of
// six features, each with a small visual demonstration built in HTML (no fake screenshots).
import { CheckCircle2, Image as ImageIcon, Mic, Sparkles, TrendingUp, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

import { Section, cx } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/reveal';
import type { Dictionary } from '@/dictionaries/types';

const LEVEL_TONE = ['var(--t-blue)', 'var(--t-sky)', 'var(--t-violet)', 'var(--t-red)'];

function Tile({ title, text, children, className, tone }: { title: string; text: string; children: ReactNode; className?: string; tone: 'blue' | 'red' | 'sky' | 'violet' }) {
  return (
    <div className={cx('card group flex flex-col overflow-hidden', `tone-${tone}`, className)}>
      <div className="flex min-h-40 flex-1 items-center justify-center bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--tone)_16%,transparent),transparent_70%)] p-6">{children}</div>
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-text">{title}</h3>
        <p className="mt-2 text-sm2 leading-relaxed text-muted">{text}</p>
      </div>
    </div>
  );
}

export function Why({ dict }: { dict: Dictionary }) {
  const t = dict.home.why;
  const [situations, verbs, build, speak, mistakes, pace] = t.features;
  return (
    <Section eyebrow={t.eyebrow} title={t.title} className="bg-surface dark:bg-transparent">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="rounded-[1.25rem] border border-border bg-surface/60 p-7">
          <h3 className="font-display text-lg font-bold text-muted">{t.passiveTitle}</h3>
          <ul className="mt-5 space-y-3.5">
            {t.passive.map((p) => (
              <li key={p} className="flex items-start gap-3 text-muted">
                <XCircle className="mt-0.5 size-5 shrink-0 text-muted/60" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="relative overflow-hidden rounded-[1.25rem] bg-[linear-gradient(135deg,#0d3fa8,#1257d8_55%,#3b2fb8)] p-7 text-white shadow-[0_30px_70px_-30px_rgb(18_87_216/0.8)]">
          <h3 className="font-display text-lg font-bold text-white">{t.activeTitle}</h3>
          <ul className="mt-5 space-y-3.5">
            {t.active.map((p) => (
              <li key={p} className="flex items-start gap-3 text-slate-100">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sky-300" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-6">
        <Tile tone="blue" title={situations.title} text={situations.text} className="md:col-span-3">
          <div className="w-full max-w-xs space-y-2" aria-hidden>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <ImageIcon className="size-4" /> Boulangerie · 8:00
            </div>
            <p lang="fr" className="w-fit rounded-2xl rounded-ss-sm bg-surface px-3.5 py-2 text-sm font-medium shadow-sm">Bonjour, madame !</p>
            <p lang="fr" className="ms-auto w-fit rounded-2xl rounded-se-sm bg-primary px-3.5 py-2 text-sm font-medium text-white shadow-sm">Bonjour ! Vous allez bien ?</p>
          </div>
        </Tile>
        <Tile tone="red" title={verbs.title} text={verbs.text} className="md:col-span-3">
          <div className="grid w-full max-w-xs grid-cols-2 gap-2 text-sm" aria-hidden lang="fr">
            {[['je', 'prends'], ['tu', 'prends'], ['il', 'prend'], ['nous', 'prenons'], ['vous', 'prenez'], ['ils', 'prennent']].map(([p, f]) => (
              <span key={p} className="rounded-xl bg-surface px-3 py-2 shadow-sm">
                <span className="text-muted">{p} </span>
                <strong className="text-tone font-semibold">{f}</strong>
              </span>
            ))}
          </div>
        </Tile>
        <Tile tone="sky" title={build.title} text={build.text} className="md:col-span-2">
          <div className="flex flex-wrap justify-center gap-1.5" aria-hidden lang="en">
            {['She', 'is', 'reading', 'a', 'book'].map((w, i) => (
              <span key={w} style={{ transitionDelay: `${i * 60}ms` }} className={cx('rounded-lg border px-2.5 py-1.5 text-sm font-semibold shadow-sm transition-transform duration-300 group-hover:-translate-y-1', i < 3 ? 'text-tone border-(--tone) bg-[color-mix(in_srgb,var(--tone)_14%,transparent)]' : 'border-border bg-surface text-text')}>
                {w}
              </span>
            ))}
          </div>
        </Tile>
        <Tile tone="violet" title={speak.title} text={speak.text} className="md:col-span-2">
          <div className="flex items-center gap-3" aria-hidden>
            <span className="flex size-12 items-center justify-center rounded-full bg-(--tone) text-white shadow-[0_0_30px_-4px_var(--tone)]">
              <Mic className="size-5" />
            </span>
            <span className="flex h-10 items-center gap-[3px]">
              {[10, 22, 34, 18, 28, 40, 24, 14, 30, 20, 12].map((h, i) => (
                <span key={i} className="animate-wave w-1 rounded-full bg-(--tone) opacity-80" style={{ height: h, animationDelay: `${i * 0.09}s` }} />
              ))}
            </span>
          </div>
        </Tile>
        <Tile tone="red" title={mistakes.title} text={mistakes.text} className="md:col-span-2">
          <div className="w-full max-w-[15rem] space-y-2 text-sm" aria-hidden lang="en">
            <p className="rounded-xl bg-danger-soft px-3 py-2 line-through decoration-danger/70">She writed a letter.</p>
            <p className="rounded-xl bg-success-soft px-3 py-2 font-semibold">She wrote a letter.</p>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <Sparkles className="size-3.5" /> write → wrote → written
            </p>
          </div>
        </Tile>
        <Tile tone="blue" title={pace.title} text={pace.text} className="md:col-span-6 md:[&>div:first-child]:min-h-32">
          <div className="flex w-full max-w-2xl items-center gap-2" aria-hidden>
            {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((l, i) => (
              <div key={l} className="flex flex-1 flex-col items-center gap-2">
                <div className={cx('h-2 w-full rounded-full', i >= 4 && 'bg-border')} style={i < 4 ? { background: LEVEL_TONE[i], opacity: i < 2 ? 1 : 0.35, boxShadow: i < 2 ? `0 0 14px -2px ${LEVEL_TONE[i]}` : undefined } : undefined} />
                <span className={cx('text-xs font-bold', i >= 2 && 'text-muted')} style={i < 2 ? { color: LEVEL_TONE[i] } : undefined}>{l}</span>
              </div>
            ))}
            <TrendingUp className="text-tone ms-2 size-6 shrink-0 rtl:-scale-x-100" />
          </div>
        </Tile>
      </div>
    </Section>
  );
}
