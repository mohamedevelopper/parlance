import { ArrowRight, BookA, BookOpenCheck, Ear, Gauge, Languages, ListChecks, Mic, Puzzle, Sparkles, Timer, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { TOOL_KEYS, TOOL_LANGUAGE, type ToolKey } from '@/components/learning/tools/types';
import { Badge, PageHero, Section } from '@/components/ui/primitives';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

const TOOL_ICON: Record<ToolKey, LucideIcon> = {
  'english-irregular-verbs': BookA,
  'french-conjugation': Languages,
  'english-tenses': Timer,
  'daily-vocabulary': Sparkles,
  'sentence-builder': Puzzle,
  listening: Ear,
  pronunciation: Mic,
  'english-grammar': ListChecks,
  'french-grammar': BookOpenCheck,
  'level-quiz': Gauge,
};

export async function generateMetadata({ params }: PageProps<'/[lang]/resources'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/resources', title: dict.learn.resources.meta.title, description: dict.learn.resources.meta.description });
}

export default async function ResourcesPage({ params }: PageProps<'/[lang]/resources'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.learn.resources;
  const langLabel = { en: t.english, fr: t.french, both: t.both };
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.resources, path: '/resources' }]} />
      <PageHero eyebrow={dict.nav.resources} title={t.title} text={t.intro} />
      <Section className="!pt-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_KEYS.map((key) => {
            const Icon = TOOL_ICON[key];
            const tool = t.tools[key];
            return (
              <li key={key}>
                <Link href={localePath(locale, `/resources/${key}`)} className="card group flex h-full flex-col p-6 transition-shadow hover:shadow-md">
                  <span className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <Badge tone={TOOL_LANGUAGE[key] === 'fr' ? 'secondary' : TOOL_LANGUAGE[key] === 'en' ? 'primary' : 'muted'}>{langLabel[TOOL_LANGUAGE[key]]}</Badge>
                  </span>
                  <span className="mt-5 font-display text-lg font-bold text-text">{tool.title}</span>
                  <span className="mt-2 text-sm2 leading-relaxed text-muted">{tool.description}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                    {t.open}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
