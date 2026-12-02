import { Clock } from 'lucide-react';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ProductCard } from '@/components/marketing/product-card';
import { PageHero, Section, StatusBadge } from '@/components/ui/primitives';
import { products } from '@/config/products';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/languages'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.languagesPage;
  return buildMetadata({ locale, path: '/languages', title: t.meta.title, description: t.meta.description });
}

export default async function LanguagesPage({ params }: PageProps<'/[lang]/languages'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.languagesPage;
  const h = dict.home.languages;
  const withPage = products.filter((p) => p.hasPage);
  const future = products.filter((p) => !p.hasPage);
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.languages, path: '/languages' }]} />
      <PageHero eyebrow={dict.nav.languages} title={t.title} text={t.intro} />
      <Section>
        <div className="tones grid gap-6 md:grid-cols-2">
          {withPage.map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} dict={dict} tagline={p.slug === 'french' ? h.french.tagline : h.english.tagline} features={p.slug === 'french' ? h.french.features : h.english.features} />
          ))}
        </div>
      </Section>
      <Section title={t.plannedTitle} text={t.plannedText} className="bg-surface dark:bg-transparent">
        <ul className="tones grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {future.map((p) => (
            <li key={p.slug} className="rounded-2xl border border-dashed border-border-strong p-5">
              <Clock className="size-5 text-muted" aria-hidden />
              <p className="mt-4 font-display text-lg font-bold">{dict.languagesTaught[p.language]}</p>
              <p className="mt-1 text-sm text-muted">{p.name}</p>
              <div className="mt-4">
                <StatusBadge status={p.status} label={dict.status[p.status]} />
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
