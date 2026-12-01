import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Badge, PageHero, Section } from '@/components/ui/primitives';
import { locales } from '@/config/locales';
import { frenchCurriculum } from '@/content/french-curriculum';
import { localePath } from '@/lib/i18n';
import { FRENCH_COVERAGE, LEVEL_CODES, type LevelCode } from '@/lib/levels';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

const isLevel = (v: string): v is LevelCode => (LEVEL_CODES as readonly string[]).includes(v);

export function generateStaticParams() {
  return locales.flatMap((lang) => LEVEL_CODES.map((level) => ({ lang, level })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/levels/[level]'>) {
  const { locale, dict } = await loadPage(params);
  const { level } = await params;
  if (!isLevel(level)) return {};
  const l = dict.pages.levels.list[level];
  return buildMetadata({ locale, path: `/levels/${level}`, title: `${level.toUpperCase()} — ${l.name}`, description: l.summary });
}

export default async function LevelPage({ params }: PageProps<'/[lang]/levels/[level]'>) {
  const { locale, dict } = await loadPage(params);
  const { level } = await params;
  if (!isLevel(level)) notFound();
  const t = dict.pages.levels;
  const l = t.list[level];
  const coverage = FRENCH_COVERAGE[level];
  const cur = frenchCurriculum[level];
  const i = LEVEL_CODES.indexOf(level);
  const prev = LEVEL_CODES[i - 1];
  const next = LEVEL_CODES[i + 1];

  return (
    <>
      <Breadcrumbs
        locale={locale}
        homeLabel={dict.breadcrumbs.home}
        label={dict.breadcrumbs.label}
        items={[
          { name: dict.nav.levels, path: '/levels' },
          { name: level.toUpperCase(), path: `/levels/${level}` },
        ]}
      />
      <PageHero eyebrow={`CEFR ${level.toUpperCase()}`} title={`${level.toUpperCase()} — ${l.name}`} text={l.summary} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="card p-7">
            <h2 className="font-display text-xl font-bold">{t.canDo}</h2>
            <ul className="mt-5 space-y-3.5">
              {l.can.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-success-soft">
                    <Check className="size-4 text-success" aria-hidden />
                  </span>
                  <span className="text-md">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold">{t.inApp}</h2>
              <Badge tone={coverage === 'available' ? 'success' : coverage === 'planned' ? 'primary' : 'muted'}>{t.availability[coverage]}</Badge>
            </div>
            {cur ? (
              <>
                <p className="mt-2 text-sm text-muted">
                  {t.modulesTitle} · <span lang="fr">{cur.title}</span>
                </p>
                <ol className="mt-4 space-y-2" lang="fr">
                  {cur.modules.map((m, k) => (
                    <li key={m.id} className="rounded-xl bg-surface-2 px-4 py-2.5">
                      <span className="font-semibold">
                        {k + 1}. {m.title}
                      </span>
                      <span className="block text-sm text-muted">{m.theme}</span>
                    </li>
                  ))}
                </ol>
                <Link href={localePath(locale, '/apps/french')} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                  {dict.nav.french}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </Link>
              </>
            ) : (
              <p className="mt-4 leading-relaxed text-muted">{t.availability.none}</p>
            )}
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">{t.disclaimer}</p>
        <nav className="mt-10 flex flex-wrap justify-between gap-4" aria-label={t.selectLevel}>
          {prev ? (
            <Link href={localePath(locale, `/levels/${prev}`)} className="inline-flex items-center gap-2 font-semibold text-primary">
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {prev.toUpperCase()} — {t.list[prev].name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={localePath(locale, `/levels/${next}`)} className="inline-flex items-center gap-2 font-semibold text-primary">
              {next.toUpperCase()} — {t.list[next].name} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          )}
        </nav>
      </Section>
    </>
  );
}
