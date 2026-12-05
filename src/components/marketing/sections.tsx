// Server-rendered marketing sections: feature showcase, goals, capabilities, FAQ, final CTA.
import { Apple, ArrowRight, Bell, Briefcase, Clock, FlaskConical, GraduationCap, Info, MessageCircle, Microscope, Plane, Play, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { Badge, PhoneFrame, Section, cx } from '@/components/ui/primitives';
import { CountUp } from '@/components/ui/motion';
import { Reveal } from '@/components/ui/reveal';
import type { Locale } from '@/config/locales';
import { hasStoreLink, products } from '@/config/products';
import type { Dictionary } from '@/dictionaries/types';
import { localePath } from '@/lib/i18n';

import { StoreButtons } from './store-buttons';

const SHOT = (key: string) => `/screenshots/fr-${key === 'homeDark' ? 'home-dark' : key}.webp`;

/** Alternating image-and-text rows. */
export function Showcase({ dict, items, limit }: { dict: Dictionary; items: Dictionary['pages']['features']['items']; limit?: number }) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div className="space-y-14 sm:space-y-20">
      {list.map((it, i) => {
        const planned = 'planned' in it ? (it as { planned?: string }).planned : undefined;
        return (
          <Reveal key={it.key}>
            <div className={cx('grid items-center gap-10 md:grid-cols-2 md:gap-16', i % 2 === 1 && 'md:[&>*:first-child]:order-2')}>
              <div className="relative mx-auto flex w-full max-w-md justify-center rounded-[2rem] bg-gradient-to-br from-primary-soft via-surface to-secondary-soft p-8 sm:p-10">
                <PhoneFrame src={SHOT(it.shot)} alt={dict.screenshots[it.shot as keyof Dictionary['screenshots']] ?? it.title} className="w-[220px] sm:w-[240px]" sizes="240px" />
              </div>
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="h-section mt-3 text-2xl sm:text-4xl">{it.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-muted">{it.text}</p>
                {planned && (
                  <p className="mt-5 inline-flex items-start gap-2 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm text-muted">
                    <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <span>
                      <strong className="font-semibold text-text">{dict.pages.features.planned}:</strong> {planned}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        );
      })}
      <p className="text-center text-sm text-muted">{dict.screenshots.caption}</p>
    </div>
  );
}

const GOAL_ICON: Record<string, ReactNode> = {
  everyday: <MessageCircle className="size-5" />,
  travel: <Plane className="size-5" />,
  professional: <Briefcase className="size-5" />,
  university: <GraduationCap className="size-5" />,
  academicEnglish: <Sparkles className="size-5" />,
  scientific: <FlaskConical className="size-5" />,
  research: <Microscope className="size-5" />,
};

export function Goals({ dict }: { dict: Dictionary }) {
  const t = dict.home.goals;
  return (
    <Section eyebrow={t.eyebrow} title={t.title} text={t.text}>
      <ol className="border-t border-border">
        {dict.pages.goals.map((g) => (
          <li key={g.key} className="grid items-baseline gap-x-8 gap-y-2 border-b border-border py-6 sm:grid-cols-[2.5rem_1fr_1.4fr_14rem] sm:py-7">
            <span className={cx('hidden sm:block', g.status === 'planned' ? 'text-muted' : 'text-primary')} aria-hidden>
              {GOAL_ICON[g.key]}
            </span>
            <h3 className="font-display text-xl font-bold">{g.title}</h3>
            <p className="text-sm2 leading-relaxed text-muted">{g.text}</p>
            <span className="sm:justify-self-end">
              <Badge tone={g.status === 'available' ? 'success' : g.status === 'partial' ? 'primary' : 'muted'}>{dict.pages.goalStatus[g.status as 'available' | 'partial' | 'planned']}</Badge>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Capabilities({ dict }: { dict: Dictionary }) {
  const t = dict.home.capabilities;
  const f = products.find((p) => p.slug === 'french')!.facts!;
  const items: { value: string; label: string }[] = [
    { value: String(f.lessons), label: t.items.lessons },
    { value: String(f.verbs), label: t.items.verbs },
    { value: String(f.tenses), label: t.items.tenses },
    { value: String(f.verbGroups), label: t.items.groups },
    { value: f.levelsAvailable, label: t.items.levels },
    { value: '100%', label: t.items.offline },
  ];
  return (
    <Section eyebrow={t.eyebrow} title={t.title} text={t.text}>
      <dl className="tones grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.05}>
            <div className="glow-card flex h-full min-h-40 flex-col-reverse justify-end p-5 sm:min-h-48 sm:p-8">
              <span aria-hidden className="ghost-num max-sm:text-[4.5rem]" dir="ltr">
                {it.value}
              </span>
              <dt className="relative z-10 mt-3 max-w-[22ch] text-sm2 font-medium text-muted">{it.label}</dt>
              <dd className="text-tone-grad tabular relative z-10 font-display text-4xl font-extrabold leading-none tracking-tight sm:text-6xl" dir="ltr">
                <CountUp value={it.value} />
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
      <p className="mt-8 inline-flex items-start gap-2 text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        {t.planned}
      </p>
    </Section>
  );
}

export function Faq({ items, id }: { items: { q: string; a: string }[]; id?: string }) {
  return (
    <dl id={id} className="mx-auto grid max-w-5xl gap-x-12 border-t border-border">
      {items.map((it) => (
        <div key={it.q} className="grid gap-2 border-b border-border py-7 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <dt className="font-display text-lg font-bold leading-snug text-text">{it.q}</dt>
          <dd className="leading-relaxed text-muted">{it.a}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FinalCta({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.cta;
  const french = products.find((p) => p.slug === 'french')!;
  const released = hasStoreLink(french);
  const soon = dict.status[french.status];
  return (
    <section className="py-12 sm:py-16">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-primary text-white shadow-[0_40px_80px_-30px_color-mix(in_srgb,var(--primary)_70%,transparent)]">
          {/* Texture and light: fine dot grid, soft top glow, deep corner shade. */}
          <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_20%_0%,rgb(255_255_255/0.22),transparent_60%),radial-gradient(ellipse_60%_70%_at_100%_100%,rgb(11_18_32/0.45),transparent_60%)]" />

          <div className="grid items-center gap-10 px-6 pt-14 sm:px-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:py-20 lg:ps-16">
            <div className="text-center lg:text-start">
              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <Image src="/logos/parlance-mark.png" alt="" width={64} height={64} className="size-16 rounded-2xl bg-white p-2 shadow-lg ring-4 ring-white/15" />
                <span className="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur">
                  {french.name} · {soon}
                </span>
              </div>
              <h2 className="h-section mt-8 text-4xl text-white sm:text-6xl">{t.title}</h2>
              <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white lg:mx-0">{t.text}</p>

              <div className="mt-9 flex flex-col items-center gap-4 lg:items-start">
                {released ? (
                  <>
                    <StoreButtons product={french} locale={locale} dict={dict} withQr />
                    <p className="text-sm text-white">{dict.home.hero.note}</p>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap justify-center gap-3 lg:justify-start" aria-label={dict.store.comingSoon}>
                      {[
                        { Icon: Play, store: 'Google Play' },
                        { Icon: Apple, store: 'App Store' },
                      ].map(({ Icon, store }) => (
                        <div key={store} aria-disabled="true" className="flex items-center gap-3 rounded-2xl bg-navy/35 px-4 py-2.5 ring-1 ring-white/20 backdrop-blur">
                          <Icon className="size-6 text-white/90" aria-hidden />
                          <span className="text-start leading-tight">
                            <span className="block text-xs font-semibold uppercase tracking-wider text-white">{soon}</span>
                            <span className="block font-display text-base font-bold">{store}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={`${localePath(locale, '/download')}#notify`}
                      className="group inline-flex h-13 items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-5 font-semibold sm:px-7 text-primary shadow-lg transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
                      <Bell className="size-5" aria-hidden />
                      {dict.actions.getNotified}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                    </Link>
                    <p className="text-sm text-white">{dict.home.hero.note}</p>
                  </>
                )}
              </div>
            </div>

            {/* Two real app screens rising from the bottom edge. */}
            <div aria-hidden className="relative mx-auto h-[300px] w-full max-w-md self-end sm:h-[380px] lg:h-[460px] lg:max-w-none">
              <div className="absolute start-[6%] top-[22%] w-[42%] max-w-[230px] rotate-[-8deg] sm:start-[12%]">
                <PhoneFrame src={SHOT('exercise')} alt="" sizes="230px" />
              </div>
              <div className="absolute end-[6%] top-[10%] w-[47%] max-w-[260px] rotate-[5deg] sm:end-[10%]">
                <PhoneFrame src={SHOT('home')} alt="" sizes="260px" />
              </div>
              <span lang="fr" dir="ltr" className="absolute z-10 start-[2%] top-[12%] rounded-2xl rounded-es-sm bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-lg">Bonjour !</span>
              <span lang="en" dir="ltr" className="absolute z-10 end-[0%] top-[34%] rounded-2xl rounded-ee-sm bg-navy px-3.5 py-2 text-sm font-semibold text-white shadow-lg ring-1 ring-white/15">Nice to meet you.</span>
              <span lang="ar" dir="rtl" className="absolute z-10 start-[40%] top-[2%] rounded-2xl bg-white/15 px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur">مرحبًا</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
