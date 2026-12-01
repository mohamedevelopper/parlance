import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { LevelExplorer } from '@/components/marketing/level-explorer';
import { Badge, PageHero, Section } from '@/components/ui/primitives';
import { levelViews } from '@/lib/levels';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/levels'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/levels', title: dict.pages.levels.meta.title, description: dict.pages.levels.meta.description });
}

export default async function LevelsPage({ params }: PageProps<'/[lang]/levels'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.levels;
  const views = levelViews(dict, locale);
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.levels, path: '/levels' }]} />
      <PageHero eyebrow={dict.nav.levels} title={t.title} text={t.intro}>
        <p className="mt-6 max-w-2xl rounded-xl bg-surface-2 px-4 py-3 text-sm text-muted">{t.disclaimer}</p>
      </PageHero>
      <Section>
        <LevelExplorer levels={views} labels={{ select: t.selectLevel, canDo: t.canDo, inApp: t.inApp, more: dict.actions.learnMore }} />
      </Section>
      <Section className="bg-surface !pt-0 sm:!pt-0">
        <ol className="relative grid gap-4 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {views.map((v) => (
            <li key={v.code}>
              <Link href={v.href} className="card group flex h-full flex-col p-6 transition-shadow hover:shadow-md">
                <span className="flex items-center justify-between">
                  <span className="font-display text-3xl font-extrabold text-primary">{v.code}</span>
                  <Badge tone={v.availability === 'available' ? 'success' : v.availability === 'planned' ? 'primary' : 'muted'}>{v.availabilityLabel}</Badge>
                </span>
                <span className="mt-3 font-display text-lg font-bold text-text">{v.name}</span>
                <span className="mt-2 text-sm2 leading-relaxed text-muted">{v.summary}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                  {dict.actions.learnMore}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
