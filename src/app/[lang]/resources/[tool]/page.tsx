import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { toolComponents } from '@/components/learning/tools/registry';
import { TOOL_KEYS, TOOL_LANGUAGE, type ToolKey } from '@/components/learning/tools/types';
import { Badge, PageHero } from '@/components/ui/primitives';
import { locales } from '@/config/locales';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

const isTool = (v: string): v is ToolKey => (TOOL_KEYS as readonly string[]).includes(v);

export function generateStaticParams() {
  return locales.flatMap((lang) => TOOL_KEYS.map((tool) => ({ lang, tool })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/resources/[tool]'>) {
  const { locale, dict } = await loadPage(params);
  const { tool } = await params;
  if (!isTool(tool)) return {};
  const t = dict.learn.resources.tools[tool];
  return buildMetadata({ locale, path: `/resources/${tool}`, title: t.title, description: t.description });
}

export default async function ToolPage({ params }: PageProps<'/[lang]/resources/[tool]'>) {
  const { locale, dict } = await loadPage(params);
  const { tool } = await params;
  if (!isTool(tool)) notFound();
  const r = dict.learn.resources;
  const t = r.tools[tool];
  const Tool = toolComponents[tool];
  const others = TOOL_KEYS.filter((k) => k !== tool && (TOOL_LANGUAGE[k] === TOOL_LANGUAGE[tool] || TOOL_LANGUAGE[k] === 'both')).slice(0, 3);
  const langLabel = { en: r.english, fr: r.french, both: r.both };

  return (
    <>
      <Breadcrumbs
        locale={locale}
        homeLabel={dict.breadcrumbs.home}
        label={dict.breadcrumbs.label}
        items={[
          { name: dict.nav.resources, path: '/resources' },
          { name: t.title, path: `/resources/${tool}` },
        ]}
      />
      <PageHero title={t.title} text={t.description}>
        <div className="mt-5">
          <Badge tone="primary">{langLabel[TOOL_LANGUAGE[tool]]}</Badge>
        </div>
      </PageHero>
      <section className="container-x py-12 sm:py-16">
        <Tool t={r} locale={locale} />
      </section>
      <section className="border-t border-border bg-surface-2/50 py-14">
        <div className="container-x">
          <h2 className="font-display text-xl font-bold">{dict.nav.resources}</h2>
          <ul className="tones mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((k) => (
              <li key={k}>
                <Link href={localePath(locale, `/resources/${k}`)} className="card flex h-full items-center justify-between gap-3 p-5 font-semibold hover:text-primary">
                  {r.tools[k].title}
                  <ArrowRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-navy p-6 text-white sm:flex sm:items-center sm:justify-between">
            <p className="font-display text-lg font-bold">{dict.learn.blog.ctaTitle}</p>
            <Link href={localePath(locale, TOOL_LANGUAGE[tool] === 'en' ? '/apps/english' : '/apps/french')} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent sm:mt-0">
              {TOOL_LANGUAGE[tool] === 'en' ? dict.nav.english : dict.nav.french}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
