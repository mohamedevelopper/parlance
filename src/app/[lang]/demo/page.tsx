import { ArrowRight } from 'lucide-react';

import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Demo } from '@/components/learning/demo';
import { ButtonLink, PageHero, Section } from '@/components/ui/primitives';
import { localePath } from '@/lib/i18n';
import { loadPage } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/demo'>) {
  const { locale, dict } = await loadPage(params);
  return buildMetadata({ locale, path: '/demo', title: dict.pages.demoPage.meta.title, description: dict.pages.demoPage.meta.description });
}

export default async function DemoPage({ params }: PageProps<'/[lang]/demo'>) {
  const { locale, dict } = await loadPage(params);
  const t = dict.pages.demoPage;
  return (
    <>
      <Breadcrumbs locale={locale} homeLabel={dict.breadcrumbs.home} label={dict.breadcrumbs.label} items={[{ name: dict.nav.demo, path: '/demo' }]} />
      <PageHero eyebrow={dict.nav.demo} title={t.title} text={t.intro} />
      <Section className="!pt-12">
        <Demo t={dict.learn.demo} locale={locale} />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <ButtonLink href={localePath(locale, '/resources')} variant="secondary">
            {dict.nav.resources}
          </ButtonLink>
          <ButtonLink href={localePath(locale, '/methodology')}>
            {dict.nav.methodology}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
