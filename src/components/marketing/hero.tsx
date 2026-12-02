import { ArrowRight, CheckCircle2, Mic } from 'lucide-react';

import { ButtonLink, PhoneFrame } from '@/components/ui/primitives';
import { AmbientVideo } from '@/components/ui/ambient-video';
import { Tilt, WordCycle } from '@/components/ui/motion';
import { Reveal } from '@/components/ui/reveal';
import type { Locale } from '@/config/locales';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

const GREETINGS = [
  { text: 'Bonjour', lang: 'fr' },
  { text: 'Hello', lang: 'en' },
  { text: 'مرحبًا', lang: 'ar' },
  { text: 'Hola', lang: 'es' },
  { text: 'Hallo', lang: 'de' },
  { text: 'Ciao', lang: 'it' },
  { text: 'Olá', lang: 'pt' },
];

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.hero;
  const s = dict.screenshots;
  return (
    <section className="relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
      {/* Full-width background video: a lecture theatre in Paris (Pexels licence, see public/videos/CREDITS.md). */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <AmbientVideo mp4="/videos/professor-whiteboard.mp4" webm="/videos/professor-whiteboard.webm" poster="/videos/professor-whiteboard-poster.webp" className="size-full object-cover" />
        {/* Veil: strong behind the text column so it stays readable, lighter on the right so the scene shows. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--bg)_94%,transparent)_0%,color-mix(in_srgb,var(--bg)_86%,transparent)_42%,color-mix(in_srgb,var(--bg)_35%,transparent)_100%)] rtl:bg-[linear-gradient(270deg,color-mix(in_srgb,var(--bg)_94%,transparent)_0%,color-mix(in_srgb,var(--bg)_86%,transparent)_42%,color-mix(in_srgb,var(--bg)_35%,transparent)_100%)] max-lg:bg-[color-mix(in_srgb,var(--bg)_88%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 py-1.5 pe-4 ps-1.5 text-sm font-medium text-muted shadow-sm backdrop-blur">
              <span className="inline-flex min-w-24 items-center justify-center rounded-full bg-primary px-3 py-1 font-display font-bold text-white" aria-hidden>
                <WordCycle words={GREETINGS} />
              </span>
              {t.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="h-display mt-7 text-[2.75rem] text-text sm:text-6xl lg:text-7xl">
              <span className="text-brand">{t.title}</span> <span className="block">{t.titleAccent}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/80 sm:text-xl">{t.text}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={localePath(locale, '/apps/french')} size="lg" className="group">
                {t.primary}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
              </ButtonLink>
              <ButtonLink href={localePath(locale, '/methodology')} size="lg" variant="secondary">
                {t.secondary}
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text/80">
              {t.note.split('·').map((n) => (
                <li key={n} className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-success" aria-hidden />
                  {n.trim()}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={30}>
          <Tilt className="relative mx-auto flex h-[560px] w-full max-w-[520px] items-center justify-center sm:h-[640px]">
            {/* Halo in the logo colours behind the phones, with two thin orbit rings. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
              <div className="absolute size-[420px] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.45),rgb(225_29_46/0.12)_55%,transparent_70%)] blur-2xl" />
              <div className="animate-spin-slow absolute size-[460px] rounded-full border border-primary/20 [border-top-color:color-mix(in_srgb,var(--red)_60%,transparent)]" />
              <div className="absolute size-[560px] rounded-full border border-primary/10" />
            </div>
            <div className="animate-float absolute start-0 top-16 hidden w-[210px] [--r:-6deg] sm:block sm:w-[230px]" style={{ animationDelay: '-2s' }}>
              <PhoneFrame src="/screenshots/fr-dialogue.webp" alt={s.dialogue} sizes="230px" />
            </div>
            <div className="animate-float absolute end-0 top-24 hidden w-[210px] [--r:6deg] sm:block sm:w-[230px]" style={{ animationDelay: '-4s' }}>
              <PhoneFrame src="/screenshots/fr-exercise.webp" alt={s.exercise} sizes="230px" />
            </div>
            <div className="animate-float relative z-10 w-[245px] sm:w-[270px]">
              <PhoneFrame src="/screenshots/fr-home.webp" alt={s.home} priority sizes="270px" />
            </div>

            {/* Floating conversation bubbles. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 z-20" lang="fr" dir="ltr">
              <p className="animate-pop absolute start-2 top-6 rounded-2xl rounded-es-sm bg-surface px-4 py-2.5 text-sm font-semibold text-text shadow-lg ring-1 ring-border [animation-delay:0.6s] sm:start-6">
                Bonjour, madame ! 👋
              </p>
              <p className="animate-pop absolute bottom-24 end-0 rounded-2xl rounded-ee-sm bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg [animation-delay:1.1s] sm:end-4">
                Vous allez bien ?
              </p>
              <p className="animate-pop absolute bottom-10 start-4 flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-xs font-bold text-success shadow-lg ring-1 ring-border [animation-delay:1.6s]">
                <CheckCircle2 className="size-4" /> Bonne réponse
              </p>
              <span className="animate-pop animate-pulse-ring absolute end-10 top-10 flex size-11 items-center justify-center rounded-full bg-secondary text-white shadow-lg [animation-delay:2s]">
                <Mic className="size-5" />
              </span>
            </div>
          </Tilt>
          <p className="mx-auto mt-2 w-fit rounded-full bg-surface/85 px-3 py-1 text-center text-xs text-muted backdrop-blur">{s.caption}</p>
        </Reveal>
      </div>
    </section>
  );
}
